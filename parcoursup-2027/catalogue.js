"use strict";
// Selection of official public Parcoursup records identified 18/12/2026.
// A link may still expose a previous campaign. This is not a 2027 inventory.
const catalogue = [
["6849","BTS Commerce international","Lycée Antoine Watteau","Valenciennes","BTS","Économie et gestion","commerce langues échanges import export CI"],
["6848","CPGE Lettres","Lycée Antoine Watteau","Valenciennes","CPGE","Arts, lettres et langues","prépa hypokhâgne khâgne philosophie littérature histoire"],
["36468","CPES Sciences et humanités – Humanités","Université Polytechnique Hauts-de-France / Lycée Watteau","Valenciennes","CPES","Arts, lettres et langues","humanités pluridisciplinaire lettres sciences humaines"],
["6962","BUT Gestion des entreprises et des administrations (GEA)","IUT de Valenciennes","Aulnoy-lez-Valenciennes","BUT","Économie et gestion","GEA comptabilité finance économie management"],
["7002","Licence Informatique","Université Polytechnique Hauts-de-France","Valenciennes","Licence","Numérique et sciences","NSI algorithmique programmation développement informatique"],
["7022","Licence Droit","Université Polytechnique Hauts-de-France","Valenciennes","Licence","Droit et société","juridique droit justice"],
["26419","Licence Lettres","Université Polytechnique Hauts-de-France","Valenciennes","Licence","Arts, lettres et langues","littérature expression culture"],
["12795","Licence STAPS","Université Polytechnique Hauts-de-France","Valenciennes","Licence","Sport et éducation","sport activités physiques sciences éducation"],
["23144","Diplôme d’État d’infirmier","IFSI du Centre Hospitalier de Valenciennes","Valenciennes","Diplôme d’État","Santé et social","infirmier soins hôpital santé IFSI"],
["7192","BUT Informatique","IUT de Valenciennes – site de Maubeuge","Maubeuge","BUT","Numérique et sciences","NSI programmation développement informatique"],
["6963","BUT Techniques de commercialisation","IUT de Valenciennes","Aulnoy-lez-Valenciennes","BUT","Économie et gestion","TC marketing vente commerce"],
["6847","BTS Services informatiques aux organisations (SIO)","Lycée Henri Wallon","Valenciennes","BTS","Numérique et sciences","SIO réseau développement cybersécurité programmation"],
["6958","BUT Génie mécanique et productique (GMP)","IUT de Valenciennes","Aulnoy-lez-Valenciennes","BUT","Industrie et environnement","GMP mécanique fabrication production ingénierie"],
["6956","BUT Génie électrique et informatique industrielle (GEII)","IUT de Valenciennes","Aulnoy-lez-Valenciennes","BUT","Industrie et environnement","GEII électronique électricité informatique automatisme robotique"],
["7199","BUT Techniques de commercialisation","IUT de Valenciennes – site de Cambrai","Cambrai","BUT","Économie et gestion","TC marketing vente commerce"],
["6931","BTS Comptabilité et gestion","Lycée Dampierre","Valenciennes","BTS","Économie et gestion","CG gestion finance comptabilité"],
["6932","BTS Services informatiques aux organisations (SIO)","Lycée Dampierre","Valenciennes","BTS","Numérique et sciences","SIO réseau développement cybersécurité informatique"],
["6854","BTS Électrotechnique","Lycée du Hainaut","Valenciennes","BTS","Industrie et environnement","électricité énergie électrotechnique"],
["6841","CPGE MPSI","Lycée Henri Wallon","Valenciennes","CPGE","Numérique et sciences","mathématiques physique sciences ingénieur"],
["35363","Licence Arts – Arts numériques","Université Polytechnique Hauts-de-France","Valenciennes","Licence","Arts, lettres et langues","arts numériques conception création pratique artistique"],
["32112","CPGE MP2I","Lycée Henri Wallon","Valenciennes","CPGE","Numérique et sciences","mathématiques physique ingénierie informatique prépa NSI"],
["7031","Licence LLCER – Anglais","Université Polytechnique Hauts-de-France","Valenciennes","Licence","Arts, lettres et langues","langues littératures civilisations anglais traduction"],
["7033","Licence LLCER – Espagnol","Université Polytechnique Hauts-de-France","Valenciennes","Licence","Arts, lettres et langues","langues littératures civilisations espagnol traduction"],
["39152","Licence professionnelle Intervention sociale","Université Polytechnique Hauts-de-France","Valenciennes","Licence professionnelle","Santé et social","intervention sociale insertion accompagnement"],
["6892","BUT Génie biologique – Biologie médicale et biotechnologie","IUT de Lille","Villeneuve-d’Ascq","BUT","Santé et social","biologie laboratoire biotechnologie santé"],
["6891","BUT Génie biologique – Sciences de l’aliment et biotechnologie","IUT de Lille","Villeneuve-d’Ascq","BUT","Industrie et environnement","biologie agroalimentaire biotechnologie"],
["13171","BTS Conception et réalisation en chaudronnerie industrielle","Lycée du Hainaut","Valenciennes","BTS","Industrie et environnement","chaudronnerie construction soudage industrie"],
["6928","BTS Gestion de la PME","Lycée La Sagesse","Valenciennes","BTS","Économie et gestion","GPME administration gestion petite moyenne entreprise"],
["16514","Licence Administration économique et sociale (AES)","Université Polytechnique Hauts-de-France","Valenciennes","Licence","Droit et société","AES droit économie sciences sociales"],
["25749","BTS Électrotechnique – apprentissage","LAHO Grand Hainaut","Aulnoy-lez-Valenciennes","BTS","Industrie et environnement","électricité énergie apprentissage alternance"]
].map(([code,name,school,city,type,sector,keywords])=>({code,name,school,city,type,sector,keywords,link:"https://dossier.parcoursup.fr/Candidats/public/fiches/afficherFicheFormation?g_ta_cod="+code+({"23144":"&originePc=0&typeBac=0","7192":"&originePc=0&typeBac=0","6963":"&typeBac=1","6841":"&originePc=0&typeBac=0"}[code]||"")}));
const normalizeSearch=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
function filterCatalogue({query="",sector="",type="",city=""}={}){
 const words=normalizeSearch(query).split(/\s+/).filter(Boolean);
 return catalogue.filter(x=>(!sector||x.sector===sector)&&(!type||x.type===type)&&(!city||x.city===city)&&words.every(w=>normalizeSearch([x.name,x.school,x.city,x.type,x.sector,x.keywords].join(" ")).includes(w)));
}
