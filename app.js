/**
 * Mantra Darshan — Privacy-First Voice Mantra Visualizer
 *
 * Strictly NO always-on listening:
 *  - Microphone opens ONLY when the user taps "Begin Chant", "Next Chant",
 *    or performs the optional eyes-free long-press / double-tap gesture.
 *  - Automatically stops recognition AND calls mediaStream.getTracks().forEach(t => t.stop())
 *    after the 5–10s window or immediately upon a confident match.
 */

import { BUILTIN_DEITIES, CATEGORIES } from './deities.js?v=77';
import { matchMantraToDeity, matchBestCandidate } from './matcher.js?v=49';
import { getMantrasForDeity, getTotalMantraCount } from './mantra-library.js?v=49';
import { getPopularPrayerForDeity, getPrayersListForDeity } from './prayer-library.js?v=65';
import { detectDefaultUiLang, normalizeUiLang, t } from './i18n.js?v=74';
import { initDiagnostics, trackEvent } from './telemetry.js?v=69';
import {
  readCachedGalleryManifest,
  readCachedCatalogOverrides,
  fetchRemoteGalleryManifest,
  fetchRemoteCatalogOverrides,
  mergeRemoteGalleryIntoDeities,
  applyCatalogOverridesToDeities,
  applyRemotePrayerOverrides
} from './remote-gallery.js?v=80';
import { startSacredDrone, stopSacredDrone, transitionSacredDroneForNewDeity } from './ambient-drone.js?v=36';
import {
  getAllCustomImages,
  addCustomImage,
  getAllCustomDeities,
  saveCustomDeity,
  clearAllCustomData,
  readImageFileAsDataUrl,
  getLifetimeJapaLedgerFromIDB,
  saveLifetimeJapaLedgerToIDB
} from './storage.js';
import {
  JAPA_LIFETIME_KEY,
  createEmptyLedger,
  normalizeLedger,
  mergeLedgers,
  incrementDeityClick,
  recordDeityDarshan,
  getDashboardData,
  summarizeLedger,
  getDisplayMalaProgress,
  formatOrdinal
} from './japa-telemetry.js?v=73';
import { fetchPublicDomainImages, generateSacredYantraDataUri } from './gallery.js?v=36';
import {
  PRIMARY_TIER_ORDER,
  LEGACY_MODEL_TO_TIER,
  modelIdForTier,
  detectSpeechCapabilities,
  evaluateSpeechTiers,
  recordTierDowngrade,
  getSafeFallbackTier
} from './speechCapability.js?v=43';

const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const APP_VERSION = 80;
const APP_VERSION_LABEL = 'v80';
const REMOTE_VERSION_URL = 'https://sachin-imt.github.io/mantra-darshan/version.json';
const SETTINGS_KEY = 'md_settings_v5';
const ONBOARDING_KEY = 'md_onboarding_done_v1';
const RECENT_KEY = 'md_recent_darshan_v1';
const TELEMETRY_KEY = 'md_ai_telemetry_v1';
const GEMINI_CACHE_KEY = 'md_gemini_cache_v1';
// Public Cloudflare Worker proxy URL (safe to publish — GEMINI_API_KEY stays secret in Cloudflare!)
const SHARED_PROXY_URL = 'https://mantra-darshan-proxy.sachin-mantra-darshan.workers.dev';
const GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-2.5-flash', 'gemini-2.0-flash'];
const GEMINI_TRANSCRIBE_MODELS = ['gemini-transcribe-1', ...GEMINI_MODELS];
const DEFAULT_SETTINGS = {
  listenSec: 5,
  slideSec: 12,
  fadeSec: 2.5,
  lang: 'en-IN',
  uiLang: detectDefaultUiLang(),
  geminiApiKey: '',
  proxyUrl: '',
  twoStepTranscriptAudit: false,
  monthlyBudgetUsd: 20,
  showAdvancedTraditions: false,
  browserWhisperEnabled: false,
  speechTier: 'balanced_hybrid',
  browserWhisperModel: 'Xenova/whisper-base',
  browserWhisperCachedModels: [],
  wikiEnabled: false,
  eyesFreeGesture: true,
  chimeEnabled: false,
  wakeLockEnabled: true,
  micEnabled: true,
  showJapaCounter: true
};

const state = {
  settings: loadSettings(),
  view: 'home',
  allDeities: [],
  customImagesByDeity: {},
  activeDeity: null,
  activeSlides: [],
  slideIndex: 0,
  activeStageLayer: 'a',
  isPlaying: true,
  chromeVisible: true,
  japaCount: 0,
  japaSessionId: null,
  japaSessionStartedAt: null,
  repoCategory: 'all',
  dashTab: 'deity',
  uploadTargetDeityId: null,

  // Timers & audio resources
  slideTimer: null,
  infoFadeTimer: null,
  progressRaf: null,
  slideStartedAt: 0,
  listenTimer: null,
  listenInterval: null,
  listenStartedAt: 0,
  listenActive: false,
  recognition: null,
  restartTimer: null,
  restartCount: 0,
  lastSpeechError: '',
  hasServerGeminiKey: false,
  hasLocalWhisper: false,
  whisperModel: null,
  browserWhisperWorker: null,
  browserWhisperReady: false,
  browserWhisperLoading: false,
  browserWhisperPending: {},
  mediaStream: null,
  mediaRecorder: null,
  audioChunks: [],
  audioCtx: null,
  analyserRaf: null,
  accumulatedTranscripts: [],
  candidatePool: [],
  transcript: '',
  wakeLock: null
};

const el = (id) => document.getElementById(id);

const els = {
  app: el('app'),
  views: {
    onboarding: el('view-onboarding'),
    home: el('view-home'),
    listening: el('view-listening'),
    darshan: el('view-darshan')
  },
  obTierPicker: el('ob-tier-picker'),
  setTierPicker: el('set-tier-picker'),
  obProgress: el('ob-progress'),
  obProgressLabel: el('ob-progress-label'),
  obProgressFill: el('ob-progress-fill'),
  btnObMic: el('btn-ob-mic'),
  obMicLabel: el('ob-mic-label'),
  btnObMicToggle: el('btn-ob-mic-toggle'),
  btnObDownload: el('btn-ob-download'),
  btnObContinue: el('btn-ob-continue'),
  btnObSkip: el('btn-ob-skip'),
  homeWindowLabel: el('home-window-label'),
  homeEngineDot: el('home-engine-dot'),
  homeEngineText: el('home-engine-text'),
  btnHomeSetupGemini: el('btn-home-setup-gemini'),
  browserWhisperProgress: el('browser-whisper-progress'),
  browserWhisperLabel: el('browser-whisper-label'),
  browserWhisperFill: el('browser-whisper-fill'),
  debugAudioPlayer: el('debug-audio-player'),
  btnListenEnableWhisper: el('btn-listen-enable-whisper'),
  geminiKeyStatus: el('gemini-key-status'),
  quickChips: el('quick-chips'),
  listenCountdown: el('listen-countdown'),
  countdownArc: el('countdown-arc'),
  audioHalo: el('audio-halo'),
  waveformBars: document.querySelectorAll('.waveform span'),
  listenStatus: el('listen-status'),
  liveTranscript: el('live-transcript'),
  listenFallbackBox: el('listen-fallback-box'),
  listenErrorMsg: el('listen-error-msg'),
  manualMantraInput: el('manual-mantra-input'),
  btnRetryListen: el('btn-retry-listen'),
  btnRecognizeNow: el('btn-recognize-now'),
  stage: el('darshan-stage'),
  stageA: el('stage-a'),
  stageB: el('stage-b'),
  darshanChrome: el('darshan-chrome'),
  darshanImgCounter: el('darshan-img-counter'),
  darshanTradition: el('darshan-tradition'),
  darshanMatchBadge: el('darshan-match-badge'),
  darshanName: el('darshan-deity-name'),
  darshanSanskrit: el('darshan-sanskrit'),
  darshanMantra: el('darshan-mantra'),
  darshanVizCue: el('darshan-viz-cue'),
  dockMantraNative: el('dock-mantra-native'),
  dockMantraEn: el('dock-mantra-en'),
  darshanCaption: el('darshan-caption'),
  prayerSheath: el('prayer-sheath'),
  prayerSheathTitle: el('prayer-sheath-title'),
  prayerCategoryTabs: el('prayer-category-tabs'),
  prayerSheathBody: el('prayer-sheath-body'),
  btnPrayerEn: el('btn-prayer-en'),
  btnPrayerNative: el('btn-prayer-native'),
  btnClosePrayer: el('btn-close-prayer'),
  btnTogglePrayer: el('btn-toggle-prayer'),
  btnOpenPrayerLink: el('btn-open-prayer-link'),
  slideProgressFill: el('slide-progress-fill'),
  slideDots: el('slide-dots'),
  btnJapa: el('btn-japa-count'),
  japaNum: el('japa-num'),
  japaMalaBadge: el('japa-mala-badge'),
  iconPause: el('icon-pause'),
  iconPlay: el('icon-play'),
  gestureHint: el('gesture-hint'),
  sheetRepo: el('sheet-repo'),
  sheetDashboard: el('sheet-dashboard'),
  dashList: el('dash-list'),
  dash24hSub: el('dash-24h-sub'),
  dashTotalClicks: el('dash-total-clicks'),
  dashTotalMalas: el('dash-total-malas'),
  dashTotalDarshans: el('dash-total-darshans'),
  home24hSummary: el('home-24h-summary'),
  repoSearch: el('repo-search'),
  repoMatchPreview: el('repo-match-preview'),
  repoTabs: el('repo-tabs'),
  repoList: el('repo-list'),
  inputAddPhoto: el('input-add-photo'),
  sheetAddDeity: el('sheet-add-deity'),
  formAddDeity: el('form-add-deity'),
  sheetSettings: el('sheet-settings'),
  updateBanner: el('update-banner'),
  updateBannerText: el('update-banner-text'),
  btnApplyUpdate: el('btn-apply-update'),
  btnDismissUpdate: el('btn-dismiss-update'),
  btnCheckUpdate: el('btn-check-update'),
  updateStatusText: el('update-status-text'),
  toast: el('toast')
};

function loadSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
  applySettingsToUI();
}

function isNativeAndroidSpeechAvailable() {
  return Boolean(window.Capacitor?.isNativePlatform?.() && window.Capacitor?.Plugins?.MantraSpeech);
}

function hasUserGeminiKey() {
  return Boolean((state.settings.geminiApiKey || '').trim());
}

function getActiveProxyUrl() {
  return String(state.settings.proxyUrl || SHARED_PROXY_URL || '').trim().replace(/\/+$/, '');
}

function isAudioServerMode() {
  return Boolean(getActiveProxyUrl()) || state.hasLocalWhisper || state.hasServerGeminiKey;
}

function isCloudGeminiAvailable() {
  return Boolean((hasUserGeminiKey() || getActiveProxyUrl() || state.hasServerGeminiKey) && navigator.onLine !== false && isWithinMonthlyBudget());
}

function isGeminiActive() {
  return hasUserGeminiKey() || isAudioServerMode() || state.browserWhisperReady;
}

function collapseRepeatedPhrases(rawText) {
  return String(rawText || '')
    .split(/\s*[,.;।]+\s*/)
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((s, i, arr) => i === 0 || s.toLowerCase() !== arr[i - 1].toLowerCase())
    .slice(0, 4)
    .join(' · ');
}

function applySettingsToUI() {
  document.documentElement.style.setProperty('--fade-duration', `${state.settings.fadeSec}s`);
  document.documentElement.style.setProperty('--slide-duration', `${state.settings.slideSec}s`);
  const hasEngine = isGeminiActive();
  if (els.homeEngineDot) els.homeEngineDot.classList.toggle('active-gemini', hasEngine);
  if (els.homeEngineText) {
    const modelId = state.settings.browserWhisperModel || 'Xenova/whisper-base.en';
    const isCached = (state.settings.browserWhisperCachedModels || []).includes(modelId);
    els.homeEngineText.innerHTML = (hasUserGeminiKey() || getActiveProxyUrl() || state.hasServerGeminiKey)
      ? `Gemini 3.5 Flash-Lite Ready · Listens <strong>${state.settings.listenSec}s</strong>`
      : state.hasLocalWhisper
        ? `Local Whisper Ready (FREE · Offline) · Listens <strong>${state.settings.listenSec}s</strong>`
        : state.hasServerGeminiKey
          ? `Gemini Audio Ready (env) · Mic off until tap · Listens <strong>${state.settings.listenSec}s</strong>`
          : isNativeAndroidSpeechAvailable()
            ? `Native Android Speech Ready (FREE) · Listens <strong>${state.settings.listenSec}s</strong>`
            : state.browserWhisperReady
              ? `In-Browser Whisper Ready (FREE · Offline) · Listens <strong>${state.settings.listenSec}s</strong>`
              : (state.browserWhisperLoading && isCached)
                ? `Loading saved Whisper from device (no download)…`
                : state.browserWhisperLoading
                  ? `Saving offline Whisper (one-time setup)…`
                  : `Basic Browser Mic · Mic off until tap · Listens <strong>${state.settings.listenSec}s</strong>`;
  }
  if (els.btnHomeSetupGemini) {
    els.btnHomeSetupGemini.classList.toggle('hidden', hasEngine || isNativeAndroidSpeechAvailable() || state.browserWhisperLoading);
  }
  if (els.geminiKeyStatus && hasUserGeminiKey()) {
    els.geminiKeyStatus.textContent = '✓ Gemini 3.5 Flash-Lite audio matching is active (voice-in only, no TTS).';
  } else if (els.geminiKeyStatus && getActiveProxyUrl()) {
    els.geminiKeyStatus.textContent = '✓ Shared Gemini proxy active — key stays hidden server-side for all users.';
  } else if (els.geminiKeyStatus && state.hasLocalWhisper) {
    els.geminiKeyStatus.textContent = `✓ Local offline Whisper (${state.whisperModel || 'base'}) is active — 100% free, zero API key needed.`;
  } else if (els.geminiKeyStatus && state.browserWhisperReady) {
    els.geminiKeyStatus.textContent = `✓ In-browser offline Whisper (${state.settings.browserWhisperModel}) is ready & cached locally.`;
  } else if (els.geminiKeyStatus && state.hasServerGeminiKey) {
    els.geminiKeyStatus.textContent = '✓ Using GEMINI_API_KEY from server environment (key stays off the browser).';
  }
  updateBudgetMeterUI();
  if (els.homeWindowLabel) els.homeWindowLabel.textContent = `${state.settings.listenSec}s`;
  els.btnJapa.classList.toggle('hidden', !state.settings.showJapaCounter);
  if (els.darshanChrome) {
    els.darshanChrome.classList.toggle('has-japa', Boolean(state.settings.showJapaCounter));
  }
  document.querySelectorAll('.lang-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.lang === state.settings.lang);
  });
  const setLangEl = el('set-lang');
  if (setLangEl) setLangEl.value = state.settings.lang;
  if (els.gestureHint) els.gestureHint.textContent = '';
}

function getUiLang() {
  return normalizeUiLang(state.settings?.uiLang);
}

function tr(key, vars = null) {
  return t(getUiLang(), key, vars);
}

function applyUiLanguage() {
  const code = getUiLang();
  document.documentElement.lang = code;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const k = node.getAttribute('data-i18n');
    if (k) node.textContent = tr(k);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const k = node.getAttribute('data-i18n-placeholder');
    if (k) node.setAttribute('placeholder', tr(k));
  });
  document.querySelectorAll('.ui-lang-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.uiLang === code);
  });
  const brandSub = el('home-brand-sub');
  if (brandSub) brandSub.textContent = tr('brandSub');
  const updTxt = el('update-status-text');
  if (updTxt) updTxt.textContent = tr('currentVersion', { v: APP_VERSION_LABEL });
  const liveTx = el('live-transcript');
  if (liveTx && !state.transcript) liveTx.textContent = tr('listenPlaceholder');
  updateJapaCounterUI(false);
  updateHome24hPill();
  if (!els.sheetDashboard?.classList.contains('hidden')) {
    renderSadhanaDashboard();
  }
  if (state.allDeities?.length) {
    renderQuickChips();
    renderRepoTabs();
  }
  refreshObMicButton();
  refreshSpeechTierPickers();
}

function setUiLanguage(nextLang) {
  const code = normalizeUiLang(nextLang);
  state.settings.uiLang = code;
  state.prayerLang = code === 'hi' ? 'native' : 'en';
  saveSettings();
  applyUiLanguage();
  if (!els.prayerSheath?.classList.contains('hidden')) {
    renderPrayerSheathContent();
  }
}

function showToast(msg, ms = 2400) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.add('hidden'), ms);
}

function resetViewportAfterKeyboard() {
  try {
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  } catch {}
}

function switchView(name) {
  resetViewportAfterKeyboard();
  state.view = name;
  els.app.dataset.view = name;
  Object.entries(els.views).forEach(([k, node]) => node.classList.toggle('active', k === name));
  setTimeout(resetViewportAfterKeyboard, 120);
  setTimeout(resetViewportAfterKeyboard, 350);
  if (name === 'darshan') {
    requestWakeLock();
  } else {
    releaseWakeLock();
  }
}

/* ============================================================================
   WAKE LOCK & SOFT TEMPLE CHIME
   ============================================================================ */
