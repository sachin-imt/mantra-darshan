/**
 * In-Browser Offline Whisper Worker (Transformers.js via WebAssembly)
 *
 * Uses AutoProcessor + AutoModelForSpeechSeq2Seq (instead of unprompted pipeline)
 * so we can condition Whisper's decoder with mantra vocabulary prompt tokens via
 * `decoder_input_ids` (<|startofprev|> ...prompt... <|startoftranscript|> ...),
 * matching the accuracy of our local faster-whisper worker — 100% free & offline.
 */

import {
  AutoProcessor,
  AutoModelForSpeechSeq2Seq,
  env
} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1';

env.allowLocalModels = false;
env.useBrowserCache = true;

// Keep WASM single-threaded and proxy-free to drastically reduce peak RAM
// (especially critical on iOS Safari / Chrome WebKit which kills tabs > ~300-500 MB)
if (env.backends?.onnx?.wasm) {
  env.backends.onnx.wasm.numThreads = 1;
  env.backends.onnx.wasm.proxy = false;
}

const MANTRA_INITIAL_PROMPT = [
  'Om Namah Shivaya, Hanumate Namaha, Sundarkand, Guru Charan Saroj, Bajrang Baan,',
  'Bhairavaya, Ganapataye, Narayanaya, Jagdish Hare, Vishnu Sahasranamam,',
  'Ramaya, Hare Krishna, Durgayei, Durga Saptashati, Mahalakshmiyei,',
  'Suryaya, Chandraye, Mangalay, Kram Kreem Krom, Budhaya,',
  'Gurave, Brihaspataye, Shukraya, Shanishcharaya, Rahave, Ketave,',
  'Mani Padme Hum, Tare Tuttare, Waheguru, Ik Onkar Satnam, Guru Nanak, Guru Gobind Singh.'
].join(' ');

let processor = null;
let model = null;
let loadedModel = null;
let cachedPromptPrefix = null;
let promptSupported = true;

function getTokenId(tokenizer, token, fallback) {
  try {
    const ids = tokenizer?.model?.convert_tokens_to_ids?.([token]);
    const id = Array.isArray(ids) ? Number(ids[0]) : NaN;
    if (Number.isFinite(id) && id >= 0) return id;
  } catch {
    // use verified fallback ID
  }
  return fallback;
}

function buildDecoderPromptPrefix(proc, modelObj, modelId) {
  const tok = proc.tokenizer;
  const isMultilingual =
    Boolean(modelObj?.generation_config?.is_multilingual) ||
    !/\.en$/i.test(modelId || '');

  const startOfPrev = getTokenId(tok, '<|startofprev|>', isMultilingual ? 50361 : 50360);
  const sot = getTokenId(tok, '<|startoftranscript|>', isMultilingual ? 50258 : 50257);
  const noTs = getTokenId(tok, '<|notimestamps|>', isMultilingual ? 50363 : 50362);

  let promptIds = [];
  try {
    const encoded = tok.encode(' ' + MANTRA_INITIAL_PROMPT, { add_special_tokens: false });
    promptIds = Array.from(encoded || [], (n) => Number(n)).filter((n) => Number.isFinite(n));
    if (promptIds.length > 180) promptIds = promptIds.slice(0, 180);
  } catch {
    promptIds = [];
  }

  const initSuffix = isMultilingual
    ? [
        sot,
        getTokenId(tok, '<|en|>', 50259),
        getTokenId(tok, '<|transcribe|>', 50359),
        noTs
      ]
    : [sot, noTs];

  return {
    isMultilingual,
    promptTokenCount: promptIds.length,
    initSuffix,
    promptDecoderIds: promptIds.length ? [startOfPrev, ...promptIds, ...initSuffix] : initSuffix
  };
}

function normalizeAudio(samples) {
  if (!samples || !samples.length) {
    return { audio: new Float32Array(0), rms: 0, peak: 0 };
  }
  let sumSq = 0;
  let peak = 0;
  for (let i = 0; i < samples.length; i++) {
    const v = samples[i];
    const abs = Math.abs(v);
    if (abs > peak) peak = abs;
    sumSq += v * v;
  }
  const rms = Math.sqrt(sumSq / samples.length);
  if (peak < 0.002) {
    return { audio: samples, rms, peak };
  }
  if (peak < 0.65) {
    const gain = Math.min(8, 0.85 / peak);
    const out = new Float32Array(samples.length);
    for (let i = 0; i < samples.length; i++) {
      out[i] = Math.max(-1, Math.min(1, samples[i] * gain));
    }
    return { audio: out, rms, peak, gain: Number(gain.toFixed(2)) };
  }
  return { audio: samples, rms, peak, gain: 1 };
}

function extractGeneratedTokens(outputTensor, prefixLen) {
  let ids = [];
  if (outputTensor && typeof outputTensor.tolist === 'function') {
    const list = outputTensor.tolist();
    const row = Array.isArray(list[0]) ? list[0] : list;
    ids = row.map((v) => Number(v));
  } else if (outputTensor?.data) {
    ids = Array.from(outputTensor.data, (v) => Number(v));
  }
  return prefixLen > 0 && ids.length >= prefixLen ? ids.slice(prefixLen) : ids;
}

