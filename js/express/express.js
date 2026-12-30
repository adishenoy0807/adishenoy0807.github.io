/* Express mode: the one-page résumé view. setExpress() switches views, toExpress() plays the train wipe first,
   renderX() builds the page from data/, and the Express buttons are wired here. */
import { D, S } from '../core/state.js';
import { $, RM, esc } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { closeM } from '../core/modal.js';
import { train, dropRide } from '../map/train.js';
import { hasResume } from '../core/links.js';
import { closeCard, sendForm } from '../features/station-board.js';
import { closePlanner } from '../features/search.js';
import { stopTour } from '../features/tour.js';
import { toNight } from '../features/day-night.js';
import { hideHint } from '../features/hint.js';
import { rows, onLive } from '../features/live-activity.js';
import { closeGame } from '../games/metro-dash.js';
import { fillBackdrop } from './backdrop.js';

/* ======= Express mode ======= */
/* Going to Express stops the tour, closes whatever is open and drops any queued ride; a ride under way finishes silently */
function setExpress(on){if(on){stopTour();closeM();closePlanner();closeCard(true);closeGame();hideHint();dropRide()}S.express=on;$('scenic').hidden=on;$('express').hidden=!on;$('chip').hidden=true;document.title=on?D.name+' · Portfolio':'Zych Metro portfolio';if(on)renderX();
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
  const by=k=>Object.entries(D.st).filter(([i,t])=>(t.line===k||(k==='p'&&t.line==='u'))&&t.kind!=='hub'&&t.kind!=='end'&&t.express!==false);
  const C=k=>D.lines[k][1];
  const secs=[['xprojects','Projects','p'],['xjourney','Education','j'],['xskills','Skills','s'],['xactivity','Coding activity','s'],['xcontact','Contact','j']];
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
    <div class="xrow" style="--i:4">${hasResume()?`<a class="xbtn pri" href="${D.resume}">Download résumé <span class="xar">↓</span></a>`:''}<button class="xbtn${hasResume()?'':' pri'}" data-to="xcontact">Contact</button>${D.links.map(([n,u])=>`<a class="xbtn" href="${u}">${esc(n)} <span class="xar">↗</span></a>`).join('')}</div></div>
  </section>
  <div class="xstats rv">${D.stats.map(stat).join('')}</div>
  <section class="xsec" id="xprojects">${head('xprojects','p')}<div class="xgrid">${by('p').map(([i,t],n)=>`<article class="xcard rv${t.kind==='soon'?' soon':''}" data-d="${n}" style="--c:${C(t.line)}"><div class="xcat"><i></i>${t.kind==='soon'?'Under construction':'Projects line'}</div><h3>${esc(t.title)}</h3><div class="xmeta">${esc(t.date||'')}</div>${t.shot?`<img class="xshot" src="${esc(t.shot)}" alt="${esc(t.name)} screenshot" loading="lazy">`:''}<p>${esc(t.text)}</p>${tags(t)}${t.demo||t.code?`<div class="xlinks">${t.demo?`<a href="${t.demo}">Live demo <span class="xar">↗</span></a>`:''}${t.code?`<a href="${t.code}">Code <span class="xar">↗</span></a>`:''}</div>`:''}</article>`).join('')}</div></section>
  <section class="xsec" id="xjourney">${head('xjourney','j')}<ol class="tl rv">${by('j').reverse().map(([i,t],n)=>`<li class="rv" data-d="${n+1}"><h3>${esc(t.title)}</h3><div class="xmeta">${esc(t.date||'')}</div><p>${esc(t.text)}</p></li>`).join('')}</ol></section>
  <section class="xsec" id="xskills">${head('xskills','s')}<div class="xgrid">${by('s').map(([i,t],n)=>`<article class="xcard rv" data-d="${n}" style="--c:${C('s')}"><div class="xcat"><i></i>Skills line</div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>${tags(t)}</article>`).join('')}</div></section>
  <section class="xsec" id="xactivity">${head('xactivity','s')}<div class="xgrid xact">${rows.map(([a,b,c],n)=>`<article class="xcard rv" data-d="${n}" style="--c:${C('s')}"><div class="xcat"><span class="xlive"></span>${esc(a)}</div><h3>${esc(b)}</h3><div class="xmeta">${esc(c)}</div></article>`).join('')}</div>${D.activityNote?`<p class="xmeta">${esc(D.activityNote)}</p>`:''}</section>
  ${D.reviews.length?`<section class="xsec" id="xreviews">${head('xreviews','p')}<div class="xgrid">${D.reviews.map(([q,n,w],k)=>`<figure class="xcard rv" data-d="${k}" style="margin:0;--c:${C('p')}"><p>“${esc(q)}”</p><figcaption class="xmeta">${esc(n)} · ${esc(w)}</figcaption></figure>`).join('')}</div></section>`:''}
  <section class="xsec" id="xcontact">${head('xcontact','j')}<div class="xcontact"><div class="rv"><p>${esc(D.contactText||D.st.contact.text)}</p><p class="xmail"><a href="mailto:${esc(D.email)}">${esc(D.email)}</a></p><div class="xrow">${D.links.map(([n,u])=>`<a class="xbtn" href="${u}">${esc(n)} <span class="xar">↗</span></a>`).join('')}</div></div>
  <form class="xform rv" data-d="1" id="xf" novalidate><input id="xn" placeholder="Your name" aria-label="Your name"><input id="xe" type="email" placeholder="Your email" aria-label="Your email"><textarea id="xm" rows="4" placeholder="Message" aria-label="Message"></textarea><button class="xbtn pri">Send message <span class="xar">→</span></button><div class="xmeta" id="xfn"></div></form></div></section>
  <footer class="xfoot"><div class="xrail">${rail}</div><div class="xfrow"><span>Hand-built in plain HTML, CSS and JavaScript · no frameworks, no build step.</span><button class="xlinkbtn" id="xback2">Ride the scenic route ↗</button></div></footer>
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
  fillBackdrop();
}
/* Live data that arrives while Express is open goes straight into its card */
onLive((i,r)=>{const c=document.querySelectorAll('#xactivity .xcard')[i];if(!c)return;c.querySelector('h3').textContent=r[1];c.querySelector('.xmeta').textContent=r[2]});
$('expBtn').onclick=()=>toExpress(true);
$('chipGo').onclick=()=>toExpress(true);
$('chipX').onclick=()=>{$('chip').hidden=true};

export { setExpress, toExpress };
