/* Cloudflare Pages : relais audio (équivalent du fichier _redirects de Netlify, que Cloudflare ne sait pas appliquer à une URL externe).
   /audio/<récitation>/<N>.mp3  ->  cdn.islamic.network/quran/audio-surah/128/<récitation>/<N>.mp3
   /audio/<N>.mp3               ->  récitation ar.yassenaljazairi (ancien format)
   /audio-h/<N>.mp3             ->  récitation ar.saberabdulhakam (ancien format)
   _routes.json limite l'exécution de ce fichier à /audio/* et /audio-h/* : le reste du site reste servi comme fichiers statiques. */
const BASE="https://cdn.islamic.network/quran/audio-surah/128/";
export default {
  async fetch(req,env){
    const u=new URL(req.url);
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