async function requestWakeLock() {
  if (!state.settings.wakeLockEnabled || !('wakeLock' in navigator)) return;
  try {
    state.wakeLock = await navigator.wakeLock.request('screen');
  } catch {
    // non-fatal
  }
}

function releaseWakeLock() {
  if (state.wakeLock) {
    state.wakeLock.release().catch(() => {});
    state.wakeLock = null;
  }
}

function playTempleChime() {
  if (!state.settings.chimeEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    const freqs = [528, 1056, 1584];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.14 : 0.045 / idx, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4 - idx * 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.6);
    });
    setTimeout(() => ctx.close().catch(() => {}), 3000);
  } catch {
    // ignore autoplay restriction
  }
}

/* ============================================================================
   REPOSITORY LOADING
   ============================================================================ */
async function reloadRepository() {
  const [customImgs, customDeities] = await Promise.all([
    getAllCustomImages(),
    getAllCustomDeities()
  ]);

  state.customImagesByDeity = {};
  for (const img of customImgs) {
    if (!state.customImagesByDeity[img.deityId]) state.customImagesByDeity[img.deityId] = [];
    state.customImagesByDeity[img.deityId].push(img);
  }

  const cachedManifest = readCachedGalleryManifest();
  const cachedOverrides = readCachedCatalogOverrides();
  state.remoteManifest = cachedManifest;
  state.catalogOverrides = cachedOverrides;

  state.allDeities = [...BUILTIN_DEITIES.map((d) => ({ ...d, images: [...(d.images || [])] })), ...customDeities];
  if (cachedManifest) {
    mergeRemoteGalleryIntoDeities(state.allDeities, cachedManifest, cachedOverrides?.deletedImageSrcs);
  }
  if (cachedOverrides) {
    state.allDeities = applyCatalogOverridesToDeities(state.allDeities, cachedOverrides, cachedManifest);
  }
  renderQuickChips();
  renderRepoTabs();
  renderRepoList();
}

async function syncRemoteGalleryInBackground() {
  const [manifest, overrides] = await Promise.all([
    fetchRemoteGalleryManifest(),
    fetchRemoteCatalogOverrides()
  ]);
  if (!manifest && !overrides) return;
  state.remoteManifest = manifest || state.remoteManifest;
  state.catalogOverrides = overrides || state.catalogOverrides;

  const [customDeities] = await Promise.all([getAllCustomDeities()]);
  let rebuilt = [...BUILTIN_DEITIES.map((d) => ({ ...d, images: [...(d.images || [])] })), ...customDeities];
  let added = 0;
  if (state.remoteManifest) {
    added = mergeRemoteGalleryIntoDeities(rebuilt, state.remoteManifest, state.catalogOverrides?.deletedImageSrcs);
  }
  if (state.catalogOverrides) {
    rebuilt = applyCatalogOverridesToDeities(rebuilt, state.catalogOverrides, state.remoteManifest);
  }
  state.allDeities = rebuilt;
  renderQuickChips();
  renderRepoTabs();
  renderRepoList();
  updateRepoSubtitle();
  trackEvent('remote_catalog_synced', {
    severity: 'info',
    meta: {
      addedImages: added,
      addedDeities: state.catalogOverrides?.addedDeities?.length || 0,
      deletedDeities: state.catalogOverrides?.deletedDeityIds?.length || 0
    }
  });
}

function getPreviewThumb(deity) {
  const custom = state.customImagesByDeity[deity.id];
  if (custom && custom.length) return custom[0].src;
  if (deity.images && deity.images.length) return deity.images[0].src;
  return generateSacredYantraDataUri(deity, 0);
}

/* ============================================================================
   RECENT DARSHAN & BUDGET TELEMETRY (<= US$20/MONTH GUARDRAIL)
   ============================================================================ */
function loadRecentIds() {
  try {
    const arr = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(arr) ? arr.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function recordRecentDeity(deityId) {
  if (!deityId) return;
  try {
    const next = [deityId, ...loadRecentIds().filter((id) => id !== deityId)].slice(0, 5);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    renderQuickChips();
  } catch {
    // ignore storage errors
  }
}

function currentMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function loadTelemetry() {
  const month = currentMonthKey();
  try {
    const raw = JSON.parse(localStorage.getItem(TELEMETRY_KEY) || 'null');
    if (raw && raw.month === month) return raw;
  } catch {
    // ignore
  }
  return { month, calls: 0, estimatedCostUsd: 0, lastModel: null, lastCacheHit: false, auditLog: [] };
}

function saveTelemetry(t) {
  try {
    localStorage.setItem(TELEMETRY_KEY, JSON.stringify(t));
  } catch {
    // ignore
  }
  window.__MANTRA_TELEMETRY__ = t;
  updateBudgetMeterUI(t);
}

function recordAiCallTelemetry({ model, usageMetadata = null, cached = false, transcript = '', matchedId = null, mappedFromAlias = false }) {
  const t = loadTelemetry();
  // Conservative Gemini 3.5 Flash-Lite cost estimate (falls back cleanly when usageMetadata absent)
  let callCost = 0.0008;
  if (usageMetadata) {
    const inTok = Number(usageMetadata.promptTokenCount || 0);
    const cachedTok = Number(usageMetadata.cachedContentTokenCount || 0);
    const outTok = Number(usageMetadata.candidatesTokenCount || 0);
    const uncachedIn = Math.max(0, inTok - cachedTok);
    callCost = (uncachedIn * 0.15 + cachedTok * 0.03 + outTok * 0.40) / 1_000_000;
  }
  t.calls += 1;
  t.estimatedCostUsd = Number((t.estimatedCostUsd + Math.max(0.0001, callCost)).toFixed(6));
  t.lastModel = model;
  t.lastCacheHit = Boolean(cached);
  if (state.settings.twoStepTranscriptAudit || transcript) {
    t.auditLog = [
      { ts: new Date().toISOString(), model, matchedId, mappedFromAlias: Boolean(mappedFromAlias), transcript: String(transcript || '').slice(0, 140), costUsd: callCost },
      ...(t.auditLog || [])
    ].slice(0, 30);
  }
  saveTelemetry(t);
}

function isWithinMonthlyBudget() {
  const cap = Math.max(1, Math.min(20, Number(state.settings.monthlyBudgetUsd) || 20));
  return loadTelemetry().estimatedCostUsd < cap;
}

/* ============================================================================
   PERMANENT LIFETIME JAPA (108) CLICK TELEMETRY (SILENT, SURVIVES UPDATES)
   Mirrored across localStorage + IndexedDB + native Android SharedPreferences.
   Never reset by deity switches, cache clears, or app updates.
   ============================================================================ */
let lifetimeJapaLedger = createEmptyLedger();
let japaPersistTimer = null;

function exposeJapaTelemetrySnapshot() {
  try {
    const clone = JSON.parse(JSON.stringify(lifetimeJapaLedger));
    window.__MANTRA_JAPA_TELEMETRY__ = clone;
    window.getMantraJapaTelemetry = () => JSON.parse(JSON.stringify(lifetimeJapaLedger));
    window.getMantraJapaSummary = () => summarizeLedger(lifetimeJapaLedger);
  } catch {
    // ignore
  }
}

function readJapaLedgerFromLocalStorage() {
  try {
    return normalizeLedger(localStorage.getItem(JAPA_LIFETIME_KEY));
  } catch {
    return createEmptyLedger();
  }
}

function writeJapaLedgerToLocalStorage(ledger) {
  try {
    localStorage.setItem(JAPA_LIFETIME_KEY, JSON.stringify(ledger));
  } catch {
    // ignore
  }
}

async function readJapaLedgerFromNative() {
  try {
    const plugin = window.Capacitor?.isNativePlatform?.() ? window.Capacitor?.Plugins?.MantraSpeech : null;
    if (!plugin?.getLifetimeJapaLedger) return null;
    const res = await plugin.getLifetimeJapaLedger();
    return res?.raw ? normalizeLedger(res.raw) : null;
  } catch {
    return null;
  }
}

async function writeJapaLedgerToNative(ledger) {
  try {
    const plugin = window.Capacitor?.isNativePlatform?.() ? window.Capacitor?.Plugins?.MantraSpeech : null;
    if (!plugin?.saveLifetimeJapaLedger) return;
    await plugin.saveLifetimeJapaLedger({ raw: JSON.stringify(ledger) });
  } catch {
    // ignore
  }
}

async function flushLifetimeJapaLedger() {
  if (japaPersistTimer) {
    clearTimeout(japaPersistTimer);
    japaPersistTimer = null;
  }
  const snapshot = lifetimeJapaLedger;
  writeJapaLedgerToLocalStorage(snapshot);
  await Promise.all([
    saveLifetimeJapaLedgerToIDB(snapshot),
    writeJapaLedgerToNative(snapshot)
  ]);
}

function scheduleLifetimeJapaPersist() {
  if (japaPersistTimer) return;
  japaPersistTimer = setTimeout(() => {
    japaPersistTimer = null;
    flushLifetimeJapaLedger();
  }, 250);
}

async function hydrateLifetimeJapaLedger() {
  const fromLS = readJapaLedgerFromLocalStorage();
  const [fromIDB, fromNative] = await Promise.all([
    getLifetimeJapaLedgerFromIDB(),
    readJapaLedgerFromNative()
  ]);
  lifetimeJapaLedger = mergeLedgers(fromLS, fromIDB, fromNative, lifetimeJapaLedger);
  exposeJapaTelemetrySnapshot();
  // Re-sync all available layers so a wiped layer immediately self-heals
  updateHome24hPill();
  await flushLifetimeJapaLedger();
}

function recordLifetimeDarshan(deityId) {
  lifetimeJapaLedger = recordDeityDarshan(lifetimeJapaLedger, deityId, APP_VERSION_LABEL);
  writeJapaLedgerToLocalStorage(lifetimeJapaLedger);
  exposeJapaTelemetrySnapshot();
  updateHome24hPill();
  scheduleLifetimeJapaPersist();
}

function updateHome24hPill() {
  if (!els.home24hSummary) return;
  const dash = getDashboardData(lifetimeJapaLedger);
  const isHi = getUiLang() === 'hi';
  if (dash.last24h.darshans > 0 || dash.last24h.clicks > 0) {
    const d = dash.last24h.darshans;
    const c = dash.last24h.clicks;
    if (isHi) {
      els.home24hSummary.textContent = `आज · ${d} दर्शन · ${c} जप`;
    } else {
      els.home24hSummary.textContent = `Today · ${d} ${d === 1 ? 'darshan' : 'darshans'} · ${c} ${c === 1 ? 'chant' : 'chants'}`;
    }
  } else if (dash.totalClicks > 0 || dash.totalDarshans > 0) {
    const c = dash.totalClicks;
    const m = dash.totalMalas;
    if (isHi) {
      els.home24hSummary.textContent = `मेरी साधना · ${c} जप · ${m} माला`;
    } else {
      els.home24hSummary.textContent = `My Journey · ${c} ${c === 1 ? 'chant' : 'chants'} · ${m} ${m === 1 ? 'mala' : 'malas'}`;
    }
  } else {
    els.home24hSummary.textContent = tr('homeJourneyEmpty');
  }
}

function formatDashDate(dateKey) {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const y = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const yesterday = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  if (dateKey === today) return tr('dashToday');
  if (dateKey === yesterday) return tr('dashYesterday');
  try {
    const [yr, mo, da] = dateKey.split('-').map(Number);
    return new Date(yr, mo - 1, da).toLocaleDateString(getUiLang() === 'hi' ? 'hi-IN' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return dateKey;
  }
}

function renderSadhanaDashboard() {
  const dash = getDashboardData(lifetimeJapaLedger);
  if (els.dashTotalClicks) els.dashTotalClicks.textContent = String(dash.totalClicks);
  if (els.dashTotalMalas) els.dashTotalMalas.textContent = String(dash.totalMalas);
  if (els.dashTotalDarshans) els.dashTotalDarshans.textContent = String(dash.totalDarshans);
  if (els.dash24hSub) els.dash24hSub.textContent = tr('dashSavedNote');
  if (!els.dashList) return;

  if (!dash.byDeity.length) {
    els.dashList.innerHTML = `<div class="dash-empty">${escapeHtml(tr('dashEmpty'))}</div>`;
    return;
  }
  const maxVal = Math.max(1, ...dash.byDeity.map((r) => r.clicks || r.darshans));
  els.dashList.innerHTML = dash.byDeity.map((row) => {
    const deity = state.allDeities.find((d) => d.id === row.deityId);
    const name = deity ? deity.name : row.deityId;
    const thumb = deity ? getPreviewThumb(deity) : '';
    const pct = Math.min(100, Math.round(((row.clicks || row.darshans) / maxVal) * 100));
    const malaLabel = `${row.malas} ${row.malas === 1 ? tr('malaSingle') : tr('malaPlural')}`;
    const isHi = getUiLang() === 'hi';
    const darshanLabel = isHi ? `${row.darshans} दर्शन` : `${row.darshans} ${row.darshans === 1 ? 'darshan' : 'darshans'}`;
    const chantUnit = isHi ? 'जप' : (row.clicks === 1 ? 'chant' : 'chants');
    return `
      <div class="dash-row" data-dash-open="${escapeHtml(row.deityId)}">
        ${thumb ? `<img class="dash-row-thumb" src="${thumb}" alt="" loading="lazy" />` : ''}
        <div class="dash-row-main">
          <div class="dash-row-title">${escapeHtml(name)}</div>
          <div class="dash-row-sub">${escapeHtml(darshanLabel)} · ${escapeHtml(malaLabel)}</div>
          <div class="dash-row-bar"><div class="dash-row-bar-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="dash-row-right">
          <div class="dash-row-count">${row.clicks}</div>
          <div class="dash-row-mala">${escapeHtml(chantUnit)}</div>
        </div>
      </div>
    `;
  }).join('');

  els.dashList.querySelectorAll('[data-dash-open]').forEach((row) => {
    row.addEventListener('click', () => {
      const deity = state.allDeities.find((d) => d.id === row.dataset.dashOpen);
      if (deity) {
        closeSheet(els.sheetDashboard);
        openDarshan(deity, null);
      }
    });
  });
}

function recordLifetimeJapaClick(deityId, sessionCtx) {
  lifetimeJapaLedger = incrementDeityClick(
    lifetimeJapaLedger,
    deityId,
    APP_VERSION_LABEL,
    new Date().toISOString(),
    sessionCtx
  );
  // Sync localStorage immediately so rapid taps are never lost
  writeJapaLedgerToLocalStorage(lifetimeJapaLedger);
  exposeJapaTelemetrySnapshot();
  // Coalesce IndexedDB + native SharedPreferences writes
  updateHome24hPill();
  scheduleLifetimeJapaPersist();
}

function updateJapaCounterUI(animateCelebrate = false) {
  const { countInMala, completedMalas, pct } = getDisplayMalaProgress(state.japaCount);
  els.japaNum.textContent = String(countInMala);
  if (els.btnJapa) {
    els.btnJapa.style.setProperty('--mala-pct', `${pct}%`);
    els.btnJapa.setAttribute(
      'aria-label',
      completedMalas > 0
        ? `Japa counter: ${countInMala} of 108, ${completedMalas} mala${completedMalas === 1 ? '' : 's'} completed`
        : `Japa counter: ${countInMala} of 108`
    );
    if (animateCelebrate) {
      els.btnJapa.classList.remove('mala-celebrate');
      void els.btnJapa.offsetWidth;
      els.btnJapa.classList.add('mala-celebrate');
    }
  }
  if (els.japaMalaBadge) {
    if (completedMalas > 0) {
      const unit = completedMalas === 1 ? tr('malaSingle') : tr('malaPlural');
      els.japaMalaBadge.textContent = `${completedMalas} ${unit}`;
      els.japaMalaBadge.classList.remove('hidden');
    } else {
      els.japaMalaBadge.textContent = '';
      els.japaMalaBadge.classList.add('hidden');
    }
  }
}

function updateBudgetMeterUI(t = loadTelemetry()) {
  const cap = Math.max(1, Math.min(20, Number(state.settings.monthlyBudgetUsd) || 20));
  const lbl = el('ai-budget-label');
  const fill = el('ai-budget-fill');
  if (lbl) lbl.textContent = `This month: $${t.estimatedCostUsd.toFixed(3)} / $${cap.toFixed(2)} · ${t.calls} voice call${t.calls === 1 ? '' : 's'}${t.lastCacheHit ? ' · cached' : ''}`;
  if (fill) fill.style.width = `${Math.min(100, (t.estimatedCostUsd / cap) * 100).toFixed(1)}%`;
}

function getVisibleDeities(includeRecitations = true) {
  return state.allDeities.filter((d) => {
    if (d.advanced && !state.settings.showAdvancedTraditions) return false;
    if (!includeRecitations && d.isRecitation) return false;
    return true;
  });
}

function updateRepoSubtitle() {
  const repoSub = el('repo-dynamic-sub') || document.querySelector('#sheet-repo .sheet-sub');
  if (!repoSub) return;
  const visible = getVisibleDeities(true);
  const visibleIds = new Set(visible.map((d) => d.id));
  const mantraCount = visible.reduce((sum, d) => sum + (getMantrasForDeity(d.id).length || 1), 0);
  const hiddenAdv = state.allDeities.filter((d) => d.advanced && !state.settings.showAdvancedTraditions).length;
  const advNote = hiddenAdv > 0 ? ` · ${hiddenAdv} advanced hidden` : '';
  repoSub.textContent = `${visible.length} entries · ${mantraCount} mantras & prayers${advNote}`;
}

function renderQuickChips() {
  const renderChip = (d) => {
    const thumb = getPreviewThumb(d);
    const shortName = d.id === 'brihaspati'
      ? 'Guru'
      : d.id === 'waheguru'
        ? 'Waheguru'
        : d.id === 'guru_nanak'
          ? 'Guru Nanak'
          : d.id === 'ramakrishna'
            ? 'Ramakrishna'
            : d.id === 'neem_karoli_baba'
              ? 'Neem Karoli'
              : d.id === 'sri_m'
                ? 'Sri M'
                : d.id === 'green_tara'
                  ? 'Green Tara'
                  : d.name.replace(/\s*\(.*?\)/, '').replace(/^(Lord|Goddess|Dev|Shri|Sri|Sant|Swami|Paramahansa)\s+/i, '').replace(/\s+Dev$/, '');
    const count = (d.images?.length || 0) + (state.customImagesByDeity[d.id]?.length || 0);
    const artTitle = count > 0 ? `${count} painting${count > 1 ? 's' : ''}` : (d.isNonIdol ? 'Sacred symbol' : 'Sacred yantra');
    return `<button class="quick-chip quick-chip-photo" data-deity-id="${d.id}" title="${escapeHtml(d.name)} (${artTitle})">
      <img src="${thumb}" alt="" class="chip-thumb" />
      <span>${escapeHtml(shortName)}</span>
    </button>`;
  };

  // Max 8 crisp chips on Home: user's recent picks first, topped up from balanced starter defaults
  const starterOrder = ['hanuman', 'shiva', 'ganesha', 'krishna', 'durga', 'surya', 'kaal_bhairav', 'waheguru'];
  const pickedIds = [];
  for (const id of [...loadRecentIds(), ...starterOrder]) {
    if (pickedIds.length >= 8) break;
    if (!pickedIds.includes(id) && state.allDeities.some((d) => d.id === id)) {
      pickedIds.push(id);
    }
  }
  const items = pickedIds.map((id) => state.allDeities.find((d) => d.id === id)).filter(Boolean);

  els.quickChips.innerHTML = `
    <div class="quick-group">
      <div class="quick-group-row">
        ${items.map(renderChip).join('')}
        <button type="button" class="quick-chip quick-chip-more" id="btn-quick-browse-all">${escapeHtml(tr('viewAll', { n: getVisibleDeities(true).length }))}</button>
      </div>
    </div>
  `;

  els.quickChips.querySelectorAll('.quick-chip[data-deity-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const deity = state.allDeities.find((d) => d.id === btn.dataset.deityId);
      if (deity) openDarshan(deity, null);
    });
  });
  const moreBtn = el('btn-quick-browse-all');
  if (moreBtn) moreBtn.addEventListener('click', () => openSheet(els.sheetRepo));
}

