# Architecture

Plain HTML, CSS and JavaScript ES modules. There is no build step: GitHub Pages serves the files exactly as they are in the repo.

## Status

The site started life as one big `index.html`. It was split into small, clearly named files in four stages, and **the site worked the same after every stage**. The split is now complete.

| Stage | Date | What moves |
|---|---|---|
| 1 | 22 Dec 2026 | Site goes live as a single file, plus docs ✅ |
| 2 | 23 Dec 2026 | Styles → `css/`, content → `data/`, script → `js/app.js` module ✅ |
| 3 | 24 Dec 2026 | Scenic route features → `js/core/`, `js/map/`, `js/features/` ✅ |
| 4 | 25 Dec 2026 | Easter eggs, mini-games, Express → `js/eggs/`, `js/games/`, `js/express/`; `js/main.js` becomes the entry point ✅ |

## Layout

```
index.html      page layout only: links the CSS files and loads js/main.js; description, sharing (Open Graph / Twitter) tags and icons
404.html        "Station not found" page that GitHub Pages shows for unknown addresses (asset paths start with / so it works at any depth)
express/index.html  makes /express work: redirects to /#express, with a plain link as fallback
og-image.png    1200x630 preview picture shown when the site is shared
favicon.svg, favicon.png, apple-touch-icon.png  the site icon (pixel Z on the banner's yellow)
css/
  base.css        fonts, day/night colour variables, resets, pixel buttons, pop-up windows, passport, shortcut list
  extras.css      splash / route chooser, easter-egg effects, Metro Dash and Snake canvases
  scenic.css      top bar, map, line signs, ticker and score strip, search panel, tour pill, station board, seasonal map effects and ground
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
  main.js         entry point: imports every part, handles map clicks and keys, deep links, the Express timer, then boot()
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
    geometry.js     rounded track paths (TRACKS), the points between stations (EDGE) and neighbours (ADJ)
    map.js          draw() builds the whole map SVG, focusLine() highlights a line, COINS coin positions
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
    live-activity.js  fetches the live GitHub and LeetCode rows: rows, onLive() (imports only core/state.js)
    day-night.js      setNight(), toNight() sunset/sunrise, lamp on/off in Express
    seasonal.js       SEASON, LIGHTS, season() map effect, TREE_PAL, DECOR + groundDecor(), DFX + depFx() departures canvas
    splash.js         route chooser on arrival (once per visit); choosing Scenic goes straight to the map and focuses the train's station
    resume.js         askResume()
    hint.js           "Psst!" note shown once to new visitors, nudging them to look for secrets (text: secretsHint in data/profile.js)
  eggs/
    coins.js          collect all the coins (COINS in map.js): collectCoin(), celebrate() bullet train, newRound(), resumeCoins(), boom() fireworks
    map-eggs.js       honk() train, sunMoon(), bumpBrick(), questionBlock() fun facts, locked stage, Konami code, console message
    icons.js          station icon eggs: iconEgg() → paint(), saveGame(), confetti(), cap toss, terminal(), inspect(), cone, Snake
    icon-labels.js    IL: the icons' labels (no imports, so the map can read them while the page is still loading)
  games/
    metro-dash.js     arcade game: openGame(), closeGame(), startGame(), stepGame(), drawGame(); 700ms cool-down after a crash
    snake.js          openSnake(), tickSnake(), drawSnake(); stops via onCloseM() when the pop-up closes
  express/
    express.js        setExpress(), toExpress() train wipe, renderX() builds the page, fitBar() slim section menu on phones, Express buttons
    backdrop.js       fillBackdrop() seasonal snow/petals/leaves/rain/fireflies and holiday lights; drift with the mouse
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
| `#scenic` | The map view: top bar (tools, day/night, sound, Express), the `<svg id="map">` with the clickable line signs, the ticker and score strip under it, search panel, tour pill and station board card |
| `#dep` | Departures board (activity) and passenger reviews |
| `#express` | Express mode container. Its contents are generated by `renderX()`. |
| Overlays | Toast, Metro Dash arcade dialog, general modal (`#mdl`), splash screen / route chooser (Scenic or Express), "Take the Express" chip |
| `<script type="module">` | Loads `js/main.js` |

`js/main.js` is the entry point. It imports the files above, so each one loads in turn and sets up its buttons and listeners,
and then `boot()` restores preferences, follows a deep link such as `#python` or `#express`, draws the map and starts everything.
Module scripts run after the page has been read, so every element already exists when the script starts.

How the files talk to each other:
- Each file `export`s what others need and `import`s what it uses, e.g. `map.js` imports `train()` from `train.js`.
- Shared values that change live in objects so every file sees the same thing: `S` (progress, mode, sound…) and `V` (the HUD timer).
- Saved between visits in localStorage `zm`: day/night, sound, visited stations, score and coins, with a format version `v`.
- Live activity results are cached in localStorage `zmLive` (30 minutes fresh, reused for up to 7 days if a source is down). Contributions come from github-contributions-api.jogruber.de, the latest commit from GitHub's API, LeetCode from two community APIs.
  `save()` runs from `hud()` and only writes when something changed; `loadSaved()` ignores anything missing, corrupt,
  outdated or for stations that no longer exist. (`zmHint`, `zmArcade` and `zmSnake` hold the hint and high scores; `zmRoute` in sessionStorage
  means the route chooser was already shown this visit.)
- Switching to Express (`setExpress()`) stops the tour, closes anything open and drops a queued ride; a ride under way finishes quietly.
- Accessibility: the map is `role="group"` and every station, coin and icon egg is a focusable `role="button"` (Enter or Space).
  The pop-up window and the arcade game keep Tab inside while open and give focus back on close. Station card headers and
  "Change here" chips use `inkOn()` so text on a line colour is at least 4.5:1; the orange buttons use dark text.
- The pop-up window doesn't know about Snake: Snake registers its clean-up with `onCloseM()`.
- Files that import each other in a loop (for example `train.js` ↔ `passport.js` → `eggs/coins.js`) only use each other's
  exports inside functions, never while loading. Keep it that way: code that runs at load time should only use `core/state.js`,
  `core/utils.js` and plain DOM, or the page can fail with "Cannot access … before initialization".
- The map's click handler `act()` in `main.js` decides what was clicked and calls the matching egg, game or `go()`.
