/**
 * Capability-Gated Offline Speech Model Selector (speechCapability.js)
 *
 * Pure ES module loaded directly by the browser & Capacitor APK (zero build step).
 * Mirror TypeScript specification lives at src/services/speechCapability.ts.
 *
 * Three primary tiers:
 *  - base_multilingual  (~75 MB, Xenova/whisper-base)   — default fast & safe offline tier
 *  - balanced_hybrid    (~75 MB + Gemini 3.5 Flash-Lite) — instant local Base + cloud escalation on low-confidence clips
 *  - small_multilingual (~240 MB, Xenova/whisper-small) — opt-in HD offline tier, strictly device-gated
 */

export const DOWNGRADE_STORAGE_KEY = 'md_speech_downgrade_v1';

export const SPEECH_TIERS = {
  base_multilingual: {
    id: 'base_multilingual',
    label: 'Base Multilingual',
    subtitle: 'Recommended · Fast & safe',
    modelId: 'Xenova/whisper-base',
    approxSizeMB: 75,
    minFreeDiskMB: 150, // >= 2x model size buffer
    description: '100% offline Sanskrit, Hindi, Punjabi & English recognition with lowest crash risk.'
  },
  balanced_hybrid: {
    id: 'balanced_hybrid',
    label: 'Balanced Hybrid',
    subtitle: 'Base + Smart Cloud Match',
    modelId: 'Xenova/whisper-base',
    approxSizeMB: 75,
    minFreeDiskMB: 150,
    description: 'Runs Base offline first; auto-escalates ambiguous chants to Gemini 3.5 Flash-Lite when online & within your $20/mo budget.'
  },
  small_multilingual: {
    id: 'small_multilingual',
    label: 'Small Multilingual',
    subtitle: 'Optional HD · Device-gated',
    modelId: 'Xenova/whisper-small',
    approxSizeMB: 240,
    minFreeDiskMB: 480, // >= 2x model size buffer
    description: 'Higher offline multilingual accuracy; requires generous free RAM & storage.'
  }
};

export const PRIMARY_TIER_ORDER = [
  'base_multilingual',
  'balanced_hybrid',
  'small_multilingual'
];

// Demoted fallback kept out of primary picker (still resolves legacy saved settings)
export const LEGACY_MODEL_TO_TIER = {
  'Xenova/whisper-base': 'base_multilingual',
  'Xenova/whisper-base.en': 'base_multilingual',
  'Xenova/whisper-tiny.en': 'base_multilingual',
  'Xenova/whisper-small': 'small_multilingual'
};

export function modelIdForTier(tierId) {
  return (SPEECH_TIERS[tierId] || SPEECH_TIERS.base_multilingual).modelId;
}

export function getTierDowngrade(tierId, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return null;
  try {
    const map = JSON.parse(storage.getItem(DOWNGRADE_STORAGE_KEY) || '{}');
    return map?.[tierId] || null;
  } catch {
    return null;
  }
}

