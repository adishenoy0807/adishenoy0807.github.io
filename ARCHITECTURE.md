# Architecture

Plain HTML, CSS and JavaScript ES modules. There is no build step: GitHub Pages serves the files exactly as they are in the repo.

## Status

The site started life as one big `index.html`. It is being split into small, clearly named files in stages, and **the site works the same after every stage**.

| Stage | Date | What moves |
|---|---|---|
| 1 | 22 Dec 2026 | Site goes live as a single file, plus docs ✅ |
| 2 | 23 Dec 2026 | Styles → `css/`, content → `data/`, script → `js/app.js` module ✅ |
| 3 | 24 Dec 2026 | Scenic route features → `js/core/`, `js/map/`, `js/features/` ✅ |
| 4 | 25 Dec 2026 | Easter eggs, mini-games, Express → `js/eggs/`, `js/games/`, `js/express/`; `js/main.js` becomes the entry point |

## Current layout (stage 3)

```
index.html      page layout only: links the CSS files and loads js/app.js; description, sharing (Open Graph / Twitter) tags and icons
404.html        "Station not found" page that GitHub Pages shows for unknown addresses (asset paths start with / so it works at any depth)
express/index.html  makes /express work: redirects to /#express, with a plain link as fallback
og-image.png    1200x630 preview picture shown when the site is shared
favicon.svg, favicon.png, apple-touch-icon.png  the site icon (pixel Z on the banner's yellow)
css/
  base.css        fonts, day/night colour variables, resets, pixel buttons, pop-up windows, passport, shortcut list
  extras.css      splash / route chooser, easter-egg effects, Metro Dash and Snake canvases
  scenic.css      HUD, line buttons, ticker, map, search panel, tour pill, station board, seasonal map effects and ground
  departures.css  departures board, its seasonal effects, passenger reviews
  express.css     Express mode and its seasonal backdrop
data/
  profile.js      name, role, intro, email, résumé link, link buttons, number tiles
  stations.js     every station (passport order)
  lines.js        line names and colours, and the tracks
  ticker.js       ticker messages
  facts.js        fun facts for the ? block
  activity.js     departures board rows
  reviews.js      passenger reviews
  seasons.js      seasonal effect per month, festive-lights months
  tour.js         auto-ride tour order
js/
  app.js          entry point: easter eggs, Metro Dash, Snake, Express mode and boot() (these move out in stage 4)
  core/
    state.js        content D (built from data/), tracks L, visitor progress S, runtime values V, save() and loadSaved()
    utils.js        $ (element by id), RM (reduced motion?), esc (escape HTML), inkOn() readable text on a colour, trapTab() focus trap
    sprites.js      pixel palette P, sprites SP, spr() and hit()
    icons.js        HUD button icons (sun, moon, sound on/off)
    sound.js        beep() (silent until the visitor's first click, tap or key press), sound on/off button
    hud.js          hud() score/coins/timer/passport counter, toast()
    modal.js        shared pop-up window: openM(), closeM(), onCloseM() clean-up hooks; keeps Tab inside and returns focus to the opener
    links.js        station links: slug(), BYSLUG, setHash(), share()
  map/
    map.js          draw() builds the whole map SVG, focusLine() highlights a line
    train.js        train sprite, place() with tilt, route(), go() eased ride, arrive()
    parallax.js     sky layers drift with the cursor
  features/
    station-board.js  card(), closeCard(), sendForm() contact form
    search.js         journey planner: openPlanner(), runQ()
    tour.js           auto-ride tour: startTour(), tourNext(), stopTour()
    passport.js       stamps, openPassport(), boarding pass openPass()
    shortcuts.js      shortcut keys and openKeys()
    ticker.js         "Now boarding" ticker
    departures-board.js  departures board with split-flap flap(), clock, reviews
    day-night.js      setNight(), toNight() sunset/sunrise, lamp on/off in Express
    seasonal.js       SEASON, LIGHTS, season() map effect, TREE_PAL, DECOR + groundDecor(), DFX + depFx() departures canvas
    splash.js         route chooser on arrival (once per visit); choosing Scenic goes straight to the map and focuses the train's station
    resume.js         askResume()
    hint.js           "Psst!" note shown once to new visitors, nudging them to look for secrets (text: secretsHint in data/profile.js)
.nojekyll       tells GitHub Pages to serve files as they are
.gitattributes  keeps line endings the same (LF) on every computer
.editorconfig   shared editor settings: UTF-8, 2-space indent, final newline
README.md       what it is, how to run and deploy
CONTENT-GUIDE.md  how to edit content
ARCHITECTURE.md   this file
```

