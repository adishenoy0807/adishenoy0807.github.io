/* Day and night: switching the theme, with the sunset/sunrise and circle-reveal transitions. */
import { S, save } from '../core/state.js';
import { $, RM } from '../core/utils.js';
import { ICON } from '../core/icons.js';

/* ======= Day and night ======= */
function setNight(on){S.night=on;document.documentElement.classList.toggle('night',on);const b=$('nightBtn');b.innerHTML=on?ICON.sun:ICON.moon;b.setAttribute('aria-label',on?'Switch to day':'Switch to night');b.setAttribute('aria-pressed',on);const xb=$('xnight');if(xb)xb.textContent=on?'Light mode':'Dark mode';save()}
/* ======= Smooth day/night =======
   toNight(): sunset/sunrise on the map (css/base.css + css/scenic.css), or a circle reveal from the button in Express (css/express.css).
   Reduced motion switches instantly. */
function toNight(on,from){
  if(RM){setNight(on);return}
  const h=document.documentElement;
  if(S.express&&document.startViewTransition){
    const r=(from||$('xnight')).getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    h.classList.add('vt-circle');const vt=document.startViewTransition(()=>setNight(on));
    vt.ready.then(()=>h.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:700,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
    vt.finished.finally(()=>h.classList.remove('vt-circle'));return}
  h.classList.remove('dn-anim');void h.offsetWidth;h.classList.add('dn-anim');setNight(on);
  clearTimeout(toNight.t);toNight.t=setTimeout(()=>h.classList.remove('dn-anim'),1700)}
$('nightBtn').onclick=()=>toNight(!S.night);

export { setNight, toNight };
