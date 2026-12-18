# Couto Misto Heritage

A top-down fortress-defence game inspired by the history and frontier heritage of **Couto Misto**. Defend a star-shaped fortress, lead your soldier beyond its walls, organise your garrison and survive increasingly demanding enemy waves.

**[▶ Play Couto Misto Heritage](https://tarveritasoficial.github.io/CoutoMistoHeritage/)**

[Source code](https://github.com/tarveritasoficial/CoutoMistoHeritage)

## About the game

Couto Misto Heritage is a browser-based game built with HTML5 Canvas, CSS and vanilla JavaScript. It is designed to run on desktop and mobile devices and can be installed on Android as a Progressive Web App (PWA).

The setting is fictionalised and historically inspired. The game is not a documentary reconstruction of a specific battle.

## Gameplay

- Defend a **five-bastion star fortress** with destructible walls, gates and defensive positions.
- Leave the fortress through its gates and fight in the surrounding countryside.
- Face four invading factions: Portugal, Spain, France and England.
- Survive progressive enemy waves and protect the fortress.
- Destroy the four fortified enemy camps to achieve victory. Camps are protected until wave 10; each camp destroyed reduces the size of subsequent waves.
- Each camp has its own colour (France blue, Spain yellow, Portugal green, England red), used on the battlefield, minimap, edge arrows and the camp list. Protected camps show a dashed shield ring and a **LOCKED** label until wave 10.
- Manage health, ammunition, score and fortress condition.
- Chain kills within 3 seconds to build a **kill streak**: +25% score for every 5 kills, up to double. Clearing a wave awards a bonus that grows with the wave number and the fortress's condition.
- Fallen enemies sometimes drop **medical kits** (tougher units drop them more often): walk over one to heal 22 HP before it vanishes. Clearing a wave also restores a little health.
- Cannon fire, breached walls, taking damage and destroyed camps add a short screen shake (disabled automatically if your device requests reduced motion).
- Use muskets, a sword and the bastion cannon.
- Organise your garrison and personal guard to balance fortress defence and field operations.

## Garrison and defenders

Configure your forces using four presets:

- **Balanced**
- **Garrison**
- **Flying Column**
- **Grand Army**

The garrison system supports up to 200 soldiers, with up to 100 assigned to each role. Configure wall musketeers, a personal guard and active reserve defenders. You can also adjust the number of farmers assigned to each farm; farmers defend the countryside with slings.

## Controls

### Desktop

| Input | Action |
|---|---|
| WASD / Arrow keys | Move |
| Mouse | Aim |
| Left mouse button | Fire musket |
| Space | Sword attack |
| R | Reload |
| E | Fire the bastion cannon |
| F | Toggle personal-guard formation (wedge / line) |
| M | Toggle sound |
| F3 | Toggle debug overlay |
| Mouse wheel / on-screen zoom controls | Zoom |
| Esc | Pause |

### Mobile

- Left joystick: move.
- Right joystick: aim.
- **FIRE**, **SWORD**, **RELOAD**, **LINE** and **CANNON**: combat and formation controls.
- **MAP** and **CAMPS**: open or fold the corresponding panels.

The interface adapts to smaller screens and touch input.

## Install on Android

Couto Misto Heritage is an installable PWA; no Play Store download is required.

1. Open the [game website](https://tarveritasoficial.github.io/CoutoMistoHeritage/) in Chrome on Android.
2. Allow the first online visit to finish loading.
3. Use the in-game **Install app** prompt if available, or open Chrome's menu and select **Install app** / **Add to Home screen**.
4. Launch the game using its home-screen icon.

The installed experience opens in a standalone app window when supported by the browser and device.

## Offline support and saved progress

The service worker caches the core game shell (HTML, CSS, JavaScript and app icons) after a successful online visit. It uses a network-first approach and falls back to cached files when offline, so the core game can load without a connection after caching.

Some external extras, including intro and victory videos and Google Fonts, are not precached and may require an internet connection.

Campaign records and garrison settings are stored in the browser's local storage. They remain associated with the same device and browser profile; clearing browser data or changing browser profiles may remove or make them unavailable.

## Run locally

No build process or backend server is required. Serve the repository root with a local static server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Tests

Run the smoke test before publishing:

```bash
node tests/smoke.js
```

The test requires Playwright with Chromium available in the environment.

## Project structure

| Path | Purpose |
|---|---|
| `index.html` | Game page and interface |
| `styles.css` | Responsive visual styling |
| `game.js` | Canvas rendering, player, AI, combat and wave logic |
| `.github/workflows/pages.yml` | Automatic publishing to GitHub Pages |

## Deployment

Every push to `main` triggers the GitHub Actions workflow. The workflow publishes the static site to the **gh-pages** branch.

The repository's Pages configuration should use:

- **Build and deployment source:** Deploy from a branch
- **Branch:** `gh-pages`
- **Folder:** `/(root)`

After a successful deployment, open the live game:

**[https://tarveritasoficial.github.io/CoutoMistoHeritage/](https://tarveritasoficial.github.io/CoutoMistoHeritage/)**

Installed PWA versions pick up published updates the next time they launch online.

## Audio and visual effects

The game generates battlefield sound effects procedurally, including gunfire, cannon fire, sword impacts, wall impacts and wave horns. Best score, best wave, victories and the most recent garrison setup are saved locally in the browser.

---

A small interactive project exploring a distinctive chapter of Iberian frontier heritage through strategy, action and game design.
