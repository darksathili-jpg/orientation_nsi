# Révision typographique — 18 décembre 2026

Les neuf titres de niveaux 1 et 2 du contenu principal suivent une pile CSS privilégiant Jokerman Fine, Jokerman et Jokerman Regular en graisse 400, sans gras synthétique. Les textes pédagogiques, petits titres, boutons, navigation et export imprimé conservent leurs polices lisibles.

Jokerman est une police propriétaire ; elle n'est pas redistribuée. La police de secours Ribeye Regular est hébergée localement avec sa licence SIL Open Font License 1.1 dans les ressources. Source : https://github.com/google/fonts/tree/main/ofl/ribeye. Sur un appareil dépourvu de Jokerman, le rendu utilise Ribeye ; à défaut, Georgia.

Contrôles :
- 20/20 assertions fonctionnelles existantes.
- Chromium, police de secours chargée : 9 titres en graisse 400 ; aucun débordement à 1348 px, ni dans les fenêtres de 360, 390 et 768 px (largeurs utiles 345, 375 et 753 px). Rendu visuel vérifié.
- Jokerman n'étant pas installé dans l'environnement de recette, son rendu natif n'a pas été vérifié sur Windows ou Office.

## Correctif de détection locale

La pile CSS donne désormais la priorité à une déclaration @font-face avec les quatre noms locaux possibles de Jokerman. L'URL CSS a été versionnée pour écarter un cache ancien. La page diagnostic-police.html vérifie directement les quatre noms via FontFace.load(), sans requête ni stockage de données personnels. Recette : cas police non disponible et relance vérifiés dans Chromium ; cas Jokerman disponible à confirmer sur le poste Windows de l'enseignant. Les 20 tests fonctionnels réussissent toujours.
