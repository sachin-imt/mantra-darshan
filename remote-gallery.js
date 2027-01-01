/**
 * Dynamic Remote Image Gallery & Catalog Overrides Loader (remote-gallery.js)
 *
 * Allows adding, editing, reordering, and deleting deity pictures, prayers,
 * and deities anytime via GitHub Pages (`gallery-manifest.json` +
 * `catalog-overrides.json`, managed by `admin.html`) WITHOUT requiring users
 * to download a new app version.
 *
 * Strategy:
 *  1. Always show bundled starter data instantaneously (works 100% offline).
 *  2. In the background, fetch remote `gallery-manifest.json` & `catalog-overrides.json`.
 *  3. Apply added, edited, reordered, and deleted deities, images, and prayers cleanly.
 */

export const REMOTE_GALLERY_CACHE_KEY = 'md_remote_gallery_manifest_v1';
export const REMOTE_OVERRIDES_CACHE_KEY = 'md_remote_catalog_overrides_v1';
export const DEFAULT_GALLERY_MANIFEST_URL = 'https://sachin-imt.github.io/mantra-darshan-art/gallery-manifest.json';
export const BACKUP_GALLERY_MANIFEST_URL = 'https://mantra-darshan-proxy.sachin-mantra-darshan.workers.dev/gallery/gallery-manifest.json';
export const DEFAULT_OVERRIDES_URL = 'https://sachin-imt.github.io/mantra-darshan-art/catalog-overrides.json';
export const GALLERY_CACHE_NAME = 'mantra-darshan-remote-art-v1';

function imageBaseKey(src) {
  const clean = String(src || '').split('?')[0].split('#')[0];
  const parts = clean.split('/');
  return (parts[parts.length - 1] || clean).toLowerCase();
}

export function readCachedGalleryManifest() {
  try {
    const raw = JSON.parse(localStorage.getItem(REMOTE_GALLERY_CACHE_KEY) || 'null');
    if (raw && typeof raw === 'object' && raw.images && typeof raw.images === 'object') {
      return raw;
    }
  } catch {
    // ignore
  }
  return null;
}

export function readCachedCatalogOverrides() {
  try {
    const raw = JSON.parse(localStorage.getItem(REMOTE_OVERRIDES_CACHE_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      return normalizeCatalogOverrides(raw);
    }
  } catch {
    // ignore
  }
  return null;
}

export function normalizeCatalogOverrides(raw) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  return {
    version: Number(obj.version || 1),
    updatedAt: obj.updatedAt || '',
    addedDeities: Array.isArray(obj.addedDeities) ? obj.addedDeities : [],
    updatedDeities: (obj.updatedDeities && typeof obj.updatedDeities === 'object') ? obj.updatedDeities : {},
    deletedDeityIds: Array.isArray(obj.deletedDeityIds) ? obj.deletedDeityIds.filter(Boolean) : [],
    deletedImageSrcs: (obj.deletedImageSrcs && typeof obj.deletedImageSrcs === 'object') ? obj.deletedImageSrcs : {},
    primaryImageSrcs: (obj.primaryImageSrcs && typeof obj.primaryImageSrcs === 'object') ? obj.primaryImageSrcs : {},
    addedPrayers: (obj.addedPrayers && typeof obj.addedPrayers === 'object') ? obj.addedPrayers : {},
    updatedPrayers: (obj.updatedPrayers && typeof obj.updatedPrayers === 'object') ? obj.updatedPrayers : {},
    deletedPrayerLabels: (obj.deletedPrayerLabels && typeof obj.deletedPrayerLabels === 'object') ? obj.deletedPrayerLabels : {}
  };
}

export async function fetchRemoteGalleryManifest(
  manifestUrl = DEFAULT_GALLERY_MANIFEST_URL,
  backupUrl = BACKUP_GALLERY_MANIFEST_URL
) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return readCachedGalleryManifest();
  }
  const urls = [manifestUrl, backupUrl].filter(Boolean);
  for (const url of urls) {
    try {
      const sep = url.includes('?') ? '&' : '?';
      const bucket = Math.floor(Date.now() / 120000);
      const res = await fetch(`${url}${sep}b=${bucket}`);
      if (!res.ok) continue;
      const data = await res.json();
      if (!data || typeof data !== 'object' || !data.images || typeof data.images !== 'object') {
        continue;
      }
      try {
        localStorage.setItem(REMOTE_GALLERY_CACHE_KEY, JSON.stringify(data));
      } catch {
        // ignore storage quota errors
      }
      return data;
    } catch {
      // try backup URL
    }
  }
  return readCachedGalleryManifest();
}

