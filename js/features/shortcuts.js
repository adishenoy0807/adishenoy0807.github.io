/* Keyboard shortcuts and the shortcuts list. */
import { S } from '../core/state.js';
import { $ } from '../core/utils.js';
import { toggleSound } from '../core/sound.js';
import { openM } from '../core/modal.js';
import { openPlanner } from './search.js';
import { startTour, stopTour } from './tour.js';
import { openPassport } from './passport.js';
import { toNight } from './day-night.js';
import { toExpress } from '../express/express.js';

/* ======= Keyboard shortcuts ======= */
function openKeys(){openM('Keyboard shortcuts',`<dl class="keys">${[['/','Search stops'],['T','Start or stop the tour'],['P','Open your passport'],['N','Day or night'],['M','Sound on or off'],['E','Express mode'],['?','This list'],['Esc','Close whatever is open']].map(([k,v])=>`<dt><kbd>${k}</kbd></dt><dd>${v}</dd>`).join('')}</dl><p class="note">There might be one more secret code. Old gamers will know it.</p>`)}
$('keysBtn').onclick=openKeys;
document.addEventListener('keydown',e=>{const tg=e.target;if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||!$('arc').hidden)return;
  const k=e.key.length===1?e.key.toLowerCase():e.key;   /* works with Caps Lock or Shift too */if(k==='/'){e.preventDefault();if(!S.express)openPlanner()}else if(k==='?'){openKeys()}else if(k==='n')toNight(!S.night);else if(k==='m')toggleSound();else if(k==='e')toExpress(!S.express);
  else if(S.express)return;else if(k==='t')S.touring?stopTour():startTour();else if(k==='p')openPassport()});

export { openKeys };
