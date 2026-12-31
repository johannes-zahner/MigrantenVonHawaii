// The offline copy of Migranten von Hawaii. The page comes from the network first, so an update shows straight away, and from the cache when offline.
// Other games on the same address may clear every cache when they update, so each visit puts missing files back. Only this game's own old caches (also those of its former name) are deleted here.
const CACHE = 'migranten-6597fb1598', FILES = ["./", "index.html", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
const fresh = u => new Request(u, { cache: 'no-cache' });
const fill = () => caches.open(CACHE).then(c => Promise.allSettled(FILES.map(async f => { if (!(await c.match(f))) await c.add(fresh(f)); })));
self.addEventListener('install', e => e.waitUntil(fill().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^(migranten|holmstead)-/.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname) || u.pathname.endsWith('/firebase-config.json')) return;
  if (r.mode === 'navigate') {
    const net = fetch(fresh('index.html')).then(async x => { if (!x.ok) throw new Error(x.status); const k = x.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('index.html', k)).then(fill)); return x; });
    const old = () => caches.open(CACHE).then(c => c.match('index.html'));
    e.waitUntil(net.catch(() => {}));
    const slow = new Promise(f => setTimeout(f, 4000)).then(old).then(x => x || net);
    e.respondWith(Promise.race([net.catch(async x => (await old()) || Promise.reject(x)), slow]));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true })).then(x => x || fetch(r)));
});
