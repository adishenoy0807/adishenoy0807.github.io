/* Zych Metro entry point, loaded by index.html as an ES module. It imports every part of the site (each sets up its own
   buttons and listeners as it loads), handles clicks and keys on the map, deep links and the Express timer, then starts
   everything with boot(). See ARCHITECTURE.md for the file map. */
import { S, V, loadSaved } from './core/state.js';
import { $ } from './core/utils.js';
import { setSoundUI } from './core/sound.js';
import { hud, toast } from './core/hud.js';
import { closeM } from './core/modal.js';
import { BYSLUG } from './core/links.js';
import { draw, focusLine } from './map/map.js';
import { go, follow } from './map/train.js';
import { closeCard, card } from './features/station-board.js';
import { closePlanner } from './features/search.js';
import { stopTour } from './features/tour.js';
import { setNight } from './features/day-night.js';
import { askResume } from './features/resume.js';
import { splash } from './features/splash.js';
import './map/parallax.js';
import './features/passport.js';
import './features/shortcuts.js';
import './features/ticker.js';
import './features/departures-board.js';
import './features/hint.js';
import { setExpress } from './express/express.js';
import { iconEgg } from './eggs/icons.js';
import { openGame } from './games/metro-dash.js';
import { collectCoin, resumeCoins } from './eggs/coins.js';
import { honk, sunMoon, bumpBrick, questionBlock } from './eggs/map-eggs.js';

/* ======= Events ======= */
function act(e){const st=e.target.closest('.st'),cn=e.target.closest('.coin'),qb=e.target.closest('.qb');
  if(st)go(st.dataset.id);
  else if(cn)collectCoin(cn);
  else if(e.target.closest('.arcade'))openGame()
  else if(e.target.closest('.brief'))askResume()
  else if(e.target.closest('.ico'))iconEgg(e.target.closest('.ico'))
  else if(e.target.closest('#train'))honk();
  else if(e.target.closest('#sun,#moon'))sunMoon();
  else if(e.target.closest('.brick'))bumpBrick(e.target.closest('.brick'));
  else if(qb)questionBlock(qb)
  else if(e.target.closest('.sign')){const k=e.target.closest('.sign').dataset.k;focusLine(k===S.focus?'':k)}
  else if(S.focus)focusLine('')}   /* a click on empty sky shows every line again */
$('map').addEventListener('click',act);
$('map').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(e)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCard();closePlanner();closeM();stopTour()}});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h==='express'){setExpress(true);return}if(S.express)setExpress(false);if(BYSLUG[h]&&BYSLUG[h]!==S.at)go(BYSLUG[h])});
setInterval(()=>{if(S.express)return;V.T--;if(V.T<=0){V.T=300;toast("Time's up! Short on time? Try the Express line.");if(!S.express)$('chip').hidden=false}hud()},1000);

function boot(saved){
  const pref=loadSaved();   /* checked saved data: only the parts that are valid */
  Object.assign(S,saved||{});
  if(!saved){if(pref.visited)S.visited=pref.visited;if(pref.score!==undefined)S.score=pref.score;if(pref.coins!==undefined)S.coins=pref.coins;if(pref.sound!==undefined)S.sound=pref.sound}
  if(!saved||saved.night===undefined)S.night=pref.night??true; /* night mode by default; a visitor's own day/night choice is remembered */
  S.touring=false;const deep=BYSLUG[location.hash.slice(1)];if(deep)S.at=deep;
  draw();follow(true);setNight(S.night);setSoundUI();hud();
  resumeCoins();
  setExpress(location.hash==='#express'||!!(saved&&saved.express));
  /* Straight to the map: only a direct link (#python…) opens its station card; otherwise the route chooser shows (once per visit) */
  if(!S.express){if(deep)card(S.at);else splash();setTimeout(()=>{if(!S.express)$('chip').hidden=false},20000)}
  window.claude?.hot?.snapshot?.(()=>S);
}
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??null);
