# Couto Misto Heritage

A 2D top-down fortress-defense game built with HTML5 Canvas, CSS and vanilla JavaScript. Designed for GitHub Pages; no backend or build step is required.

## Play

https://tarveritasoficial.github.io/CoutoMistoHeritage/

## Install on Android

Couto Misto Heritage is an installable Progressive Web App (PWA). Open the game in Chrome on Android, use the **Install app** button when it appears (or Chrome's menu → **Install app** / **Add to Home screen**), and launch it from the new home-screen icon. It opens in a standalone app window.

The service worker caches the game shell (HTML, CSS, JavaScript and app icons) after the first successful online visit. It asks the network first, so updates arrive on the next launch, and falls back to the cache so the core game loads offline. Intro and victory videos, Google Fonts and other external resources are not precached, so those extras may require an internet connection. Saved campaign records and garrison settings continue to use the browser's existing local storage on the same device and browser profile.

To publish a PWA update, push to `main`; the Pages workflow publishes it. Installed apps pick up the new files the next time they open online.

## Controls

- **WASD / Arrow keys:** move
- **Mouse:** aim
- **Left mouse button:** fire musket
- **Space:** sword attack
- **R:** reload
- **M:** toggle sound (also the ♪ button)
- **E:** fire the bastion cannon
- **F:** toggle personal-guard formation (wedge / line)
- **F3:** debug overlay
- **Mouse wheel / +−⌖:** zoom
- **Esc:** pause
- **Mobile:** left joystick to move, right joystick to aim; FIRE, SWORD, RELOAD, LINE and CANNON buttons; MAP and CAMPS fold-out panels

## Current playable prototype

- Star-shaped five-bastion fortress with destructible walls, gates and bastions
- Large open countryside: leave through the gates (open to you and your guard) and fight outside
- Four fortified enemy camps (France, Spain, Portugal, England) with garrisons; they are protected until wave 10, after which you can destroy them with sword or musket. Each camp lost means smaller waves, and destroying all four wins the game
- Minimap and camp counter
- Couto Misto player soldier with musket and sword
- Configurable garrison with four presets (Balanced, Garrison, Flying Column, Grand Army; up to 200 soldiers, 100 per role): wall musketeers, a personal guard and active reserve defenders
- Adjustable number of farmers (0–16 per farm) who defend the countryside with slings
- Four invading factions: Portugal, Spain, France and England
- Progressive enemy waves, score, health, ammunition and fortress condition
- Riflemen, swordsmen, cavalry and elephant units
- Villagers, flags, defensive cannon emplacements and combat effects
- Responsive desktop and mobile interface

## Project files

- `index.html` — game page and interface
- `styles.css` — responsive historical military UI
- `game.js` — Canvas rendering, player, AI, combat and waves
- `.github/workflows/pages.yml` — automatic GitHub Pages deployment

## Deploy

Run `node tests/smoke.js` (needs Playwright with Chromium) before pushing.

Every push to `main` triggers the Pages workflow. In repository settings, set **Settings → Pages → Build and deployment → Source** to **Deploy from a branch**, choose **gh-pages** and **/(root)**, then save.

Historical note: this is a fictionalized, historically inspired game setting, not a documentary reconstruction of a specific battle.

## Extras

- Procedural battlefield sound (no audio files): gunfire, cannons, swords, wall impacts, wave horns.
- Best score, best wave and victories are saved in your browser, along with your last garrison setup.
