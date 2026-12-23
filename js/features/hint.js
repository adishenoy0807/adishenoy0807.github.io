/* Secrets hint: a small note on the map, shown once to new visitors, nudging them to click around and find the easter eggs.
   The text is secretsHint in data/profile.js. */
import { D, S } from '../core/state.js';
import { $, esc } from '../core/utils.js';

/* ======= Secrets hint ======= */
function seen(){try{return !!localStorage.getItem('zmHint')}catch(e){return false}}
function hideHint(){const el=$('hint');if(!el||el.classList.contains('out'))return;el.classList.add('out');setTimeout(()=>el.remove(),300)}
function showHint(){
  const el=document.createElement('div');el.className='hint';el.id='hint';el.setAttribute('role','note');
  el.innerHTML=`<span class="hint-q" aria-hidden="true">?</span><p><b>Psst!</b> ${esc(D.secretsHint)}</p><button class="pxbtn" id="hintOk">Got it</button>`;
  document.querySelector('.mapwrap').appendChild(el);
  try{localStorage.setItem('zmHint','1')}catch(e){}
  $('hintOk').onclick=hideHint;setTimeout(hideHint,16000);
  const iv=setInterval(()=>{if(!$('hint')){clearInterval(iv);return}if(!clear())hideHint()},300)}
/* Nothing else in the way: Scenic route, no tour, and no route chooser, station card, search panel, pop-up or arcade game open */
const clear=()=>!S.express&&!S.touring&&$('splash').hidden&&$('card').hidden&&$('planner').hidden&&$('mdl').hidden&&$('arc').hidden;
/* Wait until the visitor has been looking at the clear map for 3 seconds */
if(D.secretsHint&&!seen()){
  let calm=0;const iv=setInterval(()=>{
    calm=clear()&&!document.hidden?calm+1:0;if(calm>=6){clearInterval(iv);showHint()}},500)}

export { showHint, hideHint };