export async function fetchRemoteCatalogOverrides(overridesUrl = DEFAULT_OVERRIDES_URL) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return readCachedCatalogOverrides();
  }
  try {
    const sep = overridesUrl.includes('?') ? '&' : '?';
    const bucket = Math.floor(Date.now() / 120000);
    const res = await fetch(`${overridesUrl}${sep}b=${bucket}`);
    if (!res.ok) return readCachedCatalogOverrides();
    const data = normalizeCatalogOverrides(await res.json());
    try {
      localStorage.setItem(REMOTE_OVERRIDES_CACHE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage quota errors
    }
    return data;
  } catch {
    return readCachedCatalogOverrides();
  }
}

export function mergeRemoteGalleryIntoDeities(deities, manifest, deletedImageSrcs = null) {
  if (!Array.isArray(deities) || !manifest?.images || typeof manifest.images !== 'object') {
    return 0;
  }
  const baseUrl = String(manifest.baseUrl || '').replace(/\/+$/, '');
  let addedCount = 0;

  for (const deity of deities) {
    const remoteItems = manifest.images[deity.id];
    if (!Array.isArray(remoteItems) || !remoteItems.length) continue;

    const deletedSet = new Set(
      (deletedImageSrcs && Array.isArray(deletedImageSrcs[deity.id]) ? deletedImageSrcs[deity.id] : [])
        .map((s) => imageBaseKey(s))
    );
    const existingSrcs = new Set((deity.images || []).map((img) => String(img.src || '').split('?')[0]));
    const existingNames = new Set((deity.images || []).map((img) => imageBaseKey(img.src)));

    for (const item of remoteItems) {
      const rawSrc = typeof item === 'string' ? item : item?.src;
      if (!rawSrc) continue;
      const fullSrc = /^https?:\/\//i.test(rawSrc) || rawSrc.startsWith('./')
        ? rawSrc
        : (baseUrl ? `${baseUrl}/${rawSrc.replace(/^\/+/, '')}` : rawSrc);
      const cleanKey = fullSrc.split('?')[0];
      const baseKey = imageBaseKey(fullSrc);
      if (deletedSet.has(baseKey)) continue;
      if (existingSrcs.has(cleanKey) || existingNames.has(baseKey)) continue;
      existingSrcs.add(cleanKey);
      existingNames.add(baseKey);
      deity.images = deity.images || [];
      deity.images.push({
        src: fullSrc,
        caption: '',
        sourceUrl: typeof item === 'object' ? (item.sourceUrl || '') : '',
        isRemote: true
      });
      addedCount += 1;
    }
  }
  return addedCount;
}

export function applyCatalogOverridesToDeities(deities, rawOverrides, manifest = null) {
  const ov = normalizeCatalogOverrides(rawOverrides);
  const deletedIds = new Set(ov.deletedDeityIds);

  // Filter out remotely deleted deities and apply inline edits to built-in deities
  const out = (Array.isArray(deities) ? deities : [])
    .filter((d) => d && !deletedIds.has(d.id))
    .map((d) => {
      const patch = ov.updatedDeities[d.id];
      if (!patch || typeof patch !== 'object') return d;
      return {
        ...d,
        ...(patch.name ? { name: String(patch.name).trim() } : {}),
        ...(patch.sanskritName !== undefined ? { sanskritName: String(patch.sanskritName).trim() } : {}),
        ...(patch.category ? { category: String(patch.category).trim() } : {}),
        ...(patch.primaryMantra !== undefined ? { primaryMantra: String(patch.primaryMantra).trim() } : {}),
        ...(patch.devanagariMantra !== undefined ? { devanagariMantra: String(patch.devanagariMantra).trim() } : {}),
        ...(Array.isArray(patch.phrases) ? { phrases: patch.phrases } : {}),
        ...(Array.isArray(patch.keywords) ? { keywords: patch.keywords } : {}),
        isRemoteEdited: true
      };
    });
  const existingIds = new Set(out.map((d) => d.id));

  // Add remotely added deities
  for (const raw of ov.addedDeities) {
    if (!raw || !raw.id || !raw.name || deletedIds.has(raw.id) || existingIds.has(raw.id)) continue;
    const baseUrl = String(manifest?.baseUrl || '').replace(/\/+$/, '');
    const imgs = Array.isArray(raw.images)
      ? raw.images.map((item) => {
          const s = typeof item === 'string' ? item : item?.src;
          if (!s) return null;
          const full = /^https?:\/\//i.test(s) || s.startsWith('./')
            ? s
            : (baseUrl ? `${baseUrl}/${s.replace(/^\/+/, '')}` : s);
          return { src: full, caption: '', sourceUrl: '', isRemote: true };
        }).filter(Boolean)
      : [];
    out.push({
      id: String(raw.id).trim(),
      name: String(raw.name).trim(),
      sanskritName: String(raw.sanskritName || raw.name).trim(),
      category: String(raw.category || 'hindu').trim(),
      primaryMantra: String(raw.primaryMantra || '').trim(),
      devanagariMantra: String(raw.devanagariMantra || raw.primaryMantra || '').trim(),
      accent: String(raw.accent || '#d99a3c'),
      yantra: String(raw.yantra || 'lotus'),
      phrases: Array.isArray(raw.phrases) ? raw.phrases : [],
      keywords: Array.isArray(raw.keywords) ? raw.keywords : [],
      images: imgs,
      isRemoteAdded: true
    });
    existingIds.add(raw.id);
  }

  // Filter out remotely deleted images & honor primaryImageSrcs per deity
  for (const d of out) {
    const delList = ov.deletedImageSrcs[d.id];
    if (Array.isArray(delList) && delList.length) {
      const delSet = new Set(delList.map((s) => imageBaseKey(s)));
      d.images = (d.images || []).filter((img) => !delSet.has(imageBaseKey(img.src)));
    }
    const primaryFile = ov.primaryImageSrcs[d.id];
    if (primaryFile && Array.isArray(d.images) && d.images.length > 1) {
      const pk = imageBaseKey(primaryFile);
      const idx = d.images.findIndex((img) => imageBaseKey(img.src) === pk);
      if (idx > 0) {
        const [picked] = d.images.splice(idx, 1);
        d.images.unshift(picked);
      }
    }
  }

  return out;
}

