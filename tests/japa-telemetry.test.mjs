import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createEmptyLedger,
  normalizeLedger,
  mergeLedgers,
  incrementDeityClick,
  recordDeityDarshan,
  getDashboardData,
  summarizeLedger,
  getDisplayMalaProgress,
  formatOrdinal
} from '../japa-telemetry.js';

test('increments counts and completed 108 malas per deity', () => {
  let ledger = createEmptyLedger();
  for (let i = 0; i < 107; i++) {
    ledger = incrementDeityClick(ledger, 'hanuman', 'v55', '2026-12-31T10:00:00.000Z');
  }
  assert.equal(ledger.totalClicks, 107);
  assert.equal(ledger.completedMalas, 0);
  assert.equal(ledger.byDeity.hanuman.clicks, 107);
  assert.equal(ledger.byDeity.hanuman.malas, 0);

  ledger = incrementDeityClick(ledger, 'hanuman', 'v55', '2026-12-31T10:05:00.000Z');
  assert.equal(ledger.totalClicks, 108);
  assert.equal(ledger.completedMalas, 1);
  assert.equal(ledger.byDeity.hanuman.malas, 1);
  assert.equal(ledger.byAppVersion.v55, 108);

  ledger = incrementDeityClick(ledger, 'shiva', 'v56', '2027-01-01T08:00:00.000Z');
  assert.equal(ledger.totalClicks, 109);
  assert.equal(ledger.completedMalas, 1);
  assert.equal(ledger.byDeity.hanuman.clicks, 108);
  assert.equal(ledger.byDeity.shiva.clicks, 1);
  assert.equal(ledger.byAppVersion.v56, 1);
  assert.equal(ledger.lastDeityId, 'shiva');
});

test('tracks multiple 108 malas completed in a single sitting without double-counting', () => {
  let ledger = createEmptyLedger();
  const sessionId = 's_multi_1';
  const startedAt = '2026-12-31T06:00:00.000Z';

  for (let c = 1; c <= 324; c++) {
    ledger = incrementDeityClick(
      ledger,
      'shiva',
      'v55',
      `2026-12-31T06:${String(Math.floor(c / 60)).padStart(2, '0')}:${String(c % 60).padStart(2, '0')}.000Z`,
      { id: sessionId, clicks: c, startedAt }
    );
  }

  assert.equal(ledger.totalClicks, 324);
  assert.equal(ledger.completedMalas, 3);
  assert.equal(ledger.bestSessionMalas, 3);
  assert.equal(ledger.multiMalaSessions, 1);
  assert.equal(ledger.byDeity.shiva.bestSessionMalas, 3);
  assert.equal(ledger.byDeity.shiva.bestSessionClicks, 324);
  assert.equal(ledger.byDeity.shiva.multiMalaSessions, 1);
  assert.equal(ledger.completedSessions.length, 1);
  assert.equal(ledger.completedSessions[0].malas, 3);
});

test('display mala progress wraps cleanly from 108 back to 1', () => {
  assert.deepEqual(getDisplayMalaProgress(0), { countInMala: 0, completedMalas: 0, pct: 0 });
  assert.deepEqual(getDisplayMalaProgress(108), { countInMala: 108, completedMalas: 1, pct: 100 });
  assert.deepEqual(getDisplayMalaProgress(109), { countInMala: 1, completedMalas: 1, pct: 0.9 });
  assert.deepEqual(getDisplayMalaProgress(216), { countInMala: 108, completedMalas: 2, pct: 100 });
  assert.equal(formatOrdinal(1), '1st');
  assert.equal(formatOrdinal(2), '2nd');
  assert.equal(formatOrdinal(3), '3rd');
  assert.equal(formatOrdinal(11), '11th');
  assert.equal(formatOrdinal(21), '21st');
});

