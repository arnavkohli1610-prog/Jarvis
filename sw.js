// JARVIS service worker: network-first, so your edits show up immediately,
// with a cached copy so the app still opens when you're offline.
const CACHE = 'jarvis-v13';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Never cache API calls (Anthropic, ElevenLabs).
  // Never touch API calls or the big offline-brain model downloads (the model library caches those itself).
  if (/api\.anthropic\.com|api\.elevenlabs\.io|huggingface\.co|hf\.co|raw\.githubusercontent\.com|xethub|cdn-lfs/.test(url.host)) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok && (url.origin === location.origin || /cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com|storage\.googleapis\.com|cdnjs\.cloudflare\.com/.test(url.host))) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
