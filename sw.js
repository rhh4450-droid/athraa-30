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
    // no-cache: يسأل الموقع كل مرة، لأن خزن المتصفح (10 دقايق) جان يرجّع نسخة قديمة بعد التحديث
    e.respondWith(fetch(req.mode === 'navigate' ? req.url : req, {cache: 'no-cache', credentials: 'same-origin'}).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }

  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});

// الإشعار رقم وحده: 5/5 لأحمد (يفتح صفحته)، و19/3 لعذراء (يفتح رد أحمد، أو سؤال الليلة، أو صندوق اليوم، أو مفاجأة الفجر)
// يزيد رقم غير المقروء على الأيقونة (آيفون)، والصفحة تصححه من تنفتح
async function bump(){
  try{ const c = await caches.open(CACHE), r = await c.match('unread-count'), n = (r ? +(await r.text()) || 0 : 0) + 1;
    await c.put('unread-count', new Response(String(n))); if (self.navigator.setAppBadge) await self.navigator.setAppBadge(n); return n; } catch (x) { return 1; }
}
let line = Promise.resolve(); // إشعارين بنفس اللحظة ينعدون واحد ورا الثاني
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { /* بدون بيانات */ }
  // إشعار واحد بس: الجديد ياخذ مكان القديم ويكتب العدد. أكثر من شي واحد يفتح قائمة الإشعارات
  const one = line = line.then(async () => {
    const n = await bump(), open = ['box', 'dawn', 'ask'].includes(d.open) ? d.open : 'rep';
    try { (await self.registration.getNotifications()).forEach(x => x.close()); } catch (x) { /* ماكو قديم */ }
    let body = n > 1 ? n + ' جديد' : (typeof d.body === 'string' && d.body) || 'شي واحد جديد', to = n > 1 ? 'news' : open;
    if (open === 'dawn' && typeof d.body === 'string' && d.body) { // محطات الطريق: النص يبقى مثل ما هو. وإذا فتحت المحطة گبل الإشعار ما نگلها جديدة
      body = d.body; to = 'dawn';
      const k = ['المحطة الثانية', 'المحطة الثالثة', 'المحطة الرابعة', 'آخر هدية'].findIndex(x => body.includes(x)) + 2;
      try { const r = await (await caches.open(CACHE)).match('road-n'); if (k > 1 && r && +(await r.text()) >= k) body = 'أحمد وياج بالطريق ♥'; } catch (x) { /* ماكو محفوظ */ }
    }
    await self.registration.showNotification(typeof d.title === 'string' && d.title ? d.title : 'عذراء', {
      body, icon: 'icon-192.png', badge: 'icon-192.png', lang: 'ar', dir: 'rtl',
      tag: 'a30', renotify: true, vibrate: [120, 60, 120], data: {her: d.her === true, open: to}
    });
  }).catch(() => {});
  e.waitUntil(Promise.all([
    one,
    self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(l => l.forEach(w => w.postMessage('a30-new')))
  ]));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const her = !!(e.notification.data && e.notification.data.her);
  const open = (e.notification.data && e.notification.data.open) || 'rep';
  if (her) return e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(l => {
    const w = l.find(x => x.url.startsWith(self.registration.scope) && !x.url.includes('owner.html'));
    if (w) { w.postMessage('a30-open:' + open); return w.focus(); } return self.clients.openWindow(new URL('./#' + open, self.registration.scope).href);
  }));
  const target = new URL('owner.html', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(l => {
    const w = l.find(x => x.url.startsWith(target)); if (w) { w.postMessage('a30-news'); return w.focus(); } return self.clients.openWindow(target + '#news');
  }));
});
