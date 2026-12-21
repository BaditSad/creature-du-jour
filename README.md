<div align="center">
  <img src=".github/assets/banner.png" alt="Créature du jour banner" width="100%" />

  <h1>Créature du jour</h1>
  <p>
    iPhone widget that hides sea creatures in chests on a surprise timer, with 200 species to collect
  </p>

<p>
  <a href="https://github.com/BaditSad/creature-du-jour/commits/main">
    <img src="https://img.shields.io/github/last-commit/BaditSad/creature-du-jour" alt="last update" />
  </a>
  <a href="https://github.com/BaditSad/creature-du-jour">
    <img src="https://img.shields.io/github/languages/top/BaditSad/creature-du-jour" alt="top language" />
  </a>
</p>
</div>

<br />

## :notebook_with_decorative_cover: Table of Contents

- [About](#star2-about)
  * [Screenshots](#camera-screenshots)
  * [Tech Stack](#space_invader-tech-stack)
  * [Features](#dart-features)
  * [Rarity](#gem-rarity)
- [How It Works](#gear-how-it-works)
- [Getting Started](#toolbox-getting-started)
  * [Prerequisites](#bangbang-prerequisites)
  * [Installation](#package-installation)
  * [Build and Test](#running-build-and-test)
- [Data Sources](#books-data-sources)
- [Contact](#handshake-contact)

## :star2: About

Créature du jour is a Home Screen and Lock Screen widget for the Claude app on iPhone. After each chest is
opened, the next one arrives after a random delay between 1 and 12 hours, shown by a countdown. Opening one reveals a species, adds it to the collection and shows its card: depth,
size, lifespan, diet, conservation status and a fun fact. A chest waits until it is
opened, but chests do not pile up.

Every animal is drawn in code as flat vector shapes, with no image file. The whole widget, with its 200 species
and their drawings, fits in a single JavaScript file under 64 KB. The interface is in French.

### :camera: Screenshots

<div align="center">
  <img src="screenshots/chest.png" alt="Closed chest" width="150" />
  <img src="screenshots/opening.png" alt="Chest opening with a question mark" width="150" />
  <img src="screenshots/reveal.png" alt="Legendary reveal" width="150" />
  <img src="screenshots/card.png" alt="Species card" width="150" />
  <img src="screenshots/missing.png" alt="Collection filtered by rarity" width="150" />
</div>

<br />

<div align="center">
  <img src="screenshots/lock-screen.png" alt="Lock Screen widget" width="300" />
</div>

These pictures are rendered by a layout simulator with a sample collection, not captured on an iPhone.

### :space_invader: Tech Stack

<details>
  <summary>Widget</summary>
  <ul>
    <li>JavaScript (ES2022), run by the Claude app in JavaScriptCore</li>
    <li><a href="https://developer.apple.com/documentation/widgetkit">WidgetKit</a> and SwiftUI for the display, through the Claude app</li>
  </ul>
</details>

<details>
  <summary>Build</summary>
  <ul>
    <li><a href="https://www.python.org/">Python 3</a>: assembly and LZMA compression of the data tables</li>
    <li><a href="https://esbuild.github.io/">esbuild</a>: minification</li>
  </ul>
</details>

### :dart: Features

- A random delay between 1 and 12 hours before each chest, drawn on each iPhone, with a live countdown on the card
  and on the Lock Screen
- Occasional duplicates, about 1 chest in 7 and never two in a row, counted on the card
- No way to skip to another species
- A chest page with nothing but the chest: tap it to open
- Opening in two steps: the lid flies off and a question mark rises in the light, then the animal bursts out with rays
  and confetti, stronger for each rarity level
- Collection page with 5 progress rings, a filter by rarity and pagination
- Missing species shown as question marks
- Trophies at 50, 100 and 200 species, and for each completed rarity
- Clean style: no boxes, thin lines, rarity dots, glass panels and a glass Collection button
- Solid white text everywhere, so iOS does not darken it in light mode
- A round Lock Screen icon with the creature alone, and small, medium and large sizes with the name, rarity,
  collection count and an open button
- Background that follows the depth of the species and the time of day, with 6 patterns
- Automatic return to the latest card after 1 minute without a tap

### :gem: Rarity

Rarity combines conservation status, depth and giant size. The drop rate applies while species of that level
are left to find. Duplicates follow the same rates.

| Level | Species | Drop rate |
| --- | --- | --- |
| Commun | 65 | 38 % |
| Peu commun | 48 | 24 % |
| Rare | 35 | 19 % |
| Épique | 32 | 12 % |
| Légendaire | 20 | 7 % |

## :gear: How It Works

1. `src/data.js` holds one line per species: name, colors, measurements, fun fact and drawing
2. `src/shapes.js`, `more.js`, `sea.js` and `spec.js` turn short drawing codes into vector paths
3. `src/main.js` holds the rules of the game, the pages and the buttons
4. `src/build200.py` merges everything into one file
5. `src/pack.py` compresses the tables with LZMA. A small integer-only decoder in the widget restores them
6. `src/minify.mjs` writes the final `widget/widget.js`

## :toolbox: Getting Started

### :bangbang: Prerequisites

- Python 3 and Node.js to build
- An iPhone with iOS 27 and the Claude app for the extra large size used here

### :package: Installation

```bash
git clone https://github.com/BaditSad/creature-du-jour.git
cd creature-du-jour
npm install
```

The `widget` folder holds the two files that make up the widget: `widget.js` and `widget.json`. To use them, ask
Claude to create an iPhone widget from these files, then add it from the Home Screen.

### :running: Build and Test

```bash
npm run build
npm test
```

The build stops being valid above 65,536 bytes, the limit for a widget. The tests play a full scenario
(closed chest, opening, card, collection, filters and return), simulate the random delays and the
duplicates over 40 full collections, and render the opening of all 200 species.

## :books: Data Sources

Measurements were checked against [FishBase](https://www.fishbase.se) and
[SeaLifeBase](https://www.sealifebase.ca), and completed with published studies. When no reliable lifespan was
found, the card shows the maximum known depth instead.

## :handshake: Contact

Brieuc Dumortier

[LinkedIn](https://www.linkedin.com/in/dumortier-brieuc/) - [GitHub](https://github.com/BaditSad) - dumortier.contact@gmail.com