function renderRepoTabs() {
  const visible = getVisibleDeities(true);
  const counts = {
    all: visible.length,
    hindu: visible.filter((d) => d.category === 'hindu').length,
    navagraha: visible.filter((d) => d.category === 'navagraha').length,
    saints: visible.filter((d) => d.category === 'saints').length,
    sikh: visible.filter((d) => d.category === 'sikh').length,
    buddhist: visible.filter((d) => d.category === 'buddhist').length
  };

  const catLabelMap = {
    all: tr('catAll'),
    hindu: tr('catHindu'),
    navagraha: tr('catNavagraha'),
    saints: tr('catSaints'),
    sikh: tr('catSikh'),
    buddhist: tr('catBuddhist')
  };

  els.repoTabs.innerHTML = CATEGORIES.map(
    (c) =>
      `<button class="repo-tab ${state.repoCategory === c.id ? 'active' : ''}" data-cat="${c.id}">
        ${escapeHtml(catLabelMap[c.id] || c.label)} (${counts[c.id] || 0})
      </button>`
  ).join('');

  els.repoTabs.querySelectorAll('.repo-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.repoCategory = tab.dataset.cat;
      renderRepoTabs();
      renderRepoList();
    });
  });
  updateRepoSubtitle();
}

const RELIGION_GROUPS = [
  { id: 'hindu', label: 'Hinduism — Gods, Goddesses & Bhairav' },
  { id: 'navagraha', label: 'Navagraha — All 9 Planets (incl. Guru)' },
  { id: 'saints', label: 'Saints & Sages (Dhyana Core)' },
  { id: 'sikh', label: 'Sikh — Ek Onkar & Gurus' },
  { id: 'buddhist', label: 'Buddhist' }
];

function renderDeityCardHtml(d) {
  const localCount = (d.images?.length || 0) + (state.customImagesByDeity[d.id]?.length || 0);
  const mantraCount = getMantrasForDeity(d.id).length || 1;
  const artText = localCount > 0 ? `${localCount} painting${localCount > 1 ? 's' : ''}` : (d.isNonIdol ? 'Sacred symbol' : 'Sacred yantra');
  const countText = `${mantraCount} ${d.isRecitation ? 'recitation' : 'mantra'}${mantraCount > 1 ? 's' : ''} · ${artText}`;
  const fullTooltip = `${d.name} — ${d.tradition}\n${d.primaryMantra}`;
  const badges = [
    d.isRecitation ? '<span class="card-mini-badge">Recitation</span>' : '',
    d.category === 'saints' ? '<span class="card-mini-badge">Dhyana</span>' : '',
    d.advanced ? '<span class="card-mini-badge">Advanced</span>' : ''
  ].filter(Boolean).join('');
  return `
    <div class="deity-card">
      <img class="deity-thumb" src="${getPreviewThumb(d)}" alt="${escapeHtml(d.name)}" data-open="${d.id}" loading="lazy" />
      <div class="deity-card-body" data-open="${d.id}" title="${escapeHtml(fullTooltip)}">
        <div class="deity-card-name">${escapeHtml(d.name)}</div>
        <div class="deity-card-meta">${escapeHtml(d.tradition)} · ${countText}</div>
        <div class="deity-card-mantra">${escapeHtml(d.primaryMantra)}</div>
        ${badges ? `<div class="deity-badge-row">${badges}</div>` : ''}
      </div>
    </div>
  `;
}

function renderRepoList() {
  const q = els.repoSearch.value.trim();
  const qLow = q.toLowerCase();

  // Live mantra comprehension preview in search box (searches full catalog including recitations)
  if (q.length >= 3) {
    const match = matchMantraToDeity(q, state.allDeities);
    if (match) {
      els.repoMatchPreview.classList.remove('hidden');
      const mLabel = match.matchedMantra?.type ? ` · ${escapeHtml(match.matchedMantra.type)}` : '';
      const aliasTag = match.mapped_from_alias ? ' · Dhyana match' : '';
      els.repoMatchPreview.innerHTML = `<span>Match: <strong>${escapeHtml(match.deity.name)}</strong>${mLabel}${aliasTag} (${match.confidence}%)</span><span>Open →</span>`;
      els.repoMatchPreview.onclick = () => {
        closeSheet(els.sheetRepo);
        openDarshan(match.deity, match.confidence, match.matchedMantra);
      };
    } else {
      els.repoMatchPreview.classList.add('hidden');
    }
  } else {
    els.repoMatchPreview.classList.add('hidden');
  }

  const basePool = qLow ? state.allDeities : getVisibleDeities(true);
  const list = basePool.filter((d) => {
    if (state.repoCategory !== 'all' && d.category !== state.repoCategory) return false;
    if (!qLow) return true;
    return (
      d.name.toLowerCase().includes(qLow) ||
      d.primaryMantra.toLowerCase().includes(qLow) ||
      d.tradition.toLowerCase().includes(qLow) ||
      (d.sanskritName || '').toLowerCase().includes(qLow) ||
      (d.aliases || []).some((a) => a.toLowerCase().includes(qLow)) ||
      (d.intent_tags || []).some((t) => t.toLowerCase().includes(qLow)) ||
      (d.keywords || []).some((k) => k.word.toLowerCase().includes(qLow)) ||
      getMantrasForDeity(d.id).some((m) => (m.text || '').toLowerCase().includes(qLow) || (m.type || '').toLowerCase().includes(qLow))
    );
  });

  if (state.repoCategory === 'all') {
    const sectionsHtml = RELIGION_GROUPS.map((group) => {
      const items = list.filter((d) => d.category === group.id);
      if (!items.length) return '';
      return `
        <div class="repo-section-header">
          <span>${escapeHtml(group.label)}</span>
          <span class="repo-section-count">${items.length}</span>
        </div>
        ${items.map(renderDeityCardHtml).join('')}
      `;
    }).join('');
    const otherItems = list.filter((d) => !RELIGION_GROUPS.some((g) => g.id === d.category));
    const otherHtml = otherItems.length
      ? `<div class="repo-section-header"><span>Other / Custom</span><span class="repo-section-count">${otherItems.length}</span></div>${otherItems.map(renderDeityCardHtml).join('')}`
      : '';
    els.repoList.innerHTML = sectionsHtml + otherHtml || `<div class="setting-desc" style="padding:18px;text-align:center;">No matching deities or prayers found.</div>`;
  } else {
    els.repoList.innerHTML = list.map(renderDeityCardHtml).join('') || `<div class="setting-desc" style="padding:18px;text-align:center;">No matching deities or prayers found.</div>`;
  }

  els.repoList.querySelectorAll('[data-open]').forEach((node) => {
    node.addEventListener('click', () => {
      const deity = state.allDeities.find((d) => d.id === node.dataset.open);
      if (deity) {
        closeSheet(els.sheetRepo);
        openDarshan(deity, null);
      }
    });
  });
  els.repoList.querySelectorAll('[data-add-photo]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.uploadTargetDeityId = btn.dataset.addPhoto;
      els.inputAddPhoto.click();
    });
  });
}

/* ============================================================================
   PRIVACY-FIRST SHORT LISTENING WINDOW (STRICTLY NOT ALWAYS-ON)
   ============================================================================ */
async function startListeningSession() {
  if (state.settings.micEnabled === false) {
    const allowed = await ensureMicPermissionNow();
    if (!allowed) {
      showToast('Please allow Microphone access to begin chanting.', 3200);
      return;
    }
    state.settings.micEnabled = true;
    saveSettings();
    refreshObMicButton();
  }
  if (state.browserWhisperLoading && !isGeminiActive()) {
    showToast('Getting ready — please try again in a moment.', 3000);
    return;
  }

  stopSlideshow();
  clearInfoFadeTimer();
  closePrayerSheath();
  stopSacredDrone(true); // Silence gentle drone immediately before mic opens
  stopMicrophoneCompletely();

  state.transcript = '';
  state.accumulatedTranscripts = [];
  state.candidatePool = [];
  state.audioChunks = [];
  state.restartCount = 0;
  state.lastSpeechError = '';
  state.listenActive = true;

  const cloudFirst = isCloudGeminiAvailable();
  const usingGemini = isGeminiActive();
  const usingNativeSpeech = !cloudFirst && !hasUserGeminiKey() && !isAudioServerMode() && isNativeAndroidSpeechAvailable();
  const windowSec = Number(state.settings.listenSec) || 5;
  const circumference = 2 * Math.PI * 108;

  els.listenCountdown.textContent = String(windowSec);
  els.countdownArc.style.strokeDasharray = String(circumference);
  els.countdownArc.style.strokeDashoffset = '0';
  els.listenStatus.textContent = cloudFirst
    ? 'Listening to your chant…'
    : state.hasLocalWhisper
      ? 'Listening offline…'
      : usingNativeSpeech
        ? `Listening…`
        : state.browserWhisperReady
          ? 'Listening offline…'
          : `Listening…`;
  els.liveTranscript.textContent = cloudFirst
    ? 'Chant peacefully — the image will appear right after.'
    : (state.hasLocalWhisper || state.browserWhisperReady)
      ? 'Chant peacefully — recognizing offline.'
      : 'Chant your mantra now…';
  els.listenFallbackBox.classList.add('hidden');
  if (els.btnListenEnableWhisper) els.btnListenEnableWhisper.classList.add('hidden');
  if (els.debugAudioPlayer) {
    els.debugAudioPlayer.classList.add('hidden');
    els.debugAudioPlayer.removeAttribute('src');
    if (state.lastDebugBlobUrl) {
      URL.revokeObjectURL(state.lastDebugBlobUrl);
      state.lastDebugBlobUrl = null;
    }
  }
  els.btnRetryListen.classList.add('hidden');
  if (els.btnRecognizeNow) els.btnRecognizeNow.classList.add('hidden');

  switchView('listening');
  if (navigator.vibrate) navigator.vibrate(20);

  state.listenStartedAt = performance.now();

  state.listenInterval = setInterval(() => {
    const elapsed = (performance.now() - state.listenStartedAt) / 1000;
    const remaining = Math.max(0, windowSec - elapsed);
    els.listenCountdown.textContent = String(Math.ceil(remaining));
    const offset = circumference * (elapsed / windowSec);
    els.countdownArc.style.strokeDashoffset = String(Math.min(circumference, offset));
  }, 100);

  state.listenTimer = setTimeout(() => {
    finishListeningWindow();
  }, windowSec * 1000);

  if (usingNativeSpeech) {
    startNativeAndroidListening(windowSec);
  } else if (usingGemini) {
    startGeminiClipRecording();
  } else {
    startSpeechRecognition();
  }
}

async function startNativeAndroidListening(windowSec) {
  const plugin = window.Capacitor?.Plugins?.MantraSpeech;
  if (!plugin) {
    startSpeechRecognition();
    return;
  }
  setSpeakingVisual(true);
  try {
    const res = await plugin.listenOnce({
      durationSec: windowSec,
      locale: state.settings.lang || 'hi-IN',
      preferOffline: true
    });
    if (!state.listenActive && state.view !== 'listening') return;
    stopMicrophoneCompletely();
    const raw = (res?.transcript || '').trim();
    const candidates = raw.split(/\s*·\s*/).filter(Boolean);
    state.transcript = candidates[0] || raw;
    if (state.transcript) els.liveTranscript.textContent = `“${state.transcript}”`;
    const match = matchBestCandidate(candidates.length ? candidates : [raw], state.allDeities);
    if (match) {
      openDarshan(match.deity, match.confidence, match.matchedMantra, match.transcript || state.transcript);
    } else {
      els.listenStatus.textContent = state.transcript ? 'Could not match chant confidently' : 'No chant heard — mic is now off';
      els.listenErrorMsg.textContent = state.transcript
        ? `Heard “${state.transcript}”. For best Sanskrit accuracy, paste your Gemini API key in Settings — or try again:`
        : 'Native Android speech did not catch the chant. Check mic permission, switch language, or add a Gemini key in Settings:';
      els.listenFallbackBox.classList.remove('hidden');
      els.btnRetryListen.classList.remove('hidden');
      if (els.btnRecognizeNow) els.btnRecognizeNow.classList.add('hidden');
    }
  } catch (err) {
    stopMicrophoneCompletely();
    els.listenStatus.textContent = 'Native speech unavailable';
    els.listenErrorMsg.textContent = `${err?.message || err}. Paste your Gemini API key in Settings for best accuracy, or type below:`;
    els.listenFallbackBox.classList.remove('hidden');
    els.btnRetryListen.classList.remove('hidden');
    if (els.btnRecognizeNow) els.btnRecognizeNow.classList.add('hidden');
  }
}

function setSpeakingVisual(active) {
  const wf = document.querySelector('.waveform');
  if (wf) wf.classList.toggle('speaking', !!active);
  els.audioHalo.style.transform = active ? 'scale(1.22)' : 'scale(1)';
}

/**
 * Gold-Standard Mode: Records ONE short 5–10s clip with MediaRecorder, drives a
 * live waveform from that exact stream, immediately stops all mic tracks, and
 * classifies that single clip with Gemini 3.5 Flash-Lite native audio understanding.
 */
async function ensureMicPermissionNow() {
  const plugin = window.Capacitor?.Plugins?.MantraSpeech;
  if (plugin?.requestMicPermission) {
    try {
      const res = await plugin.requestMicPermission();
      if (!res?.granted) return false;
    } catch {
      // continue to WebView check
    }
  }
  if (navigator.mediaDevices?.getUserMedia) {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      s.getTracks().forEach((t) => t.stop());
      return true;
    } catch {
      return Boolean(plugin?.listenOnce);
    }
  }
  return Boolean(plugin?.listenOnce);
}

async function refreshObMicButton() {
  if (!els.btnObMic || !els.obMicLabel) return;
  const appEnabled = state.settings.micEnabled !== false;
  let osGranted = false;
  const plugin = window.Capacitor?.Plugins?.MantraSpeech;
  if (plugin?.checkMicPermission) {
    try {
      const r = await plugin.checkMicPermission();
      osGranted = Boolean(r?.granted);
    } catch {}
  } else if (navigator.permissions?.query) {
    try {
      const st = await navigator.permissions.query({ name: 'microphone' });
      osGranted = st.state === 'granted';
    } catch {}
  }

  const isAllowed = appEnabled && osGranted;
  els.btnObMic.classList.toggle('granted', isAllowed);
  els.btnObMic.disabled = isAllowed;
  if (!appEnabled) {
    els.obMicLabel.textContent = tr('micDisabled');
    if (els.btnObMicToggle) {
      els.btnObMicToggle.textContent = tr('enable');
      els.btnObMicToggle.classList.remove('hidden');
    }
  } else if (isAllowed) {
    els.obMicLabel.textContent = tr('micAllowed');
    if (els.btnObMicToggle) {
      els.btnObMicToggle.textContent = tr('disable');
      els.btnObMicToggle.classList.remove('hidden');
    }
  } else {
    els.obMicLabel.textContent = tr('allowMic');
    if (els.btnObMicToggle) els.btnObMicToggle.classList.add('hidden');
  }
}

