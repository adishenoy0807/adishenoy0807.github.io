/* Departures board (activity) with its split-flap effect and live clock, and the passenger reviews. */
import { D } from '../core/state.js';
import { $, RM, esc } from '../core/utils.js';
import { beep } from '../core/sound.js';

/* ======= Departures board and reviews ======= */
$('board').innerHTML=`<div class="brow h" role="row"><span role="columnheader">Destination</span><span role="columnheader">Details</span><span role="columnheader">Status</span></div>`+D.activity.map(([a,b,c])=>`<div class="brow" role="row"><span class="cell" role="cell" data-t="${esc(a)}"></span><span class="cell v" role="cell" data-t="${esc(b)}"></span><span class="cell s" role="cell" data-t="${esc(c)}"></span></div>`).join('');
function flap(el){const t=el.dataset.t,A='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';if(RM){el.textContent=t;return}let f=0;const n=Math.min(t.length,18)+6;
  const iv=setInterval(()=>{f++;const done=Math.floor(f/n*t.length);el.textContent=t.slice(0,done)+[...t.slice(done)].map(ch=>ch===' '?' ':A[Math.floor(Math.random()*A.length)]).join('');if(f>=n){clearInterval(iv);el.textContent=t}},50)}
document.querySelectorAll('#board .cell').forEach(c=>c.textContent=c.dataset.t);
$('depnote').textContent=D.activityNote||'';
const bo=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){bo.disconnect();document.querySelectorAll('#board .cell').forEach((c,i)=>setTimeout(()=>flap(c),i*70));beep(500,.05)}},{threshold:.3});bo.observe($('board'));
const tick=()=>{const d=new Date();$('clock').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};tick();setInterval(tick,15000);
if(D.reviews.length)$('revs').innerHTML=`<h2 style="margin-top:28px">Passenger reviews</h2><div class="revs">${D.reviews.map(([q,n,w])=>`<figure class="rev"><p>“${esc(q)}”</p><footer>${esc(n)} · ${esc(w)}</footer></figure>`).join('')}</div>`;

export { flap };
