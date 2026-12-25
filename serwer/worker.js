// Serwer przymierzalni (Cloudflare Workers). Trzyma klucz Google i pilnuje limitu zdjęć.
// Ustawienia w panelu: sekret GOOGLE_KEY, baza D1 podpięta jako DB.
// Opcjonalne zmienne: LIMIT_DZIEN (domyślnie 110), LIMIT_OSOBA (domyślnie 60).
const STRONA='https://wojpiorkowski.github.io';
const API='https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent';
const MAX=9e6;
// Opisy ubrań są w opisy.json na stronie, więc nowe stylizacje nie wymagają zmian tutaj.
let LOOKS=null,kiedy=0;
async function looks(baza){
 if(!LOOKS||Date.now()-kiedy>300000){const r=await fetch(baza+'/przymierzalnia/opisy.json');if(r.ok){LOOKS=await r.json();kiedy=Date.now()}}
 return LOOKS||{};
}
const SCENE={praca:'a bright, neutral modern office interior',wieczor:'an elegant, softly lit restaurant interior in the evening',chlodno:'a quiet city street with bare trees on an overcast day',luz:'a bright, cosy living room with daylight'};
const prompt=([tag,en],k)=>`Create one photorealistic full-length photo of the adult person shown in the first ${k} reference images. All ${k} images show the same person. Keep the identity exactly: the same face, facial features, hair colour and hairstyle, facial hair, glasses if worn, skin tone, age, body shape and proportions. Do not beautify, slim down or make younger.
The last reference image is a product board that shows garments only. Dress the person in exactly these garments, copying colour, fabric, cut, collar, buttons and shoe model precisely: ${en}. Ignore any people, hands or other clothes visible on the board, and ignore the clothes in the personal photos.
Standing relaxed, facing the camera, natural expression, whole body from head to shoes visible with a little space above the head and below the shoes. Setting: ${SCENE[tag]}, slightly out of focus. Natural light, 50mm lens, realistic fabric and skin. One person only, no text, no logos, no watermark.`;

const dzis=()=>new Date().toLocaleDateString('sv',{timeZone:'Europe/Warsaw'});
const hex=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].slice(0,12).map(b=>b.toString(16).padStart(2,'0')).join('');
// Zwiększa licznik tylko wtedy, gdy nie przekroczy limitu. Jedno polecenie, więc zapytania naraz się nie zdublują.
const take=async(db,k,max)=>!!await db.prepare('INSERT INTO licznik(k,n) VALUES(?1,1) ON CONFLICT(k) DO UPDATE SET n=n+1 WHERE n<?2 RETURNING n').bind(k,max).first();
const back=(db,...k)=>db.batch(k.map(x=>db.prepare('UPDATE licznik SET n=n-1 WHERE k=? AND n>0').bind(x)));

export default {async fetch(req,env){
 const url=new URL(req.url),h={'Access-Control-Allow-Origin':env.STRONA||STRONA,'Vary':'Origin','Cache-Control':'no-store'};
 const say=(status,o)=>Response.json(o,{status,headers:h});
 if(req.headers.get('Origin')!==(env.STRONA||STRONA))return say(403,{blad:'strona'});
 if(url.pathname==='/stan')return say(200,{on:!!env.GOOGLE_KEY});
 if(url.pathname!=='/zdjecie'||req.method!=='POST')return say(404,{blad:'adres'});
 if(!env.GOOGLE_KEY)return say(503,{blad:'klucz'});
 const L=await looks(env.STRONA||STRONA),id=url.searchParams.get('look'),look=Object.hasOwn(L,id)&&L[id];
 if(!look)return say(400,{blad:'stylizacja'});
 if(+(req.headers.get('Content-Length')||0)>MAX)return say(413,{blad:'rozmiar'});
 // Treść: zdjęcia JPEG w base64, każde w osobnej linii. Bez JSON-a, żeby zmieścić się w darmowym czasie procesora.
 const body=await req.text();
 if(body.length>MAX||!/^[A-Za-z0-9+/=\n]+$/.test(body))return say(400,{blad:'zdjecia'});
 const foto=body.split('\n');
 if(foto.length<3||foto.length>5||foto.some(f=>!f.startsWith('/9j/')))return say(400,{blad:'zdjecia'});

 const b=await fetch((env.STRONA||STRONA)+'/przymierzalnia/img/'+id+'-rzeczy.jpg');
 if(!b.ok)return say(502,{blad:'tablica'});
 const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=8190)s+=btoa(String.fromCharCode(...u.subarray(i,i+8190)));

 const d=dzis(),all=d+' razem',one=d+' '+await hex(d+env.GOOGLE_KEY+req.headers.get('CF-Connecting-IP'));
 await env.DB.batch([env.DB.prepare('CREATE TABLE IF NOT EXISTS licznik(k TEXT PRIMARY KEY,n INTEGER NOT NULL)'),env.DB.prepare('DELETE FROM licznik WHERE k<?').bind(d)]);
 if(!await take(env.DB,one,+env.LIMIT_OSOBA||60))return say(403,{blad:'limit_osoba'});
 if(!await take(env.DB,all,+env.LIMIT_DZIEN||110)){await back(env.DB,one);return say(403,{blad:'limit_dzien'})}

 const img=x=>'{"inlineData":{"mimeType":"image/jpeg","data":"'+x+'"}}';
 const send='{"contents":[{"role":"user","parts":['+[JSON.stringify({text:prompt(look,foto.length)}),...foto.map(img),img(s)].join(',')+']}],"generationConfig":{"responseModalities":["TEXT","IMAGE"],"imageConfig":{"aspectRatio":"2:3","imageSize":"2K"}}}';
 let r;
 try{r=await fetch(env.API||API,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':env.GOOGLE_KEY},body:send})}
 catch{await back(env.DB,one,all);return say(502,{blad:'google'})}
 if(!r.ok)await back(env.DB,one,all);
 return new Response(r.body,{status:r.status,headers:{...h,'Content-Type':'application/json'}});
}};
