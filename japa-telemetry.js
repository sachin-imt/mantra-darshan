/**
 * Permanent, silent, behind-the-scenes lifetime Japa (108) click & multi-mala ledger.
 *
 * Designed to survive every web/PWA update, cache clear, custom-photo reset,
 * deity switch, and in-place Android APK update by using a permanent unversioned
 * key + monotonic merge across localStorage, IndexedDB, and native Android
 * SharedPreferences (when running inside the APK).
 *
 * Strictly privacy-first: stores only per-deity counts, session malas, and timestamps locally.
 */

export const JAPA_LIFETIME_KEY = 'md_japa_lifetime_ledger';
export const JAPA_SCHEMA_VERSION = 1;
const MAX_STORED_SESSIONS = 100;

export function createEmptyLedger() {
  return {
    schemaVersion: JAPA_SCHEMA_VERSION,
    totalClicks: 0,
    completedMalas: 0,
    bestSessionMalas: 0,
    multiMalaSessions: 0,
    firstClickAt: null,
    lastClickAt: null,
    lastDeityId: null,
    byDeity: {},
    byAppVersion: {},
    completedSessions: []
  };
}

function safeInt(val) {
  const n = Number(val);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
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

function recomputeAggregates(out) {
  let totalClicks = 0;
  let completedMalas = 0;
  let bestSessionMalas = 0;

  for (const entry of Object.values(out.byDeity)) {
    totalClicks += entry.clicks;
    completedMalas += entry.malas;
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
    if (clicks === 0) continue;
    const eFirst = typeof entry.firstClickAt === 'string' ? entry.firstClickAt : null;
    const eLast = typeof entry.lastClickAt === 'string' ? entry.lastClickAt : null;
    const malas = Math.floor(clicks / 108);
    out.byDeity[deityId] = {
      clicks,
      malas,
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

  out.completedSessions = normalizeSessions(obj.completedSessions);
  out.bestSessionMalas = safeInt(obj.bestSessionMalas);
  out.multiMalaSessions = safeInt(obj.multiMalaSessions);
  out.firstClickAt = firstClickAt;
  out.lastClickAt = lastClickAt;
  out.lastDeityId = typeof obj.lastDeityId === 'string' && obj.lastDeityId ? obj.lastDeityId : null;
  return recomputeAggregates(out);
}

/**
 * Monotonic merge: never loses clicks or completed multi-mala sessions even if
 * one storage layer is wiped, stale, or restored during an app update.
 */
export function mergeLedgers(...inputs) {
  const merged = createEmptyLedger();
  let newestTs = -1;
  let newestDeityId = null;
  const allSessions = [];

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
          bestSessionClicks: Math.max(existing.bestSessionClicks, entry.bestSessionClicks),
          bestSessionMalas: Math.max(existing.bestSessionMalas, entry.bestSessionMalas),
          multiMalaSessions: Math.max(existing.multiMalaSessions, entry.multiMalaSessions),
          firstClickAt: earliestIso(existing.firstClickAt, entry.firstClickAt),
          lastClickAt: latestIso(existing.lastClickAt, entry.lastClickAt)
        };
      }
    }
    for (const [ver, count] of Object.entries(l.byAppVersion)) {
      merged.byAppVersion[ver] = Math.max(merged.byAppVersion[ver] || 0, count);
    }
    allSessions.push(...l.completedSessions);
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

  merged.completedSessions = normalizeSessions(allSessions);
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

  const entry = {
    clicks,
    malas: Math.floor(clicks / 108),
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
    // Count a deity multi-mala sitting exactly once when crossing from 1 -> 2 malas
    if (prevSessionMalas < 2 && sessionMalas >= 2) {
      entry.multiMalaSessions += 1;
    }
    next.completedSessions = normalizeSessions(next.completedSessions);
  }

  next.byDeity[id] = entry;
  next.byAppVersion[appVersionLabel] = (next.byAppVersion[appVersionLabel] || 0) + 1;
  next.firstClickAt = earliestIso(next.firstClickAt, nowIso);
  next.lastClickAt = nowIso;
  next.lastDeityId = id;

  return recomputeAggregates(next);
}

export function summarizeLedger(ledger) {
  const l = normalizeLedger(ledger);
  const topDeities = Object.entries(l.byDeity)
    .map(([deityId, stats]) => ({ deityId, ...stats }))
    .sort((a, b) => b.clicks - a.clicks);
  return {
    schemaVersion: l.schemaVersion,
    totalClicks: l.totalClicks,
    completedMalas: l.completedMalas,
    bestSessionMalas: l.bestSessionMalas,
    multiMalaSessions: l.multiMalaSessions,
    deityCount: topDeities.length,
    firstClickAt: l.firstClickAt,
    lastClickAt: l.lastClickAt,
    lastDeityId: l.lastDeityId,
    topDeities,
    recentSessions: l.completedSessions.slice(0, 10)
  };
}
