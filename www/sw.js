/* Ñampulkafe · service worker: offline play, and updates when there is a connection.
   Dec 25: the game is index.html (the code) plus the files in g/ (pictures and sounds, named after their contents). The saved copy opens at once,
   with or without a connection. A copy is always saved whole: every file in g/ first, index.html last, so a cut download never breaks the game.
   An update downloads only the files that changed. */
const CACHE = 'nampulkafe-v9';
const SMALL = ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
const HTML = { 'Content-Type': 'text/html; charset=utf-8' };
const saved = () => caches.open(CACHE).then(c => c.match('index.html'));
let saving = null;
function save() {   // download the newest game whole, then switch the saved copy to it
  if (saving) return saving;
  saving = fetch('index.html', { cache: 'no-store' }).then(r => { if (!r.ok) throw 0; return r.text(); }).then(async t => {
    const c = await caches.open(CACHE), need = [...t.matchAll(/<script src="(g\/g-[0-9a-f]+\.js)">/g)].map(m => m[1]);
    if (!need.length) throw 0;
    let i = 0;
    const one = async () => { while (i < need.length) { const u = need[i++]; if (await c.match(u)) continue; const r = await fetch(u); if (!r.ok) throw 0; await c.put(u, new Response(await r.blob(), { headers: { 'Content-Type': 'text/javascript; charset=utf-8' } })); } };
    await Promise.all([one(), one(), one(), one()]);
    const old = await c.match('index.html').then(r => r ? r.text() : '');
    await c.put('index.html', new Response(t, { headers: HTML }));
    /* the files of the copy before last are dropped; those of the copy that may be open right now stay until the next update */
    for (const q of await c.keys()) { const m = /g\/g-[0-9a-f]+\.js$/.exec(new URL(q.url).pathname); if (m && !need.includes(m[0]) && old.indexOf(m[0]) < 0) await c.delete(q); }
    for (const k of await caches.keys()) if (k.startsWith('nampulkafe-') && k !== CACHE) await caches.delete(k);
  });
  const done = () => { saving = null; };
  saving.then(done, done);
  return saving;
}
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SMALL)).catch(() => null).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); saved().then(r => r || save()).catch(() => null); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.url.indexOf('version.txt') >= 0) return;   // always straight to the network
  if (/\.mp4(\?|$)/.test(req.url)) return;           // films stream from the network
  if (req.mode === 'navigate' || req.url.indexOf('/index.html') >= 0) {
    e.respondWith(saved().then(r => r || fetch(req)));
    e.waitUntil(saved().then(r => r || save()).catch(() => null));
  } else e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
/* the page found a newer build in version.txt */
self.addEventListener('message', e => {
  const d = e.data || {}, src = e.source;
  if (d.t !== 'kyupd') return;
  e.waitUntil(save().then(() => { if (src) src.postMessage({ t: 'kyupd-ok', v: d.v }); }, () => { if (src) src.postMessage({ t: 'kyupd-fail', v: d.v }); }));
});
