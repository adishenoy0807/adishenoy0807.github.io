/* HUD (score, coins, timer, passport counter) and the toast message at the bottom of the screen. */
import { D, S, V, save } from './state.js';
import { $ } from './utils.js';

/* ======= HUD and toast ======= */
function hud(){if($('stampN'))$('stampN').textContent=S.visited.length+'/'+Object.keys(D.st).length;$('score').textContent=String(S.score).padStart(6,'0');$('coins').textContent='×'+String(S.coins).padStart(2,'0');$('time').textContent=String(V.T).padStart(3,'0');save()}   /* save() only writes when progress changed */
let tt;function toast(m){const t=$('toast');t.textContent=m;t.style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>t.style.opacity=0,2800)}

export { hud, toast };
