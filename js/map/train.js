/* The train and riding: train sprite, placing and tilting it, route finding and the animated ride between stations. */
import { D, L, S, save } from '../core/state.js';
import { $, RM } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { hud } from '../core/hud.js';
import { pt, dist, ADJ, EDGE } from './geometry.js';
import { closeCard, card } from '../features/station-board.js';
import { tourNext } from '../features/tour.js';
import { stamped } from '../features/passport.js';

let moving=false,pending=null,trainDir=1,trainAng=0,trainSx=1,trainSy=1;
function train(){
  const bullet='<path d="M-60 -20H18L30 -18L40 -14L50 -8L58 -1L63 5V11H-60Z" fill="#f4f6fb" stroke="#1b1b2f" stroke-width="4" stroke-linejoin="round"/><rect x="-34" y="-27" width="14" height="4" fill="#4a5068"/><rect x="-30" y="-31" width="3" height="5" fill="#4a5068"/><rect x="-52" y="-14" width="72" height="8" fill="var(--win)" stroke="#1b1b2f" stroke-width="2"/><path d="M-34 -14V-6M-16 -14V-6M2 -14V-6" stroke="#f4f6fb" stroke-width="2"/><path d="M28 -14L40 -10L48 -4H28Z" fill="var(--win)" stroke="#1b1b2f" stroke-width="2"/><rect x="-60" y="-1" width="118" height="3" fill="#ffd23f"/><rect x="-60" y="2" width="121" height="5" fill="#2b6fd6"/><rect x="-56" y="11" width="112" height="4" fill="#1b1b2f"/><rect x="56" y="5" width="4" height="3" fill="#ffd23f"/>';
  const std=`<rect x="-50" y="-24" width="100" height="30" fill="#e8ecf2" stroke="#1b1b2f" stroke-width="4"/><rect x="-46" y="-30" width="80" height="6" fill="#9aa4b8" stroke="#1b1b2f" stroke-width="3"/><rect x="-48" y="-2" width="96" height="6" fill="#e04848"/>${[-40,-20,0,20].map(x=>`<rect x="${x}" y="-18" width="14" height="11" fill="var(--win)" stroke="#1b1b2f" stroke-width="2"/>`).join('')}<rect x="38" y="-18" width="8" height="11" fill="#1b1b2f"/><rect x="-38" y="6" width="14" height="8" fill="#1b1b2f"/><rect x="22" y="6" width="14" height="8" fill="#1b1b2f"/><rect x="50" y="-10" width="6" height="6" fill="#ffd23f"/>`;
  return `<g id="tb"><g id="th">${S.egg?bullet:std}</g></g>`}
/* trainAng tilts the train along the track (0 = level), trainSx is its facing (1 right, -1 left; in between while turning round)
   and trainSy dips to 0 as it swaps sides on a U-turn. It turns around the point on the rail, so the wheels stay on the track. */
