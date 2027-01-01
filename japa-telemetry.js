/**
 * Permanent, silent, behind-the-scenes lifetime Japa (108) click, multi-mala,
 * daily history & deity visualization ledger.
 *
 * Designed to survive every web/PWA update, cache clear, custom-photo reset,
 * deity switch, and in-place Android APK update by using a permanent unversioned
 * key + monotonic merge across localStorage, IndexedDB, and native Android
 * SharedPreferences (when running inside the APK).
 *
 * Strictly privacy-first: stores only per-deity counts, daily totals,
 * session malas, and timestamps locally.
 */

export const JAPA_LIFETIME_KEY = 'md_japa_lifetime_ledger';
export const JAPA_SCHEMA_VERSION = 1;
const MAX_STORED_SESSIONS = 100;
const MAX_STORED_DATES = 365;
const MAX_RECENT_CLICK_TS = 600;
const MAX_RECENT_DARSHAN_TS = 250;
const MS_24H = 24 * 60 * 60 * 1000;

export function createEmptyLedger() {
  return {
    schemaVersion: JAPA_SCHEMA_VERSION,
    totalClicks: 0,
    completedMalas: 0,
    totalDarshans: 0,
    bestSessionMalas: 0,
    multiMalaSessions: 0,
    firstClickAt: null,
    lastClickAt: null,
    lastDeityId: null,
    byDeity: {},
    byDate: {},
    byAppVersion: {},
    completedSessions: [],
    recentClickTs: [],
    recentDarshanTs: []
  };
}

