/**
 * Privacy-First Built-In Diagnostic & Failure Telemetry (telemetry.js)
 *
 * Captures runtime errors, unhandled promise rejections, broken image/asset
 * loads, mic permission failures, Gemini/Whisper/Android speech failures,
 * match misses, and latency metrics locally in a bounded ring buffer.
 *
 * Strictly privacy-first:
 *  - NEVER stores raw audio, personal speech transcripts, API keys, or PII.
 *  - Bounded ring buffer (max 60 events, < 20 KB) so storage never bloats.
 *  - Supports registering an optional remote sink later (e.g. Cloudflare D1,
 *    Sentry, or Analytics Engine) via registerTelemetrySink(fn).
 */

export const DIAG_STORAGE_KEY = 'md_diag_telemetry_ledger';
export const MAX_DIAG_EVENTS = 60;

const COUNTER_BY_EVENT = {
  app_launch: 'totalLaunches',
  chant_match_ok: 'totalMatches',
  chant_match_miss: 'matchMisses',
  mic_error: 'micErrors',
  mic_denied: 'micErrors',
  gemini_error: 'geminiErrors',
  gemini_timeout: 'geminiErrors',
  whisper_load_error: 'whisperErrors',
  whisper_infer_error: 'whisperErrors',
  whisper_downgrade: 'whisperErrors',
  android_speech_error: 'speechErrors',
  js_error: 'jsErrors',
  unhandled_rejection: 'jsErrors',
  image_error: 'imageErrors',
  storage_error: 'storageErrors'
};

export function createEmptyDiagLedger() {
  return {
    schemaVersion: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    counters: {
      totalLaunches: 0,
      totalMatches: 0,
      matchMisses: 0,
      micErrors: 0,
      geminiErrors: 0,
      whisperErrors: 0,
      speechErrors: 0,
      jsErrors: 0,
      imageErrors: 0,
      storageErrors: 0
    },
    byVersion: {},
    recentEvents: []
  };
}

function sanitizeMeta(meta) {
  if (!meta || typeof meta !== 'object') return {};
  const out = {};
  for (const [k, v] of Object.entries(meta)) {
    // Defense-in-depth: never persist sensitive fields
    if (/key|token|secret|audio|transcript|password|prompt/i.test(k)) continue;
    if (typeof v === 'string') out[k] = v.slice(0, 160);
    else if (typeof v === 'number' || typeof v === 'boolean') out[k] = v;
  }
  return out;
}

export function appendDiagEvent(ledger, eventType, { severity = 'info', appVersion = 'unknown', platform = 'web', meta = {}, nowIso = new Date().toISOString() } = {}) {
  const base = ledger && typeof ledger === 'object' ? ledger : createEmptyDiagLedger();
  const next = {
    schemaVersion: 1,
    createdAt: base.createdAt || nowIso,
    updatedAt: nowIso,
    counters: { ...createEmptyDiagLedger().counters, ...(base.counters || {}) },
    byVersion: { ...(base.byVersion || {}) },
    recentEvents: Array.isArray(base.recentEvents) ? base.recentEvents.slice() : []
  };

  const type = String(eventType || 'unknown').slice(0, 48);
  const counterKey = COUNTER_BY_EVENT[type];
  if (counterKey) {
    next.counters[counterKey] = (next.counters[counterKey] || 0) + 1;
  }

  const ver = String(appVersion || 'unknown');
  const vStats = { launches: 0, errors: 0, ...(next.byVersion[ver] || {}) };
  if (type === 'app_launch') vStats.launches += 1;
  if (severity === 'error' || severity === 'warn') vStats.errors += 1;
  next.byVersion[ver] = vStats;

  next.recentEvents.unshift({
    ts: nowIso,
    type,
    severity: severity === 'error' ? 'error' : severity === 'warn' ? 'warn' : 'info',
    v: ver,
    platform: String(platform || 'web').slice(0, 24),
    meta: sanitizeMeta(meta)
  });
  if (next.recentEvents.length > MAX_DIAG_EVENTS) {
    next.recentEvents = next.recentEvents.slice(0, MAX_DIAG_EVENTS);
  }
  return next;
}