export function recordTierDowngrade(tierId, reason, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return;
  try {
    const map = JSON.parse(storage.getItem(DOWNGRADE_STORAGE_KEY) || '{}');
    map[tierId] = {
      tierId,
      reason: String(reason || 'Load or memory failure'),
      ts: new Date().toISOString()
    };
    storage.setItem(DOWNGRADE_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

export function clearTierDowngrade(tierId, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return;
  try {
    const map = JSON.parse(storage.getItem(DOWNGRADE_STORAGE_KEY) || '{}');
    if (map && map[tierId]) {
      delete map[tierId];
      storage.setItem(DOWNGRADE_STORAGE_KEY, JSON.stringify(map));
    }
  } catch {
    // ignore
  }
}

function detectPlatformAndContainer(win = typeof window !== 'undefined' ? window : null, nav = typeof navigator !== 'undefined' ? navigator : null) {
  const ua = String(nav?.userAgent || '');
  const plat = String(nav?.platform || '');
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (plat === 'MacIntel' && (nav?.maxTouchPoints || 0) > 1);
  const isAndroid = /Android/i.test(ua);
  const platform = isIOS ? 'ios' : isAndroid ? 'android' : 'web';

  const isCapNative = Boolean(win?.Capacitor?.isNativePlatform?.());
  const isAndroidWebView = isAndroid && /; wv\)/i.test(ua);
  const container = isCapNative
    ? (win?.Capacitor?.Plugins?.MantraSpeech?.getDeviceCapabilities ? 'native' : 'capacitor-webview')
    : (isAndroidWebView ? 'capacitor-webview' : 'browser');

  return { platform, container };
}

/**
 * Gathers platform, container, disk headroom, and memory signals.
 * Prefers native Capacitor Android `ActivityManager.MemoryInfo` + `StatFs` when available;
 * uses `navigator.deviceMemory` only as a weak hint on web.
 */
export async function detectSpeechCapabilities(overrides = {}) {
  const { platform, container } = detectPlatformAndContainer();
  let freeDiskMB = null;
  let availMemMB = null;
  let totalMemMB = null;
  let lowMemory = false;
  let memorySource = 'unknown';

  const nativePlugin = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.MantraSpeech : null;
  if (nativePlugin?.getDeviceCapabilities) {
    try {
      const info = await nativePlugin.getDeviceCapabilities();
      if (Number.isFinite(info?.freeDiskBytes)) freeDiskMB = Math.round(info.freeDiskBytes / (1024 * 1024));
      if (Number.isFinite(info?.availMemBytes)) availMemMB = Math.round(info.availMemBytes / (1024 * 1024));
      if (Number.isFinite(info?.totalMemBytes)) totalMemMB = Math.round(info.totalMemBytes / (1024 * 1024));
      lowMemory = Boolean(info?.lowMemory);
      memorySource = 'native';
    } catch {
      // fall through to web hints
    }
  }

  if (freeDiskMB === null && typeof navigator !== 'undefined' && navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      if (Number.isFinite(est?.quota) && Number.isFinite(est?.usage)) {
        freeDiskMB = Math.max(0, Math.round((est.quota - est.usage) / (1024 * 1024)));
      }
    } catch {
      // unknown disk headroom
    }
  }

  const deviceMemoryGB = typeof navigator !== 'undefined' && Number.isFinite(navigator.deviceMemory)
    ? Number(navigator.deviceMemory)
    : null;
  if (memorySource === 'unknown' && deviceMemoryGB !== null) {
    memorySource = 'weak_hint';
  }

  const caps = {
    platform,
    container,
    freeDiskMB,
    availMemMB,
    totalMemMB,
    lowMemory,
    deviceMemoryGB,
    memorySource,
    online: typeof navigator !== 'undefined' ? navigator.onLine !== false : true,
    cloudAvailable: false,
    downgradedSmall: getTierDowngrade('small_multilingual'),
    ...overrides
  };

  return caps;
}

/**
 * Pure capability-gating evaluation across all three tiers.
 * Returns { recommendedTier, tiers: { base_multilingual, balanced_hybrid, small_multilingual } }
 */
export function evaluateSpeechTiers(caps) {
  const freeDisk = caps?.freeDiskMB;
  const hasDiskInfo = Number.isFinite(freeDisk);
  const isConstrainedContainer = caps?.container === 'browser' || caps?.container === 'capacitor-webview';
  const isIOS = caps?.platform === 'ios';

  // --- Base Multilingual (~75 MB, requires >= 150 MB free disk) ---
  const baseDiskOk = !hasDiskInfo || freeDisk >= SPEECH_TIERS.base_multilingual.minFreeDiskMB;
  const baseEval = {
    ...SPEECH_TIERS.base_multilingual,
    status: baseDiskOk ? 'recommended' : 'warning',
    eligible: baseDiskOk,
    badge: baseDiskOk ? 'Recommended' : `Low storage (< ${SPEECH_TIERS.base_multilingual.minFreeDiskMB} MB)`,
    reason: baseDiskOk
      ? 'Fast, private, lowest crash risk across Android, iOS & browsers.'
      : `Needs at least ${SPEECH_TIERS.base_multilingual.minFreeDiskMB} MB free storage (2× model buffer).`
  };

  // --- Balanced Hybrid (Base local + cloud escalation when online & budgeted) ---
  const hybridReady = Boolean(caps?.online && caps?.cloudAvailable);
  const hybridEval = {
    ...SPEECH_TIERS.balanced_hybrid,
    status: hybridReady && baseDiskOk ? 'recommended' : (baseDiskOk ? 'eligible' : 'warning'),
    eligible: baseDiskOk,
    badge: hybridReady ? 'Recommended · Smart Cloud' : 'Online fallback ready',
    reason: hybridReady
      ? 'Instant Base offline match; escalates ambiguous chants to Gemini 3.5 Flash-Lite within your $20/mo cap.'
      : 'Uses Base offline; auto-enables Gemini escalation whenever online & budget allows.'
  };

  // --- Small Multilingual (~240 MB, strictly device-gated) ---
  const smallDiskOk = !hasDiskInfo || freeDisk >= SPEECH_TIERS.small_multilingual.minFreeDiskMB;
  const hasNativeMem = Number.isFinite(caps?.availMemMB) || Number.isFinite(caps?.totalMemMB);
  const memOk = !caps?.lowMemory && (
    hasNativeMem
      ? ((Number(caps.availMemMB) >= 1200) || (Number(caps.totalMemMB) >= 4096 && Number(caps.availMemMB ?? 1200) >= 800))
      : (Number(caps?.deviceMemoryGB || 0) >= 6 && !isIOS)
  );
  const wasDowngraded = Boolean(caps?.downgradedSmall);

  let smallStatus = 'eligible';
  let smallBadge = 'Eligible · HD Offline';
  let smallReason = 'Device storage and memory clear the threshold for HD offline Whisper.';

  if (wasDowngraded) {
    smallStatus = 'warning';
    smallBadge = 'May reload on this device';
    smallReason = `Previously downgraded (${caps.downgradedSmall.reason}). Base or Balanced Hybrid is safer here.`;
  } else if (isConstrainedContainer || isIOS) {
    smallStatus = 'warning';
    smallBadge = 'May reload on this device';
    smallReason = isIOS
      ? 'iOS browsers & WebViews cap tab memory (~300–500 MB), so Small Multilingual can trigger reloads.'
      : 'Browser/WebView sessions constrain WASM memory; native Android app is recommended for Small Multilingual.';
  } else if (!smallDiskOk) {
    smallStatus = 'warning';
    smallBadge = 'Low free storage';
    smallReason = `Needs >= ${SPEECH_TIERS.small_multilingual.minFreeDiskMB} MB free disk (2× model buffer); ${freeDisk} MB available.`;
  } else if (!memOk) {
    smallStatus = 'warning';
    smallBadge = 'May reload on this device';
    smallReason = caps?.lowMemory
      ? 'System reported low memory state — Small Multilingual may crash or reload.'
      : 'Available memory did not clear the HD offline threshold; Base or Balanced Hybrid is safer.';
  }

  const smallEval = {
    ...SPEECH_TIERS.small_multilingual,
    status: smallStatus,
    eligible: smallStatus === 'eligible',
    badge: smallBadge,
    reason: smallReason
  };

  // Pick safest recommended default tier
  const recommendedTier = hybridReady && baseDiskOk ? 'balanced_hybrid' : 'base_multilingual';

  return {
    recommendedTier,
    tiers: {
      base_multilingual: baseEval,
      balanced_hybrid: hybridEval,
      small_multilingual: smallEval
    }
  };
}

/**
 * Returns the safe downgrade target when `small_multilingual` fails/OOMs/times out.
 */
export function getSafeFallbackTier(cloudAvailable = false) {
  return cloudAvailable ? 'balanced_hybrid' : 'base_multilingual';
}
