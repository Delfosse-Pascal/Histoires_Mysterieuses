# Histoires Mystérieuses — site web statique local

<!-- bloc-github:debut -->
> 📦 **Dépôt GitHub de la collection « Histoires_Mysterieuses »** — fichiers texte uniquement ; les médias restent sur le site.

- 🌐 **Site en ligne** : <https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Histoires_Mysterieuses/index.html>
- 💾 **En local** : copiez le dossier complet (avec les médias) et double-cliquez sur `index.html`.

## 📁 Contenu du dossier

| Dossier | Contenu (premier niveau) |
|---|---|
| racine | HTML : 2 · sous-dossiers (non versionnés) : 3 |
| `assets/` | code : 2 |
| `Mp4/` | HTML : 2 · vidéos : 72 |
| `musique/` | HTML : 1 · audio : 7 |

## 🚫 Ce que ce dépôt GitHub contient (et ne contient pas)

- Seuls les **fichiers texte** (HTML, CSS, JS, JSON, Markdown, TXT, scripts) de la racine et des sous-dossiers directs sont versionnés, 10 Mo maximum par fichier.
- **Ne sont pas versionnés** : images, audio, vidéos, polices, curseurs, PDF et ebooks, archives, exécutables, ainsi que tous les sous-dossiers de 2e niveau et plus.
- Un clone du dépôt ne contient donc pas les médias : la consultation complète se fait en ligne ou avec une copie locale du dossier.
<!-- bloc-github:fin -->


Site web **100 % statique** (HTML / CSS / JavaScript pur, sans framework) généré à partir du dossier
`@histoiresmysterieuses`. Il se consulte **hors-ligne**, directement depuis le disque (`file://`),
dans Chrome, Firefox ou Edge.

Ambiance : mystérieuse et un peu gore — fond animé (brouillard mouvant, cendres qui montent,
coulures de sang), titres qui vacillent, gouttes de sang, curseur animé en forme d'œil rouge
qui laisse un sillage de gouttes.

---

## 1. Structure du site

```
@histoiresmysterieuses/
├── index.html            ← ACCUEIL (point d'entrée principal)
├── lecteur.html          ← lecteur de musique (s'ouvre dans sa propre fenêtre)
├── README.md             ← ce fichier
├── assets/
│   ├── site.css          ← styles locaux (thèmes, animations, mises en page)
│   └── site.js           ← scripts locaux (boutons, lightbox, lecteur, fond, curseur)
├── Mp4/
│   ├── index.html        ← « La salle des archives » : vidéos n°1 à n°36
│   ├── page-2.html       ← « La crypte » : vidéos n°37 à n°72
│   └── Histoires_Mysterieuses (1…72).mp4
└── musique/
    ├── index.html        ← « Le grimoire sonore » : 7 pistes audio
    └── Musique (1…7).mp3
```

| Page | Contenu | Mise en page |
|------|---------|--------------|
| `index.html` | Présentation, bouton **Musique**, cases vers chaque page, 4 vidéos tirées au hasard | Titre géant animé, cases de formes variées (rond, losange, trapèze, hexagone) |
| `Mp4/index.html` | Vidéos 1 à 36 (36 fichiers) | Cartes façon **bobines de film** (perforations), inclinaison au survol |
| `Mp4/page-2.html` | Vidéos 37 à 72 (36 fichiers) | Cartes façon **pierres tombales** (arches, « R.I.P »), disposition en quinconce |
| `musique/index.html` | 7 pistes MP3 avec lecteurs intégrés | Liste façon **grimoire** (grands numéros calligraphiés) |
| `lecteur.html` | Lecteur persistant avec liste de lecture | Fenêtre compacte, égaliseur animé |

**Pagination** : le dossier `Mp4` contient 72 vidéos (plus de ~50) ; il est donc réparti sur
2 pages équilibrées de 36, reliées par une navigation « ‹ Précédent · 1 · 2 · Suivant › »
en haut et en bas de chaque page.

