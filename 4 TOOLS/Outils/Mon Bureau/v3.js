/* Quartier Général V3 : accueil en tableau de bord. Remplace seulement l'affichage de « Aujourd'hui », ne change aucune donnée.
   « Ancien design » (bouton en bas à droite) rend l'accueil d'avant. */
(function(){
"use strict";
const avant=window.vAujourdhui;
const PUBS_PAR_SEMAINE=7;
const IC={
 contacts:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 8M19 15a7 7 0 0 1 3 6"/>',
 relance:'<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>',
 cartes:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 estim:'<path d="M3 11 12 3l9 8M5 10v11h14V10M10 21v-6h4v6"/>'};

function graphe(sem,but){
 const petit=innerWidth<=760,W=petit?340:720,H=petit?180:230,g=28,bas=H-22,haut=26;
 const max=Math.max(1,but||0,...sem.map(x=>x.v))*1.08,y=v=>bas-(bas-haut)*v/max,pas=(W-g)/sem.length,lg=Math.min(56,pas*.55);
 const grad=[0,.5,1].map(f=>{const v=Math.round((but||max)*f);return `<line class="axe" x1="${g}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/><text x="0" y="${y(v)+4}">${v}</text>`}).join("");
 const barres=sem.map((x,i)=>{const cx=g+pas*i+pas/2,t=y(x.v),l=cx-lg/2,r=Math.min(6,(bas-t)/2);
  return `<g><title>Semaine ${x.n} : ${nf(x.v,0)} contacts</title><rect fill="transparent" x="${g+pas*i}" y="0" width="${pas}" height="${bas}"/>
  ${x.v>0?`<path class="b3" d="M${l} ${bas}V${t+r}Q${l} ${t} ${l+r} ${t}H${l+lg-r}Q${l+lg} ${t} ${l+lg} ${t+r}V${bas}Z"/>`:""}
  <text class="v" x="${cx}" y="${(but>0&&Math.abs(y(but)-t+8)<10?y(but):t)-6}" text-anchor="middle">${nf(x.v,0)}</text><text x="${cx}" y="${H-4}" text-anchor="middle">S${x.n}</text></g>`}).join("");
 const obj=but>0?`<line class="obj" x1="${g}" x2="${W}" y1="${y(but)}" y2="${y(but)}"/><text x="${W}" y="${y(but)-6}" text-anchor="end">Objectif ${nf(but)}</text>`:"";
 return `<svg class="g3" viewBox="0 0 ${W} ${H}" role="img" aria-label="Contacts par semaine">${grad}${obj}${barres}</svg>`;
}

function accueil(){
 if(!document.body.classList.contains("v2"))return avant();
 const now=new Date(),wk=iso(monday(now)),fin=iso(addDays(monday(now),6)),d=weekDoc(wk),jour=JOURS[now.getDay()],auj=today(),dans7=iso(addDays(now,7));
 const t=totals(wk,wk),q=aQualifier(),precedente=iso(addDays(monday(now),-7));
 const date=now.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 const suivi=suivis().filter(x=>x.cle);

 const kpis=suivi.map(x=>{const v=x.f(t),but=x.w>0?x.w:null,p=but?Math.min(100,v/but*100):0;
  const hier=precedente>=SUIVI?x.f(totals(precedente,precedente)):null;
  return `<section class="c3 k"><div class="l3"><span class="ic3"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[x.id]||IC.estim}</svg></span>${hier!=null?`<span class="s3">S${weekNo(parse(precedente))} : ${nf(hier,0)}</span>`:""}</div>
  <div class="lab3">${esc(x.l)}</div><div class="num3">${nf(v,0)} <small>${but?"sur "+nf(but):"sans objectif"}</small></div>${but?`<div class="j3"><i class="${p>=100?"plein":""}" style="width:${p}%"></i></div>`:""}</section>`}).join("");

 const sem=[];for(let i=5;i>=0;i--){const m=iso(addDays(monday(now),-7*i));if(m>=SUIVI)sem.push({n:weekNo(parse(m)),v:contactsOf(totals(m,m))})}
 const c=suivi.find(x=>x.id==="contacts");
 const courbe=`<section class="c3 g"><h2>Contacts par semaine</h2>${graphe(sem,c&&c.w)}</section>`;

 const C=window.COM;let anneau,pub;
 if(!C||!C.pret()){
  anneau=`<section class="c3 d"><h2>Publications de la semaine</h2><p class="s3">Chargement du calendrier…</p></section>`;
  pub=`<section class="c3 t"><h2>Publication du jour</h2><p class="s3">Chargement du calendrier…</p></section>`;
 }else{
  const deSemaine=C.pubs().filter(p=>p.date>=wk&&p.date<=fin&&!p.attente),n=deSemaine.filter(p=>p.statut==="Publié").length;
  const reste=Math.max(0,PUBS_PAR_SEMAINE-n),arc=Math.min(1,n/PUBS_PAR_SEMAINE)*314.16;
  anneau=`<section class="c3 d"><h2>Publications de la semaine</h2><div class="an3"><svg viewBox="0 0 120 120" role="img" aria-label="${n} publications sur ${PUBS_PAR_SEMAINE}"><circle class="fond3" cx="60" cy="60" r="50"/>${n?`<circle class="arc3" cx="60" cy="60" r="50" stroke-dasharray="${arc.toFixed(1)} 314.16" transform="rotate(-90 60 60)"/>`:""}</svg><div>${n}/${PUBS_PAR_SEMAINE}<small>publiées</small></div></div><p class="s3" style="text-align:center">${reste?`Encore ${reste} à sortir avant dimanche`:"Objectif de la semaine atteint"}</p></section>`;
  const l=C.duJour(auj),proch=C.pubs().filter(p=>p.date&&p.date>auj&&!p.attente&&p.statut!=="Publié").sort((a,b)=>a.date<b.date?-1:1)[0];
  pub=`<section class="c3 t"><div class="l3"><h2>Publication du jour</h2><button class="b sm" data-tab="communication">Calendrier</button></div>${l.length?l.map(p=>`<button class="pub3" data-pubjour="${esc(p.id)}" style="--f:${esc(C.coul(p.format))}"><span>${esc(p.titre)}</span><em>${esc(C.etape(p))}</em></button>`).join(""):`<p class="s3">Rien de prévu aujourd'hui.${proch?` Prochaine : « ${esc(proch.titre)} », le ${esc(frD(parse(proch.date)))}.`:""}</p>`}</section>`;
 }

 const rout=routineSemaine(wk).filter(x=>x.j===jour);
 const routine=`<section class="c3 t"><div class="l3"><h2>Ma routine du jour</h2>${rout.length?`<span class="s3">${rout.filter(x=>d.routine[x.id]).length} sur ${rout.length}</span>`:""}</div>
 ${rout.length?rout.map(x=>`<div class="row"><label class="check"><input type="checkbox" id="r_${x.id}" data-routine="${x.id}" ${d.routine[x.id]?"checked":""}><span class="${d.routine[x.id]?"done":""}">${esc(x.t)}</span></label></div>`).join(""):`<p class="s3">Rien de prévu ${jour==="Samedi"||jour==="Dimanche"?"le week-end":"ce jour-là"} dans ta routine.</p>`}</section>`;

 const off=["Signé","En pause","Écarté"];
 const cands=Object.entries(S.candidats).filter(([,k])=>!off.includes(k.e)&&(!k.a||!k.d||k.d<=dans7)).sort((a,b)=>(a[1].d||"0").localeCompare(b[1].d||"0"));
 const recru=`<section class="c3 t"><div class="l3"><h2>Candidats à suivre</h2><button class="b sm" data-tab="recrutement">Tous</button></div>
 ${cands.length?cands.map(([,k])=>`<div class="row"><div class="l3"><b>${esc(k.n)}</b>${!k.a||!k.d?`<span class="tag g">à planifier</span>`:k.d<auj?`<span class="tag g">en retard</span>`:`<span class="tag">${esc(frD(parse(k.d)))}</span>`}</div>${k.a?`<div class="s3">${esc(k.a)}</div>`:""}</div>`).join(""):`<p class="s3">Aucune action de recrutement dans les 7 prochains jours.</p>`}</section>`;

 const projets=window.PROJ?PROJ.accueil():"";
 return `<div class="v3"><div class="tete3"><div><h2>Bonjour Quentin</h2><p class="s3">${esc(date.charAt(0).toUpperCase()+date.slice(1))}, semaine ${weekNo(parse(wk))}</p></div><button class="b main" data-tab="saisir">Saisir mes chiffres</button></div>
 ${q?`<div class="note">${q} estimation(s) à qualifier. <button class="b sm" data-go="estimations">Qualifier</button></div>`:""}
 <div class="grille3">${kpis}${courbe}${anneau}${pub}${routine}${recru}${projets?`<div class="p3">${projets}</div>`:""}</div></div>`;
}

window.vAujourdhui=accueil;
/* le bouton « Ancien design » redessine aussitôt l'accueil */
document.addEventListener("click",e=>{if(e.target.id==="v2sw"&&window.hubSchedule)hubSchedule()});
if(window.hubSchedule)hubSchedule();
})();
