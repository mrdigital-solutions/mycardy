// Téléphone d'aperçu commun à la fenêtre de demande et à la gestion. Les tampons sont un exemple.
function apercuEssai(c,logo) {
  const clair=lum(c.fond)>.32, k={...c,n:Math.min(3,c.total-1),offerts:[]};
  const e=h('div',{class:'mc-tel'+(clair?' clair':'')+(c.style==='elegant'?' elegant':''),role:'img','aria-label':'Aperçu de la carte '+(c.nom||'')},
    h('div',{class:'mc-int'},enseigne({nom:c.nom||'Votre commerce',motif:c.motif,logo,fond:c.fond}),h('p',{class:'mc-sc'},'Carte de fidélité'),h('p',{class:'mc-prenom'},'Camille'),
    c.regle&&h('p',{class:'mc-regle'},c.regle),
    h('div',{class:'mc-cadre'},tampons(k,c.motif,false),h('p',{class:'mc-info'},phrase(k)),svg(QR('https://mycardy.mrdigitalsolutions.fr/'),'mc-qr')),
    (c.resa||c.tel||c.insta||c.fb)&&h('div',{class:'mc-liens'},[['resa','rdv','Prendre rendez-vous'],['tel','tel','Appeler'],['insta','insta','Instagram'],['fb','fb','Facebook']].filter(([k])=>c[k]).map(([,i,t])=>h('span',{class:'mc-b-'+i},svg(RESEAUX[i]),h('em',{},t))))));
  for(const [n,v] of [['fond',c.fond],['accent',c.accent],['texte',clair?'#1d1d1f':'#fff'],['sur',lum(c.accent)>.2?'#1c1206':'#fff']])e.style.setProperty('--'+n,v);
  lisible(e.style,c);
  return e;
}
// Cadeaux et règle écrits, pour vérifier la demande dans la gestion.
const detailsEssai=c=>h('div',{class:'mc-details'},h('ul',{},c.cadeaux.map(([n,t])=>h('li',{},h('b',{},n+(n===1?'er':'e')+' tampon'),h('span',{},t)))),c.regle&&h('p',{},c.regle),['resa','insta','fb'].filter(k=>c[k]).map(k=>h('p',{},h('a',{class:'lien',href:c[k],target:'_blank',rel:'noopener'},{resa:'Voir ses rendez-vous',insta:'Voir son Instagram',fb:'Voir son Facebook'}[k]))));
