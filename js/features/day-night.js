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
/* Express lamp: a pendant lamp slides down from under the header, below the button, and its cord is pulled. Switching on, the bulb lights and the light
   spreads out from it; switching off, the light pulls back into the bulb and it goes out. Then the lamp goes back up.
   Styles in css/express.css. Clicks while it runs are ignored. */
const LAMP_SVG=`<div class="xlamp-in"><svg viewBox="0 16 80 130" width="120" height="195" aria-hidden="true"><defs><linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98f" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98f" stop-opacity="0"/></linearGradient></defs>
  <path class="cone" d="M22 94L-40 280H120L58 94Z" fill="url(#lampCone)"/><line class="wire" x1="40" y1="0" x2="40" y2="58"/><rect class="cap" x="34" y="55" width="12" height="9" rx="2"/>
  <path class="shade" d="M8 94C10 73 24 63 40 63S70 73 72 94Z"/><line class="rim" x1="8" y1="94" x2="72" y2="94"/><circle class="bulb" cx="40" cy="97" r="7"/><g class="pull"><line x1="62" y1="94" x2="62" y2="122"/><circle cx="62" cy="125" r="3"/></g></svg></div>`;
function lamp(on,from){
  if(lamp.busy)return;lamp.busy=true;
  const h=document.documentElement,r=(from||$('xnight')).getBoundingClientRect(),x=Math.min(innerWidth-48,Math.max(48,r.left+r.width/2));
  const bar=document.querySelector('.xbar'),top=Math.max(0,bar?bar.getBoundingClientRect().bottom:0);   // the header is the ceiling
  const el=document.createElement('div');el.className='xlamp'+(on?' lit':'');el.innerHTML=LAMP_SVG;el.style.left=x+'px';el.style.top=top+'px';document.body.appendChild(el);
  h.style.setProperty('--bx',x+'px');h.style.setProperty('--by',top+(97-16)*1.5+'px');   // bulb centre (svg drawn at 1.5x, top 16 units of wire cropped)
  const wait=ms=>new Promise(res=>setTimeout(res,ms));
  const swap=()=>{setNight(on);el.classList.toggle('lit',!on)};
  (async()=>{
    el.classList.add('down');await wait(560);
    el.classList.add('tug');await wait(170);
    if(document.startViewTransition){
      h.classList.add('vt-lamp',on?'lamp-off':'lamp-on');
      try{await document.startViewTransition(swap).finished}finally{h.classList.remove('vt-lamp','lamp-on','lamp-off')}}
    else swap();
    await wait(on?300:500);
    el.classList.add('up');await wait(450);
  })().catch(()=>{if(S.night!==on)setNight(on)}).finally(()=>{el.remove();lamp.busy=false})}
$('nightBtn').onclick=()=>toNight(!S.night);

export { setNight, toNight };
