# Content guide

How to change what the site says without touching how it works.

> **Where the content lives:** small files in the `data/` folder, one per kind of content.
> You never need to open the code in `js/` to change what the site says.
>
> | File | What's in it | Section |
> |---|---|---|
> | `data/profile.js` | Name, role, intro, email, résumé link, link buttons, number tiles | 1 |
> | `data/ticker.js` | "Now boarding" ticker messages | 2 |
> | `data/facts.js` | Fun facts for the **?** block | 2 |
> | `data/activity.js` | Departures board rows | 2 |
> | `data/reviews.js` | Passenger reviews | 2 |
> | `data/seasons.js` | Seasonal effect per month, festive-lights months | 2b |
> | `data/stations.js` | Every station: position, icon, board text, tags, links | 3 |
> | `data/tour.js` | The stops "Take the tour" visits, in order | 3 |
> | `data/lines.js` | Line names and colours, and the tracks | 4 |

After any edit, preview locally (see README: the site must be opened through a local server, not by
double-clicking `index.html`) and check the map, a station board and Express mode.

Tips that apply everywhere:
- Text goes in single quotes: `'like this'`. For an apostrophe inside, write `\'`, as in `'I\'m Zych'`.
- Every item in a list ends with a comma, except that a trailing comma on the last one is fine too.
- One missing quote or comma stops the whole page from loading. If the map goes blank, check
  the browser console (F12) for the line number.

---

## 1. Your details

In `data/profile.js`:

| Field | What it is | Example |
|---|---|---|
| `name` | Your full name, used in Express | `name:'Adi Shenoy',` |
| `nick` | Your name on the Scenic route (boarding pass) | `nick:'Zych',` |
| `role` | One-line title | `role:'Computer engineering student · web & game developer',` |
| `summary` | Short intro paragraph in Express mode | `summary:'I build playful…',` |
| `email` | Shown as a clickable mailto link on the contact stop and in Express | `email:'you@example.com',` |
| `resume` | Link to your résumé PDF (`'#'` = not added yet) | `resume:'https://…/resume.pdf',` |
| `links` | Buttons in Express: `['Label','URL']` pairs | `links:[['GitHub','https://github.com/you'],['LinkedIn','https://…']],` |
| `stats` | Number tiles in Express: `['value','label']` | `stats:[['3','Projects built'],['150+','Problems solved']],` |

Optional extras, already in the file as comments. Delete the `//` at the start of a line to turn one on:
- `available:'Open to summer 2027 internships',` changes the green "live" pill in Express.
- `contactText:'Drop me a line…',` changes the Express contact text. Without it, the Contact station's text is used.
- `season:'rain',` forces one seasonal effect all year (see section 2b). Without it, the effect follows the month.

`secretsHint` is the little "Psst!" note shown once to new visitors in the corner of the map, nudging them to click around and find the secrets. Change the text, or set it to `''` to turn it off.

**Names:** `name` is used in Express, `nick` on the Scenic route (boarding pass). The welcome text is in `central` in `data/stations.js`.

**Résumé:** put the PDF in the project folder and set `resume: 'resume.pdf'`. The Download buttons stay hidden until then.

**Activity note:** `activityNote` is the small line under the Departures board and Coding activity. Set it to `''` to hide it.

## 2. Ticker, fun facts, activity, reviews

(Seasons are in section 2b below.) Each of these is its own file holding one list:

```js
// data/ticker.js
export default [
  'Now learning: Next.js and Three.js',
  'Next stop: a summer internship'
];
// data/facts.js
export default [
  'I learned CSS by remaking old game menus.',
  'Favourite debugging fuel: cutting chai.'
];
// data/activity.js
export default [
  ['GitHub', 'Fetching contributions…', 'Loading', 'contributions'],   // live row
  ['Now learning', 'Next.js and Three.js', 'Exams delay']              // your own text
];
// data/reviews.js
export default [
  ['Zych shipped our club site in a weekend.', 'Priya S.', 'Club lead · Coding club']
];
```

