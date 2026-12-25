/* Track geometry: turns the lines in data/lines.js into smooth routes with rounded turns. The map draws them and the
   train rides exactly the same points. Nothing here touches the page, so it is safe to use while files are still loading. */
import { D, L } from '../core/state.js';

const TURN=95;   /* how wide a turn is, in map units (shorter when the straight pieces around it are short) */
const pt=v=>typeof v==='string'?[D.st[v].x,D.st[v].y]:v;
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
/* Rounds the corner at b, between a and c, into a short run of points. la and lc: how much of each side the turn may use
   (nearly all of it up to a station, half of it when another turn follows). */
function corner(a,b,c,la,lc){const r=Math.min(TURN,la,lc),to=p=>{const k=r/dist(b,p);return [b[0]+(p[0]-b[0])*k,b[1]+(p[1]-b[1])*k]},p0=to(a),p1=to(c),o=[];
  for(let i=0;i<=12;i++){const t=i/12,u=1-t;o.push([u*u*p0[0]+2*u*t*b[0]+t*t*p1[0],u*u*p0[1]+2*u*t*b[1]+t*t*p1[1]])}return o}

/* TRACKS: one list of points per line. EDGE['a>b']: the points between two neighbouring stations. ADJ: each station's neighbours. */
const EDGE={},ADJ={};
const TRACKS=L.map(l=>{const v=l.pts,out=[];let last=null,from=0;
  v.forEach((p,i)=>{const st=typeof p==='string';
    if(st||i===0||i===v.length-1)out.push(pt(p));else {const room=q=>dist(pt(q),p)*(typeof q==='string'?.85:.5);out.push(...corner(pt(v[i-1]),p,pt(v[i+1]),room(v[i-1]),room(v[i+1])))}
    if(!st)return;
    if(last){const e=out.slice(from);EDGE[last+'>'+p]=e;EDGE[p+'>'+last]=[...e].reverse();(ADJ[last]=ADJ[last]||[]).push(p);(ADJ[p]=ADJ[p]||[]).push(last)}
    last=p;from=out.length-1});
  return out});
const pathD=pts=>'M'+pts.map(p=>p.map(n=>+n.toFixed(1)).join(' ')).join('L');

export { pt, dist, EDGE, ADJ, TRACKS, pathD };
