# Sonic World

Un ciel d'îles flottantes en 3D (Three.js r128) qui explique comment les **filtres audio**
(convolution) nettoient un son : bruit, basses graves, sifflement, écho.

Ce dépôt est la version **v13** de `Sonic_World_v13.html`, découpée en fichiers séparés.
Le code est **strictement le même** : aucune ligne n'a été réécrite, seulement déplacée.

## Lancer le projet

Ouvrez simplement `index.html` dans un navigateur (double-clic), ou servez le dossier :

```bash
npm start            # = npx serve .
```

Il faut une connexion Internet pour Three.js (CDN cdnjs) et les polices Google Fonts, comme dans l'original.

## Structure

```
sonic-world/
├── index.html                  # balisage + ordre de chargement (source de vérité)
├── css/
│   ├── base.css                # variables, reset, canvas WebGL
│   ├── overview.css            # vue du ciel : titre, étiquettes, carte d'île
│   ├── pip-dialog.css          # écran de départ, boîte de dialogue de Pip
│   ├── dive.css                # mode « plongée » : HUD et contrôles
│   ├── workshop.css            # atelier : panneau de filtres, curseurs, bannière
│   ├── rtl-arabic.css          # teinte, bouton de langue, surcharges arabe / RTL
│   ├── menu.css                # menu principal
│   ├── settings.css            # barre d'outils et réglages du son
│   ├── panels.css              # cartes « sound map » et « echo map »
│   └── finale.css              # finale
├── js/
│   ├── core/                   # scène 3D de base, caméra, entrées souris/clavier
│   ├── i18n/                   # traductions arabes + gestion de la langue
│   ├── world/                  # données des îles, instruments, îles, ponts, poussière
│   ├── pip/                    # Pip : modèle 3D, portrait pixel, dialogues
│   ├── audio/                  # moteur Web Audio, filtres FIR, sons des îles
│   ├── dive/                   # « à l'intérieur de la machine »
│   ├── life/                   # monde brisé ↔ restauré, progression sauvegardée
│   ├── workshop/               # atelier : 4 îles, contrôleur, spectrogramme
│   ├── ui/                     # menu et réglages du son
│   ├── finale/                 # feu d'artifice et danse finale
│   └── main.js                 # démarrage + boucle d'animation (toujours en dernier)
├── scripts/build.mjs           # regroupe tout en un seul fichier HTML
├── package.json
└── README.md
```

## ⚠️ Règle importante : l'ordre de chargement

Les fichiers JS sont des **scripts classiques** (pas des modules ES) : ils partagent la même portée globale,
exactement comme dans l'original où tout était dans un seul `<script>`. Conséquences :

- **N'inversez pas l'ordre** des balises `<script>` dans `index.html` : chaque fichier utilise ce que
  les précédents ont déclaré (`const`, `let`, `class` ne sont pas remontés, contrairement aux `function`).
- `js/main.js` doit rester **le dernier** : il lance la boucle d'animation.
- Le projet fonctionne en ouvrant `index.html` directement (`file://`), ce qui ne serait pas possible avec des modules ES.

Pour ajouter un fichier : créez-le, puis ajoutez sa balise `<script>` au bon endroit dans `index.html`.

## Construire un fichier unique

```bash
npm run build        # → dist/sonic-world.html
```

Le script lit `index.html`, inline les CSS et JS dans l'ordre exact et produit un seul fichier autonome
(pratique pour envoyer le jeu par e-mail ou l'héberger sur une page statique). Aucune dépendance, Node ≥ 18.

## Sauvegarde locale

Le jeu utilise `localStorage` : `sonicWorldLang` (langue), `sonicWorldSound` (volumes),
`sonicWorldRestored` (îles restaurées), `sonicWorldStarted` (partie commencée).

## Pistes d'amélioration (non faites volontairement)

- Passer en modules ES (`import` / `export`) avec Vite : demande de supprimer les variables globales partagées,
  donc de modifier le code, ce qui risque de casser des comportements.
- Héberger Three.js et les polices en local pour un usage hors-ligne.
