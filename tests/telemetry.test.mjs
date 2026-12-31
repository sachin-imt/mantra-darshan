import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createEmptyDiagLedger,
  appendDiagEvent,
  summarizeDiagnostics,
  MAX_DIAG_EVENTS
} from '../telemetry.js';

test('tracks failure counters and strips sensitive fields', () => {
  let ledger = createEmptyDiagLedger();
  ledger = appendDiagEvent(ledger, 'app_launch', { appVersion: 'v69', platform: 'android-apk' });
  ledger = appendDiagEvent(ledger, 'chant_match_ok', { appVersion: 'v69', platform: 'android-apk', meta: { engine: 'gemini', latencyMs: 620 } });
  ledger = appendDiagEvent(ledger, 'chant_match_miss', { appVersion: 'v69', platform: 'android-apk', meta: { engine: 'whisper' } });
  ledger = appendDiagEvent(ledger, 'gemini_error', {
    severity: 'error',
    appVersion: 'v69',
    platform: 'android-apk',
    meta: { status: 502, apiKey: 'AIzaSECRET', transcript: 'private chant', audioBase64: 'AAAA' }
  });

  const summary = summarizeDiagnostics(ledger);
  assert.equal(summary.counters.totalLaunches, 1);
  assert.equal(summary.counters.totalMatches, 1);
  assert.equal(summary.counters.matchMisses, 1);
  assert.equal(summary.counters.geminiErrors, 1);
  assert.equal(summary.totalErrors, 1);
  assert.equal(summary.matchRatePct, 50);
  assert.equal(summary.byVersion.v69.launches, 1);
  assert.equal(summary.byVersion.v69.errors, 1);

  const errEvt = ledger.recentEvents[0];
  assert.equal(errEvt.type, 'gemini_error');
  assert.equal(errEvt.meta.status, 502);
  assert.equal('apiKey' in errEvt.meta, false);
  assert.equal('transcript' in errEvt.meta, false);
  assert.equal('audioBase64' in errEvt.meta, false);
});

test('caps ring buffer cleanly at MAX_DIAG_EVENTS', () => {
  let ledger = createEmptyDiagLedger();
  for (let i = 0; i < MAX_DIAG_EVENTS + 25; i++) {
    ledger = appendDiagEvent(ledger, 'js_error', { severity: 'error', appVersion: 'v69', meta: { i } });
  }
  assert.equal(ledger.recentEvents.length, MAX_DIAG_EVENTS);
  assert.equal(ledger.counters.jsErrors, MAX_DIAG_EVENTS + 25);
});