- `ticker` is the scrolling "Now boarding" strip. Add or remove strings freely.
- `facts` are what the **?** question block on the map shows, one picked at random.
- `activity` rows feed the Departures board and the Express "Activity" cards, as `[destination, details, status]`.
  A 4th item makes the row live: `'contributions'`, `'streak'`, `'commit'` or `'leetcode'`. Its details and status are then only shown while it loads. Rows can be reordered or removed.
- The live rows read the accounts in `accounts` in `data/profile.js` (GitHub username, repo for the latest commit, LeetCode username). Results are kept in the visitor's browser for 30 minutes; if a source is down, the last saved result (up to a week old) or "Not available right now" is shown.
- `reviews` are `[quote, name, role · where you worked together]`. When the list is empty (`export default [];`), the reviews sections are hidden. Only add real testimonials.

## 2b. Seasons

The background effect changes with the month. It shows on the map, on the departures board (where it reacts to the cursor) and faintly behind Express mode.

In `data/seasons.js`:

```js
export const seasons = ['snow', 'petals', 'petals', 'fireflies', 'fireflies', 'rain', 'rain', 'rain', 'rain', 'leaves', 'leaves', 'snow'];
export const lightsMonths = [10, 11];
```

- `seasons` has 12 entries, January → December. Each one is one of:

| Effect | In the sky | On the ground | On the departures board |
|---|---|---|---|
| `'snow'` | Pixel snowflakes | Snow-covered grass, snowy trees, a snowman and snow mounds | Piles up on the board; the cursor pushes flakes and brushes the pile off |
| `'petals'` | Pink blossom petals tumbling | Fresh grass, pink blossom trees, tulips | A thin layer of petals collects; the cursor blows them around |
| `'fireflies'` | Glowing dots drifting around | Lush green trees, sunflowers, tulips | They wander and blink, and scatter away from the cursor |
| `'rain'` | Rain streaks | Wet dark grass, puddles, mushrooms | A puddle forms with splashes; the cursor works like an umbrella |
| `'leaves'` | Autumn leaves tumbling | Golden grass, orange trees, leaf piles, a pumpkin | A colourful pile builds up; the cursor kicks leaves off |
| `''` | Nothing | The normal green grass and trees | Nothing |

In festive-lights months, small flickering diya lamps also sit on the ground.
The ground props and their positions are in `DECOR` in `js/features/seasonal.js` if you want to move or swap them.

- `lightsMonths` lists months (1 = January … 12 = December) that also get festive string lights across the top of the map and the departures board.
- **Preview any season** without editing anything: add `?season=rain` (or `petals`, `fireflies`, `leaves`, `snow`, `lights`) to the address, e.g. `https://adishenoy0807.github.io/?season=leaves`.
- People with "reduce motion" turned on get a still version (no falling rain).

## 3. Stations

Each station is one entry in `data/stations.js`. The key before the colon (like `vibe` or `py`) is its **id**.
The order of the entries is the order of the passport stamps.

```js
  p2: {
    name: 'Project two', x: 670, y: 430, line: 'p', icon: 'floppy',
    title: 'Weather pixel clock', date: '2026',
    text: 'A tiny pixel-art clock that changes with the weather.',
    tags: ['JavaScript', 'API'], demo: 'https://…', code: 'https://github.com/…'
  },
```

| Field | Meaning |
|---|---|
| `name` | Label on the map, and the stop name everywhere else |
| `x`, `y` | Station position on the 1600 × 860 map |
| `line` | `'p'` Projects, `'j'` Journey, `'s'` Skills, `'u'` Under construction |
| `kind` | Optional marker style: `'hub'` (the big central stop), `'inter'` (interchange), `'soon'` (dashed), `'end'` (end of line, which shows the contact form) |
| `icon`, `ix`, `iy` | Optional pixel icon. It sits above the station; give `ix`/`iy` only to move it. Icons: `floppy trophy cap brief palette window laptop snake arcade cone` |
| `lx`, `ly`, `la` | Optional. The label sits under the station; give `lx`/`ly` only to move it. `la:'end'` right-aligns it. |
| `title`, `date`, `text` | Station board heading, date line and description |
| `tags` | Chips on the board. They are also what search finds and the quick-search tag buttons. |
| `tl` | Optional heading above the tags. Default: "Built with" (Projects), "Highlights" (Journey), "Toolkit" (Skills). Use e.g. `tl:'Focus'` when the tags describe what a project does rather than its tech. |
| `demo`, `code` | Optional links. Each shows its own button on the station card and in Express. |
| `shot` | Optional screenshot path, e.g. `shot: 'img/niftybot.png'`. Shows on the card and in Express. |
| `express: false` | Keeps a station on the map but leaves it out of Express. |
| `resume:1` | Optional: adds an "Open my résumé" button |
| `slug` | Optional custom link name. Otherwise `name` becomes the link, e.g. `#project-two` |

