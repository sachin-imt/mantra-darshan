/**
 * Dynamic Remote Image Gallery Loader (remote-gallery.js)
 *
 * Allows adding new deity pictures anytime via Cloudflare R2 (or GitHub Pages
 * gallery-manifest.json) WITHOUT requiring users to download a new app version.
 *
 * Strategy:
 *  1. Always show bundled starter images instantaneously (works 100% offline).
 *  2. In the background, fetch remote gallery-manifest.json (cached locally).
 *  3. Merge any new remote image URLs cleanly onto each deity (deduplicated).
 *  4. Cache remote images gracefully via browser Cache API when viewed.
 */

export const REMOTE_GALLERY_CACHE_KEY = 'md_remote_gallery_manifest_v1';
export const DEFAULT_GALLERY_MANIFEST_URL = 'https://sachin-imt.github.io/mantra-darshan/gallery-manifest.json';
export const GALLERY_CACHE_NAME = 'mantra-darshan-remote-art-v1';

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

export async function fetchRemoteGalleryManifest(manifestUrl = DEFAULT_GALLERY_MANIFEST_URL) {
  if (!manifestUrl || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
    return readCachedGalleryManifest();
  }
  try {
    const sep = manifestUrl.includes('?') ? '&' : '?';
    const res = await fetch(`${manifestUrl}${sep}t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return readCachedGalleryManifest();
    const data = await res.json();
    if (!data || typeof data !== 'object' || !data.images || typeof data.images !== 'object') {
      return readCachedGalleryManifest();
    }
    try {
      localStorage.setItem(REMOTE_GALLERY_CACHE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage quota errors
    }
    return data;
  } catch {
    return readCachedGalleryManifest();
  }
}

export function mergeRemoteGalleryIntoDeities(deities, manifest) {
  if (!Array.isArray(deities) || !manifest?.images || typeof manifest.images !== 'object') {
    return 0;
  }
  const baseUrl = String(manifest.baseUrl || '').replace(/\/+$/, '');
  let addedCount = 0;

  for (const deity of deities) {
    const remoteItems = manifest.images[deity.id];
    if (!Array.isArray(remoteItems) || !remoteItems.length) continue;
    const existingSrcs = new Set((deity.images || []).map((img) => String(img.src || '').split('?')[0]));

    for (const item of remoteItems) {
      const rawSrc = typeof item === 'string' ? item : item?.src;
      if (!rawSrc) continue;
      const fullSrc = /^https?:\/\//i.test(rawSrc) || rawSrc.startsWith('./')
        ? rawSrc
        : (baseUrl ? `${baseUrl}/${rawSrc.replace(/^\/+/, '')}` : rawSrc);
      const cleanKey = fullSrc.split('?')[0];
      if (existingSrcs.has(cleanKey)) continue;
      existingSrcs.add(cleanKey);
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