**Navigation** : chaque page contient une barre de liens (Accueil · Vidéos I · Vidéos II · Musique)
et un pied de page avec les mêmes liens. Aucune page n'est orpheline.

---

## 2. Ouvrir le site localement

1. Ouvrez le dossier `@histoiresmysterieuses` dans l'Explorateur Windows.
2. Double-cliquez sur **`index.html`** (ou clic droit → *Ouvrir avec* → Chrome / Edge / Firefox).
3. C'est tout : aucune installation, aucun serveur, aucune connexion Internet nécessaire.

> Astuce : ajoutez `index.html` à vos favoris pour y revenir en un clic.

**Important** : gardez la structure des dossiers telle quelle (`assets/`, `Mp4/`, `musique/`).
Si vous déplacez le site, déplacez **tout le dossier** d'un bloc — les liens sont relatifs.

---

## 3. Fonctionnalités

### Barre d'outils (sur toutes les pages, centrée, sur une seule ligne)

| Bouton | Action |
|--------|--------|
| **♫ Musique** (rectangle multicolore) | Ouvre le lecteur audio dans une **fenêtre indépendante**. |
| **Aa Police : …** | Fait défiler 5 polices : *Calligraphie* (par défaut), *Serif ancien*, *Machine à écrire*, *Moderne*, *Affiche*. Le choix est mémorisé. |
| **⌂ Accueil** | Retour à `index.html` (racine). |
| **☀ Mode clair / ☾ Mode sombre** | Bascule entre le thème sombre (sang et ténèbres) et le thème clair (parchemin). Le choix est mémorisé. |

Sur petit écran (téléphone), seules les icônes restent affichées pour que la barre tienne sur une ligne.

### Lecteur de musique persistant

- Cliquez sur **Musique** : une petite fenêtre s'ouvre avec la liste des 7 pistes.
- **Pas de lecture automatique** : appuyez sur ▶.
- Commandes : précédent, lecture/pause, suivant, **aléatoire** (⤮), **répéter** (↻), barre de
  progression, volume. La piste, le volume et les modes sont mémorisés.
- Comme le lecteur vit dans sa propre fenêtre, **la musique continue** pendant que vous naviguez
  entre les pages du site. Recliquer sur **Musique** ramène simplement la fenêtre au premier plan
  sans couper le son.
- Dans la fenêtre du lecteur, le bouton **Accueil** ouvre l'accueil dans la fenêtre principale
  (le lecteur reste ouvert).
- Si le navigateur bloque les fenêtres pop-up, le lecteur s'ouvre dans un onglet : autorisez les
  pop-ups pour ce fichier afin d'avoir une vraie fenêtre séparée.

### Galeries vidéo

- Grille adaptative : le nombre de colonnes s'ajuste à la largeur de l'écran.
- Sous chaque vidéo : **nom du fichier**, **taille** (Mo), **dimensions** (largeur × hauteur) et
  **durée** — ces deux dernières sont lues directement dans le fichier par le navigateur.
- Survol d'une vignette : aperçu animé muet.
- **Clic** sur une vignette → **visionneuse plein écran (lightbox)** avec lecteur vidéo HTML5.
  - **Échap** ou clic à l'extérieur : fermer.
  - **← / →** ou boutons ‹ › : vidéo précédente / suivante.
- Les vignettes se chargent au fur et à mesure du défilement (page légère même avec 36 vidéos).
- Les vidéos « au hasard » de l'accueil ouvrent directement la bonne vidéo sur la bonne page.

### Page musique

- Un lecteur audio HTML5 natif par piste, avec taille et durée. Lancer une piste met les autres en pause.
- Un bouton pour ouvrir le lecteur persistant.

### Effets visuels

- Fond animé en canvas (brouillard, cendres, coulures de sang), adapté au thème clair/sombre.
- Curseur mystérieux : anneau rouge tournoyant + œil qui cligne, sillage de gouttes de sang ;
  l'anneau s'agrandit au survol des éléments cliquables. (Désactivé automatiquement sur écran
  tactile.)
