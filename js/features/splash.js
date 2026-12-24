/* Route chooser shown on arrival: Scenic or Express. */
import { S } from '../core/state.js';
import { $ } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { train } from '../map/train.js';
import { setExpress } from '../express/express.js';

/* ======= Splash ======= */
/* Route chooser: shown once per visit (browser session) unless the link already points somewhere (#express, #python…) */
function splash(){const sp=$('splash'),sc=$('spScenic'),ex=$('spExpress');let seen=false;try{seen=!!sessionStorage.getItem('zmRoute');sessionStorage.setItem('zmRoute','1')}catch(e){}
  if(seen)return;$('sptrack').innerHTML=`<svg viewBox="-58 -34 116 50" aria-hidden="true">${train()}</svg>`;$('spTrain').innerHTML=train();sp.classList.remove('out');sp.hidden=false;sc.focus();
  let gone=false;const out=express=>{if(gone)return;gone=true;removeEventListener('keydown',key,true);sp.classList.add('out');setTimeout(()=>sp.hidden=true,450);beep(express?1047:784,.1);
    if(express)setExpress(true);else document.querySelector(`#map .st[data-id="${S.at}"]`)?.focus({preventScroll:true})};   /* Scenic: focus the train's station on the map */
  const key=e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;
    if(k==='Tab'){e.preventDefault();(document.activeElement===sc?ex:sc).focus();return}
    if(k==='Enter'||k===' ')return;e.stopImmediatePropagation();
    if(k==='Escape'||k==='s')out(false);else if(k==='e')out(true)};
  addEventListener('keydown',key,true);sc.onclick=()=>out(false);ex.onclick=()=>out(true)}

export { splash };