export function summarizeDiagnostics(ledger) {
  const l = ledger && typeof ledger === 'object' ? ledger : createEmptyDiagLedger();
  const c = { ...createEmptyDiagLedger().counters, ...(l.counters || {}) };
  const totalErrors = c.micErrors + c.geminiErrors + c.whisperErrors + c.speechErrors + c.jsErrors + c.imageErrors + c.storageErrors;
  const totalAttempts = c.totalMatches + c.matchMisses;
  const matchRatePct = totalAttempts > 0 ? Number(((c.totalMatches / totalAttempts) * 100).toFixed(1)) : null;
  return {
    schemaVersion: l.schemaVersion || 1,
    updatedAt: l.updatedAt || null,
    totalErrors,
    matchRatePct,
    counters: c,
    byVersion: l.byVersion || {},
    recentErrors: (l.recentEvents || []).filter((e) => e.severity === 'error' || e.severity === 'warn').slice(0, 15)
  };
}

let activeLedger = createEmptyDiagLedger();
let persistFn = null;
let remoteSink = null;
let runtimeCtx = { appVersion: 'unknown', platform: 'web' };
let listenersInstalled = false;

export function registerTelemetrySink(fn) {
  remoteSink = typeof fn === 'function' ? fn : null;
}

function loadFromLocalStorage() {
  try {
    const raw = localStorage.getItem(DIAG_STORAGE_KEY);
    if (!raw) return createEmptyDiagLedger();
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return {
        ...createEmptyDiagLedger(),
        ...parsed,
        counters: { ...createEmptyDiagLedger().counters, ...(parsed.counters || {}) },
        byVersion: parsed.byVersion || {},
        recentEvents: Array.isArray(parsed.recentEvents) ? parsed.recentEvents.slice(0, MAX_DIAG_EVENTS) : []
      };
    }
  } catch {
    // ignore
  }
  return createEmptyDiagLedger();
}

function saveToLocalStorage(ledger) {
  try {
    localStorage.setItem(DIAG_STORAGE_KEY, JSON.stringify(ledger));
  } catch {
    // ignore
  }
}

export function trackEvent(eventType, { severity = 'info', meta = {} } = {}) {
  activeLedger = appendDiagEvent(activeLedger, eventType, {
    severity,
    appVersion: runtimeCtx.appVersion,
    platform: runtimeCtx.platform,
    meta
  });
  saveToLocalStorage(activeLedger);
  if (persistFn) persistFn(activeLedger);
  if (remoteSink) {
    try { remoteSink({ type: eventType, severity, ...runtimeCtx, meta: sanitizeMeta(meta), ts: new Date().toISOString() }); } catch {}
  }
  try {
    if (typeof window !== 'undefined') {
      window.__MANTRA_DIAGNOSTICS__ = activeLedger;
    }
  } catch {
    // ignore
  }
  return activeLedger;
}

export function initDiagnostics({ appVersion = 'unknown', platform = 'web', getExtras = null } = {}) {
  runtimeCtx = { appVersion, platform };
  activeLedger = loadFromLocalStorage();

  if (typeof window !== 'undefined') {
    window.__MANTRA_DIAGNOSTICS__ = activeLedger;
    window.getMantraDiagnostics = () => ({
      summary: summarizeDiagnostics(activeLedger),
      ...(typeof getExtras === 'function' ? getExtras() : {}),
      recentEvents: activeLedger.recentEvents.slice(0, 30)
    });
    window.exportMantraDiagnostics = () => JSON.stringify(window.getMantraDiagnostics(), null, 2);

    if (!listenersInstalled) {
      listenersInstalled = true;
      window.addEventListener('error', (event) => {
        const target = event?.target;
        if (target && target !== window && (target.tagName === 'IMG' || target.tagName === 'SCRIPT' || target.tagName === 'LINK')) {
          const src = String(target.currentSrc || target.src || target.href || '').split('?')[0].slice(-80);
          trackEvent('image_error', { severity: 'warn', meta: { tag: target.tagName, src } });
          return;
        }
        trackEvent('js_error', {
          severity: 'error',
          meta: {
            msg: String(event?.message || 'Script error').slice(0, 140),
            file: String(event?.filename || '').split('/').pop().slice(0, 60),
            line: Number(event?.lineno || 0)
          }
        });
      }, true);

      window.addEventListener('unhandledrejection', (event) => {
        const reason = event?.reason;
        trackEvent('unhandled_rejection', {
          severity: 'error',
          meta: {
            msg: String(reason?.message || reason || 'Promise rejected').slice(0, 140)
          }
        });
      });
    }
  }

  trackEvent('app_launch', { severity: 'info', meta: { platform } });
  return activeLedger;
}
