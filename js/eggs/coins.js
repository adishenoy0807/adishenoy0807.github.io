/* Easter egg: collect all the coins on the map for a bullet train and fireworks, then fresh rounds of coins.
   boom() (the fireworks) is also used by the passport and the Konami code. */
import { S } from '../core/state.js';
import { $ } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { hud, toast } from '../core/hud.js';
import { COINS } from '../map/map.js';
import { pt } from '../map/geometry.js';
import { train, place } from '../map/train.js';

/* ======= Easter egg: all coins ======= */
const CT={};let roundT=0;
function restoreCoin(i){S.got=S.got.filter(x=>x!==i);const el=document.querySelector(`.coin[data-c="${i}"]`);if(!el)return;el.classList.remove('got');el.classList.add('back');el.setAttribute('tabindex','0');setTimeout(()=>el.classList.remove('back'),600)}
function respawnCoin(i,ms){clearTimeout(CT[i]);CT[i]=setTimeout(()=>{if(S.got.length<COINS.length&&S.got.includes(i)){restoreCoin(i);beep(1568,.05)}},ms)}
function newRound(){Object.keys(CT).forEach(k=>clearTimeout(CT[k]));S.round=(S.round||1)+1;[...S.got].forEach(restoreCoin);S.got=[];beep(784,.08);setTimeout(()=>beep(1175,.12),100);toast('Round '+S.round+'! Fresh coins have arrived on the line.')}
function celebrate(){
  const first=!S.egg;if(first){S.egg=true;S.score+=1000}else S.score+=500;
  const tr=$('train');tr.classList.add('gold');tr.innerHTML=train();place(...pt(S.at));
  hud();toast(first?'All '+COINS.length+' coins! +1000 · your train is now a bullet train. New coins arrive soon.':'Round '+(S.round||1)+' cleared! +500 · more coins on the way.');boom();
  clearTimeout(roundT);roundT=setTimeout(newRound,8000)}
function boom(){
  const cols=['#ffd23f','#e04848','#3a7bd5','#2fae5c','#f08a24','#ffffff','#8a5cd8'];
  [[400,170,0],[830,120,250],[1200,210,500],[620,280,750],[1390,130,1000],[270,300,1250]].forEach(([x,y,dl])=>setTimeout(()=>{
    let h='<g class="fx">';for(let i=0;i<14;i++){const a=i/14*Math.PI*2,r=60+(i%3)*18;h+=`<rect class="fw" x="${x-4}" y="${y-4}" width="8" height="8" fill="${cols[(i+dl/250)%cols.length]}" style="--dx:${(Math.cos(a)*r).toFixed(0)}px;--dy:${(Math.sin(a)*r).toFixed(0)}px"/>`}
    h+='</g>';$('map').insertAdjacentHTML('beforeend',h);const g=$('map').lastElementChild;beep(400+dl/2,.12);setTimeout(()=>g.remove(),1200)},dl));
}
/* A coin was clicked: score it; all of them → celebrate, otherwise it comes back after 40s */
function collectCoin(cn){const i=+cn.dataset.c;if(S.got.includes(i))return;S.got.push(i);S.coins++;S.score+=200;cn.classList.add('got');cn.setAttribute('tabindex','-1');beep(988,.07);setTimeout(()=>beep(1319,.2),80);hud();if(S.got.length>=COINS.length)celebrate();else respawnCoin(i,40000)}
/* On load: collected coins come back one by one, or a new round starts if all were taken */
function resumeCoins(){if(S.got.length>=COINS.length)roundT=setTimeout(newRound,8000);else S.got.forEach((i,n)=>respawnCoin(i,15000+n*700));}

export { collectCoin, resumeCoins, boom };
