// Scène du scan : le téléphone du commerçant vise la carte du client, le tampon arrive en face.
// Exemple dessiné avec les mêmes éléments que l'application. Jouée quand on la voit, puis à la demande.
{
const zone=document.getElementById('scan');
if(zone){
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,C={nom:'Votre salon',motif:'etoile'};
const qr=()=>svg(QR('https://mycardy.mrdigitalsolutions.fr/'),'sc-qr'),carte=n=>({n,total:10,offerts:[],cadeaux:[[5,'5 €'],[10,'Une coupe offerte']]});
const salon=zone.querySelector('.sc-salon'),client=zone.querySelector('.sc-client'),pas=[...zone.querySelectorAll('.sc-pas button')],revoir=zone.querySelector('.sc-revoir');
for(const e of[salon,client])for(const[n,v]of[['fond','#17383a'],['accent','#f0a58a'],['texte','#fff'],['sur','#1c1206']])e.style.setProperty('--'+n,v);
let minuteurs=[],vu=false;
const gestion=()=>h('div',{class:'sc-gestion'},h('span',{},'Compte gestion'),h('b',{},C.nom));
const bouton=()=>h('span',{class:'sc-bouton'},'Ajouter un tampon');
function client_(n,neuf){client.replaceChildren(enseigne(C),h('p',{class:'sc-sorte'},'Carte de fidélité'),h('p',{class:'sc-prenom'},'Camille'),h('div',{class:'mc-cadre'},tampons(carte(n),C.motif,neuf),h('p',{class:'mc-info'},phrase(carte(n))),h('div',{class:'sc-cible'},qr())),neuf?h('p',{class:'sc-recu'},'Nouveau tampon !'):'')}
function salon_(i){
  if(i===0)salon.replaceChildren(gestion(),h('p',{class:'sc-titre'},'Scanner une carte'),h('div',{class:'sc-viseur'},qr(),h('i',{class:'sc-coins'}),h('i',{class:'sc-trait'})),h('p',{class:'sc-aide'},'Visez le QR code de la carte'));
  else salon.replaceChildren(gestion(),h('p',{class:'sc-titre'},i===1?'Carte de Camille reconnue':'Tampon ajouté'),i===1?bouton():h('span',{class:'sc-ok'}),h('div',{class:'mc-cadre'},h('p',{class:'sc-nom'},'Camille'),tampons(carte(i===1?3:4),C.motif,i===2),h('p',{class:'mc-info'},(i===1?3:4)+' sur 10')));
  const ok=salon.querySelector('.sc-ok');if(ok)ok.innerHTML=MOTIFS.coche;
}
function etape(i){zone.dataset.pas=i;pas.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));salon_(i);client_(i===2?4:3,i===2)}
const stop=()=>{minuteurs.forEach(clearTimeout);minuteurs=[];zone.classList.remove('appui')};
function jouer(){stop();etape(0);minuteurs=[[2600,()=>etape(1)],[4600,()=>zone.classList.add('appui')],[5000,()=>{zone.classList.remove('appui');etape(2)}]].map(([t,f])=>setTimeout(f,t))}
pas.forEach((b,i)=>b.addEventListener('click',()=>{stop();etape(i)}));
revoir.addEventListener('click',jouer);
if(calme){revoir.hidden=true;etape(2)}
else{etape(0);new IntersectionObserver(([e])=>{if(e.isIntersecting&&!vu){vu=true;jouer()}else if(!e.intersectionRatio){vu=false;stop()}},{threshold:[0,.55]}).observe(zone.querySelector('.sc-scene'))}
}
}
