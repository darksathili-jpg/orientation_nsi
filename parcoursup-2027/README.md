# Watteau Horizon — Mission Parcoursup 2027

Guide pédagogique indépendant destiné aux élèves du lycée Watteau de Valenciennes. Version auditée le 18 décembre 2026.

- [Accéder au site](https://darksathili-jpg.github.io/orientation_nsi/parcoursup-2027/)
- [Version ChatGPT Sites](https://watteau-mission-parcoursup-2027.darksathili.chatgpt.site)
- [Rapport de recette et réserves](tests/RECETTE.md)
- [Contrôles des liens](tests/link-audit.txt) et [contre-vérifications](tests/link-recheck.txt)

## Utilisation locale

Le site est statique : HTML, CSS, JavaScript et deux illustrations WebP. Aucun serveur applicatif ni dépendance npm n'est requis. Depuis la racine du dépôt :

```sh
python -m http.server 8000
```

Ouvrir http://localhost:8000/parcoursup-2027/ dans le navigateur.

## Tests

Avec Node.js, depuis la racine du dépôt :

```sh
node parcoursup-2027/tests/audit.mjs
```

Ce sont les mêmes 20 contrôles que dans la recette initiale ; seuls les chemins ont été adaptés à l'arborescence GitHub.

## Données

Le catalogue propose 30 pistes ; la campagne 2027 et ses offres doivent être confirmées sur la carte officielle Parcoursup. Le carnet est conservé dans le navigateur, sans compte utilisateur ni serveur de collecte. Les sauvegardes peuvent être propres à chaque origine de site et profil de navigateur.

Cette version est ajoutée dans un sous-dossier pour ne pas modifier le portail NSI existant.
