import assert from 'node:assert/strict';
import {
  evaluateSpeechTiers,
  getSafeFallbackTier,
  recordTierDowngrade,
  getTierDowngrade,
  clearTierDowngrade,
  DOWNGRADE_STORAGE_KEY
} from '../speechCapability.js';

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k)
  };
}

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS: ${name}`);
}

test('Low disk (< 480 MB) blocks small_multilingual with 2x headroom warning', () => {
  const res = evaluateSpeechTiers({
    platform: 'android',
    container: 'native',
    freeDiskMB: 300,
    availMemMB: 2800,
    totalMemMB: 8192,
    lowMemory: false,
    online: true,
    cloudAvailable: true,
    downgradedSmall: null
  });
  assert.equal(res.tiers.small_multilingual.eligible, false);
  assert.equal(res.tiers.small_multilingual.status, 'warning');
  assert.match(res.tiers.small_multilingual.reason, /480 MB/);
  assert.equal(res.tiers.base_multilingual.eligible, true);
  assert.equal(res.recommendedTier, 'balanced_hybrid');
});

test('iOS Safari / WebView marks small_multilingual as warning ("May reload on this device")', () => {
  const res = evaluateSpeechTiers({
    platform: 'ios',
    container: 'browser',
    freeDiskMB: 5000,
    availMemMB: null,
    totalMemMB: null,
    deviceMemoryGB: 8,
    lowMemory: false,
    online: true,
    cloudAvailable: true,
    downgradedSmall: null
  });
  assert.equal(res.tiers.small_multilingual.eligible, false);
  assert.equal(res.tiers.small_multilingual.status, 'warning');
  assert.equal(res.tiers.small_multilingual.badge, 'May reload on this device');
  assert.equal(res.tiers.base_multilingual.eligible, true);
});

test('Android WebView marks small_multilingual as warning (constrained container)', () => {
  const res = evaluateSpeechTiers({
    platform: 'android',
    container: 'capacitor-webview',
    freeDiskMB: 4000,
    availMemMB: 2500,
    totalMemMB: 8192,
    lowMemory: false,
    online: false,
    cloudAvailable: false,
    downgradedSmall: null
  });
  assert.equal(res.tiers.small_multilingual.eligible, false);
  assert.equal(res.tiers.small_multilingual.badge, 'May reload on this device');
  assert.equal(res.recommendedTier, 'balanced_hybrid');
});

test('Capable native Android unlocks small_multilingual as eligible', () => {
  const res = evaluateSpeechTiers({
    platform: 'android',
    container: 'native',
    freeDiskMB: 2400,
    availMemMB: 2400,
    totalMemMB: 8192,
    lowMemory: false,
    online: true,
    cloudAvailable: true,
    downgradedSmall: null
  });
  assert.equal(res.tiers.small_multilingual.eligible, true);
  assert.equal(res.tiers.small_multilingual.status, 'eligible');
  assert.equal(res.tiers.small_multilingual.badge, 'Ready to use');
});

test('Native Android lowMemory=true blocks small_multilingual', () => {
  const res = evaluateSpeechTiers({
    platform: 'android',
    container: 'native',
    freeDiskMB: 2400,
    availMemMB: 1800,
    totalMemMB: 6144,
    lowMemory: true,
    online: true,
    cloudAvailable: false,
    downgradedSmall: null
  });
  assert.equal(res.tiers.small_multilingual.eligible, false);
  assert.equal(res.tiers.small_multilingual.status, 'warning');
  assert.match(res.tiers.small_multilingual.reason, /low on memory/i);
});

test('OOM/timeout downgrade persists and keeps small_multilingual gated on next launch', () => {
  const storage = createMemoryStorage();
  recordTierDowngrade('small_multilingual', 'OOM during Whisper init', storage);
  const rec = getTierDowngrade('small_multilingual', storage);
  assert.ok(rec);
  assert.equal(rec.reason, 'OOM during Whisper init');
  assert.ok(storage.getItem(DOWNGRADE_STORAGE_KEY).includes('OOM'));

  const res = evaluateSpeechTiers({
    platform: 'android',
    container: 'native',
    freeDiskMB: 3000,
    availMemMB: 3000,
    totalMemMB: 8192,
    lowMemory: false,
    online: true,
    cloudAvailable: true,
    downgradedSmall: rec
  });
  assert.equal(res.tiers.small_multilingual.eligible, false);
  assert.equal(res.tiers.small_multilingual.badge, 'May reload on this device');
  assert.match(res.tiers.small_multilingual.reason, /struggled earlier/i);
  assert.equal(getSafeFallbackTier(true), 'balanced_hybrid');
  assert.equal(getSafeFallbackTier(false), 'base_multilingual');

  clearTierDowngrade('small_multilingual', storage);
  assert.equal(getTierDowngrade('small_multilingual', storage), null);
});

console.log(`\nALL ${passed} SPEECH CAPABILITY TESTS PASSED`);
