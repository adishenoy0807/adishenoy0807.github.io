/* Seasons: picks the effect for the month and draws it on the map, the ground and the departures board. */
import { D } from '../core/state.js';
import { $, RM } from '../core/utils.js';
import { spr } from '../core/sprites.js';

/* ======= Seasonal touches ======= */
/* Season comes from the month (D.seasons), or D.season to force one, or ?season=rain in the address bar to preview */
const MONTH=new Date().getMonth(),SEASON_Q=(()=>{try{return new URLSearchParams(location.search).get('season')}catch(e){return null}})();
const SEASON=SEASON_Q??D.season??(D.seasons||[])[MONTH]??'';
const LIGHTS=SEASON==='lights'||(SEASON_Q==null&&D.season==null&&(D.lightsMonths||[]).includes(MONTH+1));
if(SEASON)document.documentElement.classList.add('s-'+SEASON); /* seasonal grass/ground colours live in CSS (html.s-snow etc.) */
/* Seasonal trees (palette swaps of the tree sprite) and ground props: [sprite, x, y, scale] */
const TREE_PAL={snow:{G:'#2f7d44',L:'#f4f8ff'},petals:{G:'#ff9cc6',L:'#ffd6e6'},fireflies:{G:'#2f9a3a',L:'#7fd65a'},rain:{G:'#2c8a46',L:'#5fbf6f'},leaves:{G:'#e07a2a',L:'#f2b33d'}};
const DECOR={snow:[['snowpile',380,793,6],['snowman',1010,765,6],['snowpile',1230,793,6]],
  petals:[['tulips',380,784,5],['tulips',1010,784,5],['tulips',1090,784,5]],
  fireflies:[['tulips',380,784,5],['sunflower',1010,775,5],['sunflower',1060,770,5]],
  rain:[['puddle',380,806,6],['mushroom',1010,784,5],['mushroom',1046,788,4],['puddle',1230,806,6]],
  leaves:[['leafpile',380,790,6],['pumpkin',1010,784,5],['leafpile',1230,790,6]]};
function groundDecor(){let o=(DECOR[SEASON]||[]).map(([n,x,y,s])=>spr(n,x,y,s)).join('');
  if(LIGHTS)o+=[300,560,960,1140,1300].map(x=>`<g class="flick">${spr('diya',x,786,5)}</g>`).join('');
  return o?`<g aria-hidden="true" pointer-events="none">${o}</g>`:''}