async function startGeminiClipRecording() {
  // Request Android runtime RECORD_AUDIO explicitly before opening WebView getUserMedia
  const plugin = window.Capacitor?.Plugins?.MantraSpeech;
  if (plugin?.requestMicPermission) {
    try {
      const perm = await plugin.requestMicPermission();
      if (!perm?.granted) {
        els.listenStatus.textContent = 'Microphone permission needed';
        els.listenErrorMsg.textContent = 'Please allow Microphone access in app Settings and try again.';
        els.listenFallbackBox.classList.remove('hidden');
        return;
      }
    } catch {
      // continue to getUserMedia / native fallback
    }
  }

  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    if (isNativeAndroidSpeechAvailable()) {
      startNativeAndroidListening(Number(state.settings.listenSec) || 7);
      return;
    }
    els.listenStatus.textContent = 'Audio recording unavailable — falling back';
    startSpeechRecognition();
    return;
  }

  try {
    // Prefer raw chanting audio, but fall back to plain { audio: true } if WebView rejects constraints
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: true,
          channelCount: 1
        }
      });
    } catch {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    }
    if (!state.listenActive || state.view !== 'listening') {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }

    state.mediaStream = stream;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      const ctx = new AudioContextClass();
      state.audioCtx = ctx;
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      src.connect(analyser);
      const bins = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        if (!state.listenActive || !state.mediaStream) return;
        analyser.getByteFrequencyData(bins);
        let avg = 0;
        for (let i = 0; i < bins.length; i++) avg += bins[i];
        avg = avg / bins.length / 255;
        els.audioHalo.style.transform = `scale(${1 + avg * 0.65})`;
        els.waveformBars.forEach((bar, i) => {
          const v = (bins[i * 2] || 0) / 255;
          bar.style.height = `${Math.max(8, Math.round(v * 40))}px`;
          bar.style.animation = 'none';
        });
        state.analyserRaf = requestAnimationFrame(tick);
      };
      tick();
    }

    const mimeCandidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
    const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    state.audioChunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) state.audioChunks.push(e.data);
    };
    // No timeslice => ONE continuous, unbroken audio buffer for the full duration
    recorder.start();
    state.mediaRecorder = recorder;
  } catch (err) {
    // Inside Android APK, seamlessly fall back to native SpeechRecognizer instead of dead-ending!
    if (isNativeAndroidSpeechAvailable() && state.listenActive && state.view === 'listening') {
      els.listenStatus.textContent = 'Using built-in phone mic…';
      startNativeAndroidListening(Number(state.settings.listenSec) || 7);
      return;
    }
    state.lastSpeechError = err?.name || 'mic-error';
    els.listenStatus.textContent = 'Microphone access failed';
    els.listenErrorMsg.textContent = `Could not access microphone (${state.lastSpeechError}). Tap Settings → Allow Microphone, or type a chant below:`;
    els.listenFallbackBox.classList.remove('hidden');
    stopMicrophoneCompletely();
  }
}

/* ============================================================================
   IN-BROWSER OFFLINE WHISPER (TRANSFORMERS.JS WEB WORKER)
   ============================================================================ */
function getEffectiveSpeechTier() {
  const saved = state.settings.speechTier;
  if (saved === 'small_multilingual') return 'small_multilingual';
  return 'balanced_hybrid';
}

function selectSpeechTier(tierId, triggerReload = false) {
  const nextTier = tierId === 'small_multilingual' ? 'small_multilingual' : 'balanced_hybrid';
  state.settings.speechTier = nextTier;
  state.settings.browserWhisperModel = modelIdForTier(nextTier);
  state.browserWhisperReady = false;
  saveSettings();
  refreshSpeechTierPickers();
  if (nextTier === 'small_multilingual' && state.tierMatrix?.tiers?.small_multilingual?.status === 'warning') {
    showToast(state.tierMatrix.tiers.small_multilingual.reason, 4200);
  }
  if (triggerReload && state.settings.browserWhisperEnabled) {
    initBrowserWhisper(true);
  }
}

async function refreshSpeechTierPickers() {
  const cloudAvailable = Boolean(hasUserGeminiKey() || getActiveProxyUrl() || state.hasServerGeminiKey);
  const caps = await detectSpeechCapabilities({ cloudAvailable });
  const matrix = evaluateSpeechTiers(caps);
  state.speechCaps = caps;
  state.tierMatrix = matrix;

  const activeTier = getEffectiveSpeechTier();
  const containers = [els.obTierPicker, els.setTierPicker].filter(Boolean);
  for (const container of containers) {
    container.innerHTML = PRIMARY_TIER_ORDER.map((id) => {
      const tier = matrix.tiers[id];
      const isSelected = activeTier === id;
      const badgeCls = tier.status === 'recommended' ? 'recommended' : tier.status === 'eligible' ? 'eligible' : 'warning';
      const localizedTitle = id === 'balanced_hybrid' ? tr('tierBalancedTitle') : tr('tierSmallTitle');
      const localizedBadge = id === 'balanced_hybrid'
        ? tr('tierBalancedBadge')
        : (tier.status === 'warning' ? tr('tierSmallBadgeWarn') : tr('tierSmallBadgeReady'));
      const localizedDesc = id === 'balanced_hybrid'
        ? tr('tierBalancedDesc')
        : (tier.status === 'warning' ? tr('tierSmallDescWarn') : tr('tierSmallDescReady'));
      return `
        <button type="button" class="tier-card ${isSelected ? 'selected' : ''} ${tier.status === 'warning' ? 'warning-tier' : ''}" data-tier="${tier.id}" role="radio" aria-checked="${isSelected}">
          <div class="tier-card-top">
            <span class="tier-card-title">${escapeHtml(localizedTitle)}</span>
            <span class="tier-badge ${badgeCls}">${escapeHtml(localizedBadge)}</span>
          </div>
          <div class="tier-card-sub">~${tier.approxSizeMB} MB</div>
          <div class="tier-card-reason">${escapeHtml(localizedDesc)}</div>
        </button>
      `;
    }).join('');
    container.querySelectorAll('.tier-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectSpeechTier(btn.dataset.tier, container === els.setTierPicker);
      });
    });
  }
}

function downgradeSmallTierToSafe(reason) {
  recordTierDowngrade('small_multilingual', reason);
  trackEvent('whisper_downgrade', { severity: 'warn', meta: { reason: String(reason || 'downgrade').slice(0, 120) } });
  if (state.browserWhisperWorker) {
    try { state.browserWhisperWorker.terminate(); } catch {}
    state.browserWhisperWorker = null;
  }
  state.browserWhisperLoading = false;
  state.browserWhisperReady = false;
  const fallbackTier = getSafeFallbackTier(Boolean(hasUserGeminiKey() || getActiveProxyUrl() || state.hasServerGeminiKey));
  state.settings.speechTier = fallbackTier;
  state.settings.browserWhisperModel = modelIdForTier(fallbackTier);
  saveSettings();
  const t = loadTelemetry();
  t.auditLog = [
    { ts: new Date().toISOString(), model: 'whisper-downgrade', matchedId: null, mappedFromAlias: false, transcript: `small->${fallbackTier}: ${reason}`, costUsd: 0 },
    ...(t.auditLog || [])
  ].slice(0, 30);
  saveTelemetry(t);
  if (els.browserWhisperProgress) els.browserWhisperProgress.classList.add('hidden');
  if (els.btnObDownload) {
    els.btnObDownload.disabled = false;
    els.btnObDownload.textContent = 'Continue with Base Multilingual';
  }
  refreshSpeechTierPickers();
  showToast(`Switched to ${fallbackTier === 'balanced_hybrid' ? 'Best Accuracy' : 'Works Offline'} for smoother listening on this phone.`, 4500);
  applySettingsToUI();
}

function initBrowserWhisper(force = false) {
  if (state.hasLocalWhisper) return;
  if (!force && !state.settings.browserWhisperEnabled) return;
  if (state.browserWhisperReady || state.browserWhisperLoading) return;
  if (typeof Worker === 'undefined') {
    showToast('Offline listening isn’t available here.');
    return;
  }

  state.browserWhisperLoading = true;
  state.settings.browserWhisperEnabled = true;

  let activeTier = getEffectiveSpeechTier();
  let modelId = modelIdForTier(activeTier);
  // Prevent loop-retrying a previously OOM'd/failed Small Multilingual model on next launch
  if (activeTier === 'small_multilingual' && state.tierMatrix?.tiers?.small_multilingual?.status === 'warning' && !force) {
    activeTier = getSafeFallbackTier(Boolean(hasUserGeminiKey() || getActiveProxyUrl() || state.hasServerGeminiKey));
    modelId = modelIdForTier(activeTier);
    state.settings.speechTier = activeTier;
  }
  state.settings.browserWhisperModel = modelId;
  saveSettings();
  const alreadyCached = (state.settings.browserWhisperCachedModels || []).includes(modelId);

  // Terminate any prior worker so two Whisper models never sit in RAM together
  if (state.browserWhisperWorker) {
    try { state.browserWhisperWorker.terminate(); } catch {}
    state.browserWhisperWorker = null;
  }

  // Ask browser for persistent storage so cached Whisper weights are never evicted
  if (navigator.storage?.persist) {
    navigator.storage.persist().catch(() => {});
  }

  const initialMsg = alreadyCached
    ? tr('settingUp')
    : tr('settingUp');

  if (els.browserWhisperProgress) els.browserWhisperProgress.classList.remove('hidden');
  if (els.browserWhisperLabel) els.browserWhisperLabel.textContent = initialMsg;
  if (els.browserWhisperFill) els.browserWhisperFill.style.width = alreadyCached ? '45%' : '8%';
  if (els.obProgress) els.obProgress.classList.remove('hidden');
  if (els.obProgressLabel) els.obProgressLabel.textContent = initialMsg;
  if (els.obProgressFill) els.obProgressFill.style.width = alreadyCached ? '45%' : '8%';

  try {
    const worker = new Worker('./browser-whisper-worker.js?v=55', { type: 'module' });
    state.browserWhisperWorker = worker;

    worker.addEventListener('message', (event) => {
      const msg = event.data || {};
      if (msg.type === 'status' && msg.message) {
        const localized = tr('settingUp');
        if (els.browserWhisperLabel) els.browserWhisperLabel.textContent = localized;
        if (els.obProgressLabel) els.obProgressLabel.textContent = localized;
      } else if (msg.type === 'progress') {
        const pct = typeof msg.progress === 'number' ? msg.progress : null;
        if (pct !== null) {
          const w = `${Math.max(8, pct)}%`;
          const lbl = `${tr('settingUp')} ${pct}%`;
          if (els.browserWhisperFill) els.browserWhisperFill.style.width = w;
          if (els.browserWhisperLabel) els.browserWhisperLabel.textContent = lbl;
          if (els.obProgressFill) els.obProgressFill.style.width = w;
          if (els.obProgressLabel) els.obProgressLabel.textContent = lbl;
        }
      } else if (msg.type === 'ready') {
        state.browserWhisperLoading = false;
        state.browserWhisperReady = true;
        const cachedList = new Set(state.settings.browserWhisperCachedModels || []);
        if (msg.model) cachedList.add(msg.model);
        state.settings.browserWhisperCachedModels = Array.from(cachedList);
        saveSettings();
        if (els.browserWhisperFill) els.browserWhisperFill.style.width = '100%';
        if (els.obProgressFill) els.obProgressFill.style.width = '100%';
        if (els.obProgressLabel) els.obProgressLabel.textContent = tr('readyOffline');
        trackEvent('whisper_load_ok', { severity: 'info', meta: { model: msg.model, fromCache: Boolean(msg.fromCache) } });
        setTimeout(() => {
          if (els.browserWhisperProgress) els.browserWhisperProgress.classList.add('hidden');
        }, 500);
        applySettingsToUI();
        if (!msg.fromCache) {
          showToast(tr('toastOfflineReady'));
        }
        if (state.view === 'onboarding') {
          try { localStorage.setItem(ONBOARDING_KEY, '1'); } catch {}
          setTimeout(() => switchView('home'), 450);
        }
      } else if (msg.type === 'error') {
        if (getEffectiveSpeechTier() === 'small_multilingual') {
          downgradeSmallTierToSafe(msg.error || 'Model load failed');
          return;
        }
        state.browserWhisperLoading = false;
        state.browserWhisperReady = false;
        if (els.browserWhisperProgress) els.browserWhisperProgress.classList.add('hidden');
        if (els.obProgressLabel) els.obProgressLabel.textContent = tr('setupFailed');
        if (els.btnObDownload) {
          els.btnObDownload.disabled = false;
          els.btnObDownload.textContent = tr('continueBtn');
        }
        showToast(tr('toastOfflineFailed'), 3200);
        trackEvent('whisper_load_error', { severity: 'error', meta: { error: String(msg.error || 'load failed').slice(0, 120) } });
        applySettingsToUI();
      } else if (msg.type === 'result' && msg.requestId) {
        const pending = state.browserWhisperPending[msg.requestId];
        if (pending) {
          delete state.browserWhisperPending[msg.requestId];
          if (msg.error) pending.reject(new Error(msg.error));
          else pending.resolve(msg);
        }
      }
    });

    worker.addEventListener('error', (err) => {
      if (getEffectiveSpeechTier() === 'small_multilingual') {
        downgradeSmallTierToSafe(err?.message || 'Worker crashed / OOM');
        return;
      }
      state.browserWhisperLoading = false;
      state.browserWhisperReady = false;
      if (els.browserWhisperProgress) els.browserWhisperProgress.classList.add('hidden');
      showToast(tr('toastOfflinePaused'), 3200);
      trackEvent('whisper_load_error', { severity: 'error', meta: { error: String(err?.message || 'worker error').slice(0, 120) } });
      applySettingsToUI();
    });

    worker.postMessage({ type: 'load', model: modelId });
  } catch (err) {
    if (getEffectiveSpeechTier() === 'small_multilingual') {
      downgradeSmallTierToSafe(err?.message || 'Init exception');
      return;
    }
    state.browserWhisperLoading = false;
    if (els.browserWhisperProgress) els.browserWhisperProgress.classList.add('hidden');
    showToast(tr('toastOfflineUnavailable'), 3200);
    applySettingsToUI();
  }
}

async function decodeBlobTo16kFloat32(blob) {
  const arrayBuf = await blob.arrayBuffer();
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioContextClass();
  try {
    const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
    const targetRate = 16000;
    const frameCount = Math.max(1, Math.ceil(decoded.duration * targetRate));
    const offline = new OfflineAudioContext(1, frameCount, targetRate);
    const source = offline.createBufferSource();
    source.buffer = decoded;
    source.connect(offline.destination);
    source.start(0);
    const resampled = await offline.startRendering();
    return resampled.getChannelData(0);
  } finally {
    ctx.close().catch(() => {});
  }
}

async function transcribeWithBrowserWhisper(blob) {
  if (!state.browserWhisperWorker || !state.browserWhisperReady) {
    throw new Error('In-browser Whisper is not ready yet');
  }
  const pcm16k = await decodeBlobTo16kFloat32(blob);
  const requestId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const isSmall = getEffectiveSpeechTier() === 'small_multilingual';
  const timeoutMs = isSmall ? 25000 : 45000;
  return await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      delete state.browserWhisperPending[requestId];
      if (isSmall) downgradeSmallTierToSafe(`Transcription timed out (${Math.round(timeoutMs / 1000)}s)`);
      reject(new Error(`In-browser Whisper timed out (${Math.round(timeoutMs / 1000)}s)`));
    }, timeoutMs);
    state.browserWhisperPending[requestId] = {
      resolve: (res) => { clearTimeout(timer); resolve(res); },
      reject: (err) => {
        clearTimeout(timer);
        if (isSmall && /oom|memory|abort|alloc/i.test(err?.message || '')) {
          downgradeSmallTierToSafe(err.message);
        }
        reject(err);
      }
    };
    state.browserWhisperWorker.postMessage(
      {
        type: 'transcribe',
        requestId,
        audio: pcm16k,
        model: state.settings.browserWhisperModel || 'Xenova/whisper-base.en'
      },
      [pcm16k.buffer]
    );
  });
}

/**
 * Client-side Voice Activity Detection (VAD) silence trimmer.
 * Scans 20ms windows at 16 kHz and trims leading/trailing dead air before
 * sending audio to Gemini so we don't waste tokens or upload silence.
 */
function encodePcm16kWav(samples) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, 16000, true);
  view.setUint32(28, 32000, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);
  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