test('monotonic merge recovers counts and sessions when one storage layer is wiped or older', () => {
  let v55 = createEmptyLedger();
  for (let i = 0; i < 10; i++) v55 = incrementDeityClick(v55, 'hanuman', 'v55', '2026-12-31T09:00:00.000Z');
  for (let i = 0; i < 4; i++) v55 = incrementDeityClick(v55, 'rahu', 'v55', '2026-12-31T09:05:00.000Z');
  for (let c = 1; c <= 216; c++) {
    v55 = incrementDeityClick(v55, 'hanuman', 'v55', '2026-12-31T09:15:00.000Z', {
      id: 's_han_2m', clicks: c, startedAt: '2026-12-31T09:10:00.000Z'
    });
  }

  let wipedLS = createEmptyLedger();
  for (let i = 0; i < 230; i++) wipedLS = incrementDeityClick(wipedLS, 'hanuman', 'v56', '2027-01-01T09:00:00.000Z');
  for (let i = 0; i < 7; i++) wipedLS = incrementDeityClick(wipedLS, 'shiva', 'v56', '2027-01-01T09:10:00.000Z');

  const merged = mergeLedgers(v55, wipedLS, null);
  assert.equal(merged.byDeity.hanuman.clicks, 230);
  assert.equal(merged.byDeity.rahu.clicks, 4);
  assert.equal(merged.byDeity.shiva.clicks, 7);
  assert.equal(merged.totalClicks, 241);
  assert.equal(merged.bestSessionMalas, 2);
  assert.equal(merged.completedSessions.length, 1);
  assert.equal(merged.completedSessions[0].id, 's_han_2m');
  assert.equal(merged.lastDeityId, 'shiva');
});

test('handles corrupt or empty stored JSON gracefully', () => {
  assert.deepEqual(normalizeLedger('{not-json'), createEmptyLedger());
  assert.deepEqual(normalizeLedger(null), createEmptyLedger());
  assert.deepEqual(normalizeLedger(''), createEmptyLedger());
});

test('summarizes deities sorted by click count', () => {
  let ledger = createEmptyLedger();
  ledger = incrementDeityClick(ledger, 'ganesha', 'v55', '2026-12-31T10:00:00.000Z');
  ledger = incrementDeityClick(ledger, 'shiva', 'v55', '2026-12-31T10:01:00.000Z');
  ledger = incrementDeityClick(ledger, 'shiva', 'v55', '2026-12-31T10:02:00.000Z');
  ledger = incrementDeityClick(ledger, 'shiva', 'v55', '2026-12-31T10:03:00.000Z');
  const summary = summarizeLedger(ledger);
  assert.equal(summary.totalClicks, 4);
  assert.equal(summary.deityCount, 2);
  assert.equal(summary.topDeities[0].deityId, 'shiva');
  assert.equal(summary.topDeities[0].clicks, 3);
  assert.equal(summary.topDeities[1].deityId, 'ganesha');
});

test('tracks daily history, deity visualizations, and exact rolling 24h stats', () => {
  const now = Date.parse('2027-01-01T12:00:00.000Z');
  const twoDaysAgo = '2026-12-30T10:00:00.000Z';
  const twoHoursAgo = '2027-01-01T10:00:00.000Z';

  let ledger = createEmptyLedger();
  ledger = recordDeityDarshan(ledger, 'hanuman', 'v73', twoDaysAgo);
  ledger = incrementDeityClick(ledger, 'hanuman', 'v73', twoDaysAgo);

  ledger = recordDeityDarshan(ledger, 'shiva', 'v73', twoHoursAgo);
  ledger = recordDeityDarshan(ledger, 'shiva', 'v73', twoHoursAgo);
  for (let i = 0; i < 108; i++) {
    ledger = incrementDeityClick(ledger, 'shiva', 'v73', twoHoursAgo);
  }

  const dash = getDashboardData(ledger, now);
  assert.equal(dash.totalClicks, 109);
  assert.equal(dash.totalMalas, 1);
  assert.equal(dash.totalDarshans, 3);
  assert.equal(dash.last24h.clicks, 108);
  assert.equal(dash.last24h.darshans, 2);
  assert.equal(dash.last24h.malas, 1);
  assert.equal(dash.byDate.length, 2);
  assert.equal(dash.byDeity[0].deityId, 'shiva');
  assert.equal(dash.byDeity[0].malas, 1);
  assert.equal(dash.byDeity[0].darshans, 2);
  assert.equal(dash.byDeity[1].deityId, 'hanuman');
  assert.equal(dash.byDeity[1].darshans, 1);

  // Merge preserves darshans and daily buckets monotonically
  let stale = createEmptyLedger();
  stale = recordDeityDarshan(stale, 'hanuman', 'v72', twoDaysAgo);
  const merged = mergeLedgers(ledger, stale);
  assert.equal(merged.totalClicks, 109);
  assert.equal(merged.totalDarshans, 3);
  assert.equal(Object.keys(merged.byDate).length, 2);
});
