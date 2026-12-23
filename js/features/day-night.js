/* Day and night: switching the theme, with the sunset/sunrise (map) and lamp on/off (Express) transitions. */
import { S, save } from '../core/state.js';
import { $, RM } from '../core/utils.js';
import { ICON } from '../core/icons.js';

/* ======= Day and night ======= */
function setNight(on){S.night=on;document.documentElement.classList.toggle('night',on);const b=$('nightBtn');b.innerHTML=on?ICON.sun:ICON.moon;b.setAttribute('aria-label',on?'Switch to day':'Switch to night');b.setAttribute('aria-pressed',on);const xb=$('xnight');if(xb)xb.textContent=on?'Light mode':'Dark mode';save()}
/* ======= Smooth day/night =======
   toNight(): sunset/sunrise on the map (css/base.css + css/scenic.css), or a lamp switching on/off in Express (css/express.css).
   Reduced motion switches instantly. */
function toNight(on,from){
  if(RM){setNight(on);return}
  const h=document.documentElement;
  if(S.express){lamp(on,from);return}
  h.classList.remove('dn-anim');void h.offsetWidth;h.classList.add('dn-anim');setNight(on);
  clearTimeout(toNight.t);toNight.t=setTimeout(()=>h.classList.remove('dn-anim'),1700)}
/* Express lamp: switching on flickers the light up; switching off dims, flickers and goes dark (the theme swaps while the page is
   almost black), then eyes adjust to the dark. A warm glow comes from the button. */
function lamp(on,from){
  const h=document.documentElement;
  if(lamp.swap){clearTimeout(lamp.swap);lamp.swap=0;on=false}   // clicked again while going dark: the theme hasn't swapped yet, so switch the light back on
  clearTimeout(lamp.t);h.classList.remove('lamp-on','lamp-off');lamp.glow?.remove();
  const r=(from||$('xnight')).getBoundingClientRect(),g=document.createElement('div');
  g.className='lampglow';g.style.setProperty('--lx',r.left+r.width/2+'px');g.style.setProperty('--ly',r.top+r.height/2+'px');
  document.body.appendChild(g);lamp.glow=g;void h.offsetWidth;
  if(on){h.classList.add('lamp-off');lamp.swap=setTimeout(()=>{lamp.swap=0;setNight(true)},380)}
  else{setNight(false);h.classList.add('lamp-on')}
  lamp.t=setTimeout(()=>{h.classList.remove('lamp-on','lamp-off');g.remove()},1300)}
$('nightBtn').onclick=()=>toNight(!S.night);

export { setNight, toNight };
