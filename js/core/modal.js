/* The shared pop-up window used by the passport, boarding pass, shortcuts, résumé and Snake. */
import { S } from './state.js';
import { $, trapTab } from './utils.js';
import { closeCard } from '../features/station-board.js';
import { closePlanner } from '../features/search.js';

/* ======= Pop-up window ======= */
/* Focus returns to whatever opened the window (or the train's station if that has gone, e.g. a closed station card) */
let opener=null;
function openM(title,html){if($('mdl').hidden)opener=document.activeElement;closeCard(true);closePlanner();$('mdlT').textContent=title;$('mdlB').innerHTML=html;$('mdl').hidden=false;$('mdlX').focus()}
/* Other parts (Snake) register clean-up to run when the window closes */
const closers=[];function onCloseM(f){closers.push(f)}
function closeM(){closers.forEach(f=>f());if($('mdl').hidden)return;$('mdl').hidden=true;
  const o=opener&&opener.isConnected&&opener.getClientRects().length?opener:document.querySelector(`#map .st[data-id="${S.at}"]`);opener=null;
  if(!S.express)o?.focus?.({preventScroll:true})}
$('mdlX').onclick=closeM;document.addEventListener('keydown',e=>{if(!$('mdl').hidden)trapTab(e,$('mdl'))});$('mdl').addEventListener('click',e=>{if(e.target===$('mdl'))closeM()});

export { openM, closeM, onCloseM };
