/* Station icon easter eggs: paint splats, floppy save, hackathon confetti, cap toss, terminal, inspect mode, traffic cone,
   and Snake. The labels are in js/eggs/icon-labels.js. */
import { D, S } from '../core/state.js';
import { RM } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { hud, toast } from '../core/hud.js';
import { openSnake } from '../games/snake.js';

/* ======= Station icon easter eggs ======= */
const FXL=document.createElement('div');FXL.className='fxl';FXL.setAttribute('aria-hidden','true');document.body.appendChild(FXL);
function replay(el,c){el.classList.remove(c);void el.getBBox();el.classList.add(c)}
function iconEgg(el){const k=['snake','palette','floppy','trophy','cap','laptop','window','cone'].find(c=>el.classList.contains(c));if(!k)return;
  S.eggs=S.eggs||[];if(!S.eggs.includes(k)){S.eggs.push(k);S.score+=100;hud()}
  ({snake:openSnake,palette:paint,floppy:saveGame,trophy:()=>confetti(el),cap:()=>{replay(el,'toss');beep(880,.08);setTimeout(()=>beep(1320,.1),450);toast('Hat toss! Graduation is still a few stations away.')},
    laptop:terminal,window:inspect,cone:()=>{replay(el,'fall');beep(180,.12);toast('Careful! Track under construction. Opening 2027.')}})[k]()}
function paint(){const cols=['#e04848','#3a7bd5','#ffd23f','#2fae5c','#8a5cd8','#f08a24'];let h='';
  for(let i=0;i<6;i++){const sz=150+Math.random()*190,c=cols[i],x=Math.random()*(innerWidth-sz*.6)-sz*.2,y=Math.random()*(innerHeight-sz*.8)-sz*.1;let sat='';
    for(let j=0;j<7;j++){const a=j/7*6.283+Math.random(),d=40+Math.random()*14;sat+=`<circle cx="${(Math.cos(a)*d).toFixed(0)}" cy="${(Math.sin(a)*d).toFixed(0)}" r="${3+Math.random()*7}"/>`}
    h+=`<svg class="splat" style="left:${x}px;top:${y}px;width:${sz}px;animation-delay:${i*90}ms" viewBox="-60 -60 120 150" fill="${c}"><circle r="33"/>${sat}${[-18,2,20].map((dx,k)=>`<rect class="drip" x="${dx-4}" y="20" width="8" height="${35+k*18}" rx="4" style="animation-delay:${i*90}ms"/>`).join('')}</svg>`}
  const g=document.createElement('div');g.innerHTML=h;FXL.appendChild(g);beep(300,.06);setTimeout(()=>beep(220,.08),120);setTimeout(()=>g.remove(),RM?900:2400);toast('Splat! Every good reel starts with a messy first draft.')}
function saveGame(){let n=0;const iv=setInterval(()=>{n++;toast('Saving… ['+'■'.repeat(n)+'□'.repeat(5-n)+']');beep(500+n*80,.04);if(n>=5){clearInterval(iv);setTimeout(()=>{toast('Game saved! Stored safely on a 1.44 MB floppy.');beep(1047,.12)},250)}},200)}
function confetti(el){if(RM){toast('The trophy shelf is still empty. The next hackathon might change that.');return}const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top,cols=['#ffd23f','#e04848','#3a7bd5','#2fae5c','#f08a24','#fff'];let h='';
  for(let i=0;i<48;i++)h+=`<i class="conf" style="left:${cx}px;top:${cy}px;background:${cols[i%6]};--dx:${((Math.random()-.5)*360).toFixed(0)}px;--up:${(-60-Math.random()*120).toFixed(0)}px;animation-delay:${(Math.random()*.15).toFixed(2)}s"></i>`;
  const g=document.createElement('div');g.innerHTML=h;FXL.appendChild(g);replay(el,'wig');beep(784,.08);setTimeout(()=>beep(1047,.08),90);setTimeout(()=>beep(1568,.15),180);setTimeout(()=>g.remove(),2000);toast('The trophy shelf is still empty. The next hackathon might change that.')}
let termT=0;function terminal(){document.querySelector('.term')?.remove();clearTimeout(termT);const t=document.createElement('div');t.className='term';t.setAttribute('role','status');document.body.appendChild(t);
  const lines=['> python startup.py','loading strategy… paper mode','✓ 0 errors (rare)'],full=lines.join('\n');let i=0;
  const iv=setInterval(()=>{i+=RM?full.length:2;t.textContent=full.slice(0,i)+(i<full.length?'▌':'');if(i%6===0)beep(1200,.01);if(i>=full.length){clearInterval(iv);termT=setTimeout(()=>{t.style.opacity=0;setTimeout(()=>t.remove(),400)},2200)}},30)}
let devT=0;function inspect(){const w=document.querySelector('.mapwrap');w.classList.add('devmode');clearTimeout(devT);devT=setTimeout(()=>w.classList.remove('devmode'),3000);beep(660,.06);toast('Inspect mode: '+Object.keys(D.st).length+' stations, '+Object.keys(D.lines).filter(k=>k!=='u').length+' lines, 0 bugs (today).')}

export { iconEgg };
