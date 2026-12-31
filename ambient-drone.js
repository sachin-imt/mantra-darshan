/**
 * Subtle Offline Sacred Vibration Drone (ambient-drone.js)
 *
 * Pure Web Audio API synthesis (0 bytes downloaded, 100% offline).
 * Fixed whisper-low volume (~Sa-Pa-Sa 108 Hz / 162 Hz / 216 Hz / 324 Hz
 * harmonic tanpura-like drone with gentle low-pass warmth & slow breathing).
 *
 * Automatically:
 *  - Fades in gently on Darshan (after user gesture)
 *  - Fades gradually on Pause / Resume (no sudden cuts!)
 *  - Gently dips and blooms when switching to a different deity
 *  - Fades rapidly to silence only during the Listening mic window (zero interference)
 *  - Intentionally exposes NO volume control (fixed pure low-level vibration)
 */

const FIXED_MASTER_GAIN = 0.032; // Very low, serene background vibration
const SILENCE_GAIN = 0.0001;

let ctx = null;
let masterGain = null;
let nodes = [];
let active = false;
let currentGainValue = SILENCE_GAIN;
let transitionTimer = null;

function ensureGraph() {
  if (ctx) return true;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;

  ctx = new AudioCtx();
  masterGain = ctx.createGain();
  masterGain.gain.value = SILENCE_GAIN;

  // Warm sanctuary low-pass filter so harmonics stay silky and never harsh
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 390;
  filter.Q.value = 0.7;

  masterGain.connect(filter);
  filter.connect(ctx.destination);

  // Sacred resonant fifth harmonics anchored at 108 Hz (Sa - Pa - Sa2 - Pa2)
  const voices = [
    { freq: 108.0, type: 'sine', amp: 0.48, lfoHz: 0.055, lfoDepth: 0.08 },
    { freq: 162.0, type: 'sine', amp: 0.24, lfoHz: 0.072, lfoDepth: 0.06 },
    { freq: 216.0, type: 'triangle', amp: 0.14, lfoHz: 0.041, lfoDepth: 0.05 },
    { freq: 324.0, type: 'sine', amp: 0.06, lfoHz: 0.09, lfoDepth: 0.03 }
  ];

  nodes = voices.map((v) => {
    const osc = ctx.createOscillator();
    osc.type = v.type;
    osc.frequency.value = v.freq;

    const g = ctx.createGain();
    g.gain.value = v.amp;

    // Gentle organic breathing LFO so the vibration feels alive, like a real tanpura
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = v.lfoHz;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = v.lfoDepth;

    lfo.connect(lfoGain);
    lfoGain.connect(g.gain);

    osc.connect(g);
    g.connect(masterGain);

    osc.start();
    lfo.start();
    return { osc, lfo, g, lfoGain };
  });

  return true;
}

function clearTransitionTimer() {
  if (transitionTimer) {
    clearTimeout(transitionTimer);
    transitionTimer = null;
  }
}

function safeCurrentGain() {
  if (!masterGain) return SILENCE_GAIN;
  return Math.max(SILENCE_GAIN, masterGain.gain.value || currentGainValue || SILENCE_GAIN);
}

/**
 * Smoothly fade the sacred drone in over fadeSec seconds.
 */
export function startSacredDrone(fadeSec = 2.6) {
  try {
    clearTransitionTimer();
    if (!ensureGraph()) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const fromVal = safeCurrentGain();
    const dur = Math.max(0.25, Number(fadeSec) || 2.6);
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(fromVal, now);
    masterGain.gain.exponentialRampToValueAtTime(FIXED_MASTER_GAIN, now + dur);
    currentGainValue = FIXED_MASTER_GAIN;
    active = true;
  } catch {
    // non-fatal if browser blocks autoplay until next tap
  }
}

/**
 * Smoothly fade the sacred drone out.
 * Pass boolean `true` for fast mic-open silencing (0.22s), or a duration in seconds.
 */
export function stopSacredDrone(fadeOrFast = 2.0) {
  clearTransitionTimer();
  if (!ctx || !masterGain) return;
  try {
    const fadeSec = typeof fadeOrFast === 'number'
      ? Math.max(0.15, fadeOrFast)
      : (fadeOrFast ? 0.22 : 2.0);
    const now = ctx.currentTime;
    const fromVal = safeCurrentGain();
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(fromVal, now);
    masterGain.gain.exponentialRampToValueAtTime(SILENCE_GAIN, now + fadeSec);
    currentGainValue = SILENCE_GAIN;
    active = false;
  } catch {
    // ignore
  }
}

/**
 * Gradually dip the drone down and gently bloom back up when moving to a
 * different deity so the transition feels calm and continuous rather than abrupt.
 */
export function transitionSacredDroneForNewDeity(fadeOutSec = 0.9, fadeInSec = 2.8) {
  clearTransitionTimer();
  if (!ctx || !masterGain || !active) {
    startSacredDrone(fadeInSec);
    return;
  }
  try {
    const now = ctx.currentTime;
    const fromVal = safeCurrentGain();
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(fromVal, now);
    masterGain.gain.exponentialRampToValueAtTime(SILENCE_GAIN, now + fadeOutSec);
    currentGainValue = SILENCE_GAIN;

    transitionTimer = setTimeout(() => {
      transitionTimer = null;
      startSacredDrone(fadeInSec);
    }, Math.round(fadeOutSec * 1000) + 120);
  } catch {
    startSacredDrone(fadeInSec);
  }
}

export function isSacredDroneActive() {
  return active;
}