function place(x,y){const g=$('train');if(!g)return;g.setAttribute('transform',`translate(${x},${y}) rotate(${+trainAng.toFixed(2)}) translate(0,-4)`);$('tb').setAttribute('transform',`scale(${+(trainSx*SIZE).toFixed(3)},${+(trainSy*SIZE).toFixed(3)})`)}
const SIZE=1.2;
/* On small screens the map scrolls sideways: keep the train in the middle of it */
function follow(now){const w=document.querySelector('.mapscroll'),m=$('map');if(!w||w.scrollWidth<=w.clientWidth+1)return;
  const x=+($('train').getAttribute('transform').match(/translate\(([-\d.]+)/)||[])[1]*m.clientWidth/1600-w.clientWidth/2;w.scrollLeft=now?x:w.scrollLeft+(x-w.scrollLeft)*.2}

/* ======= Riding ======= */
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
function route(a,b){const prev={[a]:null},q=[a];while(q.length){const c=q.shift();if(c===b)break;(ADJ[c]||[]).forEach(n=>{if(!(n in prev)){prev[n]=c;q.push(n)}})}const p=[];for(let c=b;c;c=prev[c])p.unshift(c);return p}
function go(id){
  if(S.express){pending=null;return}   /* no rides while Express is showing */
  if(moving){pending=id;return}
  if(id===S.at){arrive(id);return}
  const stops=route(S.at,id);
  closeCard(true);
  if(RM||stops.length<2){S.at=id;trainAng=0;trainSx=trainDir;place(...pt(id));follow(true);arrive(id);return}
  moving=true;beep(523,.06);
  /* The ride follows the drawn track, turns included. Speed eases in and out of the stations and the train is level at both ends.
     In between it points along the track, measured a little behind and ahead so it leans smoothly through every turn. */
  const P=[pt(stops[0])];for(let i=1;i<stops.length;i++)P.push(...EDGE[stops[i-1]+'>'+stops[i]].slice(1));
  const cum=[0];for(let i=1;i<P.length;i++)cum.push(cum[i-1]+dist(P[i-1],P[i]));
  const total=cum[cum.length-1],ends=Math.min(90,total/2),lvl=Math.min(55,total/2),fromDir=trainSx;
  const at=s=>{s=Math.max(0,Math.min(total,s));let i=1;while(i<P.length-1&&s>cum[i])i++;const k=(s-cum[i-1])/(cum[i]-cum[i-1]||1);return [P[i-1][0]+(P[i][0]-P[i-1][0])*k,P[i-1][1]+(P[i][1]-P[i-1][1])*k]};
  /* Facing: right or left wherever the track goes sideways. On an upright piece between the two (a U-turn) it swaps half way up. */
  const flips=[];let dir0=0,seen=0;
  for(let i=1;i<P.length;i++){const dx=P[i][0]-P[i-1][0];if(Math.abs(dx)<.3*(cum[i]-cum[i-1]))continue;const d=dx>0?1:-1,prev=flips.length?flips[flips.length-1][1]:dir0;
    if(!dir0)dir0=d;else if(d!==prev)flips.push([(seen+cum[i-1])/2,d]);seen=cum[i]}
  if(!dir0)dir0=trainDir;
  const endDir=flips.length?flips[flips.length-1][1]:dir0;
  const pose=s=>{const a=at(s-34),b=at(s+34),p=at(s);let d=dir0,sy=1;
    for(const [c,nd] of flips){if(s>=c)d=nd;sy=Math.min(sy,smooth(Math.abs(s-c)/45))}
    let t=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI-(d<0?180:0),f=d;t=((t%360)+540)%360-180;
    if(s<lvl){const u=smooth(s/lvl);t*=u;f=fromDir+(d-fromDir)*u}
    if(total-s<lvl)t*=smooth((total-s)/lvl);
    return [p[0],p[1],t,f,Math.max(.08,sy)]};
  let s=0,last=performance.now();
  const step=now=>{const dt=Math.min(now-last,50);last=now;
    s+=dt*.6*(.28+.72*smooth(Math.min(s,total-s)/ends));
    if(s>=total-.5){trainAng=0;trainDir=endDir;trainSx=trainDir;trainSy=1;place(...pt(id));moving=false;S.at=id;if(S.express){pending=null;arrive(id,true);return}arrive(id);if(pending&&pending!==id){const m=pending;pending=null;go(m)}else pending=null;return}
    const [x,y,t,f,sy]=pose(s);trainAng=t;trainSx=f;trainSy=sy;trainDir=f<0?-1:1;place(x,y);follow();requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
/* quiet: the visitor switched to Express mid-ride, so record the stop without a toast, sound or station card */
function arrive(id,quiet){
  if(!S.visited.includes(id)){S.visited.push(id);S.score+=100;document.querySelector(`.st[data-id="${id}"]`)?.classList.add('seen');if(!quiet)stamped(id)}
  if(quiet){hud();save();return}
  beep(784,.08);setTimeout(()=>beep(1047,.12),90);hud();card(id);save();tourNext(id);
}
function dropRide(){pending=null}
function nextOf(id){const l=L.find(l=>l.k===D.st[id].line),ids=l.pts.filter(v=>typeof v==='string');return ids[(ids.indexOf(id)+1)%ids.length]}
function lineIds(k){const o=[];L.filter(l=>l.k===k||(k==='p'&&l.k==='u')).forEach(l=>l.pts.forEach(v=>{if(typeof v==='string'&&!o.includes(v))o.push(v)}));return o}

export { train, place, follow, smooth, route, go, arrive, dropRide, nextOf, lineIds };
