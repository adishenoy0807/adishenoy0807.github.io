/* The shared pop-up window used by the passport, boarding pass, shortcuts, résumé and Snake. */
import { $ } from './utils.js';
import { closeCard } from '../features/station-board.js';
import { closePlanner } from '../features/search.js';

/* ======= Pop-up window ======= */
function openM(title,html){closeCard(true);closePlanner();$('mdlT').textContent=title;$('mdlB').innerHTML=html;$('mdl').hidden=false;$('mdlX').focus()}
/* Other parts (Snake) register clean-up to run when the window closes */
const closers=[];function onCloseM(f){closers.push(f)}
function closeM(){closers.forEach(f=>f());if(!$('mdl').hidden)$('mdl').hidden=true}
$('mdlX').onclick=closeM;$('mdl').addEventListener('click',e=>{if(e.target===$('mdl'))closeM()});

export { openM, closeM, onCloseM };
