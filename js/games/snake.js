/* Snake: the mini game behind the snake icon, shown in the shared pop-up window. Arrow keys/WASD, the D-pad or swipes.
   High score is kept in localStorage 'zmSnake'. */
import { S } from '../core/state.js';
import { $ } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { hud } from '../core/hud.js';
import { openM, onCloseM } from '../core/modal.js';

/* ======= Snake ======= */
const SN={iv:0,hi:0};try{SN.hi=+localStorage.getItem('zmSnake')||0}catch(e){}
onCloseM(()=>{if(SN.iv){clearInterval(SN.iv);SN.iv=0}}); /* stop Snake when its window closes */
function openSnake(){openM('Snake',`<canvas id="snC" width="320" height="320"></canvas><p class="note" id="snN">Arrow keys or WASD to steer. Eat the coins, don't bite your tail. High score: ${SN.hi}</p>
  <div class="cact" style="justify-content:center"><button class="pxbtn express-btn" id="snGo">Start</button></div>
  <div class="dpad"><span></span><button class="pxbtn" data-d="0,-1" aria-label="Up">▲</button><span></span><button class="pxbtn" data-d="-1,0" aria-label="Left">◀</button><button class="pxbtn" data-d="0,1" aria-label="Down">▼</button><button class="pxbtn" data-d="1,0" aria-label="Right">▶</button></div>`);
  resetSnake();drawSnake('PRESS START');$('snGo').onclick=startSnake;$('snGo').focus();
  $('mdlB').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const [x,y]=b.dataset.d.split(',').map(Number);if(!SN.iv)startSnake();else setDir(x,y)});
  let sx=0,sy=0;$('snC').addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;if(!SN.iv)startSnake()});
  $('snC').addEventListener('pointerup',e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;Math.abs(dx)>Math.abs(dy)?setDir(Math.sign(dx),0):setDir(0,Math.sign(dy))})}
function resetSnake(){Object.assign(SN,{body:[{x:8,y:8},{x:7,y:8},{x:6,y:8}],dir:{x:1,y:0},nd:{x:1,y:0},sc:0,spd:130});placeFood()}
function placeFood(){let f;do{f={x:Math.floor(Math.random()*16),y:Math.floor(Math.random()*16)}}while(SN.body.some(b=>b.x===f.x&&b.y===f.y));SN.food=f}
function setDir(x,y){if(x===-SN.dir.x&&y===-SN.dir.y)return;SN.nd={x,y}}
function startSnake(){clearInterval(SN.iv);resetSnake();$('snGo').textContent='Restart';$('snN').textContent='Arrow keys or WASD to steer. High score: '+SN.hi;SN.iv=setInterval(tickSnake,SN.spd);beep(660,.06)}
function tickSnake(){SN.dir=SN.nd;const h={x:SN.body[0].x+SN.dir.x,y:SN.body[0].y+SN.dir.y};
  if(h.x<0||h.y<0||h.x>15||h.y>15||SN.body.some(b=>b.x===h.x&&b.y===h.y)){overSnake();return}
  SN.body.unshift(h);if(h.x===SN.food.x&&h.y===SN.food.y){SN.sc++;beep(988,.05);placeFood();if(SN.sc%5===0&&SN.spd>70){SN.spd-=12;clearInterval(SN.iv);SN.iv=setInterval(tickSnake,SN.spd)}}else SN.body.pop();drawSnake()}
function overSnake(){clearInterval(SN.iv);SN.iv=0;beep(200,.25);let m='Game over! You ate '+SN.sc+' coin'+(SN.sc===1?'':'s')+'.';if(SN.sc>SN.hi){SN.hi=SN.sc;m+=' New high score!';try{localStorage.setItem('zmSnake',SN.sc)}catch(e){}}
  S.score+=SN.sc*50;hud();$('snN').textContent=m+' +'+SN.sc*50+' points added to your 1UP.';drawSnake('GAME OVER')}
function drawSnake(msg){const c=$('snC');if(!c)return;const x=c.getContext('2d');x.fillStyle='#9bbc0f';x.fillRect(0,0,320,320);x.fillStyle='#8bac0f';for(let i=0;i<16;i++)for(let j=0;j<16;j++)if((i+j)%2)x.fillRect(i*20,j*20,20,20);
  x.fillStyle='#0f380f';x.fillRect(SN.food.x*20+4,SN.food.y*20+4,12,12);x.fillStyle='#f8c838';x.fillRect(SN.food.x*20+6,SN.food.y*20+6,8,8);
  SN.body.forEach((b,i)=>{x.fillStyle=i?'#306230':'#0f380f';x.fillRect(b.x*20+1,b.y*20+1,18,18)});
  const hd=SN.body[0];x.fillStyle='#9bbc0f';x.fillRect(hd.x*20+5+SN.dir.x*4,hd.y*20+5+SN.dir.y*4,4,4);x.fillRect(hd.x*20+11+SN.dir.x*4,hd.y*20+11+SN.dir.y*4,4,4);
  x.fillStyle='#0f380f';x.font='12px "Press Start 2P", monospace';x.textAlign='left';x.fillText('SCORE '+SN.sc,8,16);x.textAlign='right';x.fillText('HI '+SN.hi,312,16);
  if(msg){x.textAlign='center';x.font='16px "Press Start 2P", monospace';x.fillText(msg,160,166)}}
document.addEventListener('keydown',e=>{if(!SN.iv||$('mdl').hidden)return;const k=e.key.length===1?e.key.toLowerCase():e.key;const m={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]}[k];if(!m)return;e.preventDefault();e.stopImmediatePropagation();setDir(...m)},true);

export { openSnake };