CSS files are linked in the order above. They are in the same order as the style blocks they came from, so the cascade is unchanged.

Inside `index.html`, in order:

| Part | What it does |
|---|---|
| `<head>` | Fonts, then the five CSS files |
| `#scenic` | The map view: HUD (score, coins, timer, buttons), line selector and tools, ticker, the `<svg id="map">`, search panel, tour pill and station board card |
| `#dep` | Departures board (activity) and passenger reviews |
| `#express` | Express mode container. Its contents are generated by `renderX()`. |
| Overlays | Toast, Metro Dash arcade dialog, general modal (`#mdl`), splash screen / route chooser (Scenic or Express), "Take the Express" chip |
| `<script type="module">` | Loads `js/app.js` |

`js/app.js` is the entry point. It imports the files above, so each one loads in turn and sets up its buttons and listeners,
and then `boot()` restores preferences, follows a deep link such as `#python` or `#express`, draws the map and starts everything.
Module scripts run after the page has been read, so every element already exists when the script starts.

How the files talk to each other:
- Each file `export`s what others need and `import`s what it uses, e.g. `map.js` imports `train()` from `train.js`.
- Shared values that change live in objects so every file sees the same thing: `S` (progress, mode, sound…) and `V` (the HUD timer).
- Saved between visits in localStorage `zm`: day/night, sound, visited stations, score and coins, with a format version `v`.
  `save()` runs from `hud()` and only writes when something changed; `loadSaved()` ignores anything missing, corrupt,
  outdated or for stations that no longer exist. (`zmHint`, `zmArcade` and `zmSnake` hold the hint and high scores; `zmRoute` in sessionStorage
  means the route chooser was already shown this visit.)
- Switching to Express (`setExpress()`) stops the tour, closes anything open and drops a queued ride; a ride under way finishes quietly.
- Accessibility: the map is `role="group"` and every station, coin and icon egg is a focusable `role="button"` (Enter or Space).
  The pop-up window and the arcade game keep Tab inside while open and give focus back on close. Station card headers and
  "Change here" chips use `inkOn()` so text on a line colour is at least 4.5:1; the orange buttons use dark text.
- The pop-up window doesn't know about Snake: Snake registers its clean-up with `onCloseM()`.
- A few Scenic files still call into `js/app.js` for the parts that move in stage 4 (`setExpress()`, `toExpress()`, `boom()`, the icon labels `IL`).

Still in `js/app.js` until stage 4:

| Section | Main functions |
|---|---|
| Express mode | `setExpress()`, `toExpress()` train wipe, `renderX()` builds Express mode, `fitBar()` keeps a slim section menu at the top on phones, backdrop drift |
| Easter egg: all coins | `celebrate()`, `newRound()`, `respawnCoin()`, `boom()` fireworks |
| Arcade: Metro Dash | `openGame()`, `startGame()`, `stepGame()`, `drawGame()` |
| Events | `act()` handles every map click (stations, coins, bricks, question block, train, sun/moon, icons), Escape, Konami code, timer, console message |
| Station icon easter eggs | `IL` labels, `iconEgg()` plus `paint()`, `saveGame()`, `confetti()`, `terminal()`, `inspect()` |
| Snake | `openSnake()`, `tickSnake()`, `drawSnake()` |
| Boot | `boot()`: restores saved progress, then opens a station card only for a direct link such as `#python` |

## Target layout (after stage 4)

```
index.html            page layout only; links CSS and loads js/main.js
css/                  base.css, scenic.css, departures.css, express.css, extras.css
data/                 profile.js, stations.js, lines.js, ticker.js, facts.js,
                      activity.js, reviews.js, seasons.js, tour.js
js/main.js            entry point: boot()
js/core/              state, utils, sound, hud/toast, sprites, modal, links
js/map/               map.js, train.js, parallax.js
js/features/          station-board, search, tour, passport, departures-board, ticker,
                      day-night, shortcuts, splash, seasonal, resume, hint
js/eggs/              coins, konami, question-block, bricks, train-honk, sun-moon, stage,
                      paint, floppy, trophy, cap, laptop, window, cone, console-message
js/games/             metro-dash.js, snake.js
js/express/           express.js, express-backdrop.js
```

Each file will start with a one-line comment saying what it is for. This document will be updated at each stage.
