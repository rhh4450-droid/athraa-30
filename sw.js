// تطبيق عذراء: يحفظ الصفحة والصور بالتلفون حتى تنفتح بسرعة.
// الصفحة: من النت أول (حتى المفاجآت الجديدة توصل فوراً)، وإذا ماكو نت من المحفوظ.
// الصور والأيقونات: من المحفوظ أول. الفيديو ما ينحفظ (ينزل وقت التشغيل بس).
const CACHE = 'athraa-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'media/hero.jpg', 'media/seal.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;           // الخطوط من جوجل تمشي عادي
  if (/\.(mp4|m4a)$/.test(url.pathname)) return;            // الفيديو من النت مباشرة

  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }

  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