export function applyRemotePrayerOverrides(prayers, deityId, rawOverrides) {
  const ov = normalizeCatalogOverrides(rawOverrides);
  const delLabels = new Set(
    (Array.isArray(ov.deletedPrayerLabels[deityId]) ? ov.deletedPrayerLabels[deityId] : [])
      .map((s) => String(s || '').trim().toLowerCase())
      .filter(Boolean)
  );
  const patchMap = (ov.updatedPrayers && ov.updatedPrayers[deityId] && typeof ov.updatedPrayers[deityId] === 'object')
    ? ov.updatedPrayers[deityId]
    : {};
  const normPatchMap = {};
  for (const [k, v] of Object.entries(patchMap)) {
    normPatchMap[String(k || '').trim().toLowerCase()] = v;
  }

  const filtered = (Array.isArray(prayers) ? prayers : [])
    .filter((p) => {
      const keys = [p.id, p.tabLabel, p.title, p.nativeTitle]
        .filter(Boolean)
        .map((s) => String(s).trim().toLowerCase());
      return !keys.some((k) => delLabels.has(k));
    })
    .map((p) => {
      const keys = [p.tabLabel, p.title, p.id]
        .filter(Boolean)
        .map((s) => String(s).trim().toLowerCase());
      const patchKey = keys.find((k) => normPatchMap[k]);
      const patch = patchKey ? normPatchMap[patchKey] : null;
      if (!patch || typeof patch !== 'object') return p;
      return {
        ...p,
        ...(patch.tabLabel ? { tabLabel: String(patch.tabLabel).trim() } : {}),
        ...(patch.title ? { title: String(patch.title).trim() } : {}),
        ...(patch.nativeTitle !== undefined ? { nativeTitle: String(patch.nativeTitle).trim() } : {}),
        ...(patch.nativeLangLabel ? { nativeLangLabel: String(patch.nativeLangLabel).trim() } : {}),
        ...(patch.native !== undefined ? { native: String(patch.native) } : {}),
        ...(patch.en !== undefined ? { en: String(patch.en) } : {}),
        isRemoteEdited: true
      };
    });

  const added = Array.isArray(ov.addedPrayers[deityId]) ? ov.addedPrayers[deityId] : [];
  for (const item of added) {
    if (!item || (!item.title && !item.nativeTitle)) continue;
    const tabLabel = String(item.tabLabel || item.title || item.nativeTitle).trim();
    const title = String(item.title || tabLabel).trim();
    const nativeTitle = String(item.nativeTitle || title).trim();
    const enBody = String(item.en || item.native || '').trim();
    const nativeBody = String(item.native || item.en || '').trim();
    filtered.push({
      id: item.id || `remote_${tabLabel.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      tabLabel,
      title,
      nativeTitle,
      nativeLangLabel: item.nativeLangLabel || 'हिंदी',
      en: enBody,
      native: nativeBody,
      isRemoteAdded: true
    });
  }
  return filtered;
}
