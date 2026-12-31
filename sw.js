const CACHE_NAME = 'mantra-darshan-v47';
const ASSETS = [
  './',
  './index.html',
  './version.json',
  './styles.css?v=47',
  './app.js?v=47',
  './speechCapability.js?v=43',
  './bundled-wiki-art.js?v=40',
  './ambient-drone.js?v=36',
  './browser-whisper-worker.js?v=27',
  './dhyana-core.js?v=36',
  './deities.js?v=40',
  './matcher.js?v=36',
  './mantra-library.js?v=35',
  './prayer-library.js?v=35',
  './gallery.js?v=36',
  './storage.js',
  './manifest.webmanifest',
  './assets/icons/icon.svg',
  './assets/deities/hanuman_upload_1.jpg?v=24',
  './assets/deities/hanuman_drive_2.jpg?v=24',
  './assets/deities/hanuman_drive_1.jpg?v=24',
  './assets/deities/hanuman_1.jpg?v=24',
  './assets/deities/hanuman_2.jpg?v=24',
  './assets/deities/shiva_drive_1.jpg?v=24',
  './assets/deities/shiva_1.jpg?v=24',
  './assets/deities/shiva_2.jpg?v=24',
  './assets/deities/ganesha_1.jpg?v=24',
  './assets/deities/rama_1.jpg?v=24',
  './assets/deities/vishnu_upload_1.jpg?v=24',
  './assets/deities/vishnu_1.jpg?v=24',
  './assets/deities/krishna_1.jpg?v=24',
  './assets/deities/krishna_2.jpg?v=24',
  './assets/deities/durga_drive_1.jpg?v=24',
  './assets/deities/durga_1.jpg?v=24',
  './assets/deities/durga_2.jpg?v=24',
  './assets/deities/lakshmi_1.jpg?v=24',
  './assets/deities/lakshmi_2.jpg?v=24',
  './assets/deities/parvati_1.jpg?v=24',
  './assets/deities/parvati_2.jpg?v=24',
  './assets/deities/kaal_bhairav_drive_1.jpg?v=24',
  './assets/deities/kaal_bhairav_1.jpg?v=24',
  './assets/deities/batuk_bhairav_drive_1.jpg?v=24',
  './assets/deities/batuk_bhairav_1.jpg?v=24',
  './assets/deities/surya_1.jpg?v=24',
  './assets/deities/surya_2.jpg?v=24',
  './assets/deities/chandra_drive_1.jpg?v=24',
  './assets/deities/chandra_1.jpg?v=24',
  './assets/deities/chandra_2.jpg?v=24',
  './assets/deities/mangala_drive_1.jpg?v=24',
  './assets/deities/mangala_1.jpg?v=24',
  './assets/deities/mangala_2.jpg?v=24',
  './assets/deities/shani_drive_1.jpg?v=24',
  './assets/deities/shani_1.jpg?v=24',
  './assets/deities/shani_2.jpg?v=24',
  './assets/deities/rahu_drive_1.jpg?v=24',
  './assets/deities/rahu_1.jpg?v=24',
  './assets/deities/rahu_2.jpg?v=24',
  './assets/deities/ketu_drive_1.jpg?v=24',
  './assets/deities/ketu_1.jpg?v=24',
  './assets/deities/ketu_2.jpg?v=24',
  './assets/deities/vishnu_upload_2.jpg?v=31',
  './assets/deities/vishnu_upload_3.jpg?v=31',
  './assets/deities/vishnu_upload_4.jpg?v=31',
  './assets/deities/kaal_bhairav_upload_1.jpg?v=31',
  './assets/deities/kaal_bhairav_upload_2.jpg?v=31',
  './assets/deities/kaal_bhairav_upload_3.jpg?v=31',
  './assets/deities/kaal_bhairav_upload_4.jpg?v=31',
  './assets/deities/kaal_bhairav_upload_5.jpg?v=31',
  './assets/deities/batuk_bhairav_upload_1.jpg?v=31',
  './assets/deities/batuk_bhairav_upload_2.jpg?v=31',
  './assets/deities/surya_upload_1.jpg?v=31',
  './assets/deities/surya_upload_2.jpg?v=31',
  './assets/deities/surya_upload_3.jpg?v=31',
  './assets/deities/rahu_upload_1.jpg?v=31',
  './assets/deities/rahu_upload_2.jpg?v=31',
  './assets/deities/rahu_upload_3.jpg?v=31',
  './assets/deities/ketu_upload_1.jpg?v=31',
  './assets/deities/ketu_upload_2.jpg?v=31',
  './assets/deities/ketu_upload_3.jpg?v=31'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('mantra-darshan-') && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return; // Don't cache external Hugging Face/Wikimedia requests
  const isCode = /\.(html|js|css)$/.test(url.pathname) || url.pathname === '/';
  if (isCode) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      });
    })
  );
});
