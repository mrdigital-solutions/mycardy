// Carte du haut qui se remplit en direct, bascule des captures, animations au défilement
{
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,z=document.getElementById('tel0');
const COUL=[['#1f2f4a','#e0b35c','etoile','Votre commerce'],['#f7dfe4','#b03a5b','coeur','Votre onglerie'],['#17383a','#f0a58a','etoile','Votre salon'],['#4a3022','#f2cd93','coche','Votre café']];
let n=3,q=0,visible=true,identite=null;
const poser=neuf=>{const[f,a,m,nom]=identite?[identite.fond,identite.accent,identite.motif,identite.nom]:COUL[q],clair=lum(f)>.32,k={n,total:10,offerts:n>5?[5]:[],cadeaux:[[5,'5 €'],[10,nom==='Votre café'?'Un café offert':'Une prestation offerte']]},s=z.style;
  z.classList.toggle('clair',clair);z.classList.toggle('elegant',identite?.style==='elegant');s.setProperty('--fond',f);s.setProperty('--accent',a);s.setProperty('--texte',clair?'#1d1d1f':'#fff');s.setProperty('--sur',lum(a)>.2?'#1c1206':'#fff');
  z.replaceChildren(enseigne({nom,motif:m,logo:identite?.logo,fond:f}),h('p',{class:'sc'},'Carte de fidélité'),h('p',{class:'prenom'},'Camille'),h('div',{class:'cadre'},tampons(k,m,neuf),h('p',{class:'info'},phrase(k)),svg(QR('https://mycardy.mrdigitalsolutions.fr/'),'qr')),h('p',{class:'recu'},n===10?'Carte complète !':'Nouveau tampon !'));
  if(neuf&&aRemettre(k).length&&typeof ouvrirCadeau==='function')ouvrirCadeau(z.querySelector('.tampons'),aRemettre(k).map(g=>g[1]));
};
poser();
document.addEventListener('mycardy:apercu',e=>{
  if(!identite&&!e.detail)return;
  identite=e.detail;poser();
});
if(!calme){new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(z);setInterval(()=>{if(!visible||document.hidden)return;if(n<10){n++;poser(true)}else{n=1;q=(q+1)%COUL.length;poser(true)}},3400)}

for(const r of document.querySelectorAll('[data-ico]'))r.innerHTML=RESEAUX[r.dataset.ico];
const b=document.getElementById('bascule'),vues=['vue-vous','vue-client'].map(i=>document.getElementById(i));b.hidden=false;
const voir=i=>{vues.forEach((v,j)=>v.hidden=j!==i);[...b.children].forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)))};
[...b.children].forEach((x,i)=>x.addEventListener('click',()=>{voir(i);vues[i].scrollLeft=0;if(!calme&&window.gsap)gsap.fromTo(vues[i].children,{y:30,autoAlpha:0},{y:0,autoAlpha:1,stagger:.06,duration:.7,ease:'expo.out',clearProps:'all'})}));voir(0);

if(!calme&&window.gsap&&window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);const o={ease:'expo.out',duration:1.1};
  // Le carton est devant, le téléphone l'écarte
  gsap.timeline().from('.heros-mots>*',{...o,y:40,autoAlpha:0,stagger:.08}).from('#papier',{...o,x:innerWidth>940?130:20,y:innerWidth>940?-150:60,rotate:-3,scale:1.12,duration:1.300,ease:'power3.inOut'},.25).from('#tel0',{...o,y:240,autoAlpha:0,duration:1.300},.45);
  if(innerWidth>940)gsap.to('#papier',{yPercent:150,rotate:-64,ease:'none',immediateRender:false,scrollTrigger:{trigger:'.heros',start:'top top',end:'bottom 25%',scrub:true}});
  for(const s of document.querySelectorAll('.avant-apres li')){gsap.fromTo(s.firstElementChild,{'--barre':'0%'},{'--barre':'100%',duration:.8,ease:'power2.inOut',scrollTrigger:{trigger:s,start:'top 78%',once:true}});gsap.from(s.lastElementChild,{...o,x:50,autoAlpha:0,delay:.35,scrollTrigger:{trigger:s,start:'top 78%',once:true}})}
  for(const t of document.querySelectorAll('main section:not(.heros):not(#essai) h2'))gsap.from(t,{...o,y:44,autoAlpha:0,scrollTrigger:{trigger:t,start:'top 88%',once:true}});
  gsap.from('#vue-vous figure',{...o,y:70,autoAlpha:0,stagger:.09,scrollTrigger:{trigger:'#vue-vous',start:'top 82%',once:true}});
  gsap.from('.rdv img',{...o,y:120,rotate:-5,autoAlpha:0,scrollTrigger:{trigger:'.rdv',start:'top 65%',once:true}});
  gsap.from('.rdv li',{...o,y:36,autoAlpha:0,stagger:.1,scrollTrigger:{trigger:'.rdv ul',start:'top 85%',once:true}});
  addEventListener('load',()=>ScrollTrigger.refresh(),{once:true});
}
}