function cleanTranscript(raw) {
  return String(raw || '')
    .replace(/\[(?:BLANK_AUDIO|SILENCE|MUSIC|NOISE|INAUDIBLE)[^\]]*\]/gi, '')
    .replace(/\((?:silence|music|noise|inaudible|applause)\)/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function isModelCachedLocally(modelId) {
  try {
    if (typeof caches === 'undefined') return false;
    const cache = await caches.open('transformers-cache');
    const keys = await cache.keys();
    const slug = String(modelId || '').toLowerCase();
    return keys.some((req) => req.url.toLowerCase().includes(slug) && req.url.includes('.onnx'));
  } catch {
    return false;
  }
}

async function loadModel(modelId) {
  if (processor && model && loadedModel === modelId) {
    self.postMessage({
      type: 'ready',
      model: modelId,
      fromCache: true,
      promptTokenCount: cachedPromptPrefix?.promptTokenCount || 0
    });
    return;
  }

  // Explicitly free previous model weights before allocating new ones
  if (model && typeof model.dispose === 'function') {
    try { await model.dispose(); } catch {}
  }
  model = null;
  processor = null;
  cachedPromptPrefix = null;

  const cached = await isModelCachedLocally(modelId);
  self.postMessage({
    type: 'status',
    fromCache: cached,
    message: cached
      ? 'Loading saved model from device (no download)…'
      : `Downloading ${modelId} (one-time)…`
  });
  const progressCb = (info) => {
    if (info && (info.status === 'progress' || info.status === 'download' || info.status === 'ready')) {
      self.postMessage({
        type: 'progress',
        fromCache: cached,
        status: info.status,
        file: info.file || '',
        progress: typeof info.progress === 'number' ? Math.round(info.progress) : null
      });
    }
  };

  processor = await AutoProcessor.from_pretrained(modelId, { progress_callback: progressCb });
  model = await AutoModelForSpeechSeq2Seq.from_pretrained(modelId, {
    dtype: 'q8',
    device: 'wasm',
    progress_callback: progressCb
  });

  loadedModel = modelId;
  promptSupported = true;
  cachedPromptPrefix = buildDecoderPromptPrefix(processor, model, modelId);

  self.postMessage({
    type: 'ready',
    model: modelId,
    fromCache: cached,
    promptTokenCount: cachedPromptPrefix.promptTokenCount,
    isMultilingual: cachedPromptPrefix.isMultilingual
  });
}

self.addEventListener('message', async (event) => {
  const msg = event.data || {};

  if (msg.type === 'load') {
    try {
      await loadModel(msg.model || 'Xenova/whisper-base.en');
    } catch (err) {
      self.postMessage({ type: 'error', error: String(err?.message || err) });
    }
    return;
  }

  if (msg.type === 'transcribe') {
    const requestId = msg.requestId;
    const t0 = performance.now();
    try {
      const modelId = msg.model || loadedModel || 'Xenova/whisper-base.en';
      if (!processor || !model || loadedModel !== modelId) {
        await loadModel(modelId);
      }

      const rawAudio = msg.audio; // Float32Array at 16000 Hz mono
      const { audio, rms, peak, gain } = normalizeAudio(rawAudio);
      const durationSec = Number(((rawAudio?.length || 0) / 16000).toFixed(2));

      if (peak < 0.002) {
        self.postMessage({
          type: 'result',
          requestId,
          text: '',
          promptUsed: false,
          rms: Number(rms.toFixed(5)),
          peak: Number(peak.toFixed(5)),
          durationSec,
          elapsedMs: Math.round(performance.now() - t0)
        });
        return;
      }

      const { input_features } = await processor(audio);
      const prefix = cachedPromptPrefix || buildDecoderPromptPrefix(processor, model, modelId);

      let outputs = null;
      let usedPrefixLen = 0;
      let promptUsed = false;

      if (promptSupported && prefix.promptTokenCount > 0) {
        try {
          usedPrefixLen = prefix.promptDecoderIds.length;
          outputs = await model.generate({
            inputs: input_features,
            decoder_input_ids: prefix.promptDecoderIds,
            max_new_tokens: 36,
            do_sample: false,
            num_beams: 1
          });
          promptUsed = true;
        } catch (promptErr) {
          console.warn('[Whisper] Prompted decoder_input_ids failed, falling back:', promptErr);
          promptSupported = false;
        }
      }

      if (!outputs) {
        usedPrefixLen = prefix.initSuffix.length;
        const genOpts = {
          inputs: input_features,
          max_new_tokens: 36,
          do_sample: false,
          num_beams: 1
        };
        if (prefix.isMultilingual) {
          genOpts.language = 'en';
          genOpts.task = 'transcribe';
        }
        outputs = await model.generate(genOpts);
        promptUsed = false;
      }

      const newTokenIds = extractGeneratedTokens(outputs, usedPrefixLen);
      const rawText = processor.tokenizer.decode(newTokenIds, { skip_special_tokens: true });
      const text = cleanTranscript(rawText);

      self.postMessage({
        type: 'result',
        requestId,
        text,
        promptUsed,
        promptTokenCount: promptUsed ? prefix.promptTokenCount : 0,
        rms: Number(rms.toFixed(4)),
        peak: Number(peak.toFixed(4)),
        gain: gain || 1,
        durationSec,
        elapsedMs: Math.round(performance.now() - t0)
      });
    } catch (err) {
      self.postMessage({
        type: 'result',
        requestId,
        error: String(err?.message || err),
        elapsedMs: Math.round(performance.now() - t0)
      });
    }
  }
});
