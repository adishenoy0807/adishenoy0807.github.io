/* Express backdrop: the seasonal snow/petals/leaves/rain/fireflies and holiday lights behind the Express page,
   and their gentle drift with the mouse (mouse only, off for reduced motion). */
import { S } from '../core/state.js';
import { $, RM } from '../core/utils.js';
import { SEASON, LIGHTS, SEASON_COLS } from '../features/seasonal.js';

/* Fill the backdrop once, the first time Express opens */
function fillBackdrop(){
  const fx=$('xfx');if(fx&&!fx.innerHTML){let o='';
    const sc=SEASON_COLS[SEASON];
    if(SEASON==='snow'||SEASON==='petals'||SEASON==='leaves'){const n=SEASON==='snow'?55:36;for(let i=0;i<n;i++){const sz=4+(i*7)%7,du=12+(i*11)%13;o+=`<i class="xsnow" style="left:${(i*137)%100}%;--y:${(i*53)%100}%;--dx:${((i*29)%60)-30}px;width:${sz}px;height:${sz}px;animation-duration:${du}s;animation-delay:-${((i*2.3)%du).toFixed(1)}s${SEASON==='snow'?'':`;background:${sc[i%sc.length]};border-radius:${SEASON==='leaves'?'2px':'50% 0'}`}"></i>`}}
    else if(SEASON==='rain'){for(let i=0;i<60;i++){o+=`<i class="xrain" style="left:${(i*137)%110}%;animation-duration:${(.8+(i%5)*.15).toFixed(2)}s;animation-delay:-${((i*.31)%1.4).toFixed(2)}s"></i>`}}
    else if(SEASON==='fireflies'){for(let i=0;i<22;i++){o+=`<i class="xbokeh xfly" style="left:${(i*61)%96}%;top:${(i*37)%92}%;width:12px;height:12px;background:${sc[0]};--dx:${((i*53)%120)-60}px;--dy:${((i*41)%90)-45}px;animation-delay:-${(i*.7)%3.5}s,-${i%9}s"></i>`}}
    if(LIGHTS){const c=['#ffd23f','#e04848','#2fae5c','#3a7bd5','#f08a24','#7d5cf0'];for(let i=0;i<16;i++){const sz=30+(i*17)%44;o+=`<i class="xbokeh" style="left:${(i*61)%96}%;top:${i<10?(i*7)%16:30+(i*23)%60}%;width:${sz}px;height:${sz}px;background:${c[i%6]};animation-delay:-${(i*.7)%3.5}s"></i>`}}
    fx.innerHTML=o}
}

/* ======= Express: seasonal backdrop drifts with the mouse (mouse only, off for reduced motion) ======= */
if(matchMedia('(pointer: fine)').matches&&!RM){
  const fx=$('xfx');let tx=0,ty=0,cx=0,cy=0,xraf=0;
  const drift=()=>{cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;fx.style.transform=`translate(${(-cx*30).toFixed(1)}px,${(-cy*20).toFixed(1)}px)`;xraf=Math.abs(tx-cx)+Math.abs(ty-cy)>.002?requestAnimationFrame(drift):0};
  addEventListener('pointermove',e=>{if(!S.express||e.pointerType!=='mouse')return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!xraf)xraf=requestAnimationFrame(drift)},{passive:true});
  document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&S.express){tx=ty=0;if(!xraf)xraf=requestAnimationFrame(drift)}});
}

export { fillBackdrop };
