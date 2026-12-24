/* Contenu sans nous : vue d'ensemble du process de publication pendant les absences.
   Base : abs_reponses/{id} {texte, le}  (réponses de Quentin aux questions ouvertes) */
(function(){
"use strict";
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const root=document.createElement("main");root.id="absApp";root.className="wrap";root.hidden=true;

/* [titre, qui, ce qui se passe, ce qui existe, ce qui manque] */
const ETAPES=[
 ["Trouver les sujets","GÉRARD propose, toi tu tranches","Une réserve de sujets qui ne périment pas : questions de clients, banque 100% Immo, veille, commentaires reçus, déclinaisons de ce qui a marché.","Calendrier, banque de tournage, veille immobilière du mercredi et dimanche.","Une étiquette « intemporel » et une date de péremption sur chaque sujet."],
 ["Donner un objectif","GÉRARD","Un seul objectif par publication, avec un seul appel à l'action et un seul chiffre pour juger.","La règle « un seul appel à l'action » (charte).","Le champ « objectif » sur chaque fiche du Calendrier."],
 ["Choisir le support","GÉRARD","Carrousel pour ce qui se relit et s'enregistre. Motion avec ta voix pour ce qui se raconte ou s'explique.","Générateur de carrousels, moteur de montage La Fabrik.","Un motion plein écran testé et validé une première fois."],
 ["Définir le style","GÉRARD, tu valides une fois","3 styles par support, construits une fois puis réutilisés.","Identité visuelle, gabarits de carrousel.","6 gabarits à valider (voir plus bas)."],
 ["Publier","Programmé avant le départ","Tout est validé et programmé avant de partir. Rien ne part sans ton clic.","Calendrier et onglet « À valider ».","Un outil de programmation. Outstand est préparé, le compte n'est pas ouvert."],
 ["Mesurer","GÉRARD","Relevé à J+7 pour comparer à âge égal, puis un second à J+30.","Bilan hebdo, relevé des vues et des j'aime.","Enregistrements, partages, abonnés gagnés et contacts par publication."],
 ["Déduire","GÉRARD propose, toi tu décides","Après au moins 5 publications comparables : garder, corriger ou arrêter. Un sujet qui marche est décliné.","Bilan hebdo.","Une règle de décision écrite avant de regarder les chiffres."],
 ["Produire à nouveau","GÉRARD","Plus de publications dans le style gagnant, en gardant 1 sur 4 pour essayer autre chose.","Montage automatique après dépôt.","La boucle entre le bilan et la réserve de sujets."]
];
/* [titre, ce qu'on mesure, support conseillé, appel à l'action type] */
const OBJECTIFS=[
 ["Acquisition vendeur","Demandes d'estimation et contacts notés dans La Loupe","Carrousel ou motion","Mot-clé à commenter pour recevoir un guide"],
 ["Acquisition acheteur","Messages et demandes de visite","Motion","Question sur son projet"],
 ["Recrutement","Candidatures et messages","Motion","Écrire un message"],
 ["Abonnement","Abonnés gagnés après la publication","Motion, en série","S'abonner pour la suite"],
 ["Enregistrement","Enregistrements","Carrousel (liste, étapes)","Enregistrer pour le jour J"],
 ["Partage","Partages","Carrousel (chiffre ou erreur à éviter)","Envoyer à un proche qui vend"],
 ["Commentaire","Commentaires","Motion « question qui pique »","Question ouverte"],
 ["J'aime et notoriété","Vues et j'aime","Coulisses","Aucun appel obligatoire"]
];
const STYLES=[
 ["Carrousel A · Le chiffre","c0",'<span>En gros</span><em>1 chiffre</em><span>puis ce qu\'il change pour vous</span><span class="src">Source : écrite sur chaque image</span>'],
 ["Carrousel B · Pas à pas","c1",'<span>3 étapes pour…</span><span class="carte">1. Une action</span><span class="carte">2. Une action</span><span class="carte">3. Une action</span><span class="src">Source : en dernière image</span>'],
 ["Carrousel C · Vrai ou faux","c2",'<span>« Une idée reçue »</span><em>Mythe</em><span>La réponse, et pourquoi</span><span class="src">Source : sous la réponse</span>'],
 ["Motion A · La question","c7",'<span></span><em>Trop cher ?</em><span>Question plein écran, ta voix répond, les mots suivent</span><span class="src">Source : en description</span>'],
 ["Motion B · La roulette","c6",'<span>Ta voix, des cartes qui s\'empilent</span><span class="carte">Une idée</span><span class="carte">Une icône dessinée</span><span class="carte">Un exemple</span><span class="src">Source : sur la carte</span>'],
 ["Motion C · La frise","c4",'<span>Un parcours daté</span><em>1 → 2 → 3</em><span>Vendre, acheter, signer</span><span class="src">Source : en fin de vidéo</span>']
];
const REGLES=[
 ["Sourcer","Chaque information a sa source, dans le visuel ou la description. Sans source, elle ne sort pas."],
 ["Aucune opinion","Ni politique, ni religion, ni société, ni origine."],
 ["Ne pointer personne","On ne nomme une personne ou une entreprise que pour en dire du bien. Les concurrents : ni critique, ni mention."],
 ["Rien d'inventé","Aucun fait, chiffre ou anecdote que tu n'as pas donné."],
 ["Absence invisible","Rien ne dit ni ne montre que vous êtes partis."]
];
/* [id, titre court, question ou trou, conseil de GÉRARD] */
const TROUS=[
 ["absence","Quelle absence ?","Combien de jours, combien de fois par an, et toujours prévue à l'avance ?","La réserve à constituer en dépend. Une absence imprévue demande un stock permanent, au moins 2 semaines."],
 ["publier","Qui publie ?","Rien ne peut partir seul aujourd'hui : aucun outil de programmation n'est ouvert.","Essayer un mois Post for Me (10 $/mois, 1 000 publications, tarif lu le 16/12/2026), GÉRARD programme. Outstand : 19 $/mois. Les posts YouTube Communauté restent à la main."],
 ["repondre","Qui répond ?","Commentaires, messages, mots-clés : un vendeur sans réponse pendant 10 jours est perdu.","Pendant l'absence : aucun « commente tel mot », un message automatique avec un délai de réponse tenable, et un créneau fixe de 10 minutes par jour sur ton téléphone."],
 ["voix","Ta voix","Voix choisie : ElevenLabs, clonée à partir de la tienne.","Offre Starter (6 $/mois, clonage instantané) pour tester. Creator (22 $/mois) si le rendu ne sonne pas comme toi. Tarifs lus le 16/12/2026."],
 ["perime","Péremption","Un taux, une loi ou un prix publié trois semaines après sa validation peut être devenu faux.","Pendant les absences, que des sujets intemporels. Les chiffres datés portent leur date."],
 ["mesure","Mesure trompeuse","Avec quelques centaines à quelques milliers de vues, une seule publication ne prouve rien. Des j'aime ne font pas un mandat.","Comparer à J+7, au moins 5 publications par style, et juger d'abord sur les contacts."],
 ["versions","3 versions","Publier 3 fois le même sujet à la même audience la lasse et fausse la comparaison.","3 styles en rotation sur des sujets proches."],
 ["stock","Le vrai goulot","Des publications marquées « Prêt » attendent déjà. Produire plus ne sert à rien si elles ne partent pas.","Régler la publication avant de construire les 6 gabarits."],
 ["sensibles","Sujets à retirer","La banque contient « Les marchands de sommeil » et « L'IA va-t-elle remplacer les agents immo ? », proches d'un débat de société.","Les écarter ou les traiter sur des faits seulement."],
 ["concurrents","Concurrents","Tranché le 16/12/2026 : on ne les critique pas et on n'en parle pas.","Règle inscrite dans la charte éditoriale."],
 ["droits","Droits","Musiques, photos et personnes reconnaissables : l'accord de la production 100% Immo est encore en attente.","Aucun contenu sans accord dans la réserve d'absence."],
 ["stop","Arrêt d'urgence","Actualité grave, loi qui change, bien vendu ou retiré : qui suspend les publications programmées ?","Désigner un moyen de tout couper depuis ton téléphone."],
 ["mix","Répartition","Combien de publications par objectif sur 7 ?","Proposition : 3 vendeur, 1 acheteur, 1 recrutement, 2 audience (abonnement, partage, enregistrement)."]
];

let db=null,canWrite=true,R={},etape=0,objectif=null,trou=null,semaines=2,msg="";
const pubs=()=>window.COM&&COM.pret()?COM.pubs():null;
const carres=(liste,sel,attr,couleur,corps)=>`<div class="grille">${liste.map((x,i)=>`<button class="carre c${couleur(i)} ${sel===i?"on":""}" data-${attr}="${i}" aria-pressed="${sel===i}">${corps(x,i)}</button>`).join("")}</div>`;

function vStock(){
 const l=pubs(),besoin=semaines*7,prets=l?l.filter(p=>p.statut==="Prêt").length:null;
 return `<div class="jauge"><label for="absSem"><b>Absence de ${semaines} semaine${semaines>1?"s":""}</b></label>
 <input id="absSem" type="range" min="1" max="6" value="${semaines}">
 <div class="chiffres"><div class="c0 carre-n" style="background:#1a5873;color:#fff"><b>${besoin}</b>publications à prévoir (7 par semaine)</div>
 <div style="background:#1f7a4d;color:#fff"><b>${prets??"…"}</b>déjà prêtes au Calendrier</div>
 <div style="background:#ff68c4;color:#102a36"><b>${prets==null?"…":Math.max(0,besoin-prets)}</b>à produire avant de partir</div></div>
 <p class="etat">Les « prêtes » comprennent des contenus datés avant le départ : le chiffre réel à produire peut être plus élevé.</p></div>`;
}
function vTop(){
 const l=pubs();if(!l)return `<p class="sous">Chargement du Calendrier…</p>`;
 const t=l.filter(p=>p.statut==="Publié"&&p.vues).sort((a,b)=>b.vues-a.vues).slice(0,5);
 return t.length?`<div class="detail"><ul class="top5">${t.map(p=>`<li><span>${esc(p.titre)}</span><b>${Number(p.vues).toLocaleString("fr-FR")} vues</b></li>`).join("")}</ul><p class="etat">Source : relevés du Calendrier. Publications d'âges différents, à prendre comme une tendance.</p></div>`:`<p class="sous">Aucune vue relevée.</p>`;
}
function rendu(){
 const e=ETAPES[etape],o=objectif==null?null:OBJECTIFS[objectif],t=trou==null?null:TROUS[trou],y=scrollY;
 root.innerHTML=`<h2>Contenu sans nous</h2><p class="sous">Publier pendant vos absences, combler les trous, apprendre de chaque publication. Proposition du 16/12/2026, à valider.</p>
 <h3>Ta réserve d'absence</h3>${vStock()}
 <h3>La boucle en 8 étapes</h3><p class="sous">Touche un carré. La 8 renvoie à la 1.</p>
 ${carres(ETAPES,etape,"etape",i=>i,(x,i)=>`<b>${i+1}</b><span>${x[0]}</span><small>${x[1]}</small>`)}
 <div class="detail"><h4>${etape+1}. ${e[0]}</h4><dl><dt>Quoi</dt><dd>${e[2]}</dd><dt>Déjà là</dt><dd>${e[3]}</dd><dt>Manque</dt><dd>${e[4]}</dd></dl></div>
 <h3>Les objectifs</h3><p class="sous">Un par publication.</p>
 ${carres(OBJECTIFS,objectif,"obj",i=>(i+1)%8,x=>`<span>${x[0]}</span><small>${x[2]}</small>`)}
 ${o?`<div class="detail"><h4>${o[0]}</h4><dl><dt>On mesure</dt><dd>${o[1]}</dd><dt>Support</dt><dd>${o[2]}</dd><dt>Appel</dt><dd>${o[3]}</dd></dl></div>`:""}
 <h3>Les 6 styles à essayer</h3><p class="sous">Maquettes de principe, les textes sont des exemples.</p>
 <div class="grille">${STYLES.map(s=>`<div><div class="maq ${s[1]}">${s[2]}</div><p class="legende"><b>${s[0]}</b></p></div>`).join("")}</div>
 <h3>Les garde-fous</h3>
 <div class="grille">${REGLES.map((r,i)=>`<div class="carre c${[5,0,3,7,4][i]}" style="cursor:default"><span>${r[0]}</span><small>${r[1]}</small></div>`).join("")}</div>
 <h3>Les trous à boucher (${TROUS.filter(x=>R[x[0]]).length} réponses sur ${TROUS.length})</h3><p class="sous">Touche un carré et réponds. GÉRARD lira tes réponses à la prochaine séance.</p>
 ${carres(TROUS,trou,"trou",i=>[5,2,1,4,3,0][i%6],(x,i)=>`<b>${R[x[0]]?"✓":i+1}</b><span>${x[1]}</span><small>${R[x[0]]?"Répondu":"À trancher"}</small>`)}
 ${t?`<div class="detail"><h4>${trou+1}. ${t[1]}</h4><p>${t[2]}</p><p class="sous" style="margin-top:8px"><b>Conseil de GÉRARD :</b> ${t[3]}</p>
 <textarea id="absRep" maxlength="1500" aria-label="Ta réponse" placeholder="Ta réponse">${esc(R[t[0]]?R[t[0]].texte:"")}</textarea>
 <p style="margin-top:8px"><button class="b" data-rep="${t[0]}" ${canWrite?"":"disabled"}>Enregistrer ma réponse</button></p><p class="etat" role="status">${esc(msg)}</p></div>`:""}
 <h3>Ce qui marche aujourd'hui</h3>${vTop()}`;
 scrollTo(0,y);
}
root.addEventListener("click",async ev=>{
 const b=ev.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.etape){etape=+d.etape;rendu()}
 else if(d.obj){objectif=+d.obj;rendu()}
 else if(d.trou){trou=+d.trou;msg="";rendu()}
 else if(d.rep){
  const texte=root.querySelector("#absRep").value.trim(),doc={texte,le:new Date().toISOString()};
  if(!db){msg="Rien n'est enregistré : page non connectée.";return rendu()}
  try{await db.doc("abs_reponses/"+d.rep).set(doc);if(texte)R[d.rep]=doc;else delete R[d.rep];msg="Réponse enregistrée."}
  catch(e){msg="Enregistrement refusé. Vérifie la connexion et recharge."}
  rendu();
 }
});
root.addEventListener("change",ev=>{if(ev.target.id==="absSem"){semaines=+ev.target.value;rendu()}});

async function brancher(){
 if(!window.claude||!window.claude.use)return;
 try{db=await window.claude.use("db")}catch(e){return}
 if(!db)return;
 db.collection("abs_reponses").onSnapshot(s=>{R={};s.docs.forEach(d=>{const v=d.data();if(v&&v.texte)R[d.id]=v});if(!root.hidden&&document.activeElement?.id!=="absRep")rendu()},()=>{msg="Synchronisation interrompue. Recharge la page."});
 window.claude.use("user").then(u=>u&&u.can("data.write")).then(w=>{if(w===false)canWrite=false}).catch(()=>{});
}
window.ABS={
 monter(parent){parent.appendChild(root);brancher()},
 show(v){const etait=!root.hidden;root.hidden=!v;
  if(v&&!(etait&&root.contains(document.activeElement)&&document.activeElement.matches("textarea,input")))rendu()}
};
})();
