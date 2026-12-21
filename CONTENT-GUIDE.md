# Content guide

How to change what the site says without touching how it works.

> **Where the content lives right now:** a single block near the top of the `<script>` in
> `index.html`, starting at the comment `/* ======= Your content: edit this block ======= */`.
> It is one object called `D`, followed by the track layout `L`.
> On 23 Dec this content moves into small files in a `data/` folder. This guide will then
> point to those files, but the fields and examples stay the same.

After any edit, preview locally (see README) and check the map, a station board and Express mode.

Tips that apply everywhere:
- Text goes in single quotes: `'like this'`. For an apostrophe inside, write `\'`, as in `'I\'m Zych'`.
- Every item in a list ends with a comma, except that a trailing comma on the last one is fine too.
- One missing quote or comma stops the whole page from loading. If the map goes blank, check
  the browser console (F12) for the line number.

---

## 1. Your details

| Field | What it is | Example |
|---|---|---|
| `name` | Your name (HUD, Express, boarding pass) | `name:'Zych',` |
| `role` | One-line title | `role:'Computer engineering student · web & game developer',` |
| `summary` | Short intro paragraph in Express mode | `summary:'I build playful…',` |
| `email` | Shown on the contact stop and in Express | `email:'you@example.com',` |
| `resume` | Link to your résumé PDF (`'#'` = not added yet) | `resume:'https://…/resume.pdf',` |
| `links` | Buttons in Express: `['Label','URL']` pairs | `links:[['GitHub','https://github.com/you'],['LinkedIn','https://…']],` |
| `stats` | Number tiles in Express: `['value','label']` | `stats:[['3','Projects built'],['150+','Problems solved']],` |

Optional extras you can add to the same block:
- `available:'Open to summer 2027 internships',` changes the green "live" pill in Express.
- `contactText:'Drop me a line…',` changes the Express contact text. Without it, the Contact station's text is used.
- `season:'rain',` forces one seasonal effect all year (see section 2b). Without it, the effect follows the month.

## 2. Ticker, fun facts, activity, reviews

(Seasons are in section 2b below.)

```js
ticker:['Now learning: Next.js and Three.js','Next stop: a summer internship'],
facts:['I learned CSS by remaking old game menus.','Favourite debugging fuel: cutting chai.'],
activity:[['GitHub','512 contributions this year','On time'],['Streak','23 days in a row','Running']],
reviews:[['Zych shipped our club site in a weekend.','Priya S.','Club lead · Coding club']],
```

- `ticker` is the scrolling "Now boarding" strip. Add or remove strings freely.
- `facts` are what the **?** question block on the map shows, one picked at random.
- `activity` rows feed the Departures board and the Express "Activity" cards, as `[destination, details, status]`.
- `reviews` are `[quote, name, role · where you worked together]`. When the list is empty (`reviews:[]`), the reviews sections are hidden. Only add real testimonials.

## 2b. Seasons

The background effect changes with the month. It shows on the map, on the departures board (where it reacts to the cursor) and faintly behind Express mode.

```js
seasons:['snow','petals','petals','fireflies','fireflies','rain','rain','rain','rain','leaves','leaves','snow'],
lightsMonths:[10,11],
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
The ground props and their positions are in `DECOR` (seasonal section of the script) if you want to move or swap them.

- `lightsMonths` lists months (1 = January … 12 = December) that also get festive string lights across the top of the map and the departures board.
- **Preview any season** without editing anything: add `?season=rain` (or `petals`, `fireflies`, `leaves`, `snow`, `lights`) to the address, e.g. `https://adishenoy0807.github.io/?season=leaves`.
- People with "reduce motion" turned on get a still version (no falling rain).

## 3. Stations

Each station is one entry inside `st:{ … }`. The key before the colon (like `p1` or `py`) is its **id**.

```js
p2:{name:'Project two',x:420,y:380,line:'p',icon:'floppy',ix:420,iy:318,lx:420,ly:424,
    title:'Weather pixel clock',date:'2026',text:'A tiny pixel-art clock that changes with the weather.',
    tags:['JavaScript','API'],demo:'https://…',code:'https://github.com/…'},
```

| Field | Meaning |
|---|---|
| `name` | Label on the map, and the stop name everywhere else |
| `x`, `y` | Station position on the 1200 × 700 map |
| `line` | `'p'` Projects, `'j'` Journey, `'s'` Skills, `'u'` Under construction |
| `kind` | Optional marker style: `'hub'` (the big central stop), `'inter'` (interchange), `'soon'` (dashed), `'end'` (end of line, which shows the contact form) |
| `icon`, `ix`, `iy` | Optional pixel icon and its position. Icons: `floppy trophy cap brief palette window laptop snake arcade cone` |
| `lx`, `ly`, `la` | Label position. `la:'end'` right-aligns the label. |
| `title`, `date`, `text` | Station board heading, date line and description |
| `tags` | Chips on the board. They are also what search finds and the quick-search tag buttons. |
| `demo`, `code` | Optional "Live demo" / "Source code" links |
| `resume:1` | Optional: adds an "Open my résumé" button |
| `slug` | Optional custom link name. Otherwise `name` becomes the link, e.g. `#project-two` |

Some icons have an easter egg attached. For example, `snake` opens Snake, `arcade` opens Metro Dash and `brief` opens the résumé.

### Add a station
1. Add the entry to `st` (as above), with an id that isn't used yet.
2. Put its id on a track in `L` (section 4), in the order the train should pass through it.
3. Optional: add the id to the tour list (`const TOUR=[…]` further down the script) at the point in the tour where it should appear.
4. Preview. If the label overlaps something, nudge `lx`/`ly`. If the icon overlaps, nudge `ix`/`iy`.

### Remove a station
1. Delete its entry from `st`.
2. Delete its id from every track in `L`.
3. Delete its id from `TOUR`, if it's there.

Keep these ids: **`central`** (start stop), **`contact`** (contact form, Express contact text) and **`c12`** (the "From" on the boarding pass). You can rename what they *say* freely. Just don't delete or rename the ids.

## 4. Lines and tracks

```js
lines:{p:['Projects','#f0642e'],j:['Journey','#7d5cf0'],s:['Skills','#2fae5c'],u:['Under construction','#8a8f9c']},
```
Change a line's display name or colour here.

The tracks the train rides are in `L`, just below `D`:
```js
const L=[
  {k:'s',pts:['py','club','ui','web']},
  {k:'p',pts:[[110,380],'p1','central','hack']},   // [x,y] = a bend or an end point with no station
  {k:'u',pts:['hack','soon'],dash:1},              // dash:1 = dashed "under construction" track
  {k:'j',pts:['c12','club','central','intern','contact']}
];
```
- Two lines that share a station id become an interchange the train can change at.
- Tracks are straight segments, so add `[x,y]` points to make bends.

**A completely new line** (a fourth colour) needs a little code as well as content: a button in the "Highlight a line" bar in `index.html`, and an Express section. Ask Claude or check ARCHITECTURE.md. Changing the existing four needs content edits only.

## 5. Things that count stations or coins

A few messages are written for the current map: the "Inspect mode: 11 stations, 3 lines" toast, and the 11 coins. If you change the number of stations, the passport counter updates itself. Those two toasts are just jokes and can stay as they are.
