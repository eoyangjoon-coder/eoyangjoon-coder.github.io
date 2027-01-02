// 인터넷이 끊겨도 열리게 해요. 화면 주소는 새것부터 찾고, 그림과 글은 담아 둔 것부터 써요(vite.config.ts가 파일 목록을 채움)
const V = 'ecotogether-c4c2593fbc', SHELL = ["./","./assets/dg-BzowJOfL.woff2","./assets/hn-learn-CP2QMXlf.woff2","./assets/learn-BNehDo8g.css","./assets/learn-DonyE8nV.js","./assets/quiz-Lt1kptzL.js"];
const keep = async (q, r) => { if (r.ok) await (await caches.open(V)).put(q, r.clone()); return r; };
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('ecotogether-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    if (!/\/(index\.html)?$/.test(u.pathname)) return; // 글꼴 사용 허가 같은 다른 쪽은 담아 두지 않아요
    const net = fetch(e.request).then((r) => keep('./', r)), old = async () => (await caches.match('./')) ?? net;
    e.respondWith(Promise.race([net, new Promise((ok) => setTimeout(() => ok(null), 4000))]).then((r) => r ?? old()).catch(old)); // 4초 넘게 걸리면 담아 둔 화면을 먼저 보여 줘요
  } else if (u.pathname.includes('/assets/')) e.respondWith(caches.match(e.request).then((h) => h ?? fetch(e.request).then((r) => keep(e.request, r))));
});
