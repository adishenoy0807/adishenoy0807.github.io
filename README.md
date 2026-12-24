# Zych Metro: portfolio

An interactive portfolio drawn as a pixel-art metro map in a retro platformer sky.

- **Scenic route:** click a station to ride the train there and read its station board. Featured projects, smaller lab builds, journey milestones and skills each have their own line. You can search stops by skill, take an auto-ride tour, collect passport stamps and coins, switch between day and night, and find hidden easter eggs and mini-games (Metro Dash, Snake).
- **Express mode:** the same content as a clean, recruiter-friendly one-page résumé, with a section bar and gentle scroll-in animations. It opens from the **Express ▸** button or directly at `#express`.

Live site: **https://adishenoy0807.github.io**

It is plain HTML, CSS and JavaScript. There is no build step, no framework and nothing to install.

## Editing

- To change your details, stations, lines, ticker, facts, activity, reviews or seasons, edit the small files in the `data/` folder. **[CONTENT-GUIDE.md](CONTENT-GUIDE.md)** explains each one.
- To learn which file does what, see **[ARCHITECTURE.md](ARCHITECTURE.md)**.

> The project is being split from one file into smaller, clearly named files over a few days.
> ARCHITECTURE.md always shows the current layout.

## Run locally

The site's script is made of JavaScript modules (`js/main.js` loads the files in `js/` and `data/`). Browsers block modules on pages opened straight from disk (`file://`), so double-clicking `index.html` shows a blank map. Preview the site through a tiny local web server instead. From this folder, run one of these:

```powershell
python -m http.server 8000
```

```powershell
npx serve .
```

Then open http://localhost:8000 (or the address `serve` prints). Press `Ctrl+C` in the terminal to stop.

## Deploy

The site is hosted on **GitHub Pages** from the `main` branch, root folder:

1. Commit your changes and push to `main`.
2. Wait about a minute, then refresh https://adishenoy0807.github.io.

Pages settings (already set): repo **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)`**.
The empty `.nojekyll` file tells GitHub Pages to serve the files as they are.
