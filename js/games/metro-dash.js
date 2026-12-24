/* Metro Dash: the arcade game behind the arcade cabinet on the map (Space, ↑ or tap to jump over cones and grab coins).
   High score is kept in localStorage 'zmArcade'. */
import { S } from '../core/state.js';
import { $, trapTab } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { hud } from '../core/hud.js';

/* ======= Arcade: Metro Dash ======= */
const G={on:false,raf:0,hi:0};
try{G.hi=+localStorage.getItem('zmArcade')||0}catch(e){}
function resetGame(){Object.assign(G,{y:0,vy:0,obs:[],t:0,sc:0,spd:4,next:50})}
function openGame(){G.prev=document.activeElement;$('arc').hidden=false;resetGame();G.on=false;$('arcGo').textContent='Start';drawGame('PRESS START');$('arcGo').focus();beep(660,.08)}
function closeGame(){if($('arc').hidden)return;G.on=false;cancelAnimationFrame(G.raf);$('arc').hidden=true;G.prev?.focus?.()}
function startGame(){resetGame();G.on=true;$('arcGo').textContent='Restart';$('arcN').textContent='Space, ↑ or tap to jump. High score: '+G.hi;let last=performance.now();cancelAnimationFrame(G.raf);
  const loop=now=>{if(!G.on)return;const k=Math.min(3,(now-last)/16.67);last=now;stepGame(k);if(G.on){drawGame();G.raf=requestAnimationFrame(loop)}};G.raf=requestAnimationFrame(loop)}
/* After a crash, ignore start/jump input for 700ms so the final score stays readable */
const cooling=()=>performance.now()-(G.overAt||0)<700;
function jump(){if(!G.on){if(!cooling())startGame();return}if(G.y===0){G.vy=10.5;beep(660,.05)}}
function stepGame(k){G.vy-=.55*k;G.y=Math.max(0,G.y+G.vy*k);if(G.y===0&&G.vy<0)G.vy=0;G.t+=k;G.spd=4+G.t/700;G.next-=k;
  if(G.next<=0){const r=Math.random();if(r<.3)G.obs.push({x:480,c:1,y:84+Math.floor(Math.random()*3)*14});else G.obs.push({x:480,w:r<.75?16:32});G.next=45+Math.random()*55-Math.min(20,G.t/200)}
  G.obs.forEach(o=>o.x-=G.spd*k);G.obs=G.obs.filter(o=>o.x>-40&&!o.gone);
  const top=146-G.y,bot=170-G.y;
  for(const o of G.obs){if(o.c){if(o.x<90&&o.x+12>40&&bot>o.y&&top<o.y+12){o.gone=1;G.sc+=10;beep(1319,.06)}}
    else if(o.x<86&&o.x+o.w>46&&G.y<20){over();return}}
  G.score=Math.floor(G.t/6)+G.sc}
function over(){G.on=false;G.overAt=performance.now();beep(200,.25);const s=G.score||0;let m='Game over! Score '+s+'.';
  if(s>G.hi){G.hi=s;m+=' New high score!';try{localStorage.setItem('zmArcade',s)}catch(e){}}
  S.score+=s*10;hud();$('arcN').textContent=m+' +'+s*10+' points added to your 1UP.';drawGame('GAME OVER')}
function drawGame(msg){const c=$('arcC'),x=c.getContext('2d'),n=S.night;
  x.fillStyle=n?'#141a3a':'#7cc8ff';x.fillRect(0,0,480,200);
  if(n){x.fillStyle='#fff';[[40,30],[130,60],[220,20],[330,50],[420,28]].forEach(([a,b])=>x.fillRect(a,b,3,3))}
  x.fillStyle=n?'#5a3420':'#c8743a';x.fillRect(0,170,480,30);x.fillStyle=n?'#2a7a2a':'#4cbb3c';x.fillRect(0,170,480,5);
  x.fillStyle=n?'#3e2216':'#9a5226';for(let i=0;i<12;i++)x.fillRect(((i*46-(G.t*G.spd||0))%480+480)%480,182+(i%3)*5,8,5);
  const ty=146-G.y;x.fillStyle='#1b1b2f';x.fillRect(38,ty-2,54,24);x.fillStyle=S.egg?'#f4f6fb':'#e8ecf2';x.fillRect(40,ty,50,20);if(S.egg){x.fillStyle='#1b1b2f';x.fillRect(92,ty+3,6,19);x.fillRect(98,ty+8,5,14);x.fillStyle='#f4f6fb';x.fillRect(90,ty+5,6,15);x.fillRect(96,ty+10,4,10)}
  x.fillStyle=S.egg?'#2b6fd6':'#e04848';x.fillRect(40,ty+12,S.egg?58:50,3);x.fillStyle=n?'#ffe27a':'#2b4a8a';[44,58,72].forEach(a=>x.fillRect(a,ty+3,10,7));
  x.fillStyle='#1b1b2f';x.fillRect(46,ty+20,10,4);x.fillRect(74,ty+20,10,4);x.fillStyle='#ffd23f';x.fillRect(90,ty+8,4,4);
  for(const o of G.obs){if(o.c){x.fillStyle='#1b1b2f';x.fillRect(o.x,o.y,12,12);x.fillStyle='#f8c838';x.fillRect(o.x+2,o.y+2,8,8);x.fillStyle='#fff1a8';x.fillRect(o.x+4,o.y+3,2,6)}
    else for(let p=0;p<o.w;p+=16){const cx=o.x+p;x.fillStyle='#f08a24';x.fillRect(cx+6,150,4,4);x.fillRect(cx+4,154,8,4);x.fillRect(cx+2,160,12,4);x.fillRect(cx,164,16,4);x.fillStyle='#fff';x.fillRect(cx+3,158,10,2);x.fillStyle='#1b1b2f';x.fillRect(cx,168,16,2)}}
  x.fillStyle=n?'#f4f1ff':'#1b1b2f';x.font='12px "Press Start 2P", monospace';x.textAlign='right';x.fillText(String(G.score||0).padStart(5,'0'),470,22);x.textAlign='left';x.fillText('HI '+String(G.hi).padStart(5,'0'),10,22);
  if(msg){x.textAlign='center';x.font='16px "Press Start 2P", monospace';x.fillText(msg,240,100)}}
$('arcGo').onclick=()=>{if(!cooling())startGame()};$('arcX').onclick=closeGame;
$('arcC').addEventListener('pointerdown',e=>{e.preventDefault();jump()});
$('arc').addEventListener('click',e=>{if(e.target===$('arc'))closeGame()});
document.addEventListener('keydown',e=>{if($('arc').hidden)return;trapTab(e,$('arc'));if(e.key==='Escape')closeGame();else if((e.key===' '||e.key==='ArrowUp')&&e.target!==$('arcX')){e.preventDefault();if(e.repeat&&!G.on)return;jump()}});   /* a held key never restarts */

export { openGame, closeGame };