function safeInt(val) {
  const n = Number(val);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

export function localDateKey(isoOrDate = new Date()) {
  const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
  if (!Number.isFinite(d.getTime())) {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function earliestIso(a, b) {
  if (!a) return b || null;
  if (!b) return a || null;
  return Date.parse(a) <= Date.parse(b) ? a : b;
}

function latestIso(a, b) {
  if (!a) return b || null;
  if (!b) return a || null;
  return Date.parse(a) >= Date.parse(b) ? a : b;
}

export function formatOrdinal(n) {
  const v = safeInt(n);
  const mod100 = v % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${v}th`;
  switch (v % 10) {
    case 1: return `${v}st`;
    case 2: return `${v}nd`;
    case 3: return `${v}rd`;
    default: return `${v}th`;
  }
}

export function getDisplayMalaProgress(sessionClicks) {
  const count = safeInt(sessionClicks);
  const completedMalas = Math.floor(count / 108);
  // Keep 108 visible on exact completion; wrap to 1 on tap 109
  const countInMala = count === 0 ? 0 : ((count - 1) % 108) + 1;
  const pct = count === 0 ? 0 : Number(((countInMala / 108) * 100).toFixed(1));
  return { countInMala, completedMalas, pct };
}

function normalizeSessions(rawList) {
  if (!Array.isArray(rawList)) return [];
  const map = new Map();
  for (const s of rawList) {
    if (!s || typeof s !== 'object' || !s.id || !s.deityId) continue;
    const clicks = safeInt(s.clicks);
    const malas = Math.max(safeInt(s.malas), Math.floor(clicks / 108));
    if (malas < 1) continue;
    const prev = map.get(s.id);
    if (!prev || clicks >= prev.clicks) {
      map.set(s.id, {
        id: String(s.id),
        deityId: String(s.deityId),
        clicks,
        malas,
        startedAt: earliestIso(prev?.startedAt, typeof s.startedAt === 'string' ? s.startedAt : null),
        endedAt: latestIso(prev?.endedAt, typeof s.endedAt === 'string' ? s.endedAt : null),
        appVersion: typeof s.appVersion === 'string' ? s.appVersion : 'unknown'
      });
    }
  }
  return Array.from(map.values())
    .sort((a, b) => Date.parse(b.endedAt || 0) - Date.parse(a.endedAt || 0))
    .slice(0, MAX_STORED_SESSIONS);
}

function normalizeTsList(rawList, maxLen) {
  if (!Array.isArray(rawList)) return [];
  const seen = new Set();
  const out = [];
  for (let i = 0; i < rawList.length; i++) {
    const item = rawList[i];
    if (!item || typeof item !== 'object') continue;
    const ts = Number(item.ts);
    const deityId = typeof item.deityId === 'string' ? item.deityId : '';
    if (!Number.isFinite(ts) || ts <= 0 || !deityId) continue;
    const id = item.id ? String(item.id) : `${ts}:${deityId}:${i}`;
    if (seen.has(id)) continue;
    seen.add(id);
    out.push({ id, ts, deityId });
  }
  return out.sort((a, b) => b.ts - a.ts).slice(0, maxLen);
}

function normalizeByDate(rawByDate) {
  if (!rawByDate || typeof rawByDate !== 'object') return {};
  const keys = Object.keys(rawByDate).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)).sort().slice(-MAX_STORED_DATES);
  const out = {};
  for (const dateKey of keys) {
    const src = rawByDate[dateKey];
    if (!src || typeof src !== 'object') continue;
    const byDeity = {};
    let deityClicksSum = 0;
    let deityDarshansSum = 0;
    if (src.byDeity && typeof src.byDeity === 'object') {
      for (const [did, ds] of Object.entries(src.byDeity)) {
        if (!did || !ds || typeof ds !== 'object') continue;
        const c = safeInt(ds.clicks);
        const dr = safeInt(ds.darshans);
        if (c === 0 && dr === 0) continue;
        byDeity[did] = { clicks: c, darshans: dr };
        deityClicksSum += c;
        deityDarshansSum += dr;
      }
    }
    const clicks = Math.max(safeInt(src.clicks), deityClicksSum);
    const darshans = Math.max(safeInt(src.darshans), deityDarshansSum);
    if (clicks === 0 && darshans === 0) continue;
    out[dateKey] = {
      clicks,
      malas: Math.floor(clicks / 108),
      darshans,
      byDeity
    };
  }
  return out;
}

function recomputeAggregates(out) {
  let totalClicks = 0;
  let completedMalas = 0;
  let totalDarshans = 0;
  let bestSessionMalas = 0;

  for (const entry of Object.values(out.byDeity)) {
    totalClicks += entry.clicks;
    completedMalas += entry.malas;
    totalDarshans += safeInt(entry.darshans);
    if (entry.bestSessionMalas > bestSessionMalas) {
      bestSessionMalas = entry.bestSessionMalas;
    }
  }

  let multiMalaSessions = 0;
  for (const s of out.completedSessions) {
    if (s.malas >= 2) multiMalaSessions += 1;
    if (s.malas > bestSessionMalas) bestSessionMalas = s.malas;
  }

  out.totalClicks = totalClicks;
  out.completedMalas = completedMalas;
  out.totalDarshans = Math.max(totalDarshans, safeInt(out.totalDarshans));
  out.bestSessionMalas = Math.max(safeInt(out.bestSessionMalas), bestSessionMalas);
  out.multiMalaSessions = Math.max(safeInt(out.multiMalaSessions), multiMalaSessions);
  return out;
}

export function normalizeLedger(raw) {
  let obj = raw;
  if (typeof raw === 'string') {
    if (!raw.trim()) return createEmptyLedger();
    try {
      obj = JSON.parse(raw);
    } catch {
      return createEmptyLedger();
    }
  }
  if (!obj || typeof obj !== 'object') return createEmptyLedger();

  const out = createEmptyLedger();
  const srcByDeity = obj.byDeity && typeof obj.byDeity === 'object' ? obj.byDeity : {};
  let firstClickAt = typeof obj.firstClickAt === 'string' ? obj.firstClickAt : null;
  let lastClickAt = typeof obj.lastClickAt === 'string' ? obj.lastClickAt : null;

  for (const [deityId, entry] of Object.entries(srcByDeity)) {
    if (!deityId || !entry || typeof entry !== 'object') continue;
    const clicks = safeInt(entry.clicks);
    const darshans = safeInt(entry.darshans);
    if (clicks === 0 && darshans === 0) continue;
    const eFirst = typeof entry.firstClickAt === 'string' ? entry.firstClickAt : null;
    const eLast = typeof entry.lastClickAt === 'string' ? entry.lastClickAt : null;
    const malas = Math.floor(clicks / 108);
    out.byDeity[deityId] = {
      clicks,
      malas,
      darshans,
      bestSessionClicks: safeInt(entry.bestSessionClicks),
      bestSessionMalas: safeInt(entry.bestSessionMalas),
      multiMalaSessions: safeInt(entry.multiMalaSessions),
      firstClickAt: eFirst,
      lastClickAt: eLast
    };
    firstClickAt = earliestIso(firstClickAt, eFirst);
    lastClickAt = latestIso(lastClickAt, eLast);
  }

  const srcByVer = obj.byAppVersion && typeof obj.byAppVersion === 'object' ? obj.byAppVersion : {};
  for (const [ver, count] of Object.entries(srcByVer)) {
    const c = safeInt(count);
    if (ver && c > 0) out.byAppVersion[ver] = c;
  }

  out.byDate = normalizeByDate(obj.byDate);
  out.completedSessions = normalizeSessions(obj.completedSessions);
  out.recentClickTs = normalizeTsList(obj.recentClickTs, MAX_RECENT_CLICK_TS);
  out.recentDarshanTs = normalizeTsList(obj.recentDarshanTs, MAX_RECENT_DARSHAN_TS);
  out.totalDarshans = safeInt(obj.totalDarshans);
  out.bestSessionMalas = safeInt(obj.bestSessionMalas);
  out.multiMalaSessions = safeInt(obj.multiMalaSessions);
  out.firstClickAt = firstClickAt;
  out.lastClickAt = lastClickAt;
  out.lastDeityId = typeof obj.lastDeityId === 'string' && obj.lastDeityId ? obj.lastDeityId : null;
  return recomputeAggregates(out);
}

/**
 * Monotonic merge: never loses clicks, darshans, daily history, or multi-mala
 * sessions even if one storage layer is wiped, stale, or restored on update.
 */
export function mergeLedgers(...inputs) {
  const merged = createEmptyLedger();
  let newestTs = -1;
  let newestDeityId = null;
  const allSessions = [];
  const allClickTs = [];
  const allDarshanTs = [];

  for (const input of inputs) {
    const l = normalizeLedger(input);
    for (const [deityId, entry] of Object.entries(l.byDeity)) {
      const existing = merged.byDeity[deityId];
      if (!existing) {
        merged.byDeity[deityId] = { ...entry };
      } else {
        const clicks = Math.max(existing.clicks, entry.clicks);
        merged.byDeity[deityId] = {
          clicks,
          malas: Math.floor(clicks / 108),
          darshans: Math.max(safeInt(existing.darshans), safeInt(entry.darshans)),
          bestSessionClicks: Math.max(existing.bestSessionClicks, entry.bestSessionClicks),
          bestSessionMalas: Math.max(existing.bestSessionMalas, entry.bestSessionMalas),
          multiMalaSessions: Math.max(existing.multiMalaSessions, entry.multiMalaSessions),
          firstClickAt: earliestIso(existing.firstClickAt, entry.firstClickAt),
          lastClickAt: latestIso(existing.lastClickAt, entry.lastClickAt)
        };
      }
    }
    for (const [dateKey, day] of Object.entries(l.byDate)) {
      const ex = merged.byDate[dateKey];
      if (!ex) {
        merged.byDate[dateKey] = {
          clicks: day.clicks,
          malas: day.malas,
          darshans: day.darshans,
          byDeity: Object.fromEntries(Object.entries(day.byDeity).map(([k, v]) => [k, { ...v }]))
        };
      } else {
        const byDeity = { ...ex.byDeity };
        for (const [did, dv] of Object.entries(day.byDeity)) {
          const prevD = byDeity[did];
          byDeity[did] = {
            clicks: Math.max(prevD?.clicks || 0, dv.clicks),
            darshans: Math.max(prevD?.darshans || 0, dv.darshans)
          };
        }
        const clicks = Math.max(ex.clicks, day.clicks);
        merged.byDate[dateKey] = {
          clicks,
          malas: Math.floor(clicks / 108),
          darshans: Math.max(ex.darshans, day.darshans),
          byDeity
        };
      }
    }
    for (const [ver, count] of Object.entries(l.byAppVersion)) {
      merged.byAppVersion[ver] = Math.max(merged.byAppVersion[ver] || 0, count);
    }
    allSessions.push(...l.completedSessions);
    allClickTs.push(...l.recentClickTs);
    allDarshanTs.push(...l.recentDarshanTs);
    merged.totalDarshans = Math.max(merged.totalDarshans, l.totalDarshans);
    merged.bestSessionMalas = Math.max(merged.bestSessionMalas, l.bestSessionMalas);
    merged.multiMalaSessions = Math.max(merged.multiMalaSessions, l.multiMalaSessions);
    merged.firstClickAt = earliestIso(merged.firstClickAt, l.firstClickAt);
    merged.lastClickAt = latestIso(merged.lastClickAt, l.lastClickAt);
    if (l.lastDeityId && l.lastClickAt) {
      const ts = Date.parse(l.lastClickAt);
      if (Number.isFinite(ts) && ts >= newestTs) {
        newestTs = ts;
        newestDeityId = l.lastDeityId;
      }
    } else if (l.lastDeityId && !newestDeityId) {
      newestDeityId = l.lastDeityId;
    }
  }

  merged.byDate = normalizeByDate(merged.byDate);
  merged.completedSessions = normalizeSessions(allSessions);
  merged.recentClickTs = normalizeTsList(allClickTs, MAX_RECENT_CLICK_TS);
  merged.recentDarshanTs = normalizeTsList(allDarshanTs, MAX_RECENT_DARSHAN_TS);
  merged.lastDeityId = newestDeityId;
  return recomputeAggregates(merged);
}

export function incrementDeityClick(
  ledger,
  deityId,
  appVersionLabel = 'unknown',
  nowIso = new Date().toISOString(),
  sessionCtx = null
) {
  const next = normalizeLedger(ledger);
  const id = String(deityId || 'unknown').trim() || 'unknown';
  const prev = next.byDeity[id];
  const clicks = (prev?.clicks || 0) + 1;
  const sessionClicks = safeInt(sessionCtx?.clicks);
  const sessionMalas = Math.floor(sessionClicks / 108);
  const nowMs = Date.parse(nowIso) || Date.now();
  const dateKey = localDateKey(nowMs);

  const entry = {
    clicks,
    malas: Math.floor(clicks / 108),
    darshans: safeInt(prev?.darshans),
    bestSessionClicks: Math.max(prev?.bestSessionClicks || 0, sessionClicks),
    bestSessionMalas: Math.max(prev?.bestSessionMalas || 0, sessionMalas),
    multiMalaSessions: prev?.multiMalaSessions || 0,
    firstClickAt: prev?.firstClickAt || nowIso,
    lastClickAt: nowIso
  };

  if (sessionCtx?.id && sessionMalas >= 1) {
    const existingIdx = next.completedSessions.findIndex((s) => s.id === sessionCtx.id);
    const prevSessionMalas = existingIdx >= 0 ? next.completedSessions[existingIdx].malas : 0;
    const record = {
      id: String(sessionCtx.id),
      deityId: id,
      clicks: sessionClicks,
      malas: sessionMalas,
      startedAt: sessionCtx.startedAt || nowIso,
      endedAt: nowIso,
      appVersion: appVersionLabel
    };
    if (existingIdx >= 0) {
      next.completedSessions[existingIdx] = record;
    } else {
      next.completedSessions.unshift(record);
    }
    if (prevSessionMalas < 2 && sessionMalas >= 2) {
      entry.multiMalaSessions += 1;
    }
    next.completedSessions = normalizeSessions(next.completedSessions);
  }

  // Update daily history bucket
  const day = next.byDate[dateKey] || { clicks: 0, malas: 0, darshans: 0, byDeity: {} };
  const dayDeity = day.byDeity[id] || { clicks: 0, darshans: 0 };
  dayDeity.clicks += 1;
  day.byDeity[id] = dayDeity;
  day.clicks += 1;
  day.malas = Math.floor(day.clicks / 108);
  next.byDate[dateKey] = day;

  // Rolling 24h timestamp ring (unique id prevents colliding same-ms taps while allowing idempotent merges)
  next.recentClickTs.unshift({ id: `c:${id}:${clicks}:${nowMs}`, ts: nowMs, deityId: id });
  if (next.recentClickTs.length > MAX_RECENT_CLICK_TS) {
    next.recentClickTs = next.recentClickTs.slice(0, MAX_RECENT_CLICK_TS);
  }

  next.byDeity[id] = entry;
  next.byAppVersion[appVersionLabel] = (next.byAppVersion[appVersionLabel] || 0) + 1;
  next.firstClickAt = earliestIso(next.firstClickAt, nowIso);
  next.lastClickAt = nowIso;
  next.lastDeityId = id;

  return recomputeAggregates(next);
}

export function recordDeityDarshan(
  ledger,
  deityId,
  appVersionLabel = 'unknown',
  nowIso = new Date().toISOString()
) {
  const next = normalizeLedger(ledger);
  const id = String(deityId || 'unknown').trim() || 'unknown';
  const prev = next.byDeity[id];
  const nowMs = Date.parse(nowIso) || Date.now();
  const dateKey = localDateKey(nowMs);

  next.byDeity[id] = {
    clicks: safeInt(prev?.clicks),
    malas: Math.floor(safeInt(prev?.clicks) / 108),
    darshans: safeInt(prev?.darshans) + 1,
    bestSessionClicks: safeInt(prev?.bestSessionClicks),
    bestSessionMalas: safeInt(prev?.bestSessionMalas),
    multiMalaSessions: safeInt(prev?.multiMalaSessions),
    firstClickAt: prev?.firstClickAt || null,
    lastClickAt: prev?.lastClickAt || nowIso
  };

  const day = next.byDate[dateKey] || { clicks: 0, malas: 0, darshans: 0, byDeity: {} };
  const dayDeity = day.byDeity[id] || { clicks: 0, darshans: 0 };
  dayDeity.darshans += 1;
  day.byDeity[id] = dayDeity;
  day.darshans += 1;
  next.byDate[dateKey] = day;

  const nextDarshanCount = safeInt(prev?.darshans) + 1;
  next.recentDarshanTs.unshift({ id: `d:${id}:${nextDarshanCount}:${nowMs}`, ts: nowMs, deityId: id });
  if (next.recentDarshanTs.length > MAX_RECENT_DARSHAN_TS) {
    next.recentDarshanTs = next.recentDarshanTs.slice(0, MAX_RECENT_DARSHAN_TS);
  }

  next.byAppVersion[appVersionLabel] = next.byAppVersion[appVersionLabel] || 0;
  return recomputeAggregates(next);
}

export function getDashboardData(ledger, nowMs = Date.now()) {
  const l = normalizeLedger(ledger);
  const cutoff = nowMs - MS_24H;
  const todayKey = localDateKey(nowMs);

  const ringClicks = l.recentClickTs.filter((x) => x.ts >= cutoff && x.ts <= nowMs + 60_000).length;
  const ringDarshans = l.recentDarshanTs.filter((x) => x.ts >= cutoff && x.ts <= nowMs + 60_000).length;
  const todayBucket = l.byDate[todayKey];
  const last24Clicks = Math.max(ringClicks, l.recentClickTs.length >= MAX_RECENT_CLICK_TS ? (todayBucket?.clicks || 0) : 0);
  const last24Darshans = Math.max(ringDarshans, l.recentDarshanTs.length >= MAX_RECENT_DARSHAN_TS ? (todayBucket?.darshans || 0) : 0);

  const byDeity = Object.entries(l.byDeity)
    .map(([deityId, stats]) => ({ deityId, ...stats }))
    .sort((a, b) => (b.clicks - a.clicks) || (b.darshans - a.darshans));

  const byDate = Object.entries(l.byDate)
    .map(([date, stats]) => ({
      date,
      clicks: stats.clicks,
      malas: stats.malas,
      darshans: stats.darshans,
      deityCount: Object.keys(stats.byDeity || {}).length
    }))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 30);

  return {
    totalClicks: l.totalClicks,
    totalMalas: l.completedMalas,
    totalDarshans: l.totalDarshans,
    bestSessionMalas: l.bestSessionMalas,
    multiMalaSessions: l.multiMalaSessions,
    last24h: {
      clicks: last24Clicks,
      darshans: last24Darshans,
      malas: Math.floor(last24Clicks / 108)
    },
    byDeity,
    byDate
  };
}

export function summarizeLedger(ledger) {
  const dash = getDashboardData(ledger);
  return {
    schemaVersion: JAPA_SCHEMA_VERSION,
    totalClicks: dash.totalClicks,
    completedMalas: dash.totalMalas,
    totalDarshans: dash.totalDarshans,
    bestSessionMalas: dash.bestSessionMalas,
    multiMalaSessions: dash.multiMalaSessions,
    last24h: dash.last24h,
    deityCount: dash.byDeity.length,
    topDeities: dash.byDeity
  };
}
