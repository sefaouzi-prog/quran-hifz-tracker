/* Cloudflare Pages : relais audio (équivalent du fichier _redirects de Netlify, que Cloudflare ne sait pas appliquer à une URL externe).
   /audio/<récitation>/<N>.mp3  ->  cdn.islamic.network/quran/audio-surah/128/<récitation>/<N>.mp3
   /audio/<N>.mp3               ->  récitation ar.yassenaljazairi (ancien format)
   /audio-h/<N>.mp3             ->  récitation ar.saberabdulhakam (ancien format)
   _routes.json limite l'exécution de ce fichier à /audio/* et /audio-h/* : le reste du site reste servi comme fichiers statiques. */
const BASE="https://cdn.islamic.network/quran/audio-surah/128/";
/* Connexion Google de admin.html : /__/auth/* est relayé vers https://<projet>.firebaseapp.com/__/auth/*.
   Safari bloque le stockage tiers : la connexion doit donc passer par le site lui-même (authDomain = adresse du site).
   Le Project ID Firebase se règle dans Cloudflare : projet Pages -> Settings -> Variables and Secrets -> FIREBASE_PROJECT_ID (texte, pas un secret). Aucun identifiant n'est écrit dans ce fichier. */
async function relaisAuth(req,u,env){
  const pid=String(env.FIREBASE_PROJECT_ID||"").trim();
  if(!/^[a-z0-9-]{4,}$/i.test(pid))return new Response("FIREBASE_PROJECT_ID manquant dans les variables du projet Cloudflare Pages.",{status:500});
  const h=new Headers(req.headers);h.delete("host");
  const init={method:req.method,headers:h,redirect:"manual"};
  if(req.method!=="GET"&&req.method!=="HEAD")init.body=req.body;
  const r=await fetch("https://"+pid+".firebaseapp.com"+u.pathname+u.search,init);
  const o=new Headers(r.headers);
  const loc=o.get("Location");
  if(loc)o.set("Location",loc.split(pid+".firebaseapp.com").join(u.host));
  return new Response(r.body,{status:r.status,headers:o});
}
export default {
  async fetch(req,env){
    const u=new URL(req.url);
    if(u.pathname.indexOf("/__/auth/")===0)return relaisAuth(req,u,env);
    let m,t=null;
    if(req.method==="GET"||req.method==="HEAD"){
      if((m=u.pathname.match(/^\/audio\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+\.mp3)$/)))t=BASE+m[1]+"/"+m[2];
      else if((m=u.pathname.match(/^\/audio\/([A-Za-z0-9._-]+\.mp3)$/)))t=BASE+"ar.yassenaljazairi/"+m[1];
      else if((m=u.pathname.match(/^\/audio-h\/([A-Za-z0-9._-]+\.mp3)$/)))t=BASE+"ar.saberabdulhakam/"+m[1];
    }
    if(!t)return env.ASSETS.fetch(req);
    const h=new Headers();
    const rg=req.headers.get("Range");if(rg)h.set("Range",rg);
    const r=await fetch(t,{method:req.method,headers:h});
    const o=new Headers(r.headers);
    o.set("Cache-Control","public, max-age=86400");
    return new Response(r.body,{status:r.status,headers:o});
  }
};
