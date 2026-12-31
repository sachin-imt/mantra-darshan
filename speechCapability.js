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
    label: 'Works Offline',
    subtitle: 'Simple & fast · One-time download',
    modelId: 'Xenova/whisper-base',
    approxSizeMB: 75,
    minFreeDiskMB: 150, // >= 2x model size buffer
    description: 'Recognizes chants right on your phone, even without internet.'
  },
  balanced_hybrid: {
    id: 'balanced_hybrid',
    label: 'Best Accuracy',
    subtitle: 'Offline + smart online help',
    modelId: 'Xenova/whisper-base',
    approxSizeMB: 75,
    minFreeDiskMB: 150,
    description: 'Uses fast online matching first, and switches to offline backup automatically if needed.'
  },
  small_multilingual: {
    id: 'small_multilingual',
    label: 'Extra Detailed Offline',
    subtitle: 'Larger download · Needs more memory',
    modelId: 'Xenova/whisper-small',
    approxSizeMB: 240,
    minFreeDiskMB: 480, // >= 2x model size buffer
    description: 'Higher accuracy without internet on phones with extra space and memory.'
  }
};

export const PRIMARY_TIER_ORDER = [
  'balanced_hybrid',
  'small_multilingual'
];

// Demoted fallback kept out of primary picker (still resolves legacy saved settings)
export const LEGACY_MODEL_TO_TIER = {
  'Xenova/whisper-base': 'balanced_hybrid',
  'Xenova/whisper-base.en': 'balanced_hybrid',
  'Xenova/whisper-tiny.en': 'balanced_hybrid',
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
    badge: baseDiskOk ? 'Great choice' : `Needs ${SPEECH_TIERS.base_multilingual.minFreeDiskMB} MB free`,
    reason: baseDiskOk
      ? 'Works right on your phone with no internet needed.'
      : `Please free up at least ${SPEECH_TIERS.base_multilingual.minFreeDiskMB} MB of space first.`
  };

  // --- Balanced Hybrid (Base local + cloud escalation when online & budgeted) ---
  const hybridReady = Boolean(caps?.online && caps?.cloudAvailable);
  const hybridEval = {
    ...SPEECH_TIERS.balanced_hybrid,
    status: hybridReady && baseDiskOk ? 'recommended' : (baseDiskOk ? 'eligible' : 'warning'),
    eligible: baseDiskOk,
    badge: hybridReady ? 'Recommended' : 'Ready when online',
    reason: hybridReady
      ? 'Uses fast online matching first, with offline backup ready whenever needed.'
      : 'Works offline now, and uses fast online matching whenever you are connected.'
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
  let smallBadge = 'Ready to use';
  let smallReason = 'Your phone has enough space and memory for this option.';

  if (wasDowngraded) {
    smallStatus = 'warning';
    smallBadge = 'May reload on this device';
    smallReason = 'This option struggled earlier on your phone. Best Accuracy above is smoother here.';
  } else if (isConstrainedContainer || isIOS) {
    smallStatus = 'warning';
    smallBadge = 'May reload on this device';
    smallReason = isIOS
      ? 'May slow down or reload on iPhone browsers. Best Accuracy above works much smoother.'
      : 'Works best inside the installed Android app — may reload in a browser.';
  } else if (!smallDiskOk) {
    smallStatus = 'warning';
    smallBadge = 'Needs more space';
    smallReason = `Needs ${SPEECH_TIERS.small_multilingual.minFreeDiskMB} MB free space (${freeDisk} MB available right now).`;
  } else if (!memOk) {
    smallStatus = 'warning';
    smallBadge = 'May reload on this device';
    smallReason = caps?.lowMemory
      ? 'Your phone is low on memory right now — Best Accuracy above will be smoother.'
      : 'Best Accuracy above will run faster and smoother on this phone.';
  }

  const smallEval = {
    ...SPEECH_TIERS.small_multilingual,
    status: smallStatus,
    eligible: smallStatus === 'eligible',
    badge: smallBadge,
    reason: smallReason
  };

  // Always default to Best Accuracy (offline + smart online help)
  const recommendedTier = 'balanced_hybrid';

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
