/* Zych Metro app: entry point, loaded by index.html as an ES module. The parts already split out live in js/core/, js/map/ and js/features/;
   this file holds the rest until it moves out too (see ARCHITECTURE.md) and starts everything with boot(). */
import { D, S, V, loadSaved } from './core/state.js';
import { $, RM, esc, trapTab } from './core/utils.js';
import { beep, setSoundUI } from './core/sound.js';
import { hud, toast } from './core/hud.js';
import { openM, closeM, onCloseM } from './core/modal.js';
import { BYSLUG } from './core/links.js';
import { pt, draw } from './map/map.js';
import { train, place, go, dropRide } from './map/train.js';
import { closeCard, card, sendForm } from './features/station-board.js';
import { closePlanner } from './features/search.js';
import { stopTour } from './features/tour.js';
import { setNight, toNight } from './features/day-night.js';
import { SEASON, LIGHTS, SEASON_COLS } from './features/seasonal.js';
import { askResume } from './features/resume.js';
import { splash } from './features/splash.js';
import './map/parallax.js';
import './features/passport.js';
import './features/shortcuts.js';
import './features/ticker.js';
import './features/departures-board.js';
import { hideHint } from './features/hint.js';

/* ======= Express mode ======= */
/* Going to Express stops the tour, closes whatever is open and drops any queued ride; a ride under way finishes silently */
function setExpress(on){if(on){stopTour();closeM();closePlanner();closeCard(true);closeGame();hideHint();dropRide()}S.express=on;$('scenic').hidden=on;$('express').hidden=!on;$('chip').hidden=true;if(on)renderX();
  try{if(on)history.replaceState(null,'','#express');else if(location.hash==='#express')history.replaceState(null,'',location.pathname+location.search)}catch(e){}window.scrollTo(0,0)}
/* Train wipe between Scenic and Express (css/extras.css) */
let wiping=false;
function toExpress(on){
  if(RM||on===S.express){setExpress(on);return}
  if(wiping)return;wiping=true;
  const w=document.createElement('div');w.className='wipe '+(on?'to-x':'to-s');w.setAttribute('aria-hidden','true');
  w.innerHTML=`<div class="wcur"><svg class="wtrain" viewBox="-60 -34 122 52">${train().replace(/ id="[^"]*"/g,'')}</svg></div>`;
  document.body.appendChild(w);beep(on?523:392,.06);
  w.querySelector('.wcur').addEventListener('animationend',()=>{
    if(w.classList.contains('out')){w.remove();wiping=false;return}
    setExpress(on);w.classList.add('out')});
}
/* Phones: how much of the Express header scrolls away before the section menu sticks (see css/express.css) */
let barRO=null;
function fitBar(){const bar=document.querySelector('.xbar'),nav=bar?.querySelector('.xnav');if(!nav)return;
  const set=()=>{const phone=innerWidth<=700;bar.style.setProperty('--xhide',phone?Math.max(0,nav.offsetTop-4)+'px':'0px');
    document.documentElement.style.setProperty('--xnavh',phone?nav.offsetHeight+28+'px':'')};
  set();barRO?.disconnect();barRO=new ResizeObserver(set);barRO.observe(bar)}