async function trimSilenceForGemini(blob) {
  try {
    const pcm = await decodeBlobTo16kFloat32(blob);
    if (!pcm || pcm.length < 1600) return { blob, silent: true };
    const win = 320; // 20ms at 16 kHz
    const thresh = 0.012;
    let first = -1;
    let last = -1;
    for (let i = 0; i + win <= pcm.length; i += win) {
      let sumSq = 0;
      for (let j = 0; j < win; j++) sumSq += pcm[i + j] * pcm[i + j];
      const rms = Math.sqrt(sumSq / win);
      if (rms >= thresh) {
        if (first < 0) first = i;
        last = i + win;
      }
    }
    if (first < 0) return { blob, silent: true };
    const pad = 3200; // 200ms lead/tail margin
    const start = Math.max(0, first - pad);
    const end = Math.min(pcm.length, last + pad);
    const trimmed = pcm.subarray(start, end);
    // Avoid inflating very short clips; use compact WAV only when we actually trimmed silence
    if (trimmed.length >= pcm.length * 0.92 && (blob.type || '').includes('webm')) {
      return { blob, silent: false };
    }
    return { blob: encodePcm16kWav(trimmed), silent: false };
  } catch {
    return { blob, silent: false };
  }
}

function buildGeminiSystemCatalog(includeAdvanced = false) {
  const pool = state.allDeities.filter((d) => !d.advanced || includeAdvanced);
  const catalog = pool
    .map((d) => {
      const mantras = getMantrasForDeity(d.id);
      const alts = (
        mantras.length
          ? mantras.map((m) => m.devanagari ? `${m.type}: ${m.text} [${m.devanagari}]` : `${m.type}: ${m.text}`)
          : [d.devanagariMantra ? `${d.primaryMantra} [${d.devanagariMantra}]` : d.primaryMantra]
      ).join(' ; ');
      const aliasPart = (d.aliases && d.aliases.length) ? ` | aliases: ${d.aliases.slice(0, 8).join(', ')}` : '';
      const intentPart = (d.intent_tags && d.intent_tags.length) ? ` | intent: ${d.intent_tags.slice(0, 6).join(', ')}` : '';
      return `${d.id}: ${d.name} (${d.sanskritName || ''}) | ${alts}${aliasPart}${intentPart}`;
    })
    .join('\n');

  return [
    'You are a voice-in devotional mantra & dhyana visualization matcher for Hindi, Sanskrit, Punjabi, Tibetan, and Hinglish.',
    'Do NOT output voice/TTS or long copyrighted quotes. Return ONLY valid JSON matching the response schema.',
    'Prioritize MEDITATION & VISUALIZATION: match ONLY from IDs present in the Catalog below (never invent IDs).',
    'Critical disambiguation rules (many mantras share short seed syllables):',
    '- "Om Rang Rahave Namah" / "Om Ram Rahave Namah" / "Om Bhram Bhreem Bhraoum/Bhraum Sah Rahave Namah" => rahu (NEVER rama!)',
    '- "Om Kem Ketve/Ketave Namah" / "Om Stram Streem Straum Sah Ketave Namah" => ketu',
    '- "Om Mam Mangalay/Mangalaya Namah" / "Om Kram Kreem Krom/Kraum" / "Om Ang Angarakaya Namah" => mangala (NEVER surya or kali!)',
    '- "Om Sam/Sham Shanicharaya/Shanishcharaya Namah" / "Om Pram Preem Praum" => shani (NEVER ganesha!)',
    '- "Om Chan Chandraye Namah" / "Om Som Somaya Namah" / "Om Shram Shreem Shraum" => chandra (NEVER lakshmi!)',
    '- "Om Hram Hreem Hraum" / "Om Ghrini Suryaya Namah" => surya',
    '- "Om Bram Breem Braum" / "Om Bum Budhaya Namah" => budha',
    '- "Om Gram Greem Graum" / "Om Brim Brihaspataye Namah" => brihaspati',
    '- "Om Dram Dreem Draum" / "Om Shum Shukraya Namah" => shukra',
    '- "Om Ham/Han Hanumate Namah" / "Om Shri Hanumate Namah" / "Sundarkand" / "Shri Guru Charan Saroj Raj" => hanuman (NEVER parvati or brihaspati!)',
    '- "Om Namo Bhagavate Vasudevaya" / "Shriman Narayan Narayan Hari Hari" / "Om Jai Jagdish Hare" => vishnu',
    '- "Om Bhur Bhuvah Svah Tat Savitur Varenyam" (Gayatri Mahamantra) => surya',
    '- "Jaidev Jaidev Jai Mangal Murti" / "Sukh Karta Dukh Harta" => ganesha',
    '- "Namamisha Mishana Nirvana Rupam" / "Om Tryambakam Yajamahe" / "Om Jai Shiv Omkara" => shiva',
    '- "Ik Onkar Satnam" / "Waheguru" => waheguru; "Dhan Guru Nanak" => guru_nanak; "Deh Shiva Bar Mohe Ehai" => guru_gobind_singh',
    '- "Om Bhairavaya Namah" / "Om Kaal Bhairavaya Namah" => kaal_bhairav; "Batukaya" => batuk_bhairav; "Swarna Akarshana" => swarna_bhairav',
    '- Regional saints not listed map to the closest archetype (devotion/service -> neem_karoli_baba or sai_baba; Advaita -> ramana_maharshi or adi_shankaracharya) with "mapped_from_alias": true.',
    '- Keep visualization_cue calm, reverent, Hindi Devanagari, under 20 words.',
    '- If silence or unrelated speech, set matched_id and deityId to null.',
    '',
    'CATALOG:',
    catalog
  ].join('\n');
}

const GEMINI_RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    transcript: { type: 'STRING' },
    matched_id: { type: 'STRING', nullable: true },
    deityId: { type: 'STRING', nullable: true },
    matched_name: { type: 'STRING' },
    mapped_from_alias: { type: 'BOOLEAN' },
    visualization_cue: { type: 'STRING' },
    breath_or_mantra: { type: 'STRING' },
    confidence: { type: 'NUMBER' }
  },
  required: ['transcript', 'mapped_from_alias', 'visualization_cue', 'breath_or_mantra', 'confidence']
};

function simpleHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

async function getOrCreateGeminiCatalogCache(apiKey, model, systemText) {
  // Context caching only makes sense when catalog is substantial
  if (systemText.length < 3200) return null;
  const hash = simpleHash(`${model}:${systemText}`);
  try {
    const saved = JSON.parse(localStorage.getItem(GEMINI_CACHE_KEY) || 'null');
    if (saved && saved.hash === hash && saved.name && saved.expiresAt > Date.now() + 60_000) {
      return saved.name;
    }
  } catch {
    // ignore
  }
  try {
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/cachedContents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        model: `models/${model}`,
        displayName: 'mantra-darshan-catalog',
        systemInstruction: { parts: [{ text: systemText }] },
        ttl: '3600s'
      })
    });
    if (!res.ok) return null; // gracefully skip when below minimum cache token limit
    const data = await res.json();
    if (data?.name) {
      localStorage.setItem(GEMINI_CACHE_KEY, JSON.stringify({
        hash,
        name: data.name,
        expiresAt: Date.now() + 55 * 60_000
      }));
      return data.name;
    }
  } catch {
    // ignore cache failure — inline systemInstruction fallback works seamlessly
  }
  return null;
}

async function callGeminiClient(apiKey, models, bodyPayload) {
  let lastError = null;
  for (const model of models) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify(bodyPayload(model))
      }
    );
    if (res.ok) {
      const data = await res.json();
      return {
        model,
        text: data?.candidates?.[0]?.content?.parts?.[0]?.text || '',
        usageMetadata: data?.usageMetadata || null
      };
    }
    const errText = await res.text().catch(() => '');
    lastError = new Error(`${model} HTTP ${res.status}: ${errText.slice(0, 120)}`);
    if (res.status === 401 || res.status === 403 || res.status === 400) break;
  }
  throw lastError || new Error('Gemini request failed');
}

