"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const escapeHtml=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const key="watteau-horizon-2027-v1";
const defaults=()=>({missions:[false,false,false,false],entries:[],selected:[],reflection:{},quiz:{}});
const ENTRY_KEYS=["name","school","link","observed","degree","mode","program","conditions","criteria","access","money","outcomes","open","verdict"];
const REFLECTION_KEYS=["interest","constraints","questions","next"];
const maxLength=k=>k==="link"?1000:k==="observed"?10:["name","school","degree","mode","open"].includes(k)?240:2500;
const localISO=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")};
function isOfficialLink(s){try{let u=new URL(s);return u.protocol==="https:"&&["dossier.parcoursup.fr","dossierappel.parcoursup.fr","www.parcoursup.gouv.fr","parcoursup.gouv.fr"].includes(u.hostname)&&!u.username&&!u.password&&!u.port}catch{return false}}
function validateSnapshot(raw){
 if(!raw||typeof raw!=="object"||!Array.isArray(raw.entries)||raw.entries.length>100||!Array.isArray(raw.missions)||raw.missions.length!==4||raw.missions.some(x=>typeof x!=="boolean"))throw new Error("Format de carnet invalide.");
 let result=defaults(),ids=new Set();
 result.missions=raw.missions.slice();
 result.entries=raw.entries.map(e=>{
   if(!e||typeof e.id!=="string"||!e.id||e.id.length>120||ids.has(e.id))throw new Error("Une fiche est invalide.");
   ids.add(e.id);let out={id:e.id};
   for(const k of ENTRY_KEYS){let v=e[k]??"";if(typeof v!=="string"||v.length>maxLength(k))throw new Error("Contenu de fiche invalide ou trop long.");out[k]=v;}
   if(!out.name.trim()||!out.school.trim()||!isOfficialLink(out.link)||!/^\d{4}-\d{2}-\d{2}$/.test(out.observed))throw new Error("Identité, lien officiel ou date de fiche invalide.");
   return out;
 });
 if(!Array.isArray(raw.selected)||raw.selected.length>3||raw.selected.some(x=>typeof x!=="string"||!ids.has(x))||new Set(raw.selected).size!==raw.selected.length)throw new Error("Sélection invalide.");
 result.selected=raw.selected.slice();
 for(const k of REFLECTION_KEYS){const v=raw.reflection?.[k]??"";if(typeof v!=="string"||v.length>2500)throw new Error("Bilan invalide ou trop long.");result.reflection[k]=v;}
 for(let i=0;i<8;i++){const v=raw.quiz?.[i];if(v!==undefined){if(!Number.isInteger(v)||v<0||v>2)throw new Error("Réponse de quiz invalide.");result.quiz[i]=v}}
 return result;
}
let state=defaults(), storageOk=true;
try{const stored=JSON.parse(localStorage.getItem(key)||"null");if(stored)state=validateSnapshot(stored);}catch(e){storageOk=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state));storageOk=true;return true;}catch(e){storageOk=false;$("#storage-note").textContent="La sauvegarde locale est indisponible sur ce navigateur. Télécharge ton carnet avant de quitter la page.";return false;}}
if(!storageOk)$("#storage-note").textContent="Le carnet local n'a pas pu être lu. Si tu possèdes une sauvegarde JSON, restaure-la ; sinon télécharge ton nouveau carnet avant de quitter la page.";
function progress(){let n=state.missions.filter(Boolean).length;$("#progress-value").textContent=n+"/4";$("#progress-bar").value=n;$("#progress-bar").textContent=n+" sur 4"}
$$("[data-mission]").forEach(el=>{let i=Number(el.dataset.mission);el.checked=!!state.missions[i];el.addEventListener("change",()=>{state.missions[i]=el.checked;save();progress()})});progress();
const sectors=[
["Numérique et sciences","Découvre aussi bien les fondements scientifiques que les métiers techniques.","licence informatique","BUT informatique","BTS SIO","BUT GEII","CPGE scientifiques","licence mathématiques"],
["Économie et gestion","Observe la place des langues, de l'analyse, de la relation client et des stages.","BTS commerce international","BUT GEA","licence économie gestion","BTS MCO","CPGE ECG","DCG"],
["Arts, lettres et langues","Compare théorie, pratique artistique, production, langues et exigences du dossier.","DN MADE","licence arts","licence lettres","licence langues étrangères appliquées","CPGE littéraire","licence musicologie"],
["Santé et social","Vérifie les voies d'accès précises, les stages et les débouchés professionnels.","PASS","LAS","IFSI","BUT carrières sociales","BTS SP3S","éducateur spécialisé"],
["Droit et société","Compare les enseignements en droit, sciences politiques, histoire et sciences humaines.","licence droit","BUT carrières juridiques","licence histoire","licence sociologie","licence sciences politiques","CPES"],
["Industrie et environnement","Explore les formations scientifiques et techniques, l'atelier et les projets.","BUT génie mécanique et productique","BTS électrotechnique","BTSA","licence physique chimie","école d'ingénieurs","BUT génie biologique"],
["Sport et éducation","Vérifie les contenus scientifiques, les attendus et les parcours possibles.","licence STAPS","licence sciences de l'éducation","licence psychologie","DEUST métiers de la forme","licence sciences de la vie"]
];
const families=[
["BTS / BTSA","2 ans · sélectif","Brevet de technicien supérieur / agricole. Formation structurée, stages, compétences professionnelles.","emploi ou poursuite, notamment licence professionnelle."],
["BUT","3 ans · sélectif","Bachelor universitaire de technologie, en IUT (institut universitaire de technologie). Cours, travaux pratiques, projets et stages.","emploi ou poursuite en master/école selon admission."],
["Licence","3 ans · généralement non sélective","Diplôme national de l'université. Autonomie, cours magistraux, travaux dirigés. Certaines licences ont un accès sélectif.","master, concours, insertion selon domaine."],
["CPGE","2 ans · sélective","Classe préparatoire aux grandes écoles. Scolarité exigeante et encadrée ; prépare notamment des concours.","écoles ou université, selon passerelles et résultats."],
["Écoles et diplômes spécialisés","durée variable · souvent sélectif","Ingénieurs, commerce, arts, santé, social… Vérifie la reconnaissance du diplôme, le grade, la durée et les frais.","selon le diplôme : métier, autre cycle, concours."],
["Apprentissage","modalité · pas un diplôme","Tu alternes formation et travail chez un employeur. Vérifie le rythme, l'aide à la recherche d'employeur et l'obligation de contrat.","même diplôme visé selon la formation, avec expérience professionnelle."]
];
$("#sectors").innerHTML=sectors.map((s,i)=>'<button class="chip" type="button" data-sector="'+i+'" aria-pressed="false">'+escapeHtml(s[0])+'</button>').join("");
let sectorIndex=0;
function renderSector(i){sectorIndex=i;$$("[data-sector]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.sector)===i)));const [name,desc,...terms]=sectors[i];$("#sector-detail").innerHTML='<h4>'+escapeHtml(name)+'</h4><p>'+escapeHtml(desc)+'</p><div class="keywords">'+terms.map((t,j)=>'<button class="keyword" type="button" data-keyword="'+j+'" title="Copier ce mot-clé">'+escapeHtml(t)+' ⧉</button>').join("")+'</div><p id="copy-status" role="status" style="min-height:1.6em;font-size:.85rem"></p>';$$("[data-keyword]").forEach(b=>b.addEventListener("click",async()=>{const t=terms[Number(b.dataset.keyword)];try{await navigator.clipboard.writeText(t);$("#copy-status").textContent='Copié : « '+t+' »'}catch(e){$("#copy-status").textContent='À saisir sur la carte : « '+t+' »'}}))}
$$("[data-sector]").forEach(b=>b.addEventListener("click",()=>renderSector(Number(b.dataset.sector))));renderSector(0);
$("#families").innerHTML=families.map(x=>'<article class="family"><span class="duration">'+escapeHtml(x[1])+'</span><h3>'+escapeHtml(x[0])+'</h3><p>'+escapeHtml(x[2])+'</p><p><b>Après :</b> '+escapeHtml(x[3])+'</p></article>').join("");
const decoder=[
{title:"Carte d'identité",head:"Sais-tu vraiment ce que tu vas préparer ?",intro:"La première zone de la fiche donne les informations essentielles. L'intitulé de la formation ne suffit pas pour savoir quel diplôme tu obtiendras.",find:["Nom exact, établissement, ville, diplôme et durée.","Statut : public, privé sous contrat ou hors contrat.","Sélective ou non ; nombre de places ; label du ministère chargé de l'enseignement supérieur (MESR) et éligibilité aux bourses."],understand:["Une licence non sélective peut avoir une capacité limitée et une priorité géographique. Non sélectif ne signifie pas admission garantie.","Une inscription au Répertoire national des certifications professionnelles (RNCP) renseigne sur une certification, mais ne rend pas à elle seule un diplôme équivalent à un diplôme national ou à un grade universitaire.","Vérifie la reconnaissance exacte du diplôme, surtout si les intitulés se ressemblent."],proof:"Relève le diplôme exact, la durée, la capacité et le statut. Compare deux intitulés semblables : préparent-ils le même diplôme ?"},
{title:"Découvrir la formation",head:"Qu'est-ce que je vais apprendre ?",intro:"Parcours la description, le contenu pédagogique et les options. Imagine ta semaine réelle, pas seulement la brochure.",find:["Matières enseignées, spécialités et choix de parcours.","Part respective de cours, projets, travail autonome, travaux pratiques ou stages.","Langues, modalités d'enseignement, rythme et éventuels aménagements."],understand:["Des formations proches par leur titre peuvent avoir des programmes très différents.","Une formation professionnalisante comporte généralement davantage de mise en pratique ; vérifie le détail réel.","Le contenu doit te donner envie de travailler, même dans les matières que tu connais moins."],proof:"Écris trois matières ou activités précises qui t'intéressent, et une qui te questionne. Justifie au moins une préférence."},
{title:"Informations pratiques",head:"Puis-je vivre et étudier dans de bonnes conditions ?",intro:"Repère les dépenses et les conditions matérielles avant de te projeter.",find:["Frais de scolarité annuels, éventuels frais de concours, contribution de vie étudiante et de campus (CVEC) selon situation.","Éligibilité aux bourses, internat, logement, distance et transport.","Journées portes ouvertes, coordonnées et référent handicap."],understand:["Les frais affichés ne couvrent pas forcément les transports, le logement, les repas, le matériel et autres dépenses.","La CVEC dépend du statut et de la situation : certains étudiants sont exonérés ou non concernés.","Un trajet quotidien réaliste importe autant qu'une distance en kilomètres."],proof:"Note les coûts indiqués et leur année, la durée estimée d'un trajet ou un logement à rechercher, ainsi qu'une date de porte ouverte si disponible."},
{title:"Consulter les modalités de candidature",head:"Que faudra-t-il faire pour candidater ?",intro:"Il s'agit des conditions et démarches à accomplir. Les modalités varient selon chaque formation.",find:["Dossier demandé, pièces complémentaires et calendrier.","Éventuelles épreuves, entretiens, concours et frais de candidature.","Statut étudiant ou apprentissage ; conditions liées à la recherche d'un employeur."],understand:["Un entretien annoncé doit être préparé ; la présence d'un dossier ne signifie pas que les procédures sont identiques.","En 2027, la lettre de motivation n'est demandée que par les formations qui la justifient. Ne suppose pas qu'elle est systématique.","Une place en apprentissage suppose généralement de trouver un employeur et de conclure un contrat."],proof:"Liste deux actions à prévoir si tu candidates. Si une pièce ou un entretien est annoncé, note la date exacte ou « à vérifier »."},
{title:"Comprendre les critères d'analyse",head:"Sur quoi repose l'examen de mon dossier ?",intro:"Les formations expliquent les éléments utilisés pour examiner les candidatures ainsi que leur importance.",find:["Résultats scolaires, compétences, méthodes de travail, savoir-être, motivation ou engagements, selon la fiche.","Niveau d'importance ou pondération des critères et conseils des enseignants.","Rapport public d'examen des vœux de la session précédente et, si disponibles, détails des pondérations."],understand:["Les attendus décrivent les connaissances et compétences utiles à la réussite ; les critères servent à analyser les dossiers.","Une pondération de 50 % pour les résultats ne signifie ni qu'une note de 10/20 suffit, ni qu'on a 50 % de chance d'être pris.","Les critères peuvent varier même pour un diplôme identique dans deux établissements."],proof:"Recopie deux critères importants avec leur poids ou leur niveau d'importance. Repère un conseil utile pour préparer ta candidature."},
{title:"Visualiser les chiffres d'accès",head:"Que s'est-il passé les années précédentes ?",intro:"Les chiffres renseignent sur la demande et les profils admis, mais ne permettent pas de connaître ton résultat futur.",find:["Taux d'accès 2026 pour ton type de bac ; pour les licences, repère secteur / hors secteur.","Nombre de candidats, propositions possibles, candidats ayant intégré la formation (si disponibles).","Profils et spécialités des admis, simulateur Parcoursup pour explorer des profils comparables."],understand:["Le taux d'accès est la proportion de candidats qui ont pu recevoir une proposition en phase principale, et non une chance individuelle.","Les candidats admis ou inscrits ne sont pas tous ceux qui ont obtenu une proposition ; certains choisissent ailleurs.","Moins de données ou de petits effectifs rendent l'interprétation plus fragile. Les tendances 2026 ne prédisent pas 2027."],proof:"Note le taux, son type de bac, son année et si besoin son secteur. Écris une phrase expliquant pourquoi ce n'est pas une prédiction personnelle."},
{title:"Poursuivre ses études et connaître les débouchés",head:"Où cette formation peut-elle me mener ?",intro:"Explore les possibilités d'études et de métiers. Les indicateurs ne sont pas disponibles pour toutes les formations de la même façon.",find:["Poursuites possibles : master, écoles, licences professionnelles, etc.","Débouchés et métiers présentés, données de réussite ou de poursuite.","Taux d'emploi, conditions d'emploi ou rémunérations si disponibles ; population et période observées."],understand:["Un taux d'emploi mesure l'insertion d'une population définie, pas l'emploi garanti d'un étudiant. Lis l'indicateur et le périmètre.","Un salaire affiché peut être une médiane et dépend du groupe observé ; ce n'est pas ton futur salaire.","La mise à jour des données d'insertion et de salaires est annoncée à partir du 18 janvier 2027 : reviens vérifier."],proof:"Relève une poursuite d'études et un métier possibles. Si un chiffre est affiché, précise à qui et à quelle période il correspond."}
];
$("#decoder-tabs").innerHTML=decoder.map((d,i)=>'<button type="button" class="decoder-tab" role="tab" id="dec-tab-'+i+'" aria-controls="decoder-content" aria-selected="false" tabindex="-1" data-dec="'+i+'"><span class="index">'+(i===0?"ID":String(i).padStart(2,"0"))+'</span>'+escapeHtml(d.title)+'</button>').join("");
function renderDecoder(i){let d=decoder[i];$$("[data-dec]").forEach(b=>{let selected=Number(b.dataset.dec)===i;b.setAttribute("aria-selected",selected);b.tabIndex=selected?0:-1});$("#decoder-content").setAttribute("aria-labelledby","dec-tab-"+i);$("#decoder-content").innerHTML='<span class="eyebrow">'+escapeHtml(d.title)+'</span><h3>'+escapeHtml(d.head)+'</h3><p class="lead">'+escapeHtml(d.intro)+'</p><div class="decoder-grid"><div class="decoder-column"><h4>Ce que je dois repérer</h4><ul>'+d.find.map(x=>"<li>"+escapeHtml(x)+"</li>").join("")+'</ul></div><div class="decoder-column"><h4>Comment je l’interprète</h4><ul>'+d.understand.map(x=>"<li>"+escapeHtml(x)+"</li>").join("")+'</ul></div></div><div class="proof"><b>À noter dans ton carnet :</b> '+escapeHtml(d.proof)+'</div>'}
$$("[data-dec]").forEach(b=>{b.addEventListener("click",()=>renderDecoder(Number(b.dataset.dec)));b.addEventListener("keydown",ev=>{let n=Number(b.dataset.dec);if(["ArrowDown","ArrowRight","ArrowUp","ArrowLeft","Home","End"].includes(ev.key)){ev.preventDefault();n=ev.key==="Home"?0:ev.key==="End"?decoder.length-1:(n+(ev.key==="ArrowDown"||ev.key==="ArrowRight"?1:-1)+decoder.length)%decoder.length;renderDecoder(n);$("#dec-tab-"+n).focus()}})});renderDecoder(0);
$("#proposals").addEventListener("input",()=>{let n=Number($("#proposals").value);$("#offer-num").textContent=n;$("#offer-rate").textContent=(n/2)+" %";$("#offer-bar").style.width=(n/2)+"%";$("#offer-text").textContent=n+" candidats sur 200 ont pu recevoir une proposition."});
const fields=[
["name","Intitulé exact de la formation","text","Ex. intitulé de la fiche officielle",true],
["school","Établissement et ville","text","Ex. nom de l'établissement, commune",true],
["link","Lien de la fiche Parcoursup","url","https://… (copie l'adresse depuis la carte)",true],
["observed","Date de consultation","date","",true],
["degree","Diplôme, durée et statut","text","Diplôme national/grade ou autre, public/privé, durée"],
["mode","Modalité et places","text","Statut étudiant / apprentissage, sélectivité, places"],
["program","Programme et ce qui m'attire","textarea","Trois matières et une raison de ma préférence"],
["conditions","Modalités de candidature","textarea","Pièces, éventuels entretiens, concours, dates"],
["criteria","Critères d'analyse","textarea","Deux critères, pondération ou importance, conseils"],
["access","Chiffres d'accès","textarea","Taux, année, type de bac, secteur si besoin"],
["money","Frais, aides, transport / logement","textarea","Frais annuels, CVEC, bourse, trajet/logement, à vérifier"],
["outcomes","Poursuites et débouchés","textarea","Métier, diplôme suivant, chiffres et périmètre"],
["open","Porte ouverte et contact","text","Date / coordonnées publiques / question à poser"],
["verdict","Mon intérêt et mes interrogations","textarea","Une raison de garder cette piste, un doute, une action"]
];
let editing=null;
function formFields(){return fields.map(([id,label,type,ph,req])=>'<label for="field-'+id+'">'+escapeHtml(label)+(req?" *":"")+(type==="textarea"?'<textarea maxlength="'+maxLength(id)+'" id="field-'+id+'" name="'+id+'" rows="3" placeholder="'+escapeHtml(ph)+'"></textarea>':'<input maxlength="'+maxLength(id)+'" id="field-'+id+'" type="'+type+'" name="'+id+'" placeholder="'+escapeHtml(ph)+'" '+(req?"required":"")+' autocomplete="off">')+'</label>').join("")}
$("#entry-fields").innerHTML=formFields();
function showForm(id=null,prefill=null){
 if(!$("#draft-area").hidden&&[...new FormData($("#entry-form")).entries()].some(([k,v])=>k!=="observed"&&String(v).trim())&&!window.confirm("Remplacer la fiche en cours sans l'enregistrer ?"))return;
 editing=id;let e=state.entries.find(x=>x.id===id)||prefill;$("#form-title").textContent=id?"Modifier la fiche":"Nouvelle fiche";$("#entry-form").reset();$("#field-link").setCustomValidity("");$("#field-observed").max=localISO();
 for(let [f] of fields)$("#field-"+f).value=e?.[f]??(f==="observed"?localISO():"");
 $("#draft-area").hidden=false;$("#draft-area").scrollIntoView({block:"start",behavior:"instant"});$("#field-name").focus({preventScroll:true})
}
$("#new-entry").addEventListener("click",()=>showForm());$("#cancel-entry").addEventListener("click",()=>{if([...new FormData($("#entry-form")).entries()].some(([k,v])=>k!=="observed"&&String(v).trim())&&!window.confirm("Fermer cette fiche sans enregistrer ?"))return;$("#draft-area").hidden=true;editing=null;$("#new-entry").focus()});
$("#entry-form").addEventListener("submit",e=>{
 e.preventDefault();let data=Object.fromEntries(new FormData(e.target));for(const f of fields)if(f[4]&&!String(data[f[0]]).trim()){let el=$("#field-"+f[0]);el.setCustomValidity("Ce champ est nécessaire.");el.reportValidity();return}
 if(!isOfficialLink(data.link)){let field=$("#field-link");field.setCustomValidity("Copie une adresse HTTPS de la fiche officielle Parcoursup depuis le moteur de recherche.");field.reportValidity();return}
 if(!editing&&state.entries.length>=100){$("#carnet-status").textContent="Limite de 100 fiches atteinte. Sauvegarde le carnet avant de libérer de la place.";return}
 const id=editing||((globalThis.crypto?.randomUUID&&crypto.randomUUID())||Date.now()+"-"+Math.random());const record={...data,id};
 if(editing)state.entries=state.entries.map(x=>x.id===id?record:x);else{state.entries.push(record);if(state.selected.length<3)state.selected.push(id)}
 const persisted=save();$("#draft-area").hidden=true;editing=null;renderEntries();renderCatalogue();$("#carnet-status").textContent=persisted?"Fiche enregistrée dans ton carnet.":"Fiche gardée en mémoire pour cette session seulement : sauvegarde-la avant de fermer.";$("#entries").scrollIntoView({block:"start",behavior:"instant"});$("#new-entry").focus({preventScroll:true})
});
fields.forEach(([f])=>$("#field-"+f).addEventListener("input",()=>$("#field-"+f).setCustomValidity("")));
function safeLink(s){return isOfficialLink(s)?new URL(s).href:null}
function completionHTML(e){const detail=ENTRY_KEYS.slice(4),n=detail.filter(k=>String(e[k]||"").trim()&&!/^à vérifier$/i.test(String(e[k]).trim())).length;return '<div class="completion">'+n+' / '+detail.length+' rubriques personnelles renseignées<progress value="'+n+'" max="'+detail.length+'" aria-label="Rubriques renseignées"></progress></div>'}
function renderEntries(){$("#nav-count").textContent=state.entries.length;$("#entries").innerHTML=state.entries.length?state.entries.map((e,i)=>'<article class="entry"><h3>'+escapeHtml(e.name)+'</h3><p>'+escapeHtml(e.school)+'</p><p><small>'+escapeHtml(e.degree||"Diplôme à vérifier")+'</small></p>'+completionHTML(e)+(safeLink(e.link)?'<a href="'+escapeHtml(safeLink(e.link))+'" target="_blank" rel="noopener">Relire la source</a>':'')+'<div class="entry-actions"><button type="button" class="button ghost" data-edit="'+i+'">Modifier</button><button type="button" class="button ghost" data-remove="'+i+'">Supprimer</button></div><label class="pick"><input type="checkbox" data-select="'+i+'" '+(state.selected.includes(e.id)?"checked":"")+' '+(!state.selected.includes(e.id)&&state.selected.length>=3?"disabled":"")+'> Comparer</label></article>').join(""):'<div class="empty"><strong>Ton carnet est encore vide.</strong><p>Ouvre une vraie fiche et ajoute ta première formation. Trois fiches te permettront de comparer des choix différents.</p></div>';$$("[data-edit]").forEach(b=>b.addEventListener("click",()=>showForm(state.entries[Number(b.dataset.edit)].id)));$$("[data-remove]").forEach(b=>b.addEventListener("click",()=>{let e=state.entries[Number(b.dataset.remove)];if(window.confirm("Supprimer cette fiche de ton carnet ?")){state.entries=state.entries.filter(x=>x.id!==e.id);state.selected=state.selected.filter(id=>id!==e.id);if(editing===e.id){$("#draft-area").hidden=true;editing=null}save();renderEntries();renderCatalogue();$("#carnet-status").textContent="Fiche supprimée."}}));$$("[data-select]").forEach(b=>b.addEventListener("change",()=>{let e=state.entries[Number(b.dataset.select)];if(b.checked&&state.selected.length<3)state.selected.push(e.id);else state.selected=state.selected.filter(id=>id!==e.id);save();renderEntries();const selector=document.querySelector('[data-select="'+b.dataset.select+'"]');if(selector)selector.focus({preventScroll:true})}));renderComparison()}
function renderComparison(){let chosen=state.selected.map(id=>state.entries.find(e=>e.id===id)).filter(Boolean);if(!chosen.length){$("#comparison").innerHTML='<p style="padding:18px;margin:0">Sélectionne des fiches de ton carnet pour les afficher ici.</p>';return}$("#comparison").innerHTML='<table><thead><tr><th scope="col">Critère</th>'+chosen.map(e=>'<th scope="col">'+escapeHtml(e.name)+'</th>').join("")+'</tr></thead><tbody>'+fields.filter(([f])=>!["name","link"].includes(f)).map(([f,label])=>'<tr><th scope="row">'+escapeHtml(label)+'</th>'+chosen.map(e=>'<td>'+escapeHtml(e[f]||"À vérifier")+'</td>').join("")+'</tr>').join("")+'</tbody></table>'}
renderEntries();
const reflection=[["interest","Ce qui m'attire"],["constraints","Contraintes ou points à vérifier"],["questions","Questions à poser"],["next","Mon prochain pas"]];reflection.forEach(([f])=>{let el=$("#reflection-"+f);el.maxLength=2500;el.value=state.reflection[f]||"";el.addEventListener("input",()=>{state.reflection[f]=el.value;save()})});
function printData(){return '<h1>Watteau Horizon — Mon carnet Parcoursup 2027</h1><p>Document personnel · sources relevées par l’élève · données à revérifier</p>'+state.entries.map((e,i)=>'<article><h2>'+String(i+1)+'. '+escapeHtml(e.name)+'</h2>'+fields.slice(1).map(([f,label])=>'<p><b>'+escapeHtml(label)+' : </b>'+escapeHtml(e[f]||"À vérifier")+'</p>').join("")+'</article>').join("")+'<h2>Mon bilan</h2>'+reflection.map(([f,label])=>'<p><b>'+escapeHtml(label)+' : </b>'+escapeHtml(state.reflection[f]||"À compléter")+'</p>').join("")+'<h2>Échéances</h2><p>18 janvier : création du dossier et formulation des vœux. 11 mars : fin de formulation. 1er avril : dossier complet et confirmation.</p>'}
$("#print").addEventListener("click",()=>{$("#print-sheet").innerHTML=printData();window.print()});
$("#export").addEventListener("click",()=>{const txt=["WATTEAU HORIZON — MON CARNET PARCOURSUP 2027","Document personnel — données à revérifier","",...state.entries.flatMap((e,i)=>["FORMATION "+(i+1),...fields.map(([f,label])=>label+" : "+(e[f]||"À vérifier")),""]),"MON BILAN",...reflection.map(([f,label])=>label+" : "+(state.reflection[f]||"À compléter")),"","18 janvier : ouverture du dossier ; 11 mars : fin de formulation ; 1er avril : confirmation."].join("\n");let u=URL.createObjectURL(new Blob(["\uFEFF",txt],{type:"text/plain;charset=utf-8"}));let a=document.createElement("a");a.href=u;a.download="Mon_carnet_Parcoursup_2027.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)});
const quiz=[
["Lina trouve une formation avec un taux d'accès de 40 % pour son type de bac. Que peut-elle conclure ?",["Elle a exactement 40 % de chances d’être admise.","En 2026, 40 % des candidats de ce groupe ont pu recevoir une proposition.","40 % des inscrits ont validé le diplôme."],1,"Le taux d’accès porte sur les propositions possibles en phase principale de l'année précédente, pas sur la réussite ni sur une probabilité personnelle."],
["Yanis ajoute une formation à ses favoris le 22 décembre. A-t-il formulé un vœu ?",["Oui, le favori est déjà un vœu.","Non, les favoris servent à préparer les choix.","Oui, si la formation est non sélective."],1,"Le favori est une piste de recherche. Le dossier 2027 et la formulation de vœux ouvrent le 18 janvier."],
["Deux formations ont presque le même nom. L'une est privée et coûte plus cher. Quel est le bon réflexe ?",["Choisir la plus chère : elle est forcément meilleure.","Choisir la moins chère : les diplômes sont forcément identiques.","Vérifier diplôme, grade, statut, frais, programme et débouchés."],2,"Le prix et le nom ne suffisent pas. Compare les informations de la carte d'identité et les rubriques pratiques."],
["Une formation accorde une grande importance aux résultats scolaires. Comment réagir ?",["Abandonner, même si elle me plaît.","Lire les critères détaillés et les conseils, puis diversifier mes pistes.","Convertir le poids du critère en probabilité d'entrée."],1,"Les pondérations expliquent comment le dossier est examiné ; elles ne donnent pas un seuil automatique. Diversifier est plus utile que s'autocensurer."],
["Au 11 mars 2027, Emma a ajouté ses vœux. A-t-elle terminé toutes ses démarches ?",["Oui, elle ne doit plus rien faire.","Elle doit attendre les réponses sans vérifier son dossier.","Non : elle doit compléter et confirmer avant le 1er avril."],2,"La formulation s'achève le 11 mars 2027 à 23 h 59, puis il reste jusqu'au 1er avril à 23 h 59 pour compléter et confirmer."],
["Une licence non sélective a plus de candidats que de places. Qu’en déduis-tu ?",["Il peut y avoir des contraintes de capacité et des priorités ; je vérifie le secteur et diversifie mes pistes.","Tous les candidats sont obligatoirement admis dès le premier jour.","Il s'agit forcément d'une formation privée."],0,"Non sélective ne signifie pas admission immédiate ou garantie. La capacité d'accueil et les règles de priorité peuvent intervenir."],
["Une formation affiche un salaire médian de 1 800 € nets. Que signifie médiane ?",["Tous les diplômés gagneront 1 800 €.","Il s’agit du coût annuel des études.","Parmi les salaires observés, la moitié est au plus à 1 800 € et l'autre moitié au moins."],2,"La médiane partage une distribution en deux. Vérifie la population étudiée, l'année et le périmètre : ce n'est pas ton futur salaire."],
["Une fiche de formation similaire est proposée, mais se situe plus loin. Quel est le bon réflexe ?",["Comparer le programme, le coût total, le trajet et les débouchés.","L’ignorer : seul le nom du diplôme compte.","La choisir automatiquement parce qu’elle est plus éloignée."],0,"Diversifier les établissements et les types de formation peut élargir les options, mais il faut vérifier les conditions concrètes de la vie étudiante."],

];
function renderQuiz(){let score=0;$("#quiz-list").innerHTML=quiz.map(([q,opts,right,exp],i)=>{let selected=state.quiz[i];if(selected===right)score++;return '<article class="quiz-card"><h3>'+escapeHtml(q)+'</h3><div class="quiz-options">'+opts.map((op,j)=>'<button type="button" class="choice '+(selected===j?(j===right?"correct":"incorrect"):"")+'" data-q="'+i+'" data-a="'+j+'" aria-pressed="'+(selected===j)+'">'+escapeHtml(op)+'</button>').join("")+'</div><p class="feedback" aria-live="polite">'+(selected===undefined?"Choisis une réponse.":(selected===right?"Exact ! ":"Pas tout à fait. ")+escapeHtml(exp))+'</p></article>'}).join("");$("#quiz-score").textContent=score+" / "+quiz.length;$$("[data-q]").forEach(b=>b.addEventListener("click",()=>{state.quiz[b.dataset.q]=Number(b.dataset.a);save();const q=b.dataset.q,a=b.dataset.a;renderQuiz();document.querySelector('[data-q="'+q+'"][data-a="'+a+'"]').focus({preventScroll:true})}))}renderQuiz();
const dates=[
["17 déc. 2026","Carte ouverte : recherche, lecture, favoris."],
["18 janv. 2027","Création du dossier et formulation des vœux."],
["11 mars 2027","Dernier jour pour formuler les vœux hors apprentissage (23 h 59, Paris)."],
["1er avr. 2027","Dossier complet et confirmation des vœux (23 h 59, Paris)."],
["1er juin 2027","Début des propositions d'admission."],
["4–7 juin 2027","Classer les vœux en attente à conserver."],
["10 juin 2027","Début de la phase complémentaire."],
["6 juillet 2027","Après les résultats du bac : inscription administrative dans l’établissement choisi, selon les modalités indiquées."],
["10 juillet 2027","Fin de la phase principale."],
["9 sept. 2027","Fin de la phase complémentaire."]
];
$("#timeline").innerHTML=dates.map(([date,desc])=>'<article class="date-card"><strong>'+escapeHtml(date)+'</strong><p>'+escapeHtml(desc)+'</p></article>').join("");

// Discovery: concrete search suggestions, not a personality test.
const activities=[
["Résoudre des problèmes","Numérique et sciences",["licence mathématiques","BUT informatique","CPGE MP2I"]],
["Créer, dessiner, écrire","Arts, lettres et langues",["DN MADE","licence arts","licence lettres"]],
["Aider et accompagner","Santé et social",["IFSI","BUT carrières sociales","licence intervention sociale"]],
["Organiser et négocier","Économie et gestion",["BTS commerce international","BUT GEA","BUT techniques de commercialisation"]],
["Comprendre la société","Droit et société",["licence droit","licence sociologie","licence AES"]],
["Construire et expérimenter","Industrie et environnement",["BUT GEII","BUT génie mécanique","BTS électrotechnique"]],
["Bouger et transmettre","Sport et éducation",["licence STAPS","licence sciences de l'éducation","DEUST métiers de la forme"]]
];
$("#interest-choices").innerHTML=activities.map((x,i)=>'<button type="button" class="chip" data-activity="'+i+'" aria-pressed="false">'+escapeHtml(x[0])+'</button>').join("");
$$("[data-activity]").forEach(b=>b.addEventListener("click",()=>{
 const a=activities[Number(b.dataset.activity)];$$("[data-activity]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
 $("#interest-result").innerHTML='<p><b>Trois recherches à essayer :</b> '+a[2].map(escapeHtml).join(" · ")+'</p><p>Explore aussi un autre univers pour ne pas te limiter trop tôt.</p><button id="interest-filter" class="button small primary" type="button">Voir les pistes locales de ce domaine</button>';
 $("#interest-filter").addEventListener("click",()=>{resetFilters();$("#catalogue-sector").value=a[1];renderCatalogue(true);$("#catalogue").scrollIntoView({block:"start",behavior:"instant"});$("#catalogue-sector").focus({preventScroll:true})})
}));
const filterKeys=["query","sector","type","city"];
let visibleLimit=9;
for(const k of ["sector","type","city"]){const el=$("#catalogue-"+k);[...new Set(catalogue.map(x=>x[k]))].sort((a,b)=>a.localeCompare(b,"fr")).forEach(v=>{const opt=document.createElement("option");opt.value=v;opt.textContent=v;el.appendChild(opt)})}
function linkCode(link){try{return new URL(link).searchParams.get("g_ta_cod")}catch{return null}}
function findSaved(x){return state.entries.find(e=>linkCode(e.link)===x.code)}
function renderCatalogue(reset=false){
 if(reset)visibleLimit=9;
 const criteria=Object.fromEntries(filterKeys.map(k=>[k,$("#catalogue-"+k).value]));
 const matches=filterCatalogue(criteria),shown=matches.slice(0,visibleLimit);
 $("#catalogue-count").textContent=matches.length+" piste"+(matches.length===1?"":"s")+" · "+shown.length+" affichée"+(shown.length===1?"":"s");
 $("#catalogue-results").innerHTML=shown.length?shown.map(x=>'<article class="catalogue-card"><span class="catalogue-type">'+escapeHtml(x.type)+'</span><h3>'+escapeHtml(x.name)+'</h3><p><b>'+escapeHtml(x.school)+'</b><br>'+escapeHtml(x.city)+'</p><p>'+escapeHtml(x.sector)+'</p><div class="catalogue-card-actions"><a class="button ghost" href="'+escapeHtml(x.link)+'" target="_blank" rel="noopener noreferrer" aria-label="Lire la fiche officielle : '+escapeHtml(x.name)+'">Fiche officielle</a><button type="button" class="button primary" data-catalogue="'+x.code+'" aria-label="'+(findSaved(x)?"Modifier dans le carnet : ":"Préparer dans le carnet : ")+escapeHtml(x.name)+'">'+(findSaved(x)?"Dans mon carnet":"Préparer ma fiche")+'</button></div><button type="button" class="catalogue-copy" data-copy-cat="'+x.code+'">Copier la recherche (en cas de lien indisponible)</button></article>').join(""):'<div class="catalogue-empty"><strong>Aucune piste dans cette sélection.</strong><p>Élargis tes filtres ou recherche dans la carte officielle nationale : ce répertoire n’est pas exhaustif.</p></div>';
 $("#catalogue-more").hidden=matches.length<=visibleLimit;
 $("#catalogue-status").textContent="";
 $$("[data-copy-cat]").forEach(b=>b.addEventListener("click",async()=>{
  const x=catalogue.find(x=>x.code===b.dataset.copyCat);
  const title=x.name.replace(/\s*\([^)]*\)\s*/g," ").trim();
  const msg="Dans la carte officielle, cherche « "+title+" » et indique « "+x.city+" » dans la zone géographique.";
  try{await navigator.clipboard.writeText(title);$("#catalogue-status").textContent="Intitulé copié. "+msg;}catch{$("#catalogue-status").textContent=msg;}
 }));

 $$("[data-catalogue]").forEach(b=>b.addEventListener("click",()=>{const x=catalogue.find(x=>x.code===b.dataset.catalogue),saved=findSaved(x);if(saved)showForm(saved.id);else showForm(null,{name:x.name,school:x.school+", "+x.city,link:x.link})}))
}
function resetFilters(){for(const k of filterKeys)$("#catalogue-"+k).value="";renderCatalogue(true)}
for(const k of filterKeys)$("#catalogue-"+k).addEventListener(k==="query"?"input":"change",()=>renderCatalogue(true));
$("#catalogue-reset").addEventListener("click",()=>{resetFilters();$("#catalogue-query").focus()});
$("#catalogue-more").addEventListener("click",()=>{const previous=visibleLimit;visibleLimit+=9;renderCatalogue();const firstNew=$$("#catalogue-results .catalogue-card")[previous];firstNew?.querySelector("a")?.focus({preventScroll:true});firstNew?.scrollIntoView({block:"nearest",behavior:"instant"})});
renderCatalogue(true);
function downloadBackup(){
 const blob=new Blob([JSON.stringify({format:"watteau-horizon-2027-backup-v1",state},null,2)],{type:"application/json"}),u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download="Watteau_Horizon_sauvegarde_2027.json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);
 $("#carnet-status").textContent="Sauvegarde préparée. Garde le fichier dans un endroit personnel.";
}
function refreshState(){
 $$("#mission [data-mission]").forEach(el=>el.checked=!!state.missions[Number(el.dataset.mission)]);progress();
 reflection.forEach(([f])=>$("#reflection-"+f).value=state.reflection[f]||"");$("#draft-area").hidden=true;editing=null;renderEntries();renderQuiz();renderCatalogue();
}
$("#backup").addEventListener("click",downloadBackup);
$("#restore-file").addEventListener("change",async e=>{
 const f=e.target.files?.[0];if(!f)return;
 try{
  if(f.size>4000000)throw new Error("Fichier trop volumineux.");
  let data=JSON.parse(await f.text());if(data.format!=="watteau-horizon-2027-backup-v1")throw new Error("Ce fichier n'est pas une sauvegarde Watteau Horizon.");
  let restored=validateSnapshot(data.state);
  if(!window.confirm("Restaurer "+restored.entries.length+" fiche(s) ? Cela remplacera le carnet et la progression actuels dans ce navigateur.")){return}
  state=restored;const persisted=save();refreshState();$("#carnet-status").textContent=persisted?"Sauvegarde restaurée.":"Sauvegarde restaurée pour cette session seulement : stockage local indisponible.";
 }catch(err){$("#carnet-status").textContent="Sauvegarde non restaurée : "+(err instanceof SyntaxError?"JSON illisible.":err.message)+" Le carnet précédent reste inchangé."}
 finally{e.target.value=""}
});
$("#reset-carnet").addEventListener("click",()=>{
 if(!window.confirm("Effacer tes fiches, ton bilan, tes réponses et ta progression de ce navigateur ? Sauvegarde-les d'abord si tu souhaites les conserver."))return;
 state=defaults();let cleared=true;try{localStorage.removeItem(key)}catch(e){storageOk=false;cleared=false}refreshState();
 $("#carnet-status").textContent=cleared?"Tes données locales ont été effacées.":"Le carnet de cette session a été vidé, mais le stockage local n’a pas pu être effacé. Utilise les paramètres de confidentialité du navigateur.";
});