- Si Windows est réglé sur « réduire les animations », les animations sont fortement réduites.

---

## 4. Ressources externes

Chaque page charge, dans le `<head>`, les ressources de votre site en ligne
(`https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/…`) :

- `favicondepascal.png` / `.ico` — icône d'onglet ;
- `style.css` — style du menu des réseaux sociaux ;
- `script.js` — icônes SVG et effet « ripple » du menu social ;
- `menu.js` — ajoute le **menu principal de votre site** (Accueil, Menu Rapide, Aléatoire, …) en haut du `<header>` ;
- `basedusite.css` — style de ce menu principal.

En haut de chaque page, le **menu des réseaux sociaux** (Pinterest, Flickr, Tumblr, X, YouTube)
est centré, suivi du `<header>` contenant la barre d'outils.

**Comportement sans Internet** :

- Si ces ressources ne se chargent pas, **rien ne casse** : le menu social garde un style de
  secours intégré (toujours centré), la barre d'outils fonctionne normalement, seul le menu
  principal ajouté par `menu.js` n'apparaît pas (il n'existe qu'en ligne).
- Les styles locaux (`assets/site.css`) sont chargés **après** les styles externes et forcent le
  centrage des deux menus, quelles que soient les règles externes.
- `menu.js` réécrit le contenu du `<header>` : c'est pour cela que les boutons de la barre
  d'outils utilisent une **délégation d'événements** (ils restent fonctionnels après cette réécriture).
- Aucune police Google ni bibliothèque en ligne n'est utilisée : les 5 polices sont des polices
  installées avec Windows (Segoe Script / Lucida Handwriting, Palatino, Courier New, Segoe UI, Impact).

**Mémorisation (localStorage)** : le thème, la police, la piste et le volume sont enregistrés dans
le navigateur. Chrome et Edge partagent ces réglages entre toutes les pages locales ; selon sa
configuration, Firefox peut les mémoriser page par page.

---

## 5. Curseurs

Ce dossier ne contient actuellement **aucun fichier curseur** (`.cur` / `.ani`), donc aucune page
« curseurs » n'a été générée. Le curseur animé que vous voyez sur le site est dessiné en
JavaScript et ne s'installe pas dans Windows.

Si vous ajoutez un jour un dossier de curseurs, relancez la génération : une page dédiée sera créée
avec la liste des fichiers, la mention « Clic droit → Enregistrer sous » et les instructions
d'installation Windows (*Paramètres → Bluetooth et appareils → Souris → Paramètres de souris
supplémentaires → onglet Pointeurs → Parcourir…*).

---

## 6. Contrôle qualité effectué

Tests automatisés dans Chromium, en **1366 px, 820 px et 390 px** de large, **avec et sans Internet** :

- ✅ Menu social et barre d'outils **centrés horizontalement** sur toutes les pages (écart < 2 px).
- ✅ Menu principal injecté par `menu.js` centré (test en ligne).
- ✅ Les 4 boutons sur **une seule ligne** sur chaque page, à chaque largeur.
- ✅ Bouton Musique : fenêtre dédiée, pas de lecture automatique, **son ininterrompu** en changeant de page.
- ✅ Bouton Police : cycle des 5 polices + mémorisation entre pages.
- ✅ Bouton Accueil : retour à la racine.
- ✅ Mode clair/sombre : bascule + mémorisation entre pages.
- ✅ Lightbox : ouverture, suivant, fermeture par Échap et par clic extérieur, sur les 2 pages vidéo.
- ✅ Dimensions et durée affichées sous les vidéos.
- ✅ Aucun lien local cassé, aucune page orpheline, aucune erreur JavaScript.
- ✅ Internet coupé : toutes les pages s'affichent et fonctionnent.

---

## 7. Mise à jour

Si vous ajoutez des vidéos ou des musiques, demandez une nouvelle génération : les pages, la
pagination et la liste du lecteur seront recalculées.

*Dernière génération : 22 septembre 2026.*
