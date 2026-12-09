# syntraf-web

Site d'installation de [SYNTRAF](https://github.com/lbsou/syntraf) : on choisit le rôle de la machine (serveur ou
sonde) et sa plateforme, la procédure d'installation s'affiche. Français et anglais. Statique, sans étape de
construction : GitHub Pages le sert tel quel.

| Fichier | Rôle |
|---|---|
| `index.html`, `assets/` | la page (présentation, fonctionnement, installation), son style, la procédure et tous les textes FR/EN (`assets/app.js`), les captures (`assets/img/`, reprises de `syntraf/docs/html/img/`) |
| `release.js` | la version publiée : nom, taille et SHA-256 de chaque archive (généré, ne pas modifier à la main) |
| `tools/update_release.py` | écrit `release.js` à partir du dossier `dist/` de SYNTRAF |

## Publier une version

Les archives (environ 400 Mio pour un serveur, 30 à 45 Mio pour une sonde) ne vont pas dans ce dépôt : elles sont
jointes à la release GitHub `v<version>` du dépôt [lbsou/syntraf](https://github.com/lbsou/syntraf/releases), d'où
la page les télécharge.

```sh
# 1. dans le dépôt SYNTRAF : construire les packages (Internet et Docker nécessaires)
python packaging/build_packages.py
# 2. publier la release v<version> de lbsou/syntraf avec dist/syntraf-* et dist/SHA256SUMS
#    (gh release create v<version> ../syntraf/dist/syntraf-* ../syntraf/dist/SHA256SUMS, ou l'interface GitHub)
# 3. ici : mettre la page à la version publiée (date de publication lue sur la release GitHub ;
#    sans accès à GitHub : --date AAAA-MM-JJ)
python tools/update_release.py ../syntraf/dist
```

## Mise en ligne de la page

La page est statique : GitHub Pages la sert telle quelle depuis la racine de la branche `main`, une fois ce dépôt
créé sur GitHub (`lbsou/syntraf-web`) et Pages activé (Settings › Pages, source : `main`, `/`). Elle est alors à
`https://lbsou.github.io/syntraf-web/`.

## Essayer en local

```sh
python -m http.server 8000      # puis http://127.0.0.1:8000/  (#server/debian, ?lang=en, etc.)
python -m pytest tests          # contrôle de tools/update_release.py
```

Le maillage de l'accueil (fig. 1) est animé par `assets/mesh.js` : paquets dans les deux sens, délais en direct, incidents
simulés (délai, puis perte, puis retour à la normale) racontés sur la ligne d'état. Il se fige si le système demande
moins d'animations ; c'est notamment le cas sous Windows quand « Effets d'animation » est désactivé.

Polices : Atkinson Hyperlegible Next et Mono (Google Fonts). Les animations (maillage, curseur, bandeau défilant)
s'arrêtent si le système demande moins d'animations. Chaque texte de la page porte un `data-i18n` (ou `data-i18n-alt`,
`data-i18n-aria` pour les attributs) dont la traduction est dans `assets/app.js`.
