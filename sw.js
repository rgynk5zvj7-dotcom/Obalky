// Offline mezipaměť appky. Při změně souborů zvyš VERZE.
const VERZE = 'obalky-v9';
const SOUBORY = ['./', 'index.html', 'app.js', 'vendor/supabase-2.119.0.js', 'manifest.webmanifest',
  'ikony/apple-touch-icon.png', 'ikony/ikona-192.png', 'ikony/ikona-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERZE).then(c => c.addAll(SOUBORY)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERZE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
// Vlastní soubory: hned z mezipaměti, na pozadí stáhnout novou verzi (projeví se při dalším spuštění).
// Požadavky na Supabase se nechytají.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(VERZE).then(async c => {
    const ulozena = await c.match(e.request, { ignoreSearch: true });
    const sit = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => ulozena);
    if (ulozena) { e.waitUntil(sit); return ulozena; }
    return sit;
  }));
});
