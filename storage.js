/**
 * Lightweight IndexedDB persistence for user-added deity images and custom deities.
 * Allows extending the built-in repository with photos directly from a phone
 * without hitting localStorage size limits.
 */

const DB_NAME = 'mantra-darshan-db';
const DB_VERSION = 2;
const STORE_CUSTOM_IMAGES = 'customImages';
const STORE_CUSTOM_DEITIES = 'customDeities';
const STORE_LIFETIME_TELEMETRY = 'lifetimeTelemetry';
const JAPA_LEDGER_IDB_KEY = 'japa_ledger';

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_CUSTOM_IMAGES)) {
        db.createObjectStore(STORE_CUSTOM_IMAGES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_CUSTOM_DEITIES)) {
        db.createObjectStore(STORE_CUSTOM_DEITIES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_LIFETIME_TELEMETRY)) {
        db.createObjectStore(STORE_LIFETIME_TELEMETRY, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

export async function getAllCustomImages() {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CUSTOM_IMAGES, 'readonly');
      const req = tx.objectStore(STORE_CUSTOM_IMAGES).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function addCustomImage(deityId, dataUrl, caption = 'Personal Darshan Photo') {
  const db = await openDB();
  const record = {
    id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    deityId,
    src: dataUrl,
    caption,
    createdAt: Date.now(),
    isCustom: true
  };
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_CUSTOM_IMAGES, 'readwrite');
    tx.objectStore(STORE_CUSTOM_IMAGES).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  return record;
}

export async function deleteCustomImage(imageId) {
  const db = await openDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_CUSTOM_IMAGES, 'readwrite');
    tx.objectStore(STORE_CUSTOM_IMAGES).delete(imageId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getAllCustomDeities() {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CUSTOM_DEITIES, 'readonly');
      const req = tx.objectStore(STORE_CUSTOM_DEITIES).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function saveCustomDeity(deity) {
  const db = await openDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_CUSTOM_DEITIES, 'readwrite');
    tx.objectStore(STORE_CUSTOM_DEITIES).put(deity);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  return deity;
}

export async function clearAllCustomData() {
  const db = await openDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_CUSTOM_IMAGES, STORE_CUSTOM_DEITIES], 'readwrite');
    tx.objectStore(STORE_CUSTOM_IMAGES).clear();
    tx.objectStore(STORE_CUSTOM_DEITIES).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getLifetimeJapaLedgerFromIDB() {
  try {
    const db = await openDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_LIFETIME_TELEMETRY, 'readonly');
      const req = tx.objectStore(STORE_LIFETIME_TELEMETRY).get(JAPA_LEDGER_IDB_KEY);
      req.onsuccess = () => resolve(req.result?.data || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveLifetimeJapaLedgerToIDB(ledger) {
  try {
    const db = await openDB();
    await new Promise((resolve) => {
      const tx = db.transaction(STORE_LIFETIME_TELEMETRY, 'readwrite');
      tx.objectStore(STORE_LIFETIME_TELEMETRY).put({
        id: JAPA_LEDGER_IDB_KEY,
        data: ledger,
        updatedAt: Date.now()
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore storage errors
  }
}

/**
 * Resize/compress uploaded image gently so IndexedDB stays fast on mobile devices.
 */
export function readImageFileAsDataUrl(file, maxDimension = 1400) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        if (scale >= 1 && file.size < 900_000) {
          resolve(reader.result);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