async function classifyClipWithGemini(blob) {
  const apiKey = (state.settings.geminiApiKey || '').trim();
  const proxyUrl = getActiveProxyUrl();
  // Gemini FIRST for fast, accurate Sanskrit/Hindi/Punjabi/Hinglish recognition!
  // Whisper runs ONLY as automatic offline backup (when offline, over cap, or Gemini errors).
  const fallbackToLocalWhisper = async (reason) => {
    if (!state.browserWhisperReady) return null;
    try {
      const localRes = await transcribeWithBrowserWhisper(blob);
      const localText = collapseRepeatedPhrases(localRes.text || '');
      return {
        deityId: null,
        transcript: localText,
        confidence: 90,
        model: `${modelIdForTier(getEffectiveSpeechTier())} (fallback: ${reason})`,
        diag: localRes
      };
    } catch {
      return null;
    }
  };

  const canCloud = isCloudGeminiAvailable();
  if (!canCloud) {
    if (state.browserWhisperReady) {
      if ((apiKey || proxyUrl) && !isWithinMonthlyBudget()) {
        showToast('Using offline listening right now.', 2800);
      }
      const res = await fallbackToLocalWhisper(navigator.onLine === false ? 'offline' : 'budget-or-no-cloud');
      if (res) return res;
    }
    if ((apiKey || proxyUrl) && !isWithinMonthlyBudget()) {
      throw new Error('Monthly limit reached — try typing your chant below');
    }
  }

  // User's Gemini API key or shared proxy ALWAYS takes top priority over offline Whisper!
  if (!apiKey && !isAudioServerMode() && state.browserWhisperReady) {
    const res = await transcribeWithBrowserWhisper(blob);
    return {
      deityId: null,
      transcript: collapseRepeatedPhrases(res.text || ''),
      confidence: 92,
      model: state.settings.browserWhisperModel,
      diag: res
    };
  }
  const vad = (apiKey || proxyUrl) ? await trimSilenceForGemini(blob) : { blob, silent: false };
  if ((apiKey || proxyUrl) && vad.silent) {
    return { deityId: null, transcript: '', confidence: 0, model: 'vad-silence' };
  }
  const uploadBlob = vad.blob;
  const base64 = await blobToBase64(uploadBlob);
  const mimeType = (uploadBlob.type || 'audio/webm').split(';')[0];
  const systemText = buildGeminiSystemCatalog(Boolean(state.settings.showAdvancedTraditions));
  const userPrompt = 'Identify the best matching entry from the catalog for this short chant or dhyana voice note.';

  if (proxyUrl || isAudioServerMode()) {
    const endpoint = proxyUrl ? `${proxyUrl}/api/classify-chant` : './api/classify-chant';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: base64,
          mimeType,
          prompt: userPrompt,
          systemInstruction: systemText,
          responseSchema: GEMINI_RESPONSE_SCHEMA,
          twoStepAudit: Boolean(state.settings.twoStepTranscriptAudit)
        }),
        signal: controller.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Server HTTP ${res.status}`);
      const resolvedId = data.matched_id || data.deityId || null;
      const validId = resolvedId && state.allDeities.some((d) => d.id === resolvedId) ? resolvedId : null;
      if (proxyUrl) {
        recordAiCallTelemetry({
          model: data.model || GEMINI_MODELS[0],
          usageMetadata: data.usageMetadata || null,
          cached: false,
          transcript: data.transcript || '',
          matchedId: validId,
          mappedFromAlias: Boolean(data.mapped_from_alias)
        });
      }
      return { ...data, deityId: validId, matched_id: validId };
    } finally {
      clearTimeout(timeout);
    }
  }

  let rawJson = '{}';
  let usedModel = GEMINI_MODELS[0];
  let usageMetadata = null;
  let cachedHit = false;
  let transcriptFromStep1 = '';

  if (state.settings.twoStepTranscriptAudit) {
    // Optional Two-Step Audit: Gemini Transcribe 1 -> Gemini 3.5 Flash-Lite
    const tx = await callGeminiClient(apiKey, GEMINI_TRANSCRIBE_MODELS, () => ({
      contents: [{
        parts: [
          { text: 'Transcribe this short Hindi, Sanskrit, Punjabi, Tibetan, or Hinglish devotional chant verbatim. Plain text only.' },
          { inline_data: { mime_type: mimeType, data: base64 } }
        ]
      }],
      generationConfig: { temperature: 0 }
    }));
    transcriptFromStep1 = (tx.text || '').trim();
    const cacheName = await getOrCreateGeminiCatalogCache(apiKey, GEMINI_MODELS[0], systemText);
    cachedHit = Boolean(cacheName);
    const matchRes = await callGeminiClient(apiKey, GEMINI_MODELS, () => ({
      ...(cacheName ? { cachedContent: cacheName } : { systemInstruction: { parts: [{ text: systemText }] } }),
      contents: [{ parts: [{ text: `${userPrompt}\n\nTranscript: ${transcriptFromStep1}` }] }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json',
        responseSchema: GEMINI_RESPONSE_SCHEMA
      }
    }));
    rawJson = matchRes.text;
    usedModel = `${tx.model}->${matchRes.model}`;
    usageMetadata = matchRes.usageMetadata;
  } else {
    const cacheName = await getOrCreateGeminiCatalogCache(apiKey, GEMINI_MODELS[0], systemText);
    cachedHit = Boolean(cacheName);
    const res = await callGeminiClient(apiKey, GEMINI_MODELS, () => ({
      ...(cacheName ? { cachedContent: cacheName } : { systemInstruction: { parts: [{ text: systemText }] } }),
      contents: [{
        parts: [
          { text: userPrompt },
          { inline_data: { mime_type: mimeType, data: base64 } }
        ]
      }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json',
        responseSchema: GEMINI_RESPONSE_SCHEMA
      }
    }));
    rawJson = res.text;
    usedModel = res.model;
    usageMetadata = res.usageMetadata;
  }

  const parsed = JSON.parse(rawJson || '{}');
  const resolvedId = parsed.matched_id || parsed.deityId || null;
  const validId = resolvedId && state.allDeities.some((d) => d.id === resolvedId) ? resolvedId : null;
  const finalTranscript = (parsed.transcript || transcriptFromStep1 || '').trim();

  recordAiCallTelemetry({
    model: usedModel,
    usageMetadata,
    cached: cachedHit,
    transcript: finalTranscript,
    matchedId: validId,
    mappedFromAlias: Boolean(parsed.mapped_from_alias)
  });

  return {
    ...parsed,
    deityId: validId,
    matched_id: validId,
    transcript: finalTranscript,
    model: usedModel,
    cached: cachedHit
  };
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to encode audio'));
    reader.onloadend = () => {
      const result = String(reader.result || '');
      resolve(result.includes(',') ? result.split(',')[1] : result);
    };
    reader.readAsDataURL(blob);
  });
}

function startSpeechRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    els.listenStatus.textContent = 'Voice recognition unavailable in this browser';
    els.listenErrorMsg.textContent = 'Add a Gemini API key in Settings for native audio recognition, or type a mantra below:';
    els.listenFallbackBox.classList.remove('hidden');
    return;
  }

  if (!state.listenActive) return;

  try {
    const rec = new SR();
    rec.lang = state.settings.lang || 'en-IN';
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 5;

    let sessionPrimary = '';

    rec.onsoundstart = () => setSpeakingVisual(true);
    rec.onspeechstart = () => setSpeakingVisual(true);
    rec.onspeechend = () => setSpeakingVisual(false);
    rec.onsoundend = () => setSpeakingVisual(false);

    rec.onresult = (event) => {
      if (!state.listenActive) return;
      setSpeakingVisual(true);

      const sessionAlts = [];
      let primaryJoined = '';

      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        primaryJoined += ' ' + (res[0]?.transcript || '');
        for (let a = 0; a < res.length; a++) {
          const altText = (res[a]?.transcript || '').trim();
          if (altText) sessionAlts.push(altText);
        }
      }

      sessionPrimary = primaryJoined.trim();
      const fullPrimary = [...state.accumulatedTranscripts, sessionPrimary].filter(Boolean).join(' ').trim();
      state.transcript = fullPrimary;

      // Preserve every burst/segment heard across the entire window without overwriting
      const seen = new Set(state.candidatePool);
      [fullPrimary, sessionPrimary, ...sessionAlts].forEach((s) => {
        const clean = (s || '').trim();
        if (clean) seen.add(clean);
      });
      state.candidatePool = Array.from(seen).slice(-80);

      if (state.transcript) {
        els.liveTranscript.textContent = `“${state.transcript}”`;
        const early = matchBestCandidate(state.candidatePool, state.allDeities);
        if (early && early.confidence >= 88 && (performance.now() - state.listenStartedAt) > 1600) {
          stopMicrophoneCompletely();
          openDarshan(early.deity, early.confidence, early.matchedMantra, state.transcript);
        }
      }
    };

    rec.onerror = (event) => {
      if (!state.listenActive) return;
      state.lastSpeechError = event.error || 'unknown';
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        state.listenActive = false;
        els.listenStatus.textContent = 'Microphone permission blocked';
        els.listenErrorMsg.textContent = 'Allow mic access in your browser, or type any mantra below:';
        els.listenFallbackBox.classList.remove('hidden');
        stopMicrophoneCompletely();
      } else if (event.error === 'language-not-supported' && state.settings.lang !== 'en-IN') {
        state.settings.lang = 'en-IN';
        saveSettings();
        showToast('Switched to English listening.');
      } else if (event.error === 'network') {
        els.listenStatus.textContent = 'Speech service unreachable';
        els.listenErrorMsg.textContent = 'Browser speech recognition needs internet. Try typing a mantra below:';
        els.listenFallbackBox.classList.remove('hidden');
      } else if (event.error === 'audio-capture') {
        els.listenStatus.textContent = 'No microphone detected';
        els.listenErrorMsg.textContent = 'Check your selected microphone in macOS / browser settings.';
        els.listenFallbackBox.classList.remove('hidden');
      }
    };

    rec.onend = () => {
      setSpeakingVisual(false);
      if (sessionPrimary) {
        state.accumulatedTranscripts.push(sessionPrimary);
        sessionPrimary = '';
      }
      if (!state.listenActive || state.view !== 'listening') return;
      const elapsedMs = performance.now() - state.listenStartedAt;
      const windowMs = (Number(state.settings.listenSec) || 7) * 1000;
      if (elapsedMs < windowMs - 400 && state.restartCount < 2) {
        state.restartCount += 1;
        clearTimeout(state.restartTimer);
        state.restartTimer = setTimeout(() => {
          if (state.listenActive && state.view === 'listening') {
            startSpeechRecognition();
          }
        }, 250);
      }
    };

    rec.start();
    state.recognition = rec;
  } catch (err) {
    state.lastSpeechError = err?.name || 'start-failed';
    els.listenErrorMsg.textContent = `Could not start browser speech listener (${state.lastSpeechError}) — add a Gemini API key in Settings or type below:`;
    els.listenFallbackBox.classList.remove('hidden');
  }
}

/**
 * Releases every single microphone, recorder & speech recognition resource immediately.
 */
function stopMicrophoneCompletely() {
  state.listenActive = false;
  clearTimeout(state.listenTimer);
  clearTimeout(state.restartTimer);
  clearInterval(state.listenInterval);
  cancelAnimationFrame(state.analyserRaf);
  state.listenTimer = null;
  state.restartTimer = null;
  state.listenInterval = null;
  state.analyserRaf = null;
  setSpeakingVisual(false);

  if (window.Capacitor?.Plugins?.MantraSpeech) {
    try { window.Capacitor.Plugins.MantraSpeech.stop(); } catch {}
  }

  if (state.recognition) {
    try {
      state.recognition.onresult = null;
      state.recognition.onerror = null;
      state.recognition.onend = null;
      state.recognition.abort();
    } catch {
      // ignore
    }
    state.recognition = null;
  }

  if (state.mediaRecorder && state.mediaRecorder.state !== 'inactive') {
    try {
      state.mediaRecorder.stop();
    } catch {
      // ignore
    }
  }
  state.mediaRecorder = null;

  if (state.mediaStream) {
    state.mediaStream.getTracks().forEach((track) => track.stop());
    state.mediaStream = null;
  }

  if (state.audioCtx) {
    state.audioCtx.close().catch(() => {});
    state.audioCtx = null;
  }

  els.waveformBars.forEach((bar) => {
    bar.style.height = '';
    bar.style.animation = '';
  });
}

async function finishListeningWindow() {
  const recorder = state.mediaRecorder;
  const usingGemini = isGeminiActive() && recorder;

  if (usingGemini) {
    const blob = await new Promise((resolve) => {
      const done = () => {
        const mime = recorder.mimeType || 'audio/webm';
        resolve(new Blob(state.audioChunks, { type: mime }));
      };
      if (recorder.state === 'inactive') {
        done();
        return;
      }
      recorder.addEventListener('stop', done, { once: true });
      try {
        recorder.stop();
      } catch {
        done();
      }
    });

    stopMicrophoneCompletely();
    els.listenCountdown.textContent = '0';
    const cloudFirst = isCloudGeminiAvailable();
    els.listenStatus.textContent = cloudFirst
      ? 'Mic off · Finding your chant…'
      : 'Mic off · Listening offline…';
    if (els.btnRecognizeNow) els.btnRecognizeNow.classList.add('hidden');

    if (!blob || blob.size < 1000) {
      els.listenStatus.textContent = 'Audio clip was empty — mic is now off';
      els.listenErrorMsg.textContent = 'Check microphone input level and try again, or type a mantra below.';
      els.listenFallbackBox.classList.remove('hidden');
      els.btnRetryListen.classList.remove('hidden');
      return;
    }

    const showDebugAudio = () => {
      if (els.debugAudioPlayer) {
        if (state.lastDebugBlobUrl) URL.revokeObjectURL(state.lastDebugBlobUrl);
        state.lastDebugBlobUrl = URL.createObjectURL(blob);
        els.debugAudioPlayer.src = state.lastDebugBlobUrl;
        els.debugAudioPlayer.classList.remove('hidden');
      }
    };

    const txStart = performance.now();
    const txTimer = setInterval(() => {
      const s = Math.max(1, Math.round((performance.now() - txStart) / 1000));
      els.listenStatus.textContent = cloudFirst
        ? `Mic off · Finding your chant (${s}s)…`
        : `Mic off · Checking offline (${s}s)…`;
    }, 500);

    try {
      const parsed = await classifyClipWithGemini(blob);
      clearInterval(txTimer);
      state.transcript = (parsed.transcript || '').trim();
      if (state.transcript) {
        els.liveTranscript.textContent = `“${state.transcript}”`;
      }
      const textMatch = matchMantraToDeity(state.transcript, state.allDeities);
      const matched = state.allDeities.find((d) => d.id === parsed.deityId) || textMatch?.deity;

      if (matched) {
        trackEvent('chant_match_ok', {
          severity: 'info',
          meta: { deityId: matched.id, engine: cloudFirst ? 'gemini' : 'whisper', latencyMs: Math.round(performance.now() - txStart) }
        });
        const conf = parsed.deityId
          ? Math.max(75, Math.min(99, Number(parsed.confidence) || 95))
          : (textMatch?.confidence || 90);
        openDarshan(matched, conf, textMatch?.matchedMantra || null, state.transcript, parsed.visualization_cue || '', parsed.breath_or_mantra || '');
      } else {
        trackEvent('chant_match_miss', {
          severity: 'warn',
          meta: { engine: cloudFirst ? 'gemini' : 'whisper', latencyMs: Math.round(performance.now() - txStart) }
        });
        const d = parsed.diag;
        const diagNote = d
          ? ` [${Math.round((d.elapsedMs || 0) / 100) / 10}s · ${d.promptUsed ? 'prompted' : 'unprompted'} · peak ${d.peak ?? '?'}]`
          : '';
        els.listenStatus.textContent = 'Could not match chant confidently';
        els.listenErrorMsg.textContent = state.transcript
          ? `Heard “${state.transcript}”. Play back your clip below to check audio clarity.${diagNote}`
          : `No chant detected in the clip.${diagNote} Play it back below to verify your microphone.`;
        showDebugAudio();
        els.listenFallbackBox.classList.remove('hidden');
        els.btnRetryListen.classList.remove('hidden');
      }
    } catch (err) {
      // Automatic fallback to offline Whisper if Gemini fails mid-request
      if (state.browserWhisperReady && isCloudGeminiAvailable()) {
        try {
          const wRes = await transcribeWithBrowserWhisper(blob);
          clearInterval(txTimer);
          const wText = collapseRepeatedPhrases(wRes.text || '');
          const wMatch = matchMantraToDeity(wText, state.allDeities);
          if (wMatch) {
            openDarshan(wMatch.deity, wMatch.confidence, wMatch.matchedMantra, wText);
            return;
          }
        } catch {}
      }
      clearInterval(txTimer);
      els.listenStatus.textContent = state.hasLocalWhisper ? 'Whisper transcription timed out or failed' : 'Audio request failed';
      els.listenErrorMsg.textContent = `${err.message}. Play back your clip below or check your API key in Settings.`;
      showDebugAudio();
      els.listenFallbackBox.classList.remove('hidden');
      els.btnRetryListen.classList.remove('hidden');
    }
    return;
  }

  const candidates = [state.transcript, ...state.accumulatedTranscripts, ...state.candidatePool].filter(Boolean);
  const lastErr = state.lastSpeechError;
  stopMicrophoneCompletely();
  els.listenCountdown.textContent = '0';

  const result = matchBestCandidate(candidates, state.allDeities);
  if (result) {
    openDarshan(result.deity, result.confidence, result.matchedMantra, result.transcript || state.transcript);
  } else {
    const diag = lastErr ? ` (browser speech error: ${lastErr})` : '';
    els.listenStatus.textContent = state.transcript
      ? 'Could not match chant confidently'
      : `No chant heard${diag} — mic is now off`;
    els.listenErrorMsg.textContent = state.transcript
      ? `Heard “${state.transcript}”. Enable Free Offline Whisper below (no API key needed) or switch language:`
      : `Browser speech recognition missed the chant${diag}. Tap below to enable Free Offline Whisper (works 100% locally in your browser with zero network errors):`;
    if (els.btnListenEnableWhisper) {
      els.btnListenEnableWhisper.classList.toggle('hidden', isGeminiActive() || state.browserWhisperLoading);
    }
    els.listenFallbackBox.classList.remove('hidden');
    els.btnRetryListen.classList.remove('hidden');
    if (els.btnRecognizeNow) els.btnRecognizeNow.classList.add('hidden');
  }
}

/* ============================================================================
   DARSHAN DISPLAY & GRADUAL CROSSFADE TRANSITION ENGINE
   ============================================================================ */
/**
 * Pick the deity's native-script mantra adapted to the phone's configured language
 * (Punjabi/Gurmukhi, Hindi/Sanskrit/Devanagari, Tibetan), falling back cleanly
 * to the deity's authentic tradition script.
 */
function pickLocalizedScriptMantra(deity, matchedMantra) {
  const candidates = [
    matchedMantra?.devanagari,
    deity.devanagariMantra,
    deity.sanskritName
  ]
    .filter(Boolean)
    .flatMap((s) => String(s).split(/\s*·\s*/))
    .map((s) => s.trim())
    .filter(Boolean);

  if (!candidates.length) return '';

  const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'])
    .map((l) => String(l || '').toLowerCase());

  const hasGurmukhi = (s) => /[\u0A00-\u0A7F]/.test(s);
  const hasDevanagari = (s) => /[\u0900-\u097F]/.test(s);
  const hasTibetan = (s) => /[\u0F00-\u0FFF]/.test(s);

  const primaryLang = langs[0] || '';
  if (primaryLang.startsWith('pa')) {
    const g = candidates.find(hasGurmukhi);
    if (g) return g;
  } else if (/^(hi|sa|mr|ne)/.test(primaryLang)) {
    const d = candidates.find(hasDevanagari);
    if (d) return d;
  } else if (primaryLang.startsWith('bo')) {
    const t = candidates.find(hasTibetan);
    if (t) return t;
  }

  // Default: show the deity's authentic respective script cleanly
  if (deity.category === 'sikh') return candidates.find(hasGurmukhi) || candidates[0];
  if (deity.category === 'buddhist') return candidates.find(hasTibetan) || candidates.find(hasDevanagari) || candidates[0];
  return candidates.find(hasDevanagari) || candidates[0];
}

async function openDarshan(deity, confidence, matchedMantra = null, heardText = '', vizCueOverride = '', breathAnchorOverride = '') {
  const prevDeityId = state.activeDeity?.id || null;
  stopMicrophoneCompletely();
  stopSlideshow();

  state.activeDeity = deity;
  recordRecentDeity(deity.id);
  recordLifetimeDarshan(deity.id);
  state.lastHeardText = (heardText || '').trim();
  state.isPlaying = true;
  state.chromeVisible = true;
  state.japaCount = 0;
  state.japaSessionId = `s_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  state.japaSessionStartedAt = new Date().toISOString();
  updateJapaCounterUI(false);
  els.darshanChrome.classList.remove('minimal-chrome', 'hidden-chrome');
  els.iconPause.classList.remove('hidden');
  els.iconPlay.classList.add('hidden');

  if (els.darshanTradition) els.darshanTradition.textContent = '';
  // Always display the deity's concise, iconic primary mantra (never a long verse)
  const nativeScript = pickLocalizedScriptMantra(deity, null);
  const englishMantra = String(deity.primaryMantra || matchedMantra?.text || '').split('·')[0].trim();
  const shortNative = String(nativeScript || '').split('·')[0].trim();
  const vizCue = (vizCueOverride || deity.visualizationCue || '').trim();
  els.darshanName.textContent = deity.name;
  els.darshanSanskrit.textContent = shortNative;
  els.darshanMantra.textContent = englishMantra;
  if (els.darshanVizCue) {
    els.darshanVizCue.textContent = vizCue;
    els.darshanVizCue.classList.toggle('hidden', !vizCue);
  }
  const hasNativeScript = (s) => /[\u0900-\u097F\u0A00-\u0A7F\u0F00-\u0FFF]/.test(String(s || ''));
  const conciseAnchor = (breathAnchorOverride && hasNativeScript(breathAnchorOverride) && breathAnchorOverride.length <= 44)
    ? breathAnchorOverride
    : shortNative;
  if (els.dockMantraNative) {
    els.dockMantraNative.textContent = conciseAnchor;
  }
  if (els.dockMantraEn) els.dockMantraEn.textContent = englishMantra;
  if (els.darshanMatchBadge) els.darshanMatchBadge.classList.add('hidden');

  // Assemble initial instant slides: bundled + custom user photos (or procedural sacred yantra)
  const localSlides = [
    ...(deity.images || []),
    ...(state.customImagesByDeity[deity.id] || [])
  ];
  const initialSlides =
    localSlides.length > 0
      ? [...localSlides]
      : [
          {
            src: generateSacredYantraDataUri(deity, 0),
            caption: `${deity.name} · Sacred Yantra Visualization`,
            attribution: 'Built-in Offline Geometry',
            isFallback: true
          },
          {
            src: generateSacredYantraDataUri(deity, 1),
            caption: `${deity.name} · Meditative Mandala`,
            attribution: 'Built-in Offline Geometry',
            isFallback: true
          }
        ];

  state.activeSlides = initialSlides;
  state.slideIndex = 0;

  switchView('darshan');
  closePrayerSheath();
  if (prevDeityId && prevDeityId !== deity.id) {
    transitionSacredDroneForNewDeity(0.85, 2.8); // Gentle dip & bloom across deity switch
  } else {
    startSacredDrone(2.6); // Smooth fade-in
  }
  if (navigator.vibrate) navigator.vibrate([15, 40, 20]);

  showSlide(0, true);
  renderSlideDots();
  startSlideshowTimer();
  // Start 5s auto-fade AFTER slideshow timer setup so it is never cancelled
  scheduleInfoAutoFade();

  // Lazily enrich slideshow with free-to-use public-domain museum artwork (Wikimedia Commons)
  if (state.settings.wikiEnabled) {
    const wikiSlides = await fetchPublicDomainImages(deity, 6);
    if (state.activeDeity?.id === deity.id && wikiSlides.length > 0) {
      const realLocal = state.activeSlides.filter((s) => !s.isFallback);
      const merged = realLocal.length > 0 ? [...realLocal, ...wikiSlides] : [...wikiSlides];
      // Verify the first newly fetched image loads cleanly before replacing fallback
      preloadImage(merged[0].src)
        .then(() => {
          if (state.activeDeity?.id !== deity.id) return;
          const hadOnlyFallback = realLocal.length === 0;
          state.activeSlides = merged;
          renderSlideDots();
          updateCounter();
          if (hadOnlyFallback) {
            state.slideIndex = 0;
            showSlide(0, false);
          }
        })
        .catch(() => {
          // Stay gracefully on offline yantra if external images are blocked
        });
    }
  }
}

function preloadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function showSlide(index, instant = false) {
  if (!state.activeSlides.length) return;
  state.slideIndex = ((index % state.activeSlides.length) + state.activeSlides.length) % state.activeSlides.length;
  const slide = state.activeSlides[state.slideIndex];

  const incoming = state.activeStageLayer === 'a' ? els.stageB : els.stageA;
  const outgoing = state.activeStageLayer === 'a' ? els.stageA : els.stageB;
  state.activeStageLayer = state.activeStageLayer === 'a' ? 'b' : 'a';

  if (instant) {
    incoming.style.transition = 'none';
    outgoing.style.transition = 'none';
  } else {
    incoming.style.transition = '';
    outgoing.style.transition = '';
  }

  incoming.classList.remove('kenburns-a', 'kenburns-b');
  incoming.src = slide.src;
  incoming.alt = slide.caption || state.activeDeity?.name || '';
  void incoming.offsetWidth; // force reflow for crisp fade + Ken Burns start
  incoming.classList.add(state.slideIndex % 2 === 0 ? 'kenburns-a' : 'kenburns-b', 'visible');
  outgoing.classList.remove('visible');

  if (instant) {
    requestAnimationFrame(() => {
      incoming.style.transition = '';
      outgoing.style.transition = '';
    });
  }

  if (els.darshanCaption) {
    if (slide.sourceUrl) {
      els.darshanCaption.innerHTML = `<a class="credit-link" href="${escapeHtml(slide.sourceUrl)}" target="_blank" rel="noopener noreferrer">Source</a>`;
      els.darshanCaption.classList.remove('hidden');
    } else {
      els.darshanCaption.textContent = '';
      els.darshanCaption.classList.add('hidden');
    }
  }
  updateCounter();
  updateDots();
  state.slideStartedAt = performance.now();
}

