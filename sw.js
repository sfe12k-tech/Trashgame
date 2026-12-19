// 오프라인 실행용 서비스 워커. 게임을 업데이트할 때마다 아래 VERSION 숫자를 하나 올려주세요.
const VERSION = 'v1';
const CACHE = 'dot-collect-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'fonts/galmuri.css', 'fonts/Galmuri11.woff2', 'fonts/Galmuri11-Bold.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // 게임 화면은 인터넷이 되면 항상 최신 파일, 안 되면 저장해 둔 파일
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('index.html', c)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