function renderX(){
  const by=k=>Object.entries(D.st).filter(([i,t])=>(t.line===k||(k==='p'&&t.line==='u'))&&t.kind!=='hub'&&t.kind!=='end');
  const C=k=>D.lines[k][1];
  const secs=[['xprojects','Projects','p'],['xjourney','Journey','j'],['xskills','Skills','s'],['xactivity','Activity','s'],['xcontact','Contact','j']];
  if(D.reviews.length)secs.splice(4,0,['xreviews','Reviews','p']);
  const head=(id,k)=>{const sc=secs.find(x=>x[0]===id);return `<h2 class="rv"><i class="xst" style="--c:${C(k)}"></i>${esc(sc[1])}<span class="xline" style="--c:${C(k)}"></span></h2>`};
  const stat=([n,l])=>{const m=String(n).match(/^(\d+)(.*)$/);const cnt=m&&+m[1]<1000;return `<div><b${cnt?` data-n="${m[1]}" data-s="${esc(m[2])}"`:''}>${esc(n)}</b><span>${esc(l)}</span></div>`};
  const tags=t=>t.tags?`<div class="xtags">${t.tags.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:'';
  let rail='';try{rail=`<svg viewBox="-58 -34 116 50" aria-hidden="true">${train()}</svg>`}catch(e){}
  $('xw').innerHTML=`<header class="xbar"><div class="xbar-in"><button class="xlogo" data-to="xhome">${esc(D.name)} <span>Express</span></button>
    <nav class="xnav" aria-label="Sections">${secs.map(([id,n,k])=>`<button data-to="${id}" style="--c:${C(k)}">${n}</button>`).join('')}</nav>
    <div class="xrow"><button class="xbtn" id="xnight">${S.night?'Light mode':'Dark mode'}</button><button class="xbtn" id="xback">◂ Scenic route</button></div></div></header>
  <div class="xw2">
  <section class="xhero xsec" id="xhome">
    <svg class="xroute" viewBox="0 0 600 40" aria-hidden="true"><path d="M12 20H200" stroke="${C('p')}"/><path d="M200 20H400" stroke="${C('j')}"/><path d="M400 20H588" stroke="${C('s')}"/>${[12,200,400,588].map((x,i)=>`<circle cx="${x}" cy="20" r="8" style="--i:${i}"/>`).join('')}</svg>
    <div class="xin"><p class="xkick" style="--i:0"><span class="xlive"></span>${esc(D.available||'Open to internships and collaborations')}</p>
    <h1 style="--i:1">${esc(D.name)}</h1><p class="role" style="--i:2">${esc(D.role)}</p><p style="--i:3">${esc(D.summary)}</p>
    <div class="xrow" style="--i:4"><a class="xbtn pri" href="${D.resume}">Download résumé <span class="xar">↓</span></a><button class="xbtn" data-to="xcontact">Contact</button>${D.links.map(([n,u])=>`<a class="xbtn" href="${u}">${esc(n)} <span class="xar">↗</span></a>`).join('')}</div></div>
  </section>
  <div class="xstats rv">${D.stats.map(stat).join('')}</div>
  <section class="xsec" id="xprojects">${head('xprojects','p')}<div class="xgrid">${by('p').map(([i,t],n)=>`<article class="xcard rv${t.kind==='soon'?' soon':''}" data-d="${n}" style="--c:${C(t.line)}"><div class="xcat"><i></i>${t.kind==='soon'?'Under construction':'Projects line'}</div><h3>${esc(t.title)}</h3><div class="xmeta">${esc(t.date||'')}</div><p>${esc(t.text)}</p>${tags(t)}${t.demo?`<div class="xlinks"><a href="${t.demo}">Live demo <span class="xar">↗</span></a><a href="${t.code}">Code <span class="xar">↗</span></a></div>`:''}</article>`).join('')}</div></section>
  <section class="xsec" id="xjourney">${head('xjourney','j')}<ol class="tl rv">${by('j').reverse().map(([i,t],n)=>`<li class="rv" data-d="${n+1}"><h3>${esc(t.title)}</h3><div class="xmeta">${esc(t.date||'')}</div><p>${esc(t.text)}</p></li>`).join('')}</ol></section>
  <section class="xsec" id="xskills">${head('xskills','s')}<div class="xgrid">${by('s').map(([i,t],n)=>`<article class="xcard rv" data-d="${n}" style="--c:${C('s')}"><div class="xcat"><i></i>Skills line</div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>${tags(t)}</article>`).join('')}</div></section>
  <section class="xsec" id="xactivity">${head('xactivity','s')}<div class="xgrid xact">${D.activity.map(([a,b,c],n)=>`<article class="xcard rv" data-d="${n}" style="--c:${C('s')}"><div class="xcat"><span class="xlive"></span>${esc(a)}</div><h3>${esc(b)}</h3><div class="xmeta">${esc(c)}</div></article>`).join('')}</div></section>
  ${D.reviews.length?`<section class="xsec" id="xreviews">${head('xreviews','p')}<div class="xgrid">${D.reviews.map(([q,n,w],k)=>`<figure class="xcard rv" data-d="${k}" style="margin:0;--c:${C('p')}"><p>“${esc(q)}”</p><figcaption class="xmeta">${esc(n)} · ${esc(w)}</figcaption></figure>`).join('')}</div></section>`:''}
  <section class="xsec" id="xcontact">${head('xcontact','j')}<div class="xcontact"><div class="rv"><p>${esc(D.contactText||D.st.contact.text)}</p><p class="xmail"><a href="mailto:${esc(D.email)}">${esc(D.email)}</a></p><div class="xrow">${D.links.map(([n,u])=>`<a class="xbtn" href="${u}">${esc(n)} <span class="xar">↗</span></a>`).join('')}</div></div>
  <form class="xform rv" data-d="1" id="xf" novalidate><input id="xn" placeholder="Your name" aria-label="Your name"><input id="xe" type="email" placeholder="Your email" aria-label="Your email"><textarea id="xm" rows="4" placeholder="Message" aria-label="Message"></textarea><button class="xbtn pri">Send message <span class="xar">→</span></button><div class="xmeta" id="xfn"></div></form></div></section>
  <footer class="xfoot"><div class="xrail">${rail}</div><div class="xfrow"><span>Sample content, swap in your own · Activity figures go live from GitHub and LeetCode in the full build.</span><button class="xlinkbtn" id="xback2">Ride the scenic route ↗</button></div></footer>
  </div>`;
  const X=$('xw');fitBar();
  $('xback').onclick=()=>toExpress(false);$('xback2').onclick=()=>toExpress(false);$('xnight').onclick=e=>toNight(!S.night,e.currentTarget);
  $('xf').onsubmit=e=>{e.preventDefault();sendForm('xn','xe','xm','xfn')};
  X.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.to)?.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'}));
  const countUp=b=>{const t=+b.dataset.n,suf=b.dataset.s||'';if(RM)return;const s0=performance.now();b.textContent='0'+suf;const f=now=>{const p=Math.min(1,(now-s0)/1000);b.textContent=Math.round(t*(1-(1-p)**3))+suf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target;setTimeout(()=>el.classList.add('in'),(+el.dataset.d||0)*90);if(el.matches('.xstats'))el.querySelectorAll('b[data-n]').forEach(countUp)}),{threshold:.12,rootMargin:'0px 0px -30px 0px'});
  X.querySelectorAll('.rv').forEach(el=>io.observe(el));
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)X.querySelectorAll('.xnav button').forEach(b=>b.classList.toggle('on',b.dataset.to===e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
  X.querySelectorAll('.xsec').forEach(sec=>spy.observe(sec));
  const fx=$('xfx');if(fx&&!fx.innerHTML){let o='';
    const sc=SEASON_COLS[SEASON];
    if(SEASON==='snow'||SEASON==='petals'||SEASON==='leaves'){const n=SEASON==='snow'?55:36;for(let i=0;i<n;i++){const sz=4+(i*7)%7,du=12+(i*11)%13;o+=`<i class="xsnow" style="left:${(i*137)%100}%;--y:${(i*53)%100}%;--dx:${((i*29)%60)-30}px;width:${sz}px;height:${sz}px;animation-duration:${du}s;animation-delay:-${((i*2.3)%du).toFixed(1)}s${SEASON==='snow'?'':`;background:${sc[i%sc.length]};border-radius:${SEASON==='leaves'?'2px':'50% 0'}`}"></i>`}}
    else if(SEASON==='rain'){for(let i=0;i<60;i++){o+=`<i class="xrain" style="left:${(i*137)%110}%;animation-duration:${(.8+(i%5)*.15).toFixed(2)}s;animation-delay:-${((i*.31)%1.4).toFixed(2)}s"></i>`}}
    else if(SEASON==='fireflies'){for(let i=0;i<22;i++){o+=`<i class="xbokeh xfly" style="left:${(i*61)%96}%;top:${(i*37)%92}%;width:12px;height:12px;background:${sc[0]};--dx:${((i*53)%120)-60}px;--dy:${((i*41)%90)-45}px;animation-delay:-${(i*.7)%3.5}s,-${i%9}s"></i>`}}
    if(LIGHTS){const c=['#ffd23f','#e04848','#2fae5c','#3a7bd5','#f08a24','#7d5cf0'];for(let i=0;i<16;i++){const sz=30+(i*17)%44;o+=`<i class="xbokeh" style="left:${(i*61)%96}%;top:${i<10?(i*7)%16:30+(i*23)%60}%;width:${sz}px;height:${sz}px;background:${c[i%6]};animation-delay:-${(i*.7)%3.5}s"></i>`}}
    fx.innerHTML=o}
}

/* ======= Easter egg: all coins ======= */
const CT={};let roundT=0;
function restoreCoin(i){S.got=S.got.filter(x=>x!==i);const el=document.querySelector(`.coin[data-c="${i}"]`);if(!el)return;el.classList.remove('got');el.classList.add('back');el.setAttribute('tabindex','0');setTimeout(()=>el.classList.remove('back'),600)}
function respawnCoin(i,ms){clearTimeout(CT[i]);CT[i]=setTimeout(()=>{if(S.got.length<11&&S.got.includes(i)){restoreCoin(i);beep(1568,.05)}},ms)}
function newRound(){Object.keys(CT).forEach(k=>clearTimeout(CT[k]));S.round=(S.round||1)+1;[...S.got].forEach(restoreCoin);S.got=[];beep(784,.08);setTimeout(()=>beep(1175,.12),100);toast('Round '+S.round+'! Fresh coins have arrived on the line.')}
function celebrate(){
  const first=!S.egg;if(first){S.egg=true;S.score+=1000}else S.score+=500;
  const tr=$('train');tr.classList.add('gold');tr.innerHTML=train();place(...pt(S.at));
  hud();toast(first?'All 11 coins! +1000 · your train is now a bullet train. New coins arrive soon.':'Round '+(S.round||1)+' cleared! +500 · more coins on the way.');boom();
  clearTimeout(roundT);roundT=setTimeout(newRound,8000)}
function boom(){
  const cols=['#ffd23f','#e04848','#3a7bd5','#2fae5c','#f08a24','#ffffff','#8a5cd8'];
  [[300,150,0],[620,110,250],[900,170,500],[460,230,750],[1040,110,1000],[200,260,1250]].forEach(([x,y,dl])=>setTimeout(()=>{
    let h='<g class="fx">';for(let i=0;i<14;i++){const a=i/14*Math.PI*2,r=60+(i%3)*18;h+=`<rect class="fw" x="${x-4}" y="${y-4}" width="8" height="8" fill="${cols[(i+dl/250)%cols.length]}" style="--dx:${(Math.cos(a)*r).toFixed(0)}px;--dy:${(Math.sin(a)*r).toFixed(0)}px"/>`}
    h+='</g>';$('map').insertAdjacentHTML('beforeend',h);const g=$('map').lastElementChild;beep(400+dl/2,.12);setTimeout(()=>g.remove(),1200)},dl));
}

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

/* ======= Events ======= */
function act(e){const st=e.target.closest('.st'),cn=e.target.closest('.coin'),qb=e.target.closest('.qb');
  if(st)go(st.dataset.id);
  else if(cn){const i=+cn.dataset.c;if(S.got.includes(i))return;S.got.push(i);S.coins++;S.score+=200;cn.classList.add('got');cn.setAttribute('tabindex','-1');beep(988,.07);setTimeout(()=>beep(1319,.2),80);hud();if(S.got.length>=11)celebrate();else respawnCoin(i,40000)}
  else if(e.target.closest('.arcade'))openGame()
  else if(e.target.closest('.brief'))askResume()
  else if(e.target.closest('.ico'))iconEgg(e.target.closest('.ico'))
  else if(e.target.closest('#train')){const h=$('th');h.classList.remove('hop');void h.getBBox();h.classList.add('hop');S.honk=(S.honk||0)+1;beep(330,.15);setTimeout(()=>beep(262,.2),160);if(S.honk===1){S.score+=150;hud()}toast(S.honk%5===0?'The driver politely asks you to stop poking the train.':'Choo choo! All aboard.')}
  else if(e.target.closest('#sun,#moon')){toNight(!S.night);beep(S.night?440:880,.12);toast(S.night?'You switched off the sun. Night service begins.':'Good morning! Day service resumes.')}
  else if(e.target.closest('.brick')){const bk=e.target.closest('.brick');bk.classList.remove('bump');void bk.getBBox();bk.classList.add('bump');beep(200,.06);const i=+bk.dataset.b;S.bk=S.bk||[];if(!S.bk.includes(i)){S.bk.push(i);S.score+=50;hud();if(S.bk.length===3){S.score+=500;hud();toast('All three bricks bumped! +500. You really do read every pixel.')}}}
  else if(qb){qb.classList.remove('bump');void qb.getBBox();qb.classList.add('bump');if(!S.q){S.q=1;S.score+=500;hud()}beep(660,.1);toast('Fun fact: '+D.facts[Math.floor(Math.random()*D.facts.length)])}}
$('map').addEventListener('click',act);
$('map').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(e)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCard();closePlanner();closeM();stopTour()}});
$('stage').onclick=()=>{beep(220,.12);toast('Stage 1-2 is locked. It opens when the next project ships.')};
const KC=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];let kp=0;
document.addEventListener('keydown',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;kp=k===KC[kp]?kp+1:(k===KC[0]?1:0);if(kp===KC.length){kp=0;if(S.express)return;boom();if(!S.kon){S.kon=1;S.score+=3000;hud()}toast('Konami code! +30 lives… well, +3000 points.')}});
try{console.log('%cZych Metro','font:16px monospace;color:#ffcf4a;background:#1b1b2f;padding:4px 8px','\nPeeking under the hood? You\'re my kind of person. Say hi at '+D.email)}catch(e){}
$('expBtn').onclick=()=>toExpress(true);
$('chipGo').onclick=()=>toExpress(true);
$('chipX').onclick=()=>{$('chip').hidden=true};
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h==='express'){setExpress(true);return}if(S.express)setExpress(false);if(BYSLUG[h]&&BYSLUG[h]!==S.at)go(BYSLUG[h])});
setInterval(()=>{if(S.express)return;V.T--;if(V.T<=0){V.T=300;toast("Time's up! Short on time? Try the Express line.");if(!S.express)$('chip').hidden=false}hud()},1000);

/* ======= Station icon easter eggs ======= */
const IL={arcade:'Play the arcade game',brief:'Open my résumé',snake:'Play Snake',palette:'Splash some paint',floppy:'Save the game',trophy:'Celebrate the hackathon',cap:'Toss the graduation cap',laptop:'Run some code',window:'Open dev tools',cone:'Poke the traffic cone'};
const SN={iv:0,hi:0};try{SN.hi=+localStorage.getItem('zmSnake')||0}catch(e){}
onCloseM(()=>{if(SN.iv){clearInterval(SN.iv);SN.iv=0}}); /* stop Snake when its window closes */
const FXL=document.createElement('div');FXL.className='fxl';FXL.setAttribute('aria-hidden','true');document.body.appendChild(FXL);
function replay(el,c){el.classList.remove(c);void el.getBBox();el.classList.add(c)}
function iconEgg(el){const k=['snake','palette','floppy','trophy','cap','laptop','window','cone'].find(c=>el.classList.contains(c));if(!k)return;
  S.eggs=S.eggs||[];if(!S.eggs.includes(k)){S.eggs.push(k);S.score+=100;hud()}
  ({snake:openSnake,palette:paint,floppy:saveGame,trophy:()=>confetti(el),cap:()=>{replay(el,'toss');beep(880,.08);setTimeout(()=>beep(1320,.1),450);toast('Class of 2024! Hat toss achievement unlocked.')},
    laptop:terminal,window:inspect,cone:()=>{replay(el,'fall');beep(180,.12);toast('Careful! Track under construction. Opening 2027.')}})[k]()}
function paint(){const cols=['#e04848','#3a7bd5','#ffd23f','#2fae5c','#8a5cd8','#f08a24'];let h='';
  for(let i=0;i<6;i++){const sz=150+Math.random()*190,c=cols[i],x=Math.random()*(innerWidth-sz*.6)-sz*.2,y=Math.random()*(innerHeight-sz*.8)-sz*.1;let sat='';
    for(let j=0;j<7;j++){const a=j/7*6.283+Math.random(),d=40+Math.random()*14;sat+=`<circle cx="${(Math.cos(a)*d).toFixed(0)}" cy="${(Math.sin(a)*d).toFixed(0)}" r="${3+Math.random()*7}"/>`}
    h+=`<svg class="splat" style="left:${x}px;top:${y}px;width:${sz}px;animation-delay:${i*90}ms" viewBox="-60 -60 120 150" fill="${c}"><circle r="33"/>${sat}${[-18,2,20].map((dx,k)=>`<rect class="drip" x="${dx-4}" y="20" width="8" height="${35+k*18}" rx="4" style="animation-delay:${i*90}ms"/>`).join('')}</svg>`}
  const g=document.createElement('div');g.innerHTML=h;FXL.appendChild(g);beep(300,.06);setTimeout(()=>beep(220,.08),120);setTimeout(()=>g.remove(),RM?900:2400);toast('Splat! Every good UI starts with a messy first draft.')}
function saveGame(){let n=0;const iv=setInterval(()=>{n++;toast('Saving… ['+'■'.repeat(n)+'□'.repeat(5-n)+']');beep(500+n*80,.04);if(n>=5){clearInterval(iv);setTimeout(()=>{toast('Game saved! Stored safely on a 1.44 MB floppy.');beep(1047,.12)},250)}},200)}
function confetti(el){if(RM){toast('Hackathon memories: 24 hours, 6 pizzas, 1 working demo.');return}const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top,cols=['#ffd23f','#e04848','#3a7bd5','#2fae5c','#f08a24','#fff'];let h='';
  for(let i=0;i<48;i++)h+=`<i class="conf" style="left:${cx}px;top:${cy}px;background:${cols[i%6]};--dx:${((Math.random()-.5)*360).toFixed(0)}px;--up:${(-60-Math.random()*120).toFixed(0)}px;animation-delay:${(Math.random()*.15).toFixed(2)}s"></i>`;
  const g=document.createElement('div');g.innerHTML=h;FXL.appendChild(g);replay(el,'wig');beep(784,.08);setTimeout(()=>beep(1047,.08),90);setTimeout(()=>beep(1568,.15),180);setTimeout(()=>g.remove(),2000);toast('Hackathon memories: 24 hours, 6 pizzas, 1 working demo.')}
let termT=0;function terminal(){document.querySelector('.term')?.remove();clearTimeout(termT);const t=document.createElement('div');t.className='term';t.setAttribute('role','status');document.body.appendChild(t);
  const lines=['> npm run dream','compiling ideas…','✓ built with 0 errors (rare)'],full=lines.join('\n');let i=0;
  const iv=setInterval(()=>{i+=RM?full.length:2;t.textContent=full.slice(0,i)+(i<full.length?'▌':'');if(i%6===0)beep(1200,.01);if(i>=full.length){clearInterval(iv);termT=setTimeout(()=>{t.style.opacity=0;setTimeout(()=>t.remove(),400)},2200)}},30)}
let devT=0;function inspect(){const w=document.querySelector('.mapwrap');w.classList.add('devmode');clearTimeout(devT);devT=setTimeout(()=>w.classList.remove('devmode'),3000);beep(660,.06);toast('Inspect mode: 11 stations, 3 lines, 0 bugs (today).')}
/* Snake */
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

/* ======= Express: seasonal backdrop drifts with the mouse (mouse only, off for reduced motion) ======= */
if(matchMedia('(pointer: fine)').matches&&!RM){
  const fx=$('xfx');let tx=0,ty=0,cx=0,cy=0,xraf=0;
  const drift=()=>{cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;fx.style.transform=`translate(${(-cx*30).toFixed(1)}px,${(-cy*20).toFixed(1)}px)`;xraf=Math.abs(tx-cx)+Math.abs(ty-cy)>.002?requestAnimationFrame(drift):0};
  addEventListener('pointermove',e=>{if(!S.express||e.pointerType!=='mouse')return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!xraf)xraf=requestAnimationFrame(drift)},{passive:true});
  document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&S.express){tx=ty=0;if(!xraf)xraf=requestAnimationFrame(drift)}});
}

function boot(saved){
  const pref=loadSaved();   /* checked saved data: only the parts that are valid */
  Object.assign(S,saved||{});
  if(!saved){if(pref.visited)S.visited=pref.visited;if(pref.score!==undefined)S.score=pref.score;if(pref.coins!==undefined)S.coins=pref.coins;if(pref.sound!==undefined)S.sound=pref.sound}
  if(!saved||saved.night===undefined)S.night=pref.night??true; /* night mode by default; a visitor's own day/night choice is remembered */
  S.touring=false;const deep=BYSLUG[location.hash.slice(1)];if(deep)S.at=deep;
  draw();setNight(S.night);setSoundUI();hud();
  if(S.got.length>=11)roundT=setTimeout(newRound,8000);else S.got.forEach((i,n)=>respawnCoin(i,15000+n*700));
  setExpress(location.hash==='#express'||!!(saved&&saved.express));
  /* Straight to the map: only a direct link (#python…) opens its station card; otherwise the route chooser shows (once per visit) */
  if(!S.express){if(deep)card(S.at);else splash();setTimeout(()=>{if(!S.express)$('chip').hidden=false},20000)}
  window.claude?.hot?.snapshot?.(()=>S);
}
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??null);

export { setExpress, toExpress, boom, IL };