const SEASON_COLS={snow:['#ffffff'],petals:['#ffb7d5','#ff8fbf','#ffd6e6'],leaves:['#e8742a','#d94a2b','#c8932f','#b5651d'],rain:['#9fc6ff'],fireflies:['#fff27a']};
function season(){const m=SEASON,c=SEASON_COLS[m],ry=i=>RM?(i*137)%780:0,rx=i=>(i*1063)%3000-700;let o='';
  if(m==='snow'){for(let i=0;i<54;i++){const x=rx(i),sz=i%3?3:5,du=10+(i*7)%9;o+=`<rect class="flake" x="${x}" y="${ry(i)}" width="${sz}" height="${sz}" fill="#fff" opacity=".5" style="animation-duration:${du}s;animation-delay:-${(i*1.3)%du}s"/>`}}
  else if(m==='petals'||m==='leaves'){for(let i=0;i<44;i++){const x=rx(i),lf=m==='leaves',du=12+(i*7)%10;o+=`<rect class="tumble" x="${x}" y="${ry(i)}" width="${lf?(i%2?7:6):5}" height="${lf?5:4}" fill="${c[i%c.length]}" style="--dx:${((i*53)%160)-80}px;--rot:${(i%2?1:-1)*(360+(i*97)%360)}deg;animation-duration:${du}s;animation-delay:-${((i*1.7)%du).toFixed(1)}s"/>`}}
  else if(m==='rain'&&!RM){for(let i=0;i<120;i++){const du=.7+((i*13)%6)/10;o+=`<rect class="drop" x="${(i*197)%3000-700}" y="0" width="2" height="16" fill="${c[0]}" opacity=".45" style="animation-duration:${du.toFixed(1)}s;animation-delay:-${((i*.37)%du).toFixed(2)}s"/>`}}
  else if(m==='fireflies'){for(let i=0;i<34;i++){const x=rx(i),y=220+(i*137)%540;o+=`<g class="ffly" style="--dx:${((i*61)%120)-60}px;--dy:${((i*43)%80)-40}px;animation-duration:${5+(i%5)}s,${(1.4+(i%4)*.4).toFixed(1)}s;animation-delay:-${i%5}s,-${((i*.3)%2).toFixed(1)}s"><rect x="${x-5}" y="${y-5}" width="15" height="15" fill="${c[0]}" opacity=".3"/><rect x="${x}" y="${y}" width="5" height="5" fill="${c[0]}"/></g>`}}
  if(LIGHTS){const c=['#ffd23f','#e04848','#2fae5c','#3a7bd5','#f08a24'];let d='M-700 4';for(let x=-700;x<2300;x+=600)d+=` Q${x+300} 40 ${x+600} 4`;o+=`<path d="${d}" stroke="#1b1b2f" stroke-width="3" fill="none"/>`;
    for(let i=0;i<50;i++){const x=-670+i*60,y=4+18*Math.sin(Math.PI*(((x+700)%600)/600));o+=`<rect class="bulb" x="${x-5}" y="${y}" width="10" height="12" fill="${c[i%5]}" stroke="#1b1b2f" stroke-width="2" style="animation-delay:${(i%3)*.4}s"/>`}}
  return o?`<g id="pSnow" pointer-events="none" aria-hidden="true">${o}</g>`:''}

/* Departures seasonal effect: particles fall (or fly) behind the board on a canvas, collect along its top edge, and react to the cursor.
   snow: piles up, cursor brushes it off · petals/leaves: tumble, pile up, cursor kicks them · rain: streaks, puddle + splashes, cursor is an umbrella · fireflies: wander and glow, scatter from the cursor */