function renderPrayerSheathContent() {
  const deity = state.activeDeity;
  if (!deity || !els.prayerSheathBody) return;
  const basePrayers = getPrayersListForDeity(deity, getMantrasForDeity(deity.id));
  const prayers = applyRemotePrayerOverrides(basePrayers, deity.id, state.catalogOverrides);
  if (!prayers.length) return;
  const activeIdx = Math.max(0, Math.min(prayers.length - 1, Number(state.prayerTabIdx) || 0));
  const prayer = prayers[activeIdx];
  const lang = state.prayerLang || 'en';

  if (els.prayerCategoryTabs) {
    if (prayers.length > 1) {
      els.prayerCategoryTabs.classList.remove('hidden');
      els.prayerCategoryTabs.innerHTML = prayers
        .map((p, i) => `<button type="button" class="prayer-cat-pill ${i === activeIdx ? 'active' : ''}" data-pidx="${i}">${escapeHtml(p.tabLabel)}</button>`)
        .join('');
      els.prayerCategoryTabs.querySelectorAll('.prayer-cat-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.prayerTabIdx = Number(btn.dataset.pidx);
          renderPrayerSheathContent();
        });
      });
    } else {
      els.prayerCategoryTabs.classList.add('hidden');
    }
  }

  if (els.prayerSheathTitle) {
    els.prayerSheathTitle.textContent = lang === 'native' ? prayer.nativeTitle : prayer.title;
  }
  if (els.btnPrayerNative) {
    els.btnPrayerNative.textContent = prayer.nativeLangLabel || 'हिंदी';
    els.btnPrayerNative.classList.toggle('active', lang === 'native');
  }
  if (els.btnPrayerEn) els.btnPrayerEn.classList.toggle('active', lang === 'en');
  els.prayerSheathBody.textContent = String((lang === 'native' ? prayer.native : prayer.en) || '').trim();
  els.prayerSheathBody.scrollTop = 0;
  requestAnimationFrame(() => {
    if (els.prayerSheathBody) els.prayerSheathBody.scrollTop = 0;
  });
}

function openPrayerSheath() {
  if (!state.activeDeity || !els.prayerSheath) return;
  state.prayerTabIdx = 0;
  if (!state.prayerLang) {
    const primary = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
    state.prayerLang = /^(hi|sa|mr|ne|pa|bo)/.test(primary) ? 'native' : 'en';
  }
  els.prayerSheath.classList.remove('hidden');
  if (els.darshanChrome) els.darshanChrome.classList.add('prayer-open');
  renderPrayerSheathContent();
}

function closePrayerSheath() {
  if (els.prayerSheath) els.prayerSheath.classList.add('hidden');
  if (els.darshanChrome) els.darshanChrome.classList.remove('prayer-open');
}

function togglePrayerSheath() {
  if (!els.prayerSheath) return;
  if (els.prayerSheath.classList.contains('hidden')) openPrayerSheath();
  else closePrayerSheath();
}

function clearInfoFadeTimer() {
  clearTimeout(state.infoFadeTimer);
  state.infoFadeTimer = null;
}

function scheduleInfoAutoFade() {
  clearInfoFadeTimer();
  state.infoFadeTimer = setTimeout(() => {
    if (state.view === 'darshan') {
      state.chromeVisible = false;
      els.darshanChrome.classList.add('minimal-chrome');
    }
  }, 5000);
}

function updateCounter() {
  if (els.darshanImgCounter) {
    els.darshanImgCounter.textContent = `${state.slideIndex + 1} / ${state.activeSlides.length}`;
  }
}

function renderSlideDots() {
  els.slideDots.innerHTML = state.activeSlides
    .map((_, idx) => `<button class="slide-dot ${idx === state.slideIndex ? 'active' : ''}" data-idx="${idx}" aria-label="View image ${idx + 1}"></button>`)
    .join('');
  els.slideDots.querySelectorAll('.slide-dot').forEach((dot) => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      showSlide(Number(dot.dataset.idx));
      restartSlideshowIfPlaying();
    });
  });
}

function updateDots() {
  els.slideDots.querySelectorAll('.slide-dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx === state.slideIndex);
  });
}

function startSlideshowTimer() {
  stopSlideshow();
  if (!state.isPlaying || state.activeSlides.length <= 1) {
    els.slideProgressFill.style.width = state.activeSlides.length <= 1 ? '100%' : '0%';
    return;
  }
  const durationMs = state.settings.slideSec * 1000;
  state.slideStartedAt = performance.now();

  const tick = () => {
    if (!state.isPlaying || state.view !== 'darshan') return;
    const elapsed = performance.now() - state.slideStartedAt;
    const pct = Math.min(100, (elapsed / durationMs) * 100);
    els.slideProgressFill.style.width = `${pct}%`;
    if (elapsed >= durationMs) {
      showSlide(state.slideIndex + 1);
    }
    state.progressRaf = requestAnimationFrame(tick);
  };
  state.progressRaf = requestAnimationFrame(tick);
}

function restartSlideshowIfPlaying() {
  if (state.isPlaying) startSlideshowTimer();
}

function stopSlideshow() {
  clearTimeout(state.slideTimer);
  cancelAnimationFrame(state.progressRaf);
  state.slideTimer = null;
  state.progressRaf = null;
}

/* ============================================================================
   EYES-FREE GESTURES ON DARSHAN STAGE (TAP / DOUBLE-TAP / LONG-PRESS / SWIPE)
   ============================================================================ */
function setupStageGestures() {
  let touchStartX = 0;
  let touchStartY = 0;
  let longPressTimer = null;
  let didLongPress = false;
  let lastTapAt = 0;
  let singleTapTimer = null;

  const onDown = (clientX, clientY) => {
    touchStartX = clientX;
    touchStartY = clientY;
    didLongPress = false;
    if (state.settings.eyesFreeGesture) {
      longPressTimer = setTimeout(() => {
        didLongPress = true;
        showToast('Listening for next chant…', 1500);
        startListeningSession();
      }, 650);
    }
  };

  const onUp = (clientX, clientY) => {
    clearTimeout(longPressTimer);
    if (didLongPress) return;
    const dx = clientX - touchStartX;
    const dy = clientY - touchStartY;

    if (Math.abs(dx) > 55 && Math.abs(dy) < 55) {
      showSlide(dx < 0 ? state.slideIndex + 1 : state.slideIndex - 1);
      restartSlideshowIfPlaying();
      return;
    }
    if (Math.abs(dx) > 16 || Math.abs(dy) > 16) return;

    const now = Date.now();
    if (state.settings.eyesFreeGesture && now - lastTapAt < 320) {
      clearTimeout(singleTapTimer);
      lastTapAt = 0;
      showToast('Listening for next chant…', 1500);
      startListeningSession();
      return;
    }
    lastTapAt = now;
    singleTapTimer = setTimeout(() => {
      state.chromeVisible = !state.chromeVisible;
      els.darshanChrome.classList.toggle('minimal-chrome', !state.chromeVisible);
      if (state.chromeVisible) {
        scheduleInfoAutoFade();
      } else {
        clearInfoFadeTimer();
      }
    }, state.settings.eyesFreeGesture ? 280 : 0);
  };

  els.stage.addEventListener('pointerdown', (e) => onDown(e.clientX, e.clientY));
  els.stage.addEventListener('pointerup', (e) => onUp(e.clientX, e.clientY));
  els.stage.addEventListener('pointercancel', () => clearTimeout(longPressTimer));
}

/* ============================================================================
   SHEETS & SETTINGS BINDINGS
   ============================================================================ */
function openSheet(sheet) { sheet.classList.remove('hidden'); }
function closeSheet(sheet) { sheet.classList.add('hidden'); }

function bindSettingsControls() {
  const sListen = el('set-listen-sec');
  const vListen = el('val-listen-sec');
  const sSlide = el('set-slide-sec');
  const vSlide = el('val-slide-sec');
  const sFade = el('set-fade-sec');
  const sBrowserWhisper = el('set-browser-whisper');
  const sBrowserWhisperModel = el('set-browser-whisper-model');
  const sGeminiKey = el('set-gemini-key');
  const sProxyUrl = el('set-proxy-url');
  if (sProxyUrl) {
    sProxyUrl.value = state.settings.proxyUrl || SHARED_PROXY_URL || '';
    sProxyUrl.addEventListener('change', () => {
      state.settings.proxyUrl = sProxyUrl.value.trim().replace(/\/+$/, '');
      saveSettings();
      showToast(state.settings.proxyUrl ? 'Shared proxy URL saved' : 'Shared proxy cleared');
    });
  }
  const sTwoStepAudit = el('set-two-step-audit');
  const sBudgetCap = el('set-budget-cap');
  const vBudgetCap = el('val-budget-cap');
  const toggleAdv = el('toggle-advanced-traditions');
  const sLang = el('set-lang');
  const sWiki = el('set-wiki');
  const sEyes = el('set-eyesfree');
  const sChime = el('set-chime');
  const sWake = el('set-wakelock');
  const sJapa = el('set-japa');

  sListen.value = state.settings.listenSec;
  vListen.textContent = `${state.settings.listenSec}s`;
  sSlide.value = state.settings.slideSec;
  vSlide.textContent = `${state.settings.slideSec}s`;
  sFade.value = String(state.settings.fadeSec);
  if (sBrowserWhisper) sBrowserWhisper.checked = Boolean(state.settings.browserWhisperEnabled);
  if (sBrowserWhisperModel) sBrowserWhisperModel.value = state.settings.browserWhisperModel || 'Xenova/whisper-base.en';
  sGeminiKey.value = state.settings.geminiApiKey || '';
  if (sTwoStepAudit) {
    sTwoStepAudit.checked = Boolean(state.settings.twoStepTranscriptAudit);
    sTwoStepAudit.addEventListener('change', () => {
      state.settings.twoStepTranscriptAudit = sTwoStepAudit.checked;
      saveSettings();
    });
  }
  if (sBudgetCap && vBudgetCap) {
    const cap = Math.max(1, Math.min(20, Number(state.settings.monthlyBudgetUsd) || 20));
    sBudgetCap.value = String(cap);
    vBudgetCap.textContent = `$${cap}`;
    sBudgetCap.addEventListener('input', () => {
      state.settings.monthlyBudgetUsd = Number(sBudgetCap.value);
      vBudgetCap.textContent = `$${sBudgetCap.value}`;
      saveSettings();
    });
  }
  if (toggleAdv) {
    toggleAdv.checked = Boolean(state.settings.showAdvancedTraditions);
    toggleAdv.addEventListener('change', () => {
      state.settings.showAdvancedTraditions = toggleAdv.checked;
      if (!toggleAdv.checked && state.repoCategory === 'buddhist') {
        renderRepoTabs();
      }
      saveSettings();
      renderRepoTabs();
      renderRepoList();
    });
  }
  if (sLang) sLang.value = state.settings.lang;
  if (sWiki) sWiki.checked = state.settings.wikiEnabled;
  if (sEyes) sEyes.checked = state.settings.eyesFreeGesture;
  if (sChime) sChime.checked = state.settings.chimeEnabled;
  if (sWake) sWake.checked = state.settings.wakeLockEnabled;
  if (sJapa) sJapa.checked = state.settings.showJapaCounter;

  if (sBrowserWhisper) {
    sBrowserWhisper.addEventListener('change', () => {
      state.settings.browserWhisperEnabled = sBrowserWhisper.checked;
      saveSettings();
      if (sBrowserWhisper.checked) initBrowserWhisper(true);
      else {
        state.browserWhisperReady = false;
        applySettingsToUI();
      }
    });
  }
  if (sBrowserWhisperModel) {
    sBrowserWhisperModel.addEventListener('change', () => {
      state.settings.browserWhisperModel = sBrowserWhisperModel.value;
      state.browserWhisperReady = false;
      saveSettings();
      if (state.settings.browserWhisperEnabled) initBrowserWhisper(true);
    });
  }

  const saveGeminiKey = (quiet = false) => {
    state.settings.geminiApiKey = sGeminiKey.value.trim();
    saveSettings();
    if (!quiet) {
      showToast(state.settings.geminiApiKey ? 'Gemini Audio Mode saved' : 'Using basic browser Speech API');
    }
  };
  sGeminiKey.addEventListener('input', () => saveGeminiKey(true));
  sGeminiKey.addEventListener('change', () => saveGeminiKey(false));

  const btnTestGemini = el('btn-test-gemini');
  if (btnTestGemini) {
    btnTestGemini.addEventListener('click', async () => {
      saveGeminiKey(true);
      const key = state.settings.geminiApiKey;
      const proxyUrl = getActiveProxyUrl();
      if (!key && (proxyUrl || isAudioServerMode())) {
        const testEndpoint = proxyUrl ? `${proxyUrl}/api/test-gemini` : './api/test-gemini';
        els.geminiKeyStatus.textContent = proxyUrl ? 'Testing shared Gemini proxy…' : 'Testing server GEMINI_API_KEY…';
        try {
          const res = await fetch(testEndpoint, { method: 'POST' });
          const data = await res.json().catch(() => ({}));
          if (res.ok) {
            els.geminiKeyStatus.textContent = `✓ Connected via ${proxyUrl ? 'shared proxy' : 'server env'} (${data.model || 'gemini-3.5-flash-lite'})!`;
            showToast('Gemini proxy connected ✓');
          } else {
            els.geminiKeyStatus.textContent = `✗ ${data.error || `HTTP ${res.status}`}`;
          }
        } catch (err) {
          els.geminiKeyStatus.textContent = `✗ Network error: ${err.message}`;
        }
        return;
      }
      if (!key) {
        els.geminiKeyStatus.textContent = 'Paste your Gemini API key (AQ.… or AIza…) first.';
        return;
      }
      els.geminiKeyStatus.textContent = 'Testing Gemini 3.5 Flash-Lite connection…';
      try {
        const res = await callGeminiClient(key, GEMINI_MODELS, () => ({
          contents: [{ parts: [{ text: 'Reply with OK' }] }]
        }));
        els.geminiKeyStatus.textContent = `✓ Connected! ${res.model} audio matching is live.`;
        showToast(`${res.model} connected ✓`);
      } catch (err) {
        els.geminiKeyStatus.textContent = `✗ ${err.message}`;
      }
    });
  }

  sListen.addEventListener('input', () => {
    state.settings.listenSec = Number(sListen.value);
    vListen.textContent = `${sListen.value}s`;
    saveSettings();
  });
  sSlide.addEventListener('input', () => {
    state.settings.slideSec = Number(sSlide.value);
    vSlide.textContent = `${sSlide.value}s`;
    saveSettings();
    restartSlideshowIfPlaying();
  });
  sFade.addEventListener('change', () => {
    state.settings.fadeSec = Number(sFade.value);
    saveSettings();
  });
  if (sLang) sLang.addEventListener('change', () => {
    state.settings.lang = sLang.value;
    saveSettings();
  });
  if (sWiki) sWiki.addEventListener('change', () => {
    state.settings.wikiEnabled = sWiki.checked;
    saveSettings();
  });
  if (sEyes) sEyes.addEventListener('change', () => {
    state.settings.eyesFreeGesture = sEyes.checked;
    saveSettings();
  });
  if (sChime) sChime.addEventListener('change', () => {
    state.settings.chimeEnabled = sChime.checked;
    saveSettings();
  });
  sWake.addEventListener('change', () => {
    state.settings.wakeLockEnabled = sWake.checked;
    saveSettings();
    if (state.view === 'darshan') {
      if (state.settings.wakeLockEnabled) requestWakeLock();
      else releaseWakeLock();
    }
  });
  sJapa.addEventListener('change', () => {
    state.settings.showJapaCounter = sJapa.checked;
    saveSettings();
  });

  const btnReplayOnboarding = el('btn-replay-onboarding');
  if (btnReplayOnboarding) {
    btnReplayOnboarding.addEventListener('click', () => {
      closeSheet(els.sheetSettings);
      refreshSpeechTierPickers();
      if (els.btnObDownload) {
        els.btnObDownload.disabled = false;
        els.btnObDownload.textContent = 'Start';
      }
      refreshObMicButton();
      if (els.btnObContinue) els.btnObContinue.classList.add('hidden');
      if (els.obProgress) els.obProgress.classList.toggle('hidden', !state.browserWhisperLoading);
      switchView('onboarding');
    });
  }

  const btnForceRefresh = el('btn-force-refresh');
  if (btnForceRefresh) {
    btnForceRefresh.addEventListener('click', async () => {
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(
            keys.filter((k) => k.startsWith('mantra-darshan-')).map((k) => caches.delete(k))
          );
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.unregister()));
        }
      } catch {
        // continue with forced reload
      }
      const u = new URL(location.href);
      u.searchParams.set('v', String(APP_VERSION));
      location.replace(u.toString());
    });
  }

  el('btn-clear-custom').addEventListener('click', async () => {
    await clearAllCustomData();
    Object.keys(localStorage)
      .filter((k) => k.startsWith('md_wiki_v1_'))
      .forEach((k) => localStorage.removeItem(k));
    await reloadRepository();
  updateRepoSubtitle();
    showToast('Cleared added photos.');
  });
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

/* ============================================================================
   EVENT WIRING & BOOTSTRAP
   ============================================================================ */
