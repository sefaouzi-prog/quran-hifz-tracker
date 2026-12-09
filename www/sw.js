/* Service worker de l'application (parents ; la version enfants a le même avec un autre nom de cache).
   Rôle : ouvrir l'application instantanément et sans réseau. Pas utilisé dans l'APK. */
/* V : nom du cache, à changer à chaque version (avec APP_VER dans index.html) ; c'est ce changement qui déclenche la mise à jour.
   SHELL : fichiers mis en cache dès l'installation. */
const V="suivi-coran-v1.27";
const SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","fonts/amiri-400-arabic.woff2","fonts/amiri-400-latin.woff2","fonts/amiri-700-arabic.woff2","fonts/amiri-700-latin.woff2","fonts/cairo-arabic.woff2","fonts/cairo-latin.woff2"];
/* Installation : télécharge tous les fichiers de SHELL (sans le cache HTTP), puis s'active tout de suite. */
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
/* Activation : supprime les caches des versions précédentes, puis prend le contrôle des pages ouvertes. */
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* Requêtes : seulement GET du même site (Firestore, everyayah et le CDN ne passent pas ici). Cache d'abord, réseau ensuite. */
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  if(u.pathname==="/admin"||u.pathname==="/admin.html"||u.pathname.indexOf("/__/")===0)return;   // admin et connexion Google (/__/auth) : directement au réseau, jamais le cache ni la règle de secours
  if(u.pathname.indexOf("/audio/")!==-1)return;   // gros MP3 : jamais mis dans le cache de l'application
  /* نسخة الجهاز أولاً (فتح فوري حتى مع شبكة ضعيفة)، ثم الشبكة لملف غير محفوظ بعد.
     التحديث يأتي من تغيّر sw.js (اسم الذاكرة V يتغيّر مع كل إصدار) : يُحمَّل الإصدار الجديد في الخلفية ثم يُعاد تحميل التطبيق. */
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})
    .then(h=>h||(e.request.mode==="navigate"&&/(\/|\/index|\/index\.html)$/.test(u.pathname)?c.match("index.html"):undefined))
    .then(h=>h||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));
});
