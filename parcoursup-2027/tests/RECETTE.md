# Watteau Horizon — recette de diffusion du 18 décembre 2026

## Périmètre et corrections

- 30 pistes locales et régionales avec un filtre combiné (mots-clés sans accents, domaine, diplôme et ville), recherche vide explicite, pagination et préremplissage du carnet.
- La carte nationale 2027 demeure l'autorité. Le jeu public de cartographie consulté s'arrête à 2026 ; les données historiques n'ont pas été réutilisées comme offre 2027.
- Chaque piste a un lien vérifié vers une fiche publique et une consigne de repli par intitulé et ville. Certains liens ont initialement renvoyé 404/503, avant confirmation HTTP 200 au second contrôle. Les variantes d'URL utilisées figurent dans les résultats de recherche institutionnels.
- Clarification du calendrier (vœux et apprentissage), mini-lexique enrichi, activités d'exploration pour élèves sans projet, 8 situations dans le quiz.
- Carnet local sans inscription au site, champs bornés et URL institutionnelles HTTPS, progression, comparaison de 3 pistes, export TXT, sauvegarde JSON, restauration avec validation préalable et confirmation, effacement à la demande.
- Refonte navigation mobile : pas de défilement horizontal global ni de menu tronqué.

## Résultats

- `node tests/audit.mjs` : 20 assertions réussies.
- Sources : 30/30 titres de fiches officielles et 19/19 pages de ressources ont répondu HTTP 200 au contrôle initial ou à son unique répétition. Fichiers `link-audit.txt` et `link-recheck.txt` : trace du contrôle. La campagne et l'ouverture restent à confirmer sur Parcoursup 2027.
- Recette navigateur (Chromium local) : filtres combinés, recherche vide, pagination, activité vers domaine, copie de recherche, préremplissage, enregistrement de 3 fiches, tableau de 4 colonnes/12 critères, quiz 8/8, téléchargement TXT/JSON, reprise après rechargement, effacement des seules données fictives de test ; aucune erreur JavaScript du site dans la console contrôlée.
- Responsive : 360, 390 et 768 px (largeurs disponibles avec scrollbar : 345, 375, 753 px) et 1348 px en bureau. Pas de débordement horizontal du document ni de la navigation après correction. Le comparatif peut défiler horizontalement dans sa propre région.
- Les illustrations sont des créations originales inspirées de la photographie référencée dans le site.

## Limites

- La restauration interactive du fichier JSON n'a pas été testée de bout en bout car le navigateur a refusé la permission de sélection de fichier. Le validateur de format, les cas valides et invalides, et le téléchargement JSON ont été testés.
- Les dimensions mobiles ont été testées via des fenêtres embarquées de largeur fixe dans Chromium, pas sur smartphones physiques ni Safari/Firefox. Pas de certification WCAG.
- Les fiches Parcoursup peuvent être mises à jour ou devenir temporairement indisponibles. L'utilisateur est orienté vers la carte officielle active et peut recopier l'intitulé de recherche.
- Guide indépendant, pas de garantie individuelle d'admission et pas de classement automatique des élèves.
