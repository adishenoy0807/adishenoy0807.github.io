/* The "Open my résumé?" window. */
import { D } from '../core/state.js';
import { $ } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { hasResume } from '../core/links.js';
import { openM, closeM } from '../core/modal.js';

/* ======= Résumé ======= */
function askResume(){beep(660,.08);
  if(!hasResume()){openM('My résumé',`<p>It's still being printed and will be boarding soon. Until then, Express mode has everything on one page.</p><div class="cact"><button class="pxbtn" id="resNo">Back to the map</button></div>`);$('resNo').onclick=closeM;return}
  openM('Open my résumé?',`<p>It opens in a new tab, so the map stays right where you left it.</p><div class="cact"><a class="pxbtn express-btn" id="resGo" href="${D.resume}" target="_blank" rel="noopener">Open résumé ↗</a><button class="pxbtn" id="resNo">Stay on the map</button></div>`);
  $('resNo').onclick=closeM;$('resGo').onclick=()=>setTimeout(closeM,150)}

export { askResume };
