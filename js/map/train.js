/* The train and riding: train sprite, placing and tilting it, route finding and the animated ride between stations. */
import { D, L, S, save } from '../core/state.js';
import { $, RM } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { hud } from '../core/hud.js';
import { pt, ADJ } from './map.js';
import { closeCard, card } from '../features/station-board.js';
import { tourNext } from '../features/tour.js';
import { stamped } from '../features/passport.js';

let moving=false,pending=null,trainDir=1,trainAng=0,trainSx=1;
function train(){
  const bullet='<path d="M-60 -20H18L30 -18L40 -14L50 -8L58 -1L63 5V11H-60Z" fill="#f4f6fb" stroke="#1b1b2f" stroke-width="4" stroke-linejoin="round"/><rect x="-34" y="-27" width="14" height="4" fill="#4a5068"/><rect x="-30" y="-31" width="3" height="5" fill="#4a5068"/><rect x="-52" y="-14" width="72" height="8" fill="var(--win)" stroke="#1b1b2f" stroke-width="2"/><path d="M-34 -14V-6M-16 -14V-6M2 -14V-6" stroke="#f4f6fb" stroke-width="2"/><path d="M28 -14L40 -10L48 -4H28Z" fill="var(--win)" stroke="#1b1b2f" stroke-width="2"/><rect x="-60" y="-1" width="118" height="3" fill="#ffd23f"/><rect x="-60" y="2" width="121" height="5" fill="#2b6fd6"/><rect x="-56" y="11" width="112" height="4" fill="#1b1b2f"/><rect x="56" y="5" width="4" height="3" fill="#ffd23f"/>';
  const std=`<rect x="-50" y="-24" width="100" height="30" fill="#e8ecf2" stroke="#1b1b2f" stroke-width="4"/><rect x="-46" y="-30" width="80" height="6" fill="#9aa4b8" stroke="#1b1b2f" stroke-width="3"/><rect x="-48" y="-2" width="96" height="6" fill="#e04848"/>${[-40,-20,0,20].map(x=>`<rect x="${x}" y="-18" width="14" height="11" fill="var(--win)" stroke="#1b1b2f" stroke-width="2"/>`).join('')}<rect x="38" y="-18" width="8" height="11" fill="#1b1b2f"/><rect x="-38" y="6" width="14" height="8" fill="#1b1b2f"/><rect x="22" y="6" width="14" height="8" fill="#1b1b2f"/><rect x="50" y="-10" width="6" height="6" fill="#ffd23f"/>`;
  return `<g id="tb"><g id="th">${S.egg?bullet:std}</g></g>`}
/* trainAng tilts the train along the track (0 = level) and trainSx is its facing (1 right, -1 left; in between while turning round).
   It turns around the point on the rail, so the wheels stay on the track. */
function place(x,y){const g=$('train');if(!g)return;g.setAttribute('transform',`translate(${x},${y}) rotate(${+trainAng.toFixed(2)}) translate(0,-4)`);$('tb').setAttribute('transform',`scale(${+trainSx.toFixed(3)},1)`)}

/* ======= Riding ======= */
/* Which way (1 right, -1 left) the train faces on a piece; on a vertical piece it already faces where it heads next */
const facing=(path,seg)=>{for(let j=seg;j<path.length-1;j++)if(path[j+1][0]!==path[j][0])return path[j+1][0]>path[j][0]?1:-1;for(let j=seg-1;j>=0;j--)if(path[j+1][0]!==path[j][0])return path[j+1][0]>path[j][0]?1:-1;return trainDir};
/* Tilt (degrees) that lines the train up with a piece of track, for the way it faces */
const tiltOf=([x1,y1],[x2,y2],dir)=>{const a=Math.atan2(y2-y1,x2-x1)*180/Math.PI-(dir<0?180:0);return ((a%360)+540)%360-180};
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
function route(a,b){const prev={[a]:null},q=[a];while(q.length){const c=q.shift();if(c===b)break;(ADJ[c]||[]).forEach(n=>{if(!(n in prev)){prev[n]=c;q.push(n)}})}const p=[];for(let c=b;c;c=prev[c])p.unshift(c);return p}
function go(id){
  if(S.express){pending=null;return}   /* no rides while Express is showing */
  if(moving){pending=id;return}
  if(id===S.at){arrive(id);return}
  const path=route(S.at,id).map(i=>[D.st[i].x,D.st[i].y]);
  closeCard(true);
  if(RM||path.length<2){S.at=id;trainAng=0;trainSx=trainDir;place(...pt(id));arrive(id);return}
  moving=true;beep(523,.06);
  /* The ride follows a profile along the route: speed eases in and out of the stations, the train is level at both ends,
     and tilt and facing blend with an S-curve that starts before each bend and finishes after it. */
  const n=path.length-1,lens=[],cum=[0],dirs=[],tilts=[];
  for(let i=0;i<n;i++){lens.push(Math.hypot(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]));cum.push(cum[i]+lens[i]);dirs.push(facing(path,i))}
  for(let i=0;i<n;i++)tilts.push(tiltOf(path[i],path[i+1],dirs[i]));
  const total=cum[n],ends=Math.min(90,total/2),R=i=>Math.min(60,lens[i-1]/2,lens[i]/2),R0=Math.min(50,lens[0]/2),RN=Math.min(50,lens[n-1]/2),fromDir=trainSx;
  const pose=s=>{let i=0;while(i<n-1&&s>cum[i+1])i++;const ds=s-cum[i],de=cum[i+1]-s;let t=tilts[i],f=dirs[i];
    if(i===0&&ds<R0){const u=smooth(ds/R0);t=t*u;f=fromDir+(f-fromDir)*u}
    else if(i>0&&ds<R(i)){const u=smooth((ds+R(i))/(2*R(i)));t=tilts[i-1]+(t-tilts[i-1])*u;f=dirs[i-1]+(f-dirs[i-1])*u}
    if(i===n-1&&de<RN)t=t*smooth(de/RN);
    else if(i<n-1&&de<R(i+1)){const u=smooth((R(i+1)-de)/(2*R(i+1)));t=t+(tilts[i+1]-t)*u;f=f+(dirs[i+1]-f)*u}
    const k=lens[i]?ds/lens[i]:0;return [path[i][0]+(path[i+1][0]-path[i][0])*k,path[i][1]+(path[i+1][1]-path[i][1])*k,t,f]};
  let s=0,last=performance.now();
  const step=now=>{const dt=Math.min(now-last,50);last=now;
    s+=dt*.5*(.28+.72*smooth(Math.min(s,total-s)/ends));
    if(s>=total-.5){trainAng=0;trainDir=dirs[n-1];trainSx=trainDir;place(...path[n]);moving=false;S.at=id;if(S.express){pending=null;arrive(id,true);return}arrive(id);if(pending&&pending!==id){const m=pending;pending=null;go(m)}else pending=null;return}
    const [x,y,t,f]=pose(s);trainAng=t;trainSx=f;trainDir=f<0?-1:1;place(x,y);requestAnimationFrame(step)};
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

export { train, place, facing, tiltOf, smooth, route, go, arrive, dropRide, nextOf, lineIds };
