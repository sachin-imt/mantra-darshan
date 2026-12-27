/**
 * In-Browser Offline Whisper Worker (Transformers.js via WebAssembly)
 *
 * Runs 100% locally inside the user's browser on static hosts (GitHub Pages,
 * Netlify, Cloudflare Pages) — zero server, zero API key, zero "network" errors
 * after the one-time cached model download (~40 MB tiny / ~75 MB base).
 */

import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1';

env.allowLocalModels = false;
env.useBrowserCache = true;

let transcriber = null;
let loadedModel = null;

async function loadModel(modelId) {
  if (transcriber && loadedModel === modelId) {
    self.postMessage({ type: 'ready', model: modelId });
    return;
  }

  self.postMessage({ type: 'status', message: `Loading ${modelId}…` });
  transcriber = await pipeline('automatic-speech-recognition', modelId, {
    dtype: 'q8',
    device: 'wasm',
    progress_callback: (info) => {
      if (info && (info.status === 'progress' || info.status === 'download' || info.status === 'ready')) {
        self.postMessage({
          type: 'progress',
          status: info.status,
          file: info.file || '',
          progress: typeof info.progress === 'number' ? Math.round(info.progress) : null
        });
      }
    }
  });
  loadedModel = modelId;
  self.postMessage({ type: 'ready', model: modelId });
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
      if (!transcriber) {
        await loadModel(msg.model || 'Xenova/whisper-base.en');
      }
      const audio = msg.audio; // Float32Array at 16000 Hz mono
      const out = await transcriber(audio, {
        chunk_length_s: 15,
        stride_length_s: 2,
        return_timestamps: false
      });
      const text = (out?.text || '').trim();
      self.postMessage({
        type: 'result',
        requestId,
        text,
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
