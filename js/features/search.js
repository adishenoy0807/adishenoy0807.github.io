/* Journey planner: search stops by name or skill, with tag buttons, and ride to a result. */
import { D } from '../core/state.js';
import { $, esc } from '../core/utils.js';
import { closeM } from '../core/modal.js';
import { go } from '../map/train.js';
import { closeCard } from './station-board.js';
import { stopTour } from './tour.js';

/* ======= Journey planner (search) ======= */
const TAGS=[...new Set(Object.values(D.st).flatMap(t=>t.tags||[]))].sort((a,b)=>a.localeCompare(b));
function openPlanner(){closeCard(true);stopTour();closeM();$('planner').hidden=false;$('q').value='';runQ('');$('q').focus()}
function closePlanner(){if($('planner').hidden)return;$('planner').hidden=true;$('map').classList.remove('search');document.querySelectorAll('#map .hit').forEach(e=>e.classList.remove('hit'))}
function runQ(raw){const q=raw.trim().toLowerCase();
  const ids=q?Object.keys(D.st).filter(id=>{const t=D.st[id];return [t.name,t.title,t.text,...(t.tags||[])].join(' ').toLowerCase().includes(q)}):[];
  $('map').classList.toggle('search',!!q);
  document.querySelectorAll('#map [data-sid]').forEach(e=>e.classList.toggle('hit',ids.includes(e.dataset.sid)));
  $('pltags').innerHTML=q?'':TAGS.map(t=>`<button data-t="${esc(t)}">${esc(t)}</button>`).join('');
  $('plres').innerHTML=!q?'':ids.length?ids.map(id=>{const t=D.st[id];return `<li><button data-r="${id}"><i style="background:${D.lines[t.line][1]}"></i><span><b>${esc(t.name)}</b> · ${esc(t.title)}</span><small>${esc(D.lines[t.line][0])}</small></button></li>`}).join(''):`<li class="note">No stops match “${esc(raw.trim())}”. Try a skill like Python or JavaScript.</li>`}
$('findBtn').onclick=openPlanner;$('plX').onclick=closePlanner;
$('q').addEventListener('input',e=>runQ(e.target.value));
$('q').addEventListener('keydown',e=>{if(e.key==='Enter'){const b=$('plres').querySelector('[data-r]');if(b)b.click()}});
$('pltags').onclick=e=>{const b=e.target.closest('[data-t]');if(b){$('q').value=b.dataset.t;runQ(b.dataset.t);$('q').focus()}};
$('plres').onclick=e=>{const b=e.target.closest('[data-r]');if(b){const id=b.dataset.r;closePlanner();go(id)}};

export { TAGS, openPlanner, closePlanner, runQ };