Some icons have an easter egg attached. For example, `snake` opens Snake, `arcade` opens Metro Dash and `brief` opens the résumé. The labels screen readers read for these icons are `IL` in `js/eggs/icon-labels.js`; the eggs themselves are in `js/eggs/` and the games in `js/games/`.

### Add a station
1. Add the entry to `data/stations.js` (as above), with an id that isn't used yet.
2. Put its id on a track in `data/lines.js` (section 4), in the order the train should pass through it.
3. Optional: add the id to `data/tour.js` at the point in the tour where it should appear.
4. Preview. If the label overlaps something, add `lx`/`ly` to move it. If the icon overlaps, add `ix`/`iy`.

### Remove a station
1. Delete its entry from `data/stations.js`.
2. Delete its id from every track in `data/lines.js`.
3. Delete its id from `data/tour.js`, if it's there.

Keep these ids: **`central`** (start stop), **`contact`** (contact form, Express contact text) and **`c12`** (the "From" on the boarding pass). You can rename what they *say* freely. Just don't delete or rename the ids.

## 4. Lines and tracks

Both are in `data/lines.js`.

```js
export const lines = {
  p: ['Projects', '#f0642e'],
  j: ['Journey', '#7d5cf0'],
  s: ['Skills', '#2fae5c'],
  u: ['Under construction', '#8a8f9c']
};
```
Change a line's display name or colour here.

The tracks the train rides come just below:
```js
export const tracks = [
  { k: 's', pts: ['py', [300, 265], [390, 175], 'ai', 'c12', 'apis', [1210, 175], [1300, 265], 'web'], sign: [670, 175] },
  { k: 'p', pts: ['arduino', 'discord', [110, 670], [110, 430], 'campus', 'krishi', 'central', 'vibe', 'nifty', [1490, 430], 'site', [1490, 670], 'unity'], sign: [110, 550] },
  { k: 'u', pts: ['unity', 'soon'], dash: 1 },
  { k: 'j', pts: ['c12', 'central', 'intern', 'contact'], sign: [800, 302] }
];
```
- Two lines that share a station id become an interchange the train can change at.
- An `[x, y]` point with no station is a turn. It is rounded by itself, and the train follows it.
- `dash: 1` draws a dashed "under construction" track.
- `sign: [x, y]` puts the line's name on the track. Clicking it highlights the line.

Keep the map calm: leave about 200 units between stops on a row and keep the rows at y 175, 430 and 670.

**A completely new line** (another colour) needs a little code as well as content: a `sign` for its name on the map, and a section in `renderX()` in `js/express/express.js` (copy the Skills one). Changing the existing lines needs content edits only.

## 5. Things that count stations or coins

The passport counter and the "Inspect mode" toast count stations and lines by themselves. The coins are separate from stations: their positions are `COINS` in `js/map/map.js`, and the coin easter egg counts however many there are.

## 6. How the site looks when shared, and its icon

- The description and sharing tags are at the top of `index.html` (`description`, `og:…`, `twitter:…`). If you change your name or the
  site's title, update them there too. The `og:url` and image addresses must stay full addresses starting `https://adishenoy0807.github.io/`.
- `og-image.png` is the preview picture (1200 × 630). It shows "ZYCH METRO", so replace it with a new 1200 × 630 PNG of the same name if the title changes.
- The site icon is `favicon.svg` (with `favicon.png` and `apple-touch-icon.png` for older browsers and phones).
- `404.html` is the "Station not found" page and `express/index.html` makes `/express` open Express mode. Neither needs editing.