const DFX={
  snow:{per:11,fall:[.6,1.5],sway:.4,push:1.8,land:.45,max:12,start:6,cols:['rgba(255,255,255,.8)'],pile:'#eef4ff',shade:'#c9d6f0',size:[4,4,6]},
  petals:{per:16,fall:[.4,.9],sway:.9,push:2.2,land:.35,max:8,start:2,cols:SEASON_COLS.petals,shade:'#d97aa0',size:[4,5],spin:1},
  leaves:{per:18,fall:[.5,1.1],sway:1.1,push:2.8,land:.4,max:10,start:3,cols:SEASON_COLS.leaves,shade:'#7a3a14',size:[5,6,7],spin:1},
  rain:{per:5,fall:[7,10],wind:-1.2,sway:0,push:3.2,land:.6,max:4,start:0,cols:['rgba(160,200,255,.6)'],pile:'rgba(120,170,255,.5)',shade:'rgba(210,230,255,.9)',size:[2],rain:1},
  fireflies:{per:40,push:3,cols:SEASON_COLS.fireflies,size:[3],fly:1}
};
function depFx(fx,type){const C=DFX[type],dep=$('dep'),board=$('board'),cv=document.createElement('canvas'),x=cv.getContext&&cv.getContext('2d');if(!C||!x||!window.ResizeObserver)return false;
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%';fx.appendChild(cv);
  const PX=4,R=C.rain?60:C.fly?90:70,F=[],m={x:-999,y:-999,vx:0,vy:0},pick=a=>a[Math.floor(Math.random()*a.length)],rnd=(a,b)=>a+Math.random()*(b-a);
  let W=0,H=0,bx=0,by=0,cols=[],cc=[],run=0,vis=false,last=0,base=0;
  const make=(top,o)=>Object.assign({x:Math.random()*W,y:C.fly?rnd(40,Math.max(60,H-30)):top?-10:Math.random()*H,vx:C.wind||0,vy:C.fall?rnd(...C.fall):0,s:pick(C.size),w:Math.random()*6.28,
    f:C.fall?rnd(...C.fall):0,z:Math.random()<(C.land||0),c:pick(C.cols),a:Math.random()*6.28,va:C.spin?rnd(-.08,.08):0},o);
  const size=()=>{const r=dep.getBoundingClientRect(),b=board.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);x.setTransform(d,0,0,d,0,0);
    bx=b.left-r.left;by=b.top-r.top;const n=Math.ceil(b.width/PX),oh=cols,oc=cc;cols=Array.from({length:n},(_,i)=>oh[i]??C.start??0);cc=Array.from({length:n},(_,i)=>oc[i]??pick(C.cols));
    base=Math.min(C.rain?230:110,Math.round(W/C.per));while(F.length<base)F.push(make(false))};
  const settle=c=>{for(const j of [c-1,c+1]){if(j<0||j>=cols.length)continue;const df=cols[c]-cols[j];if(df>PX){const mv=(df-PX)/2;cols[c]-=mv;cols[j]+=mv}}cols[c]=Math.min(cols[c],C.max)};
  const respawn=(p,i)=>{if(p.tmp||F.length>base)F.splice(i,1);else Object.assign(p,make(true))};
  const step=k=>{
    if(!C.fly&&Math.hypot(m.vx,m.vy)>1.5)for(let i=0;i<cols.length;i++){const cx=bx+i*PX+PX/2,top=by-cols[i];if(cols[i]<=0||Math.abs(cx-m.x)>22||Math.abs(m.y-top)>22)continue;
      cols[i]-=Math.min(cols[i],C.rain?1:PX/2);if(F.length<260&&Math.random()<.7)F.push(make(false,{x:cx,y:top-3,vx:m.vx*.5+rnd(-1,1),vy:rnd(-4,-1.5)+m.vy*.3,s:C.rain?2:pick(C.size),c:cc[i],
        z:!C.rain,tmp:1,f:C.rain?6:rnd(.6,1.2),life:C.rain?40:0,va:C.spin?rnd(-.2,.2):0}))}
    for(let i=F.length-1;i>=0;i--){const p=F[i],dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);
      if(d<R&&d>0){const f=1-d/R;p.vx+=(dx/d*C.push+m.vx*.25)*f*k;p.vy+=(dy/d*C.push+m.vy*.25)*f*k}
      p.w+=.03*k;p.a+=p.va*k;
      if(C.fly){p.vx+=(Math.cos(p.w*1.3+p.a)*.45-p.vx)*.03*k;p.vy+=(Math.sin(p.w+p.a)*.3-p.vy)*.03*k;p.x+=p.vx*k;p.y+=p.vy*k;
        if(p.x<-10)p.x=W+10;else if(p.x>W+10)p.x=-10;if(p.y<20)p.vy+=.08*k;else if(p.y>H-20)p.vy-=.08*k;continue}
      p.vx+=((C.wind||0)+Math.sin(p.w)*C.sway-p.vx)*.04*k;p.vy+=(p.f-p.vy)*(C.rain?.1:.04)*k;const py=p.y;p.x+=p.vx*k;p.y+=p.vy*k;
      if(p.life&&(p.life-=k)<=0){respawn(p,i);continue}
      if(p.z&&p.vy>0&&p.x>=bx&&p.x<bx+cols.length*PX){const c=Math.floor((p.x-bx)/PX),surf=by-cols[c];if(py<=surf&&p.y>=surf){
        if(C.rain){cols[c]=Math.min(C.max,cols[c]+.12);for(let j=0;j<2;j++)if(F.length<260)F.push(make(false,{x:p.x,y:surf-2,vx:rnd(-1.5,1.5),vy:rnd(-2.5,-1),s:2,z:false,tmp:1,f:6,life:18}))}
        else{if(cols[c]<C.max)cols[c]+=p.s*.35;cc[c]=p.c;settle(c)}
        respawn(p,i);continue}}
      if(p.y>H+20||p.x<-30||p.x>W+30)respawn(p,i)}
    m.vx*=.85;m.vy*=.85};
  const draw=()=>{x.clearRect(0,0,W,H);
    for(const p of F){const px=Math.round(p.x),py=Math.round(p.y);x.fillStyle=p.c;
      if(C.rain&&!p.tmp){x.strokeStyle=p.c;x.lineWidth=2;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*1.8,p.y-p.vy*1.8);x.stroke()}
      else if(C.fly){const b=.35+.65*Math.abs(Math.sin(p.w*2+p.a));x.globalAlpha=b*.3;x.fillRect(px-5,py-5,14,14);x.globalAlpha=b;x.fillRect(px,py,4,4);x.globalAlpha=1}
      else if(C.spin){x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillRect(-p.s/2,-p.s/3,p.s,Math.max(2,Math.round(p.s*.6)));x.restore()}
      else x.fillRect(px,py,p.s,p.s)}
    const b0=Math.round(by);for(let i=0;i<cols.length;i++){const h=C.rain?Math.round(cols[i]):Math.round(cols[i]/2)*2;if(h<=0)continue;const cx=Math.round(bx)+i*PX;
      x.fillStyle=C.pile||cc[i];x.fillRect(cx,b0-h,PX,h);x.fillStyle=C.shade;x.fillRect(cx,C.rain?b0-h:b0-2,PX,C.rain?1:2)}};
  const loop=now=>{const k=Math.min(3,(now-last)/16.67)||1;last=now;step(k);draw();run=vis&&!document.hidden?requestAnimationFrame(loop):0};
  const start=()=>{if(!run&&vis&&!document.hidden){last=performance.now();run=requestAnimationFrame(loop)}};
  new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis){size();start()}}).observe(dep);
  new ResizeObserver(size).observe(dep);document.addEventListener('visibilitychange',start);
  const clamp=v=>Math.max(-25,Math.min(25,v)),away=()=>{m.x=m.y=-999;m.vx=m.vy=0};
  dep.addEventListener('pointermove',e=>{const r=dep.getBoundingClientRect(),nx=e.clientX-r.left,ny=e.clientY-r.top;if(m.x>-900){m.vx=clamp(nx-m.x);m.vy=clamp(ny-m.y)}m.x=nx;m.y=ny},{passive:true});
  dep.addEventListener('pointerleave',away);dep.addEventListener('pointercancel',away);
  return true}

function depSeason(){const fx=$('depfx'),c=SEASON_COLS[SEASON];let o='';
  if(DFX[SEASON]&&!(!RM&&depFx(fx,SEASON))&&SEASON!=='rain'){for(let i=0;i<70;i++){const sz=i%3?4:6,du=6+(i*7)%8;o+=`<i class="dflake" style="left:${(i*137)%100}%;--y:${(i*53)%100}%;width:${sz}px;height:${sz}px;background:${c[i%c.length]};animation-duration:${du}s;animation-delay:-${((i*1.7)%du).toFixed(1)}s"></i>`}if(SEASON==='snow')$('dep').classList.add('snowy')}
  if(LIGHTS){const c=['#ffd23f','#e04848','#2fae5c','#3a7bd5','#f08a24'];o+=`<div class="dlights">${Array.from({length:26},(_,i)=>`<i style="background:${c[i%5]};animation-delay:${(i%3)*.4}s"></i>`).join('')}</div>`}
  fx.insertAdjacentHTML('beforeend',o)}
depSeason();

export { MONTH, SEASON_Q, SEASON, LIGHTS, TREE_PAL, DECOR, groundDecor, SEASON_COLS, season, DFX, depFx, depSeason };
