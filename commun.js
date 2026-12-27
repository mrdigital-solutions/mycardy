// Adresse du serveur des cartes (Cloudflare)
const API=location.hostname==='localhost'?'http://localhost:8787':'https://mycardy.mrdigitalsolutions.workers.dev';
const S=(v,p)=>'<svg viewBox="'+v+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+p+'</svg>';
const MOTIFS={lotus:'<svg viewBox="0 0 64 42" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="M32 3c7 9 9 20 0 35-9-15-7-26 0-35z"/><path d="M23 14c-5-3-9-4-12-4 0 14 7 24 21 28M41 14c5-3 9-4 12-4 0 14-7 24-21 28"/><path d="M12 22c-4-1-8-1-10 0 5 11 16 17 30 16 14 1 25-5 30-16-2-1-6-1-10 0"/></svg>',
etoile:S('0 0 24 24','<path d="m12 3 2.7 5.8 6.3.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>'),coeur:S('0 0 24 24','<path d="M12 20S3.500 14.800 3.500 9A4.500 4.500 0 0 1 12 6.800 4.500 4.500 0 0 1 20.500 9c0 5.800-8.500 11-8.500 11z"/>'),coche:S('0 0 24 24','<path d="m5 12.500 4.500 4.500L19 7.500"/>')};
const CADEAU=S('0 0 24 24','<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-5-7-4-6-1 .4 1 3 1 6 1zm0 0c2-5 7-4 6-1-.4 1-3 1-6 1z"/>');
const RESEAUX={rdv:S('0 0 24 24','<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 2.800v4M16 2.800v4"/>'),tel:S('0 0 24 24','<path d="M6 3.500h3l1.700 4.300-2.200 1.700a12 12 0 0 0 6 6l1.700-2.200 4.300 1.700v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4 5.700a2 2 0 0 1 2-2.200z"/>'),insta:S('0 0 24 24','<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>'),fb:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.7 21v-7.600h2.700l.5-3.200h-3.200V8.200c0-.9.4-1.700 1.800-1.700H17V3.700S15.700 3.500 14.500 3.500c-2.600 0-4.200 1.500-4.200 4.300v2.400H7.400v3.200h2.900V21z"/></svg>'};
const EDITEUR='Mycardy, service conçu et édité par MR Digital Solutions';
async function api(chemin,corps={},jeton){
  let r;try{r=await fetch(API+chemin,{method:'POST',headers:{'content-type':'application/json',...(jeton?{authorization:'Bearer '+jeton}:{})},body:JSON.stringify(corps),signal:AbortSignal.timeout(15000)})}catch{throw Object.assign(new Error('Pas de connexion internet. Réessayez.'),{code:'reseau'})}
  const j=await r.json().catch(()=>({}));if(!j.ok)throw Object.assign(new Error(j.erreur||'Le service ne répond pas.'),{code:j.code,statut:r.status});return j;
}
function h(tag,at={},...enf){const e=document.createElement(tag);for(const[k,v]of Object.entries(at)){if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='class')e.className=v;else if(v===true)e.setAttribute(k,'');else if(v!==false&&v!=null)e.setAttribute(k,v)}e.append(...enf.flat().filter(x=>x!=null&&x!==false));return e}
const svg=(s,cl)=>{const d=h('div',cl?{class:cl}:{});d.innerHTML=s;return d};
const btn=(t,f,plein)=>{const b=h('button',{class:'btn'+(plein?' plein':''),type:'button',onclick:async()=>{b.disabled=true;try{await f()}finally{b.disabled=false}}},t);return b};
const lien=(t,f)=>h('button',{class:'lien',type:'button',onclick:f},t);
let _tm;function toast(s){let t=document.getElementById('toast');if(!t){t=h('div',{id:'toast',role:'status'});document.body.append(t)}t.textContent=s;t.hidden=false;clearTimeout(_tm);_tm=setTimeout(()=>t.hidden=true,3500)}
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},garder=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const lum=c=>{const[r,g,b]=[1,3,5].map(i=>{const x=parseInt(c.slice(i,i+2),16)/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
function theme(c){
  const s=document.documentElement.style,clair=lum(c.fond)>.32;
  s.setProperty('--fond',c.fond);s.setProperty('--accent',c.accent);s.setProperty('--texte',clair?'#1d1d1f':'#fff');s.setProperty('--sur',lum(c.accent)>.2?'#1c1206':'#fff');s.setProperty('--profond',clair?'color-mix(in oklab,var(--fond),#fff 45%)':'color-mix(in oklab,var(--fond),#000 45%)');
  document.body.classList.toggle('elegant',c.style==='elegant');document.querySelector('meta[name=theme-color]')?.setAttribute('content',c.fond);
}
function enseigne(c){const d=h('div',{class:'logo'});if(c.logo)d.append(h('img',{src:c.logo,alt:''}));else d.innerHTML=MOTIFS[c.motif]||'';d.append(h('div',{class:'titre a'},c.nom));if(c.sous)d.append(h('div',{class:'titre b'},c.sous));if(c.slogan)d.append(h('div',{class:'c'},c.slogan));return d}
const pl=(n,m)=>n+' '+m+(n>1?'s':''),dateFr=d=>d?d.split('-').reverse().join('/'):'';
const aRemettre=c=>c.cadeaux.filter(([a])=>a<=c.n&&!c.offerts.includes(a)),prochain=c=>c.cadeaux.find(([a])=>a>c.n);
function phrase(c){const g=aRemettre(c);if(g.length)return 'Votre cadeau vous attend : '+g.map(x=>x[1]).join(' et ')+' !';const q=prochain(c);return q?'Plus que '+pl(q[0]-c.n,'tampon')+' avant votre cadeau : '+q[1]:''}
function tampons(c,motif,neuf){const el=h('div',{class:'tampons',role:'img','aria-label':pl(c.n,'tampon')+' sur '+c.total});for(let i=1;i<=c.total;i++){const cad=c.cadeaux.some(x=>x[0]===i),ok=i<=c.n,d=h('div',{class:'t'+(ok?' ok':'')+(cad?' cadeau':'')+(neuf&&i===c.n?' neuf':'')});if(cad)d.innerHTML=CADEAU;else if(ok)d.innerHTML=MOTIFS[motif];else d.textContent=i;el.append(d)}return el}
const pied=()=>h('p',{class:'pied'},EDITEUR+'. ',h('a',{href:'mentions.html'},'Mentions légales et données'));
const adresseCarte=id=>new URL('./',location.href).href.split('#')[0]+'#'+id;
const idCarte=t=>{const m=String(t).match(/#([\w-]{22})$/);return m?m[1]:/^[\w-]{22}$/.test(t)?t:''};
// Logo : retire les marges vides (transparentes ou d'une seule couleur), centre dans un carré, PNG assez léger pour le serveur
async function logoCarre(f){
  const u=URL.createObjectURL(f),im=new Image();im.src=u;try{await im.decode()}finally{URL.revokeObjectURL(u)}
  const toile=(l,t)=>{const c=h('canvas',{width:l,height:t});return[c,c.getContext('2d',{willReadFrequently:true})]},W=im.naturalWidth||600,H=im.naturalHeight||600,e=Math.min(1,900/Math.max(W,H)),w=Math.max(1,Math.round(W*e)),t=Math.max(1,Math.round(H*e)),[a,x]=toile(w,t);
  x.drawImage(im,0,0,w,t);const d=x.getImageData(0,0,w,t).data,vide=i=>d[i+3]<12||(d[3]>=12&&Math.abs(d[i]-d[0])+Math.abs(d[i+1]-d[1])+Math.abs(d[i+2]-d[2])<30);
  let g=w,b=0,dr=-1,ht=t;for(let j=0;j<t;j++)for(let i=0;i<w;i++)if(!vide((j*w+i)*4)){if(i<g)g=i;if(i>dr)dr=i;if(j<ht)ht=j;b=j}
  if(dr<0){g=ht=0;dr=w-1;b=t-1}
  const lw=dr-g+1,lh=b-ht+1,plein=d[3]>=12;
  for(const n of[320,240,160]){const[c,y]=toile(n,n);if(plein){y.fillStyle=`rgb(${d[0]},${d[1]},${d[2]})`;y.fillRect(0,0,n,n)}const k=n*(plein&&(lw<w||lh<t)?.86:1),s=Math.min(k/lw,k/lh);y.imageSmoothingQuality='high';y.drawImage(a,g,ht,lw,lh,(n-lw*s)/2,(n-lh*s)/2,lw*s,lh*s);const r=c.toDataURL('image/png');if(r.length<390000)return r}
}
// Couleurs de carte tirées du logo : un fond qui s'accorde avec lui et des tampons toujours lisibles
const contraste=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
async function couleursLogo(src){
  const im=new Image();im.src=src;await im.decode();const N=320,c=h('canvas',{width:N,height:N}),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,N,N);const d=x.getImageData(0,0,N,N).data;
  const hex=p=>'#'+p.map(v=>Math.round(Math.min(255,Math.max(0,v))).toString(16).padStart(2,'0')).join(''),rvb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),mele=(a,b,t)=>{const p=rvb(a),q=rvb(b);return hex(p.map((v,i)=>v+(q[i]-v)*t))};
  const ecart=(p,q)=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])+Math.abs(p[2]-q[2]),vif=p=>Math.max(...p)-Math.min(...p);
  const coin=d[3]>200?[d[0],d[1],d[2]]:null,cases={};let total=0;
  for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;const p=[d[i],d[i+1],d[i+2]];if(coin&&ecart(p,coin)<60)continue;const k=p.map(v=>v>>5).join(),z=cases[k]||=[0,0,0,0];z[0]++;for(let j=0;j<3;j++)z[j+1]+=p[j];total++}
  let l=Object.values(cases).map(z=>{const p=[z[1]/z[0],z[2]/z[0],z[3]/z[0]];return{p,n:z[0],s:z[0]*(1+vif(p)/40)}}).filter(z=>z.n>total*.015).sort((a,b)=>b.s-a.s);
  if(coin){ // bords flous des lettres fines : mélange du fond et de l'encre, à rattacher à la vraie couleur
    const flou=(z,y)=>{const v=y.p.map((q,i)=>q-coin[i]),w=z.p.map((q,i)=>q-coin[i]),L=v[0]**2+v[1]**2+v[2]**2,t=(v[0]*w[0]+v[1]*w[1]+v[2]*w[2])/L;return t>0&&t<.88&&Math.hypot(...w.map((q,i)=>q-v[i]*t))<26};
    const parLoin=[...l].sort((a,b)=>ecart(b.p,coin)-ecart(a.p,coin)),vrais=[];for(const z of parLoin){const y=vrais.find(y=>flou(z,y));if(y){y.n+=z.n;y.s+=z.n*(1+vif(y.p)/40)}else vrais.push(z)}
    l=vrais.sort((a,b)=>b.s-a.s)}
  if(!l.length)return null;
  const main=hex(l[0].p),autre=l.find(z=>vif(z.p)>45&&ecart(z.p,l[0].p)>150),clairs=l.reduce((s,z)=>s+z.n*lum(hex(z.p)),0)/l.reduce((s,z)=>s+z.n,0);
  let fond,accent=main;const teinte=coin&&(lum(hex(coin))<.8||vif(coin)>10);
  if(teinte)fond=hex(coin); // logo déjà posé sur une couleur : la carte prend la même
  else if(!coin&&clairs>.42)fond=mele(main,'#000000',vif(l[0].p)>30?.78:.86); // logo clair sans fond : carte sombre
  else{fond=mele(main,'#ffffff',.87);if(autre&&vif(l[0].p)<30)accent=hex(autre.p)}
  if(teinte&&autre&&(contraste(hex(autre.p),fond)>contraste(accent,fond)||(vif(l[0].p)<30&&l.reduce((q,z)=>q+(vif(z.p)>45?z.n:0),0)>total*.12&&contraste(hex(autre.p),fond)>=3)))accent=hex(autre.p);
  for(let i=0;i<20&&lum(fond)>.17&&lum(fond)<=.33;i++)fond=mele(fond,'#000000',.08);
  const vers=lum(fond)>.32?'#000000':'#ffffff';for(let i=0;i<25&&contraste(accent,fond)<3.2;i++)accent=mele(accent,vers,.08);
  if(vif(rvb(accent))<40&&lum(fond)>.32)for(let i=0;i<25&&contraste(accent,fond)<12;i++)accent=mele(accent,'#000000',.12); // gris sur fond clair : franchement noir
  return{fond,accent};
}
