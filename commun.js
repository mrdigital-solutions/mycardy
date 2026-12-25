// Adresse du serveur des cartes (Cloudflare)
const API=location.hostname==='localhost'?'http://localhost:8787':'https://mycardy.mrdigitalsolutions.workers.dev';
const S=(v,p)=>'<svg viewBox="'+v+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+p+'</svg>';
const MOTIFS={lotus:'<svg viewBox="0 0 64 42" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="M32 3c7 9 9 20 0 35-9-15-7-26 0-35z"/><path d="M23 14c-5-3-9-4-12-4 0 14 7 24 21 28M41 14c5-3 9-4 12-4 0 14-7 24-21 28"/><path d="M12 22c-4-1-8-1-10 0 5 11 16 17 30 16 14 1 25-5 30-16-2-1-6-1-10 0"/></svg>',
etoile:S('0 0 24 24','<path d="m12 3 2.7 5.8 6.3.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>'),coeur:S('0 0 24 24','<path d="M12 20S3.500 14.800 3.500 9A4.500 4.500 0 0 1 12 6.800 4.500 4.500 0 0 1 20.500 9c0 5.800-8.500 11-8.500 11z"/>'),coche:S('0 0 24 24','<path d="m5 12.500 4.500 4.500L19 7.500"/>')};
const CADEAU=S('0 0 24 24','<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-5-7-4-6-1 .4 1 3 1 6 1zm0 0c2-5 7-4 6-1-.4 1-3 1-6 1z"/>');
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
