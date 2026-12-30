/* Passport stamps for visited stops, and the boarding pass. */
import { hasResume } from '../core/links.js';
import { D, S } from '../core/state.js';
import { $, esc } from '../core/utils.js';
import { hud, toast } from '../core/hud.js';
import { openM, closeM } from '../core/modal.js';
import { go } from '../map/train.js';
import { boom } from '../eggs/coins.js';

/* ======= Passport and boarding pass ======= */
const TOT=()=>Object.keys(D.st).length;
function stamped(id){const n=S.visited.length;if(n===TOT()){S.score+=2000;hud();boom();toast('Passport complete! +2000 · your boarding pass is unlocked.')}else toast('Stamp collected: '+D.st[id].name+' · '+n+'/'+TOT())}
function openPassport(){const n=S.visited.length,ids=Object.keys(D.st);
  openM('Your passport',`<p>${n} of ${TOT()} stops stamped. ${n===TOT()?'Every stop visited. Nice riding!':'Visit every station to fill it up.'}</p>
  <div class="stamps">${ids.map((id,i)=>{const t=D.st[id],ok=S.visited.includes(id);return `<button class="stamp${ok?'':' no'}" data-s="${id}" style="--c:${D.lines[t.line][1]};--r:${(i*37)%15-7}deg" aria-label="${ok?'Stamped':'Not visited yet'}: ${esc(t.name)}">${ok?esc(t.name):'?'}<small>${ok?esc(D.lines[t.line][0]):esc(t.name)}</small></button>`}).join('')}</div>
  <div class="cact"><button class="pxbtn express-btn" id="toPass">${n===TOT()?'Open your boarding pass':'Preview the boarding pass'}</button></div>`);
  $('mdlB').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{closeM();go(b.dataset.s)});$('toPass').onclick=openPass}
function openPass(){const sk=Object.values(D.st).filter(t=>t.line==='s').map(t=>t.name).join(' · ');let x=0,bars='';
  [...(D.name+D.role).slice(0,34)].forEach((ch,i)=>{const w=1+ch.charCodeAt(0)%3;bars+=`<rect x="${x}" y="0" width="${w}" height="40" fill="#1b1b2f"/>`;x+=w+1+(i%2)});
  openM('Boarding pass',`<div class="pass"><div class="passh">Zych Metro · boarding pass</div>
  <div class="pf"><div><span>Passenger</span><b>${esc(D.nick||D.name)}</b></div><div><span>Class</span><b>Scenic &amp; Express</b></div><div><span>From</span><b>${esc(D.st.c12.name)}</b></div><div><span>To</span><b>Your team</b></div><div style="grid-column:1/-1"><span>Route</span><b>${esc(sk)}</b></div><div style="grid-column:1/-1"><span>Role</span><b>${esc(D.role)}</b></div></div>
  <div class="pstub"><div><span style="font:600 14px var(--pf);color:#5a5f73">Gate</span><br><b style="font:800 22px var(--rd)">Contact</b></div><svg viewBox="0 0 ${x} 40" width="100%" height="46" preserveAspectRatio="none" aria-hidden="true">${bars}</svg>${hasResume()?`<a class="pxbtn express-btn" href="${D.resume}">Download résumé</a>`:''}</div></div>
  <p class="note">Tip: open Express mode and print the page for a one-page résumé.</p>`)}
$('passBtn').onclick=openPassport;

export { TOT, stamped, openPassport, openPass };