function wireEvents() {
  const goHomeFromDarshan = () => {
    stopSlideshow();
    clearInfoFadeTimer();
    closePrayerSheath();
    stopSacredDrone(1.2);
    stopMicrophoneCompletely();
    switchView('home');
  };

  el('btn-begin-chant').addEventListener('click', startListeningSession);
  el('btn-next-chant').addEventListener('click', startListeningSession);
  const btnDockNext = el('btn-dock-next');
  if (btnDockNext) btnDockNext.addEventListener('click', startListeningSession);
  const btnDockHome = el('btn-dock-home');
  if (btnDockHome) btnDockHome.addEventListener('click', goHomeFromDarshan);
  el('btn-retry-listen').addEventListener('click', startListeningSession);
  const btnRecNow = el('btn-recognize-now');
  if (btnRecNow) btnRecNow.addEventListener('click', finishListeningWindow);
  el('btn-cancel-listen').addEventListener('click', () => {
    stopMicrophoneCompletely();
    switchView(state.activeDeity ? 'darshan' : 'home');
    restartSlideshowIfPlaying();
  });
  el('btn-pick-from-listen').addEventListener('click', () => {
    stopMicrophoneCompletely();
    openSheet(els.sheetRepo);
  });

  // 1-tap recognition language switch directly on Listening screen
  document.querySelectorAll('.lang-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.settings.lang = pill.dataset.lang;
      saveSettings();
      if (state.view === 'listening') {
        startListeningSession();
      }
    });
  });

  el('btn-manual-match').addEventListener('click', () => {
    const val = els.manualMantraInput.value.trim();
    const res = matchMantraToDeity(val, state.allDeities);
    if (res) {
      els.manualMantraInput.value = '';
      openDarshan(res.deity, res.confidence, res.matchedMantra);
    } else {
      showToast('Couldn’t match that chant — try browsing the list.');
    }
  });
  els.manualMantraInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') el('btn-manual-match').click();
  });

  el('btn-darshan-home').addEventListener('click', goHomeFromDarshan);
  if (els.btnTogglePrayer) els.btnTogglePrayer.addEventListener('click', togglePrayerSheath);
  if (els.btnOpenPrayerLink) els.btnOpenPrayerLink.addEventListener('click', openPrayerSheath);
  if (els.btnClosePrayer) els.btnClosePrayer.addEventListener('click', closePrayerSheath);
  if (els.btnPrayerEn) {
    els.btnPrayerEn.addEventListener('click', () => { state.prayerLang = 'en'; renderPrayerSheathContent(); });
  }
  if (els.btnPrayerNative) {
    els.btnPrayerNative.addEventListener('click', () => { state.prayerLang = 'native'; renderPrayerSheathContent(); });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopSacredDrone(0.6);
    else if (state.view === 'darshan' && state.isPlaying && !state.listenActive) startSacredDrone(2.4);
  });
  el('btn-toggle-play').addEventListener('click', () => {
    state.isPlaying = !state.isPlaying;
    els.iconPause.classList.toggle('hidden', !state.isPlaying);
    els.iconPlay.classList.toggle('hidden', state.isPlaying);
    if (state.isPlaying) {
      startSlideshowTimer();
      startSacredDrone(2.6);
    } else {
      stopSlideshow();
      stopSacredDrone(2.2);
    }
  });
  els.btnJapa.addEventListener('click', () => {
    if (!state.japaSessionId) {
      state.japaSessionId = `s_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      state.japaSessionStartedAt = new Date().toISOString();
    }
    state.japaCount = state.japaCount + 1;
    const isMalaDone = state.japaCount % 108 === 0;
    const malasDone = Math.floor(state.japaCount / 108);
    updateJapaCounterUI(isMalaDone);
    recordLifetimeJapaClick(state.activeDeity?.id, {
      id: state.japaSessionId,
      clicks: state.japaCount,
      startedAt: state.japaSessionStartedAt
    });
    if (navigator.vibrate) {
      navigator.vibrate(isMalaDone ? [40, 60, 40] : 10);
    }
    if (isMalaDone) {
      const msg = getUiLang() === 'hi'
        ? tr('malaCompleteToast', { n: malasDone })
        : tr('malaCompleteToast', { ord: formatOrdinal(malasDone) });
      showToast(msg, 2800);
    }
  });

  el('btn-open-repo').addEventListener('click', () => openSheet(els.sheetRepo));
  el('btn-darshan-repo').addEventListener('click', () => openSheet(els.sheetRepo));
  el('btn-close-repo').addEventListener('click', () => closeSheet(els.sheetRepo));

  const openDashboard = () => {
    renderSadhanaDashboard();
    openSheet(els.sheetDashboard);
  };
  const btnOpenDash = el('btn-open-dashboard');
  if (btnOpenDash) btnOpenDash.addEventListener('click', openDashboard);
  const btnHomePill = el('btn-home-sadhana-pill');
  if (btnHomePill) btnHomePill.addEventListener('click', openDashboard);
  const btnCloseDash = el('btn-close-dashboard');
  if (btnCloseDash) btnCloseDash.addEventListener('click', () => closeSheet(els.sheetDashboard));
  document.querySelectorAll('.dash-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.dashTab = tab.dataset.dashTab === 'date' ? 'date' : 'deity';
      renderSadhanaDashboard();
    });
  });
  el('btn-open-settings').addEventListener('click', () => openSheet(els.sheetSettings));
  if (els.btnHomeSetupGemini) {
    els.btnHomeSetupGemini.addEventListener('click', () => {
      initBrowserWhisper(true);
      const bw = el('set-browser-whisper');
      if (bw) bw.checked = true;
    });
  }
  if (els.btnListenEnableWhisper) {
    els.btnListenEnableWhisper.addEventListener('click', () => {
      initBrowserWhisper(true);
      const bw = el('set-browser-whisper');
      if (bw) bw.checked = true;
      els.btnListenEnableWhisper.classList.add('hidden');
      showToast('Setting up offline listening…', 2600);
    });
  }
  el('btn-close-settings').addEventListener('click', () => closeSheet(els.sheetSettings));
  el('btn-open-add-deity')?.addEventListener('click', () => openSheet(els.sheetAddDeity));
  el('btn-close-add-deity').addEventListener('click', () => closeSheet(els.sheetAddDeity));

  [els.sheetRepo, els.sheetSettings, els.sheetAddDeity].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeSheet(backdrop);
    });
  });

  els.repoSearch.addEventListener('input', renderRepoList);

  // Add personal photos to existing deity
  els.inputAddPhoto.addEventListener('change', async () => {
    const files = Array.from(els.inputAddPhoto.files || []);
    const targetId = state.uploadTargetDeityId;
    if (!files.length || !targetId) return;
    for (const file of files) {
      const dataUrl = await readImageFileAsDataUrl(file);
      await addCustomImage(targetId, dataUrl, file.name.replace(/\.[^.]+$/, ''));
    }
    els.inputAddPhoto.value = '';
    await reloadRepository();
  updateRepoSubtitle();
    showToast(`Added ${files.length} photo${files.length > 1 ? 's' : ''} offline`);
  });

  // Add custom deity form
  els.formAddDeity.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = el('new-deity-name').value.trim();
    const mantra = el('new-deity-mantra').value.trim();
    const kwRaw = el('new-deity-keywords').value.trim();
    const category = el('new-deity-category').value;
    const files = Array.from(el('new-deity-photos').files || []);
    const id = `custom_${Date.now()}`;

    const keywords = kwRaw
      .split(',')
      .map((w) => w.trim())
      .filter(Boolean)
      .map((word) => ({ word, weight: 12 }));

    const deity = {
      id,
      category,
      tradition: category === 'buddhist' ? 'Tibetan / Buddhist' : category === 'sikh' ? 'Sikh Tradition' : category === 'recitations' ? 'Gurbani Recitation' : category === 'saints' ? 'Saint & Sage' : category === 'navagraha' ? 'Navagraha' : 'Custom',
      name,
      sanskritName: name,
      primaryMantra: mantra,
      devanagariMantra: mantra,
      isRecitation: category === 'recitations',
      isNonIdol: category === 'sikh' || category === 'recitations',
      accent: '#e9b45a',
      yantra: 'lotus',
      wikiQuery: `${name} painting art`,
      images: [],
      phrases: [mantra.toLowerCase()],
      keywords
    };
    await saveCustomDeity(deity);
    for (const f of files) {
      const dataUrl = await readImageFileAsDataUrl(f);
      await addCustomImage(id, dataUrl, f.name.replace(/\.[^.]+$/, ''));
    }
    els.formAddDeity.reset();
    closeSheet(els.sheetAddDeity);
    await reloadRepository();
  updateRepoSubtitle();
    showToast(`Saved ${name} to your repository`);
  });

  document.querySelectorAll('.ui-lang-pill').forEach((btn) => {
    btn.addEventListener('click', () => setUiLanguage(btn.dataset.uiLang));
  });

  if (els.btnObMic) {
    els.btnObMic.addEventListener('click', async () => {
      state.settings.micEnabled = true;
      saveSettings();
      const ok = await ensureMicPermissionNow();
      await refreshObMicButton();
      showToast(ok ? tr('toastMicAllowed') : tr('toastMicSettings'));
    });
  }
  if (els.btnObMicToggle) {
    els.btnObMicToggle.addEventListener('click', async () => {
      const next = state.settings.micEnabled === false;
      state.settings.micEnabled = next;
      saveSettings();
      if (next) await ensureMicPermissionNow();
      else stopMicrophoneCompletely();
      await refreshObMicButton();
      showToast(next ? tr('toastMicEnabled') : tr('toastMicDisabled'));
    });
  }
  if (els.btnObDownload) {
    els.btnObDownload.addEventListener('click', async () => {
      if (state.settings.micEnabled !== false) {
        await ensureMicPermissionNow();
      }
      try { localStorage.setItem(ONBOARDING_KEY, '1'); } catch {}
      if (!state.browserWhisperReady) {
        state.settings.browserWhisperModel = modelIdForTier(getEffectiveSpeechTier());
        state.settings.browserWhisperEnabled = true;
        saveSettings();
        const bwToggle = el('set-browser-whisper');
        if (bwToggle) bwToggle.checked = true;
      }
      // Enter Home immediately — download runs quietly in the background
      switchView('home');
      if (!state.browserWhisperReady && !state.browserWhisperLoading && !state.hasLocalWhisper) {
        setTimeout(() => initBrowserWhisper(true), 400);
      }
    });
  }
  if (els.btnObContinue) {
    els.btnObContinue.addEventListener('click', () => {
      try { localStorage.setItem(ONBOARDING_KEY, '1'); } catch {}
      switchView('home');
    });
  }
  if (els.btnObSkip) {
    els.btnObSkip.addEventListener('click', () => {
      try { localStorage.setItem(ONBOARDING_KEY, '1'); } catch {}
      switchView('home');
    });
  }

  setupStageGestures();
}

async function detectServerGeminiKey() {
  // Skip local backend check on static hosts (GitHub Pages / Netlify / Cloudflare) to avoid 404
  if (/\.github\.io$|\.netlify\.app$|\.pages\.dev$|\.vercel\.app$/i.test(location.hostname)) {
    state.hasServerGeminiKey = false;
    state.hasLocalWhisper = false;
    applySettingsToUI();
    return;
  }
  try {
    const res = await fetch('./api/config', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      state.hasServerGeminiKey = Boolean(data.hasServerGeminiKey);
      state.hasLocalWhisper = Boolean(data.hasLocalWhisper);
      state.whisperModel = data.whisperModel || null;
    }
  } catch {
    state.hasServerGeminiKey = false;
    state.hasLocalWhisper = false;
  }
  applySettingsToUI();
}

async function init() {
  applySettingsToUI();
  bindSettingsControls();
  wireEvents();
  await Promise.all([reloadRepository(), detectServerGeminiKey()]);
  await refreshSpeechTierPickers();
  updateRepoSubtitle();
  window.__MANTRA_TELEMETRY__ = loadTelemetry();

  const isNative = Boolean(window.Capacitor?.isNativePlatform?.());
  let isPlayStoreInstall = false;
  if (isNative && window.Capacitor?.Plugins?.MantraSpeech?.getInstallInfo) {
    try {
      const info = await window.Capacitor.Plugins.MantraSpeech.getInstallInfo();
      isPlayStoreInstall = Boolean(info?.isPlayStore);
    } catch {}
  }

  let lastUpdateCheckAt = 0;
  async function checkForAppUpdates(manual = false) {
    if (isPlayStoreInstall) {
      if (els.updateBanner) els.updateBanner.classList.add('hidden');
      if (els.updateStatusText) els.updateStatusText.textContent = `Managed by Google Play (${APP_VERSION_LABEL})`;
      if (manual) showToast(`Updates arrive via Google Play (${APP_VERSION_LABEL})`);
      return;
    }
    if (!manual && Date.now() - lastUpdateCheckAt < 30 * 60_000) return;
    lastUpdateCheckAt = Date.now();
    if (manual && els.updateStatusText) els.updateStatusText.textContent = 'Checking for updates…';
    try {
      const bucket = manual ? Date.now() : Math.floor(Date.now() / 300_000);
      const url = `${isNative ? REMOTE_VERSION_URL : './version.json'}?b=${bucket}`;
      const res = await fetch(url, manual ? { cache: 'no-store' } : undefined);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const remote = await res.json();
      const remoteVer = Number(remote?.version || 0);
      if (remoteVer > APP_VERSION) {
        state.pendingUpdate = remote;
        const label = remote.label || `v${remoteVer}`;
        if (els.updateStatusText) els.updateStatusText.textContent = `New version ${label} available!`;
        if (els.updateBannerText) els.updateBannerText.textContent = `Update available · ${label}`;
        if (els.btnApplyUpdate) els.btnApplyUpdate.textContent = isNative ? 'Download' : 'Update';
        if (els.updateBanner) els.updateBanner.classList.remove('hidden');
        if (manual) showToast(`Update ${label} available`);
      } else {
        if (els.updateStatusText) els.updateStatusText.textContent = `Up to date (${APP_VERSION_LABEL})`;
        if (manual) showToast(`You're on the latest version (${APP_VERSION_LABEL})`);
      }
    } catch {
      if (els.updateStatusText) els.updateStatusText.textContent = `Current version: ${APP_VERSION_LABEL}`;
      if (manual) showToast('Could not check updates right now');
    }
  }

  async function applyAvailableUpdate() {
    if (isPlayStoreInstall) {
      showToast('Updates arrive automatically via Google Play');
      return;
    }
    if (isNative && state.pendingUpdate?.apkUrl) {
      window.open(state.pendingUpdate.apkUrl, '_blank', 'noopener');
      return;
    }
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.filter((k) => k.startsWith('mantra-darshan-')).map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.update().catch(() => {})));
      }
    } catch {}
    const u = new URL(location.href);
    u.searchParams.set('cb', `v${state.pendingUpdate?.version || Date.now()}`);
    location.replace(u.toString());
  }

  if (els.btnCheckUpdate) els.btnCheckUpdate.addEventListener('click', () => checkForAppUpdates(true));
  if (els.btnApplyUpdate) els.btnApplyUpdate.addEventListener('click', applyAvailableUpdate);
  if (els.btnDismissUpdate) els.btnDismissUpdate.addEventListener('click', () => els.updateBanner?.classList.add('hidden'));

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js?v=80').then((reg) => {
      reg.update().catch(() => {});
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            if (els.updateBannerText) els.updateBannerText.textContent = 'New version ready';
            if (els.btnApplyUpdate) els.btnApplyUpdate.textContent = 'Refresh';
            if (els.updateBanner) els.updateBanner.classList.remove('hidden');
          }
        });
      });
    }).catch(() => {});
  }

  state.prayerLang = getUiLang() === 'hi' ? 'native' : 'en';
  applyUiLanguage();

  // Initialize silent diagnostic & failure telemetry (zero PII / zero raw audio)
  initDiagnostics({
    appVersion: APP_VERSION_LABEL,
    platform: window.Capacitor?.isNativePlatform?.() ? 'android-apk' : (IS_IOS ? 'ios-web' : 'web'),
    getExtras: () => ({
      japaSummary: typeof window.getMantraJapaSummary === 'function' ? window.getMantraJapaSummary() : null,
      aiBudget: loadTelemetry()
    })
  });

  // Hydrate silent lifetime Japa (108) telemetry across all persistent stores
  hydrateLifetimeJapaLedger();
  window.addEventListener('pagehide', () => { flushLifetimeJapaLedger(); });

  // Check remote Cloudflare R2 / manifest gallery silently (zero app update needed for new art!)
  syncRemoteGalleryInBackground();

  // Quietly check for updates on launch & whenever returning to the app
  checkForAppUpdates(false);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) flushLifetimeJapaLedger();
    else checkForAppUpdates(false);
  });

  // First-run onboarding prompt (simple mic permission + 2-choice listener)
  let onboardingDone = false;
  try { onboardingDone = localStorage.getItem(ONBOARDING_KEY) === '1'; } catch {}
  if (!onboardingDone && !state.hasLocalWhisper && !state.browserWhisperReady && !state.settings.browserWhisperEnabled) {
    await refreshSpeechTierPickers();
    await refreshObMicButton();
    switchView('onboarding');
    // Prompt OS microphone permission automatically once on first launch
    if (!state.autoMicPrompted && state.settings.micEnabled !== false) {
      state.autoMicPrompted = true;
      setTimeout(async () => {
        if (state.view === 'onboarding' && els.btnObMic && !els.btnObMic.classList.contains('granted')) {
          await ensureMicPermissionNow();
          await refreshObMicButton();
        }
      }, 450);
    }
  } else if (!state.hasLocalWhisper && state.settings.browserWhisperEnabled) {
    initBrowserWhisper(false);
  }
}

init();
