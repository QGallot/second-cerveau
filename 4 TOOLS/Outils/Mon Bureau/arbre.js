/* Arbres de projets de Mon Bureau : un moteur, plusieurs arbres (Feuille de route, Arbre Communication).
   Structure : fichier JSON de l'arbre (racine, regle, strates, projets, taches). Aucune donnée dans ce fichier-ci.
   État : collections <préfixe>etat, idees, commentaires, propositions dans la base de la page. */
(function(){
"use strict";
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const jour=()=>new Date().toISOString().slice(0,10);
const LABEL={actif:"En cours",pret:"Prêt",bloque:"Bloqué",pause:"En pause",fini:"Terminé",valider:"Trou à valider",solder:"À solder",ecarte:"Écarté"};
const INST={};

function creer(k,cfg){
let A=null,E={},IDEES=[],COMS=[],PROPS=[];
let db=null,canWrite=true,loaded=false,started=false;
let view="jour",openId=null,promoting=false,cmOpen=null,cmDraft="";
const root=document.createElement("section");root.className="arb";root.id="arb-"+k;root.hidden=true;
root.innerHTML=`<div class="head"><h1></h1><div class="obj"></div>
<div class="prog"><span class="ptxt">Chargement…</span><div class="bar"><i></i></div></div>
<div class="slots"></div>
<div class="tabs"><button data-v="jour" class="on">Aujourd'hui</button><button data-v="arbre">L'arbre</button><button data-v="valider">À valider<span class="badge" hidden></span></button><button data-v="idees">Idées</button></div></div>
<div class="body"><div class="note"></div>
<section data-s="jour"></section>
<section data-s="arbre" hidden><div class="legend">
<span><i style="border-color:var(--blue);background:var(--blue-l)"></i>En cours (3 max)</span>
<span><i style="border-color:#ecd27a;background:#fff"></i>Prêt, attend une place</span>
<span><i style="border-color:var(--line);background:var(--grey-l)"></i>Bloqué par un autre projet</span>
<span><i style="border-color:#d9a800;background:var(--yellow-l);border-style:dashed"></i>Trou repéré, à valider</span>
<span><i style="border-color:var(--green);background:var(--green-l)"></i>Terminé</span></div>
<div class="tree"><svg class="links"></svg><div class="tin"></div></div></section>
<section data-s="valider" hidden></section><section data-s="idees" hidden></section></div>
<div class="veil"></div><aside class="panel"></aside><div class="toast"></div>`;
document.body.appendChild(root);
const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
const col=n=>cfg.p+n;
const toast=m=>{const t=q(".toast");t.textContent=m;t.classList.add("on");clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("on"),3800)};
const note=m=>{const n=q(".note");n.textContent=m||"";n.classList.toggle("show",!!m)};

/* ---------- Calcul de l'état ---------- */
const tasksOf=pid=>A.taches.filter(t=>t.projet===pid);
const taskCounts=t=>!(t.trou&&(E[t.id]||{}).trou==="refuse");
const taskDone=t=>!!(E[t.id]||{}).fait;
function taskSatisfied(id){const t=A.taches.find(x=>x.id===id);if(!t)return true;return taskDone(t)||!taskCounts(t)||projState(t.projet)==="ecarte"}
const taskOpen=t=>(t.deps||[]).every(taskSatisfied);
const _ps={};
function projState(pid){
 if(_ps[pid])return _ps[pid];
 _ps[pid]="bloque";
 const p=A.projets.find(x=>x.id===pid),e=E[pid]||{};let s;
 if(p.trou&&e.trou==="refuse")s="ecarte";
 else{
  const ts=tasksOf(pid).filter(taskCounts),done=ts.length>0&&ts.every(taskDone);
  if(done||e.statut==="fini")s="fini";
  else if(p.trou&&e.trou!=="accepte")s="valider";
  else if(!(p.deps||[]).every(d=>{const ds=projState(d);return ds==="fini"||ds==="ecarte"}))s="bloque";
  else if(p.strate===0)s="solder";
  else if(e.statut==="pause")s="pause";
  else if(e.statut==="actif")s="actif";
  else s="pret";
 }
 _ps[pid]=s;return s;
}
const resetCache=()=>{for(const x in _ps)delete _ps[x]};
const actifs=()=>A.projets.filter(p=>projState(p.id)==="actif").sort((a,b)=>b.priorite-a.priorite);
const prets=()=>A.projets.filter(p=>projState(p.id)==="pret").sort((a,b)=>b.priorite-a.priorite);
const projTitle=pid=>{const p=A.projets.find(x=>x.id===pid);return p?p.titre:pid};

/* ---------- Écriture ---------- */
async function save(id,patch){
 const cur=Object.assign({},E[id]||{});
 for(const x in patch){if(patch[x]===null)delete cur[x];else cur[x]=patch[x]}
 E[id]=cur;resetCache();render();
 if(db&&canWrite){
  try{await db.doc(col("etat/"+id)).set(cur)}
  catch(err){
   if(err&&err.code==="invalid_argument"){canWrite=false;note("Lecture seule : tes modifications ne peuvent pas être enregistrées depuis cet accès.")}
   else if(err&&err.code==="unavailable"){setTimeout(()=>db.doc(col("etat/"+id)).set(E[id]).catch(()=>{}),800+Math.random()*700)}
   else note("Enregistrement impossible pour l'instant ("+(err&&err.code||"erreur")+").");
  }
 }else{try{localStorage.setItem("arb-"+k,JSON.stringify(E))}catch(_){}}
}
async function housekeeping(){
 if(promoting||!loaded||!canWrite)return;
 promoting=true;
 try{
  for(const p of A.projets){const s=projState(p.id),e=E[p.id]||{};
   if(s==="fini"&&e.statut!=="fini"){await save(p.id,{statut:"fini",finiLe:jour()});toast("✓ "+p.titre+" terminé")}}
  let guard=0;
  while(actifs().length<A.regle&&prets().length&&guard++<5){
   const n=prets()[0];await save(n.id,{statut:"actif",depuis:jour()});toast("Débloqué : « "+n.titre+" » passe en cours");
  }
 }finally{promoting=false}
}

/* ---------- Actions ---------- */
async function toggleTask(id){
 const t=A.taches.find(x=>x.id===id);if(!t)return;
 const e=E[id]||{};
 if(!e.fait&&!taskOpen(t)){toast("Termine d'abord ce qui la précède.");return}
 const patch={fait:!e.fait,faitLe:!e.fait?jour():null};
 if(t.trou&&!e.fait)patch.trou="accepte";
 if(e.fait&&(E[t.projet]||{}).statut==="fini")await save(t.projet,{statut:null});
 await save(id,patch);housekeeping();
}
async function gap(id,val){await save(id,{trou:val});toast(val==="accepte"?"Ajouté à l'arbre":"Écarté");housekeeping()}
async function pause(pid){await save(pid,{statut:"pause"});housekeeping()}
async function start(pid){
 if(actifs().length>=A.regle){toast(A.regle+" projets déjà en cours : mets-en un en pause d'abord.");return}
 await save(pid,{statut:"actif",depuis:jour()});
}
async function resume(pid){
 if(actifs().length>=A.regle){await save(pid,{statut:null});toast("Remis dans la file : il reprendra à la prochaine place libre.")}
 else await save(pid,{statut:"actif"});
}
async function addIdea(){
 const v=q(".idee-txt").value.trim();if(!v)return;
 if(!db||!canWrite){toast("Idées enregistrables uniquement en ligne.");return}
 try{await db.collection(col("idees")).add({texte:v,le:new Date().toISOString(),traitee:false});q(".idee-txt").value="";toast("Idée notée. GÉRARD la placera dans l'arbre.")}
 catch(err){note("Idée non enregistrée ("+(err&&err.code||"erreur")+").")}
}
async function addComment(id,el){
 const ta=el.closest(".cmz").querySelector("textarea"),v=(ta.value||"").trim();if(!v)return;
 ta.value="";cmDraft="";
 if(!db){toast("Commentaire impossible en mode local.");return}
 try{await db.collection(col("commentaires")).add({cible:id,texte:v,le:new Date().toISOString(),traite:false});toast("Commentaire envoyé à GÉRARD.")}
 catch(err){note("Commentaire non enregistré ("+(err&&err.code||"erreur")+").")}
}
async function decide(pid,ok){
 const p=PROPS.find(x=>x.id===pid);if(!p||!db)return;
 const {id,...data}=p;
 try{
  await db.doc(col("propositions/"+pid)).set(Object.assign({},data,{statut:ok?"valide":"refuse",decideLe:jour()}));
  const t=A.taches.find(x=>x.id===p.tache);
  if(ok&&t&&!taskDone(t)){await save(p.tache,{fait:true,faitLe:jour()});housekeeping()}
  toast(ok?"Coché.":"Écarté.");
 }catch(err){note("Décision non enregistrée ("+(err&&err.code||"erreur")+").")}
}

/* ---------- Rendu ---------- */
const itemTitle=id=>{const t=A.taches.find(x=>x.id===id);return t?t.titre+" ("+projTitle(t.projet)+")":projTitle(id)};
const propsWaiting=()=>PROPS.filter(p=>p.statut==="attente");
const comsOf=id=>COMS.filter(c=>c.cible===id).sort((a,b)=>(a.le||"").localeCompare(b.le||""));
function renderBadge(){const b=q(".badge"),n=propsWaiting().length;b.textContent=n;b.hidden=!n}
function renderValider(){
 let h=`<h2>Ce que GÉRARD a repéré comme fait</h2><p style="font-size:14px;color:#4a5568;margin:0 0 10px">GÉRARD regarde ce qui a bougé (vault, mails envoyés, agenda, La Loupe, appels) et le compare aux actions ouvertes. Valide d'un clic : rien n'est coché sans toi.</p><div class="list">`;
 const w=propsWaiting();
 h+=w.length?w.map(p=>`<div class="row"><div style="flex:1"><div class="ttl">✅ ${esc(itemTitle(p.tache))}</div><div class="prf"><b>Preuve :</b> ${esc(p.preuve)}${p.source?" · "+esc(p.source):""}</div><div class="gapbtns"><button class="btn pri" data-pok="${esc(p.id)}">Oui, c'est fait</button><button class="btn ghost" data-pno="${esc(p.id)}">Non</button></div></div></div>`).join(""):"<div class='empty'>Rien à valider pour l'instant.</div>";
 h+="</div>";
 const cs=COMS.filter(c=>!c.traite&&!c.reponse);
 if(cs.length)h+="<h2>Tes commentaires en attente de lecture par GÉRARD</h2><div class='list'>"+cs.map(c=>`<div class="row"><div style="flex:1"><div class="meta">${esc(itemTitle(c.cible))}</div><div class="ttl">💬 ${esc(c.texte)}</div></div></div>`).join("")+"</div>";
 const rs=COMS.filter(c=>c.reponse).sort((a,b)=>(b.le||"").localeCompare(a.le||"")).slice(0,10);
 if(rs.length)h+="<h2>Les réponses de GÉRARD</h2><div class='list'>"+rs.map(c=>`<div class="row"><div style="flex:1"><div class="meta">${esc(itemTitle(c.cible))}</div><div class="cm">${esc(c.texte)}<small>${esc((c.le||"").slice(0,10))}</small></div>${repHtml(c)}</div></div>`).join("")+"</div>";
 q('[data-s="valider"]').innerHTML=h;
}
const repHtml=c=>c.reponse?`<div class="cm rep"><b>GÉRARD :</b> ${esc(c.reponse)}</div>`:"";
function comBlock(id){
 const cs=comsOf(id),n=cs.length;
 const nr=cs.filter(c=>c.reponse).length;
 let h=`<button class="cmb" data-cm="${esc(id)}">💬 ${n?`<b>${n}</b> commentaire${n>1?"s":""}${nr?` · <b>${nr} réponse${nr>1?"s":""} de GÉRARD</b>`:""}`:"Commenter"}</button>`;
 if(cmOpen===id)h+=`<div class="cmz">${cs.map(c=>`<div class="cm ${c.traite?"lu":""}">${esc(c.texte)}<small>${esc((c.le||"").slice(0,10))}</small></div>${repHtml(c)}`).join("")}<textarea class="cm-txt" placeholder="Une nouveauté, une avancée, un blocage… GÉRARD le lira et proposera d'ajouter, retirer ou cocher des actions."></textarea><div style="margin-top:6px"><button class="btn pri" data-cmsend="${esc(id)}">Envoyer à GÉRARD</button></div></div>`;
 return h;
}
function taskRow(t,withProj){
 const e=E[t.id]||{},done=!!e.fait,open=taskOpen(t),pend=t.trou&&!e.trou&&!done;
 if(t.trou&&e.trou==="refuse")return "";
 const blockers=(t.deps||[]).filter(d=>!taskSatisfied(d)).map(d=>{const x=A.taches.find(y=>y.id===d);return x?x.titre:d});
 return `<div class="row ${done?"t-done":""} ${!open&&!done?"t-lock":""}"><button class="chk ${done?"done":""}" data-t="${esc(t.id)}" ${!open&&!done?"disabled":""} aria-label="Cocher"></button><div style="flex:1;min-width:0">
${withProj?`<div class="ptag" data-p="${esc(t.projet)}">${esc(projTitle(t.projet))}</div>`:""}
<div class="ttl">${t.trou?'<span class="trou-i" title="Trou repéré par GÉRARD">?</span> ':""}${esc(t.titre)}</div>
${t.qui||t.echeance||blockers.length?`<div class="meta">${[t.qui?"👤 "+esc(t.qui):"",t.echeance?"⏰ "+esc(t.echeance):"",blockers.length?"🔒 après : "+blockers.map(esc).join(", "):""].filter(Boolean).join(" · ")}</div>`:""}
${pend&&t.pourquoi?`<div class="why"><b>Trou repéré par GÉRARD :</b> ${esc(t.pourquoi)}</div>`:""}
${pend?`<div class="gapbtns"><button class="btn pri" data-ga="${esc(t.id)}">Ajouter</button><button class="btn ghost" data-gr="${esc(t.id)}">Pas utile</button></div>`:""}
${comBlock(t.id)}</div></div>`;
}
const nextTasks=(pid,n)=>tasksOf(pid).filter(t=>taskCounts(t)&&!taskDone(t)&&taskOpen(t)).slice(0,n);
function renderHeader(){
 q("h1").textContent=cfg.titre;
 q(".obj").textContent=A.racine.titre+" · "+A.racine.objectif;
 const all=A.taches.filter(t=>taskCounts(t)&&projState(t.projet)!=="ecarte"&&!(t.trou&&!(E[t.id]||{}).trou&&!taskDone(t)));
 const d=all.filter(taskDone).length,pct=all.length?Math.round(d*100/all.length):0;
 q(".ptxt").textContent=d+" / "+all.length+" actions faites";
 q(".bar i").style.width=pct+"%";
 const act=actifs();let h="";
 for(let i=0;i<A.regle;i++){const p=act[i];
  if(p){const ts=tasksOf(p.id).filter(taskCounts);h+=`<div class="slot on" data-p="${esc(p.id)}"><small>En cours ${i+1}/${A.regle} · ${ts.filter(taskDone).length}/${ts.length}</small>${esc(p.titre)}</div>`}
  else h+=`<div class="slot"><small>Place ${i+1}/${A.regle}</small>Libre</div>`;}
 q(".slots").innerHTML=h;
}
function renderJour(){
 let h="<h2>Prochaines actions des projets en cours</h2><div class='list'>";
 let any=false;
 for(const p of actifs())for(const t of nextTasks(p.id,3)){h+=taskRow(t,true);any=true}
 if(!any)h+="<div class='empty'>Rien en cours pour l'instant.</div>";
 h+="</div>";
 if(A.projets.some(p=>p.strate===0)){
  h+="<h2>À solder vite (hors règle des "+A.regle+")</h2><div class='list'>";let s=0;
  A.projets.filter(p=>p.strate===0&&projState(p.id)==="solder").sort((a,b)=>b.priorite-a.priorite).forEach(p=>{nextTasks(p.id,2).forEach(t=>{h+=taskRow(t,true);s++})});
  if(!s)h+="<div class='empty'>Tout est soldé. Bravo.</div>";
  h+="</div>";
 }
 const pend=A.projets.filter(p=>projState(p.id)==="valider");
 if(pend.length){
  h+="<h2>Trous dans la raquette : projets à valider</h2><div class='list'>";
  pend.sort((a,b)=>b.priorite-a.priorite).forEach(p=>{h+=`<div class="row"><div style="flex:1"><div class="ttl"><b><span class="trou-i" title="Trou repéré par GÉRARD">?</span> ${esc(p.titre)}</b></div><div class="meta">${esc(p.objectif)}</div><div class="why">${esc(p.pourquoi||"")}</div><div class="gapbtns"><button class="btn pri" data-ga="${esc(p.id)}">Ajouter à l'arbre</button><button class="btn" data-p="${esc(p.id)}">Voir</button><button class="btn ghost" data-gr="${esc(p.id)}">Pas utile</button></div></div></div>`});
  h+="</div>";
 }
 const file=prets().slice(0,4);
 if(file.length){h+="<h2>File d'attente (entrent dans cet ordre)</h2><div class='list'>";
  file.forEach((p,i)=>{h+=`<div class="row"><div style="flex:1"><div class="ttl"><b>${i+1}. ${esc(p.titre)}</b></div><div class="meta">Priorité ${p.priorite} · CA ${esc(p.ca)}</div></div><button class="btn" data-p="${esc(p.id)}">Voir</button></div>`});h+="</div>"}
 q('[data-s="jour"]').innerHTML=h;
}
function card(p){
 const s=projState(p.id),ts=tasksOf(p.id).filter(taskCounts),d=ts.filter(taskDone).length;
 return `<div class="card ${s}" data-p="${esc(p.id)}" id="c-${k}-${esc(p.id)}">${p.trou?`<span class="gap">TROU</span>`:""}<div class="st">${LABEL[s]}</div><div class="tt">${esc(p.titre)}</div><div class="mini"><i style="width:${ts.length?Math.round(d*100/ts.length):0}%"></i></div><div class="ft"><span>${d}/${ts.length}</span><span>CA ${esc(p.ca)}</span></div></div>`;
}
function renderArbre(){
 let h=`<div class="root"><b>${esc(A.racine.titre)}</b><span>${esc(A.racine.objectif)}</span></div>`;
 for(const sid of [0,1,2,3,4]){
  const st=A.strates.find(x=>x.id===sid);if(!st)continue;
  const ps=A.projets.filter(p=>p.strate===sid&&projState(p.id)!=="ecarte").sort((a,b)=>b.priorite-a.priorite);
  if(!ps.length)continue;
  h+=`<div class="stratum"><h3>${sid===0?"":sid+". "}${esc(st.nom)}<em>${esc(st.desc)}</em></h3><div class="cards">${ps.map(card).join("")}</div></div>`;
 }
 q(".tin").innerHTML=h;
 requestAnimationFrame(drawLinks);
}
function drawLinks(){
 const svg=q(".links"),tree=q(".tree"),box=tree.getBoundingClientRect();
 if(!box.width){svg.innerHTML="";return}
 svg.setAttribute("width",box.width);svg.setAttribute("height",tree.scrollHeight);
 let h=`<defs><marker id="ar-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#9fb0cc"/></marker></defs>`;
 for(const p of A.projets)for(const d of (p.deps||[])){
  const a=root.querySelector("#c-"+k+"-"+d),b=root.querySelector("#c-"+k+"-"+p.id);if(!a||!b)continue;
  const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
  const x1=ra.left+ra.width/2-box.left,y1=ra.bottom-box.top,x2=rb.left+rb.width/2-box.left,y2=rb.top-box.top;
  const done=projState(d)==="fini",my=(y1+y2)/2;
  h+=`<path d="M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2-2}" fill="none" stroke="${done?"#1f9d63":"#9fb0cc"}" stroke-width="1.6" ${done?"":'stroke-dasharray="5 4"'} marker-end="url(#ar-${k})"/>`;
 }
 svg.innerHTML=h;
}
function renderIdees(){
 let h=`<h2>Une nouvelle idée ?</h2><p style="font-size:14px;color:#4a5568;margin:0 0 10px">Note-la ici, même en vrac. À la prochaine session, dis à GÉRARD « place mes idées dans l'arbre » : il l'analyse, la relie aux projets existants et lui donne sa place dans l'ordre.</p>
<textarea class="idee-txt" placeholder="${esc(cfg.exemple||"Ex : faire un webinaire pour les primo-accédants…")}"></textarea>
<div style="margin-top:8px"><button class="btn y" data-idee>Noter l'idée</button></div><h2>En attente de placement</h2><div class="list">`;
 const w=IDEES.filter(i=>!i.traitee);
 h+=w.length?w.map(i=>`<div class="row"><div style="flex:1"><div class="ttl">💡 ${esc(i.texte)}</div><div class="meta">${esc((i.le||"").slice(0,10))}</div></div></div>`).join(""):"<div class='empty'>Aucune idée en attente.</div>";
 q('[data-s="idees"]').innerHTML=h+"</div>";
}
function renderPanel(){
 const P=q(".panel");
 if(!openId){P.classList.remove("on");q(".veil").classList.remove("on");return}
 const p=A.projets.find(x=>x.id===openId);if(!p)return;
 const s=projState(p.id);
 const blockers=(p.deps||[]).filter(d=>!["fini","ecarte"].includes(projState(d))).map(projTitle);
 const unlocks=A.projets.filter(x=>(x.deps||[]).includes(p.id)).map(x=>x.titre);
 let acts="";
 if(s==="actif")acts=`<button class="btn" data-pause="${esc(p.id)}">Mettre en pause</button>`;
 if(s==="pret")acts=`<button class="btn pri" data-start="${esc(p.id)}">Passer en cours</button>`;
 if(s==="pause")acts=`<button class="btn pri" data-resume="${esc(p.id)}">Reprendre</button>`;
 if(s==="valider")acts=`<button class="btn pri" data-ga="${esc(p.id)}">Ajouter à l'arbre</button><button class="btn ghost" data-gr="${esc(p.id)}">Pas utile</button>`;
 P.innerHTML=`<div class="ph"><button class="x" data-close aria-label="Fermer">×</button>
<div style="font-size:11px;font-weight:700;color:var(--blue);text-transform:uppercase;letter-spacing:.06em">${LABEL[s]}${p.strate?" · Strate "+p.strate:""}</div>
<h4>${esc(p.titre)}</h4><p>${esc(p.objectif)}</p>
<div class="kv"><span class="pill ${p.ca==="fort"?"ca-fort":""}">CA ${esc(p.ca)}</span><span class="pill">Priorité ${p.priorite}</span>${p.echeance?`<span class="pill">⏰ ${esc(p.echeance)}</span>`:""}${p.source?`<span class="pill">Source : ${esc(p.source)}</span>`:""}</div>
${p.trou&&p.pourquoi?`<div class="why" style="font-size:13px;background:var(--yellow-l);border-radius:10px;padding:8px 10px"><b>Pourquoi GÉRARD l'ajoute :</b> ${esc(p.pourquoi)}</div>`:""}
${blockers.length?`<p style="margin-top:8px">🔒 Attend : ${blockers.map(esc).join(", ")}</p>`:""}
${unlocks.length?`<p style="margin-top:4px">🔓 Débloque : ${unlocks.map(esc).join(", ")}</p>`:""}
${p.note?`<div class="notep">📁 Dans le vault : ${esc(p.note.replace(/^1 PROJETS\//,""))}</div>`:""}
<div class="acts">${acts}</div><div>${comBlock(p.id)}</div></div>
<div class="pb"><div class="list">${tasksOf(p.id).map(t=>taskRow(t,false)).join("")}</div></div>`;
 P.classList.add("on");q(".veil").classList.add("on");
}
function render(){
 if(!A||root.hidden)return;
 const tas=qa(".cm-txt");if(tas.length)cmDraft=tas.map(t=>t.value).find(Boolean)||"";
 const idee=q(".idee-txt"),ideeV=idee?idee.value:"";
 resetCache();renderHeader();
 if(view==="jour")renderJour();
 if(view==="arbre")renderArbre();
 if(view==="idees"){renderIdees();const n=q(".idee-txt");if(n&&ideeV)n.value=ideeV}
 if(view==="valider")renderValider();
 renderBadge();renderPanel();
 if(cmDraft)qa(".cm-txt").forEach(t=>{t.value=cmDraft});
}

/* ---------- Événements (limités à ce module) ---------- */
root.addEventListener("click",ev=>{
 const el=ev.target.closest("button,[data-p],.veil");if(!el||!root.contains(el))return;
 const d=el.dataset;
 if(el.classList.contains("veil")||d.close!==undefined){openId=null;renderPanel();return}
 if(d.v){view=d.v;qa(".tabs button").forEach(b=>b.classList.toggle("on",b===el));["jour","arbre","valider","idees"].forEach(v=>q('[data-s="'+v+'"]').hidden=v!==view);render();return}
 if(d.cm!==undefined){qa(".cm-txt").forEach(t=>{t.value=""});cmDraft="";cmOpen=cmOpen===d.cm?null:d.cm;render();if(cmOpen){const x=qa(".cm-txt").pop();if(x)x.focus()}return}
 if(d.cmsend){addComment(d.cmsend,el);return}
 if(d.pok){decide(d.pok,true);return}
 if(d.pno){decide(d.pno,false);return}
 if(d.t){toggleTask(d.t);return}
 if(d.ga){gap(d.ga,"accepte");return}
 if(d.gr){gap(d.gr,"refuse");return}
 if(d.pause){pause(d.pause);return}
 if(d.start){start(d.start);return}
 if(d.resume){resume(d.resume);return}
 if(d.idee!==undefined){addIdea();return}
 if(d.p){openId=d.p;renderPanel();return}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&openId&&!root.hidden){openId=null;renderPanel()}});
let rz;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(view==="arbre"&&!root.hidden)drawLinks()},120)});

/* ---------- Chargement ---------- */
async function boot(){
 try{const r=await fetch(cfg.file,{cache:"no-store"});A=await r.json()}
 catch(_){q(".ptxt").textContent="Structure introuvable.";return}
 render();
 const timer=setTimeout(()=>{if(!loaded)note("Les données en ligne ne répondent pas encore : affichage sans tes cochages.")},10000);
 let cl=null;try{cl=await(window.claude&&window.claude.use?window.claude.use("db"):null)}catch(_){}
 db=cl;
 if(!db){
  clearTimeout(timer);
  try{E=JSON.parse(localStorage.getItem("arb-"+k)||"{}")}catch(_){E={}}
  note("Mode local : ouvre Mon Bureau depuis claude.ai pour retrouver tes cochages sur tous tes appareils.");
  loaded=true;render();return;
 }
 try{const u=await window.claude.use("user");if(u&&u.can){const w=await u.can("data.write");if(w===false){canWrite=false;note("Lecture seule.")}}}catch(_){}
 db.collection(col("etat")).onSnapshot(snap=>{
  const n={};snap.docs.forEach(d=>{n[d.id]=d.data()||{}});E=n;
  if(!snap.metadata.fromCache){clearTimeout(timer);if(!loaded){loaded=true;note("")}}
  render();housekeeping();
 },err=>{clearTimeout(timer);note("Données indisponibles ("+(err&&err.code||"erreur")+").")});
 db.collection(col("commentaires")).onSnapshot(snap=>{COMS=snap.docs.map(d=>Object.assign({id:d.id},d.data()));render()},()=>{});
 db.collection(col("propositions")).onSnapshot(snap=>{PROPS=snap.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>(b.le||"").localeCompare(a.le||""));render()},()=>{});
 db.collection(col("idees")).onSnapshot(snap=>{IDEES=snap.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>(b.le||"").localeCompare(a.le||""));if(view==="idees")render()},()=>{});
}
return{
 show(on){root.hidden=!on;if(on){if(!started){started=true;boot()}else render()}},
 waiting(){return propsWaiting().length},
 etat(){return{A,E,loaded}}
};
}

window.ARB={
 monter(k,cfg){if(!INST[k])INST[k]=creer(k,cfg);return INST[k]},
 show(k,on){if(INST[k])INST[k].show(on)},
 get(k){return INST[k]}
};
})();
