/**
 * Subtle Offline Sacred Vibration Drone (ambient-drone.js)
 *
 * Pure Web Audio API synthesis (0 bytes downloaded, 100% offline).
 * Fixed whisper-low volume (~Sa-Pa-Sa 108 Hz / 162 Hz / 216 Hz / 324 Hz
 * harmonic tanpura-like drone with gentle low-pass warmth & slow breathing).
 *
 * Automatically:
 *  - Starts gently on Darshan (after user gesture)
 *  - Fades to silence during the Listening mic window (zero interference)
 *  - Stops cleanly when returning Home or tab is hidden
 *  - Intentionally exposes NO volume control (fixed pure low-level vibration)
 */

const FIXED_MASTER_GAIN = 0.032; // Very low, serene background vibration

let ctx = null;
let masterGain = null;
let nodes = [];
let active = false;

function ensureGraph() {
  if (ctx) return true;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;

  ctx = new AudioCtx();
  masterGain = ctx.createGain();
  masterGain.gain.value = 0.0001;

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

export function startSacredDrone() {
  try {
    if (!ensureGraph()) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(FIXED_MASTER_GAIN, now + 2.4);
    active = true;
  } catch {
    // non-fatal if browser blocks autoplay until next tap
  }
}

export function stopSacredDrone(fast = false) {
  if (!ctx || !masterGain) return;
  try {
    const now = ctx.currentTime;
    const fadeSec = fast ? 0.18 : 1.1;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);
    active = false;
  } catch {
    // ignore
  }
}

export function isSacredDroneActive() {
  return active;
}
