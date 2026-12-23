/* The "Open my résumé?" window. */
import { D } from '../core/state.js';
import { $ } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { openM, closeM } from '../core/modal.js';

/* ======= Résumé ======= */
function askResume(){const none=!D.resume||D.resume==='#';
  openM('Open my résumé?',`<p>It opens in a new tab, so the map stays right where you left it.</p>${none?'<p class="note">The résumé link isn\'t added yet: put it in the resume field of the data block.</p>':''}<div class="cact"><a class="pxbtn express-btn" id="resGo" href="${D.resume}" target="_blank" rel="noopener">Open résumé ↗</a><button class="pxbtn" id="resNo">Stay on the map</button></div>`);
  $('resNo').onclick=closeM;$('resGo').onclick=()=>setTimeout(closeM,150);beep(660,.08)}

export { askResume };
