/* Projets du Quartier Général : une page par projet (objectif, processus, publications, fil d'observations).
   Base : projets/{id} {nom, objectif, domaine, statut, etapes:[{id,t,qui,fait}], cree, maj}
          projets_fil/{id} {projet, auteur:"quentin"|"gerard", texte, le, statut:"nouveau"|"traite"}
   Une série du Calendrier est un projet : les publications sont reliées par leur champ « serie ». */
(function(){
"use strict";
const $=s=>root.querySelector(s);
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const slug=n=>"s-"+String(n).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60);
const quand=s=>{try{return new Date(s).toLocaleString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch(e){return ""}};
const DOMAINES=["Communication","Recrutement","Production","Agence"];
const STATUTS=["En cours","En pause","Terminé"];
const DEMANDE="Propose-moi le processus de ce projet : les étapes, qui fait quoi (toi ou moi), et le résultat qui dira que c'est fini.";

let db=null,canWrite=true,P={},F={},pret=false,ouvert=null,creation=false,armed=null,brouillon={},demarre=false;
const root=document.createElement("main");root.id="projetsApp";root.className="wrap";root.hidden=true;

const pubs=()=>window.COM&&COM.pret()?COM.pubs():[];
function tous(){
 const out={};
 Object.entries(P).forEach(([id,p])=>out[id]=Object.assign({id},p));
 const series={};
 pubs().forEach(p=>{const s=COM.serie(p);if(s)(series[s]=series[s]||[]).push(p)});
 Object.entries(series).forEach(([nom,l])=>{
  if(Object.values(out).some(p=>p.nom===nom)||(l.length<3&&!l.some(p=>p.serie===nom)))return;
  out[slug(nom)]={id:slug(nom),nom,domaine:"Communication",statut:"En cours",objectif:"",etapes:[],serie:true};
 });
 return Object.values(out);
}
const trouver=id=>tous().find(p=>p.id===id);
const pubsDe=p=>pubs().filter(x=>COM.serie(x)===p.nom).sort((a,b)=>(a.date||"9").localeCompare(b.date||"9"));
const filDe=id=>Object.entries(F).map(([k,m])=>Object.assign({k},m)).filter(m=>m.projet===id).sort((a,b)=>(a.le||"").localeCompare(b.le||""));
const fini=p=>pubsDe(p).filter(x=>["Prêt","Publié"].includes(COM.etape(x))).length;
function prochaine(p){
 const e=(p.etapes||[]).find(e=>!e.fait);
 if(e)return {qui:e.qui,t:e.t};
 const L={"Montage à valider":"Valider le montage","Script à valider":"Valider le script","À tourner":"Tourner","Prêt":"Publier"};
 const x=pubsDe(p).find(x=>L[COM.etape(x)]);
 return x?{qui:"toi",t:L[COM.etape(x)]+" « "+x.titre.split(" · ").pop()+" »"}:null;
}
const qui=q=>q==="gerard"?`<span class="pq g">GÉRARD</span>`:`<span class="pq t">Toi</span>`;

async function ecrire(chemin,donnees){
 if(!db||!canWrite){erreur("Rien n'est enregistré : page non connectée ou en lecture seule.");return false}
 try{await db.doc(chemin).set(donnees);return true}catch(e){erreur("Enregistrement refusé. Vérifie la connexion et recharge.");return false}
}
function erreur(t){const m=$(".perr");if(m)m.textContent=t}
function sauver(p,champs){
 const d=Object.assign({nom:p.nom,domaine:p.domaine,statut:p.statut||"En cours",objectif:p.objectif||"",etapes:p.etapes||[],cree:p.cree||new Date().toISOString()},champs,{maj:new Date().toISOString()});
 P[p.id]=d;rendu(true);return ecrire("projets/"+p.id,d);
}
async function envoyer(p,texte){
 texte=texte.trim();if(!texte)return;
 if(!P[p.id])await sauver(p,{});
 const k="m"+uid(),m={projet:p.id,auteur:"quentin",texte,le:new Date().toISOString(),statut:"nouveau"};
 F[k]=m;brouillon.msg="";rendu(true);ecrire("projets_fil/"+k,m);
}

function vListe(){
 const l=tous().sort((a,b)=>STATUTS.indexOf(a.statut||"En cours")-STATUTS.indexOf(b.statut||"En cours")||a.nom.localeCompare(b.nom));
 const form=creation?`<section class="card"><h2>Nouveau projet</h2>
  <label>Nom<input data-b="nom" maxlength="100" placeholder="Ex. : Recrutement BOULOGNE-SUR-MER" value="${esc(brouillon.nom||"")}"></label>
  <label>Domaine<select data-b="domaine">${DOMAINES.map(d=>`<option ${brouillon.domaine===d?"selected":""}>${d}</option>`).join("")}</select></label>
  <label>Résultat attendu<textarea data-b="objectif" maxlength="600" placeholder="Ex. : un agent signé avant le 30 juin">${esc(brouillon.objectif||"")}</textarea></label>
  <div class="pactions"><button class="b main" data-pa="creer">Créer le projet</button><button class="b" data-pa="annuler">Annuler</button></div></section>`
  :(canWrite?`<div class="pactions"><button class="b main" data-pa="nouveau">+ Nouveau projet</button></div>`:"");
 return `<div class="ptete"><h2>Mes projets</h2></div>${form}<p class="perr"></p>`+(l.length?l.map(p=>{
  const n=pubsDe(p).length,e=p.etapes||[],s=prochaine(p),msg=filDe(p.id),dern=msg[msg.length-1];
  return `<button class="card pcarte" data-projet="${esc(p.id)}"><div class="top"><h2>${esc(p.nom)}</h2><span class="hint">${esc(p.domaine)} · ${esc(p.statut||"En cours")}</span></div>
  <p class="hint">${[e.length?`${e.filter(x=>x.fait).length} étape(s) sur ${e.length}`:"processus à définir",n?`${fini(p)} publication(s) prête(s) ou en ligne sur ${n}`:""].filter(Boolean).join(" · ")}</p>
  ${s?`<p>👉 ${qui(s.qui)} ${esc(s.t)}</p>`:""}${dern&&dern.auteur==="gerard"?`<p class="hint">💬 Dernier message de GÉRARD le ${quand(dern.le)}</p>`:""}</button>`}).join(""):`<p class="hint">Aucun projet pour l'instant.</p>`);
}

function vProjet(p){
 const e=p.etapes||[],l=pubsDe(p),msg=filDe(p.id),attente=msg.some(m=>m.auteur==="quentin"&&m.statut==="nouveau");
 return `<div class="pactions"><button class="b sm" data-pa="retour">← Tous les projets</button></div>
 <div class="ptete"><h2>${esc(p.nom)}</h2><span class="hint">${esc(p.domaine)}</span></div><p class="perr"></p>
 <section class="card"><h2>Résultat attendu</h2>
  <textarea data-b="obj" maxlength="600" placeholder="Qu'est-ce qui dira que ce projet est réussi ?">${esc(brouillon.obj!=null?brouillon.obj:p.objectif||"")}</textarea>
  <div class="pactions"><button class="b sm" data-pa="objectif">Enregistrer</button>
  <label class="pinline">Statut<select data-pa="statut">${STATUTS.map(s=>`<option ${s===(p.statut||"En cours")?"selected":""}>${s}</option>`).join("")}</select></label></div></section>
 <section class="card"><div class="top"><h2>Le processus</h2><span class="hint">${e.filter(x=>x.fait).length} sur ${e.length}</span></div>
  ${e.length?e.map((x,i)=>`<div class="row petape"><label class="check"><input type="checkbox" data-pe="${esc(x.id)}" ${x.fait?"checked":""}><span class="${x.fait?"done":""}">${i+1}. ${esc(x.t)}</span></label>${qui(x.qui)}<button class="x" data-psup="${esc(x.id)}">${armed===x.id?"Confirmer":"Retirer"}</button></div>`).join("")
  :`<p class="hint">Pas encore d'étapes. Ajoute-les, ou demande à GÉRARD de les proposer : tu les corriges ensuite.</p>`}
  <div class="pajout"><input data-b="etape" maxlength="200" placeholder="Nouvelle étape" value="${esc(brouillon.etape||"")}"><select data-b="qui"><option value="toi">Toi</option><option value="gerard" ${brouillon.qui==="gerard"?"selected":""}>GÉRARD</option></select><button class="b" data-pa="etape">Ajouter</button></div>
  ${e.length?"":`<div class="pactions"><button class="b main" data-pa="proposer">Demander à GÉRARD de proposer le processus</button></div>`}</section>
 ${l.length||p.domaine==="Communication"?`<section class="card"><div class="top"><h2>Publications</h2><button class="b sm" data-pa="pub">+ Publication</button></div>
  ${l.length?l.map(x=>`<div class="row"><button class="ppub" data-ppub="${esc(x.id)}"><span>${esc(x.titre.split(" · ").pop())}</span><span class="hint">${x.date?esc(x.date.split("-").reverse().join("/")):"sans date"} · ${esc(COM.etape(x))}</span></button></div>`).join(""):`<p class="hint">Aucune publication dans ce projet.</p>`}</section>`:""}
 <section class="card"><h2>Fil du projet</h2>
  ${msg.length?msg.map(m=>`<div class="pmsg ${m.auteur==="gerard"?"g":"q"}"><small>${m.auteur==="gerard"?"GÉRARD":"Toi"} · ${quand(m.le)}</small>${esc(m.texte)}</div>`).join(""):`<p class="hint">Tes observations sur l'ensemble du projet, et les réponses de GÉRARD.</p>`}
  ${attente?`<p class="hint">GÉRARD répond en quelques minutes, de 8 h à 20 h, quand le Mac est allumé.</p>`:""}
  <textarea data-b="msg" maxlength="2000" placeholder="Une observation, une décision, une question…">${esc(brouillon.msg||"")}</textarea>
  <div class="pactions"><button class="b main" data-pa="envoyer">Envoyer à GÉRARD</button></div></section>`;
}

let attendu=false;
function rendu(force){
 if(root.hidden)return;
 const a=document.activeElement;
 if(!force&&a&&root.contains(a)&&a.matches("input:not([type=checkbox]),textarea,select")){attendu=true;return}
 attendu=false;
 const p=ouvert&&trouver(ouvert);
 root.innerHTML=!pret?'<p class="hint">Chargement des projets…</p>':p?vProjet(p):vListe();
}
function ouvrirProjet(id){
 ouvert=id;brouillon={};armed=null;creation=false;
 if(window.hubTab)hubTab("projets");
 rendu(true);scrollTo(0,0);
}

root.addEventListener("input",e=>{const b=e.target.dataset.b;if(b)brouillon[b]=e.target.value});
root.addEventListener("focusout",()=>setTimeout(()=>{if(attendu)rendu()},200));
root.addEventListener("change",e=>{
 const p=ouvert&&trouver(ouvert);if(!p)return;
 if(e.target.dataset.pa==="statut"){e.target.blur();sauver(p,{statut:e.target.value})}
 else if(e.target.dataset.pe){const id=e.target.dataset.pe;sauver(p,{etapes:p.etapes.map(x=>x.id===id?Object.assign({},x,{fait:e.target.checked?new Date().toISOString().slice(0,10):null}):x)})}
});
root.addEventListener("click",async e=>{
 const b=e.target.closest("[data-pa],[data-psup],[data-ppub]");if(!b||b.tagName==="SELECT")return;
 const p=ouvert&&trouver(ouvert);
 if(b.dataset.ppub){COM.ouvrirFiche(b.dataset.ppub);return}
 if(b.dataset.psup){
  const id=b.dataset.psup;
  if(armed!==id){armed=id;rendu(true);return}
  armed=null;sauver(p,{etapes:p.etapes.filter(x=>x.id!==id)});return;
 }
 const a=b.dataset.pa;
 if(a==="nouveau"){creation=true;brouillon={};rendu(true)}
 else if(a==="annuler"){creation=false;rendu(true)}
 else if(a==="creer"){
  const nom=(brouillon.nom||"").trim();
  if(!nom){erreur("Donne un nom au projet.");return}
  if(tous().some(x=>x.nom.toLowerCase()===nom.toLowerCase())){erreur("Un projet porte déjà ce nom.");return}
  const id="p"+uid(),d={nom,domaine:brouillon.domaine||DOMAINES[0],objectif:(brouillon.objectif||"").trim(),statut:"En cours",etapes:[],cree:new Date().toISOString()};
  P[id]=d;ouvrirProjet(id);ecrire("projets/"+id,d);
 }
 else if(a==="retour"){ouvert=null;brouillon={};rendu(true)}
 else if(a==="objectif"){sauver(p,{objectif:(brouillon.obj!=null?brouillon.obj:p.objectif||"").trim()});delete brouillon.obj}
 else if(a==="etape"){
  const t=(brouillon.etape||"").trim();if(!t)return;
  const q=brouillon.qui||"toi";brouillon.etape="";
  sauver(p,{etapes:(p.etapes||[]).concat({id:"e"+uid(),t,qui:q,fait:null})});
 }
 else if(a==="proposer")envoyer(p,DEMANDE);
 else if(a==="envoyer")envoyer(p,brouillon.msg||"");
 else if(a==="pub")COM.nouvelle({serie:p.nom});
});
/* Ouverture depuis n'importe quel autre écran (accueil, Communication). */
document.addEventListener("click",e=>{const b=e.target.closest("[data-projet]");if(b){e.preventDefault();ouvrirProjet(b.dataset.projet)}});

async function boot(){
 if(window.claude&&window.claude.use){
  try{db=await window.claude.use("db")}catch(e){db=null}
  window.claude.use("user").then(u=>u&&u.can("data.write")).then(w=>{if(w===false){canWrite=false;rendu()}}).catch(()=>{});
 }
 if(!db){pret=true;rendu();return}
 const vus=new Set(),maj=c=>{vus.add(c);if(vus.size===2)pret=true;rendu();if(window.hubSchedule)hubSchedule()};
 db.collection("projets").onSnapshot(s=>{P={};s.docs.forEach(d=>P[d.id]=d.data());maj("p")},()=>erreur("Synchronisation interrompue. Recharge la page."));
 db.collection("projets_fil").onSnapshot(s=>{F={};s.docs.forEach(d=>F[d.id]=d.data());maj("f")},()=>erreur("Synchronisation interrompue. Recharge la page."));
}

window.PROJ={
 monter(main){main.appendChild(root);if(!demarre){demarre=true;boot()}},
 show(on){const change=root.hidden===on;root.hidden=!on;if(on){if(!change&&root.innerHTML)rendu();else rendu(true)}},
 id:nom=>{const p=tous().find(x=>x.nom===nom);return p?p.id:""},
 noms:()=>tous().map(p=>p.nom),
 accueil(){
  if(!pret)return "";
  const l=tous().filter(p=>(p.statut||"En cours")==="En cours"&&P[p.id]).map(p=>({p,s:prochaine(p)})).filter(x=>x.s&&x.s.qui!=="gerard");
  return l.length?`<section class="card"><div class="top"><h2>Mes projets : à toi</h2></div>${l.map(x=>`<div class="row"><button class="b" style="width:100%;text-align:left" data-projet="${esc(x.p.id)}"><b>${esc(x.p.nom)}</b><br><span class="hint">${esc(x.s.t)}</span></button></div>`).join("")}</section>`:"";
 }
};
})();
