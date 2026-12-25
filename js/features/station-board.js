/* Station board: the card that opens at each stop, its line strip, links and the contact form. */
import { D, L, S } from '../core/state.js';
import { $, esc, inkOn } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { hud } from '../core/hud.js';
import { slug, setHash, share } from '../core/links.js';
import { focusLine } from '../map/map.js';
import { go, lineIds } from '../map/train.js';
import { askResume } from './resume.js';

function closeCard(quiet){const c=$('card');if(c.hidden)return;c.hidden=true;$('veil').classList.remove('on');setHash('');if(!quiet)document.querySelector(`.st[data-id="${S.at}"]`)?.focus()}
function card(id){
  const t=D.st[id],k=t.line==='u'?'p':t.line,col=D.lines[t.line][1],ids=lineIds(k),i=ids.indexOf(id),prev=ids[i-1],next=ids[i+1],nm=x=>esc(D.st[x].name);
  const other=[...new Set(L.filter(l=>l.pts.includes(id)).map(l=>l.k==='u'?'p':l.k))].filter(x=>x!==k);
  const side=(t.tags?`<div class="bl">${esc(t.tl||(t.line==='s'?'Toolkit':t.line==='j'?'Highlights':'Built with'))}</div><div class="tags">${t.tags.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}</div>`:'')+(t.shot?`<img class="shot" src="${esc(t.shot)}" alt="${esc(t.name)} screenshot" loading="lazy">`:'')+(t.demo?`<a class="pxbtn" href="${t.demo}">Live demo ↗</a>`:'')+(t.code?`<a class="pxbtn" href="${t.code}">Source code</a>`:'')+(t.resume?`<button class="pxbtn express-btn" id="resB">Open my résumé ↗</button>`:'');
  let h=`<div class="bhead${inkOn(col)==='#fff'?'':' dk'}" style="--lc:${col}"><div class="bk">${esc(D.lines[k][0])} line · stop ${i+1} of ${ids.length}</div><h2 id="bt">${esc(t.name)}</h2><button class="x" id="cx" aria-label="Close">×</button></div>
  <ol class="strip" style="--lc:${D.lines[k][1]}">${ids.map(x=>`<li><button data-go="${x}" class="${x===id?'cur':''}${S.visited.includes(x)?' seen':''}" aria-label="Ride to ${nm(x)}"${x===id?' aria-current="step"':''}><span class="sd"></span><span class="sn">${nm(x)}</span></button></li>`).join('')}</ol>
  <div class="bbody${side?'':' one'}"><div class="bmain"><h3>${esc(t.title)}</h3>${t.date?`<div class="date">${esc(t.date)}</div>`:''}<p class="desc">${esc(t.text)}</p>${other.length?`<div class="change">Change here for ${other.map(o=>`<button class="chip" data-line="${o}" style="background:${D.lines[o][1]};color:${inkOn(D.lines[o][1])}">${esc(D.lines[o][0])}</button>`).join('')}</div>`:''}</div>${side?`<div class="bside">${side}</div>`:''}</div>`;
  if(t.kind==='end')h+=`<form id="cf" class="bform" novalidate><p class="note"><a class="mail" href="mailto:${esc(D.email)}">${esc(D.email)}</a></p><input data-f="n" id="cn" placeholder="Your name" aria-label="Your name" value="${esc(S.f.n||'')}"><input data-f="e" id="ce" type="email" placeholder="Your email" aria-label="Your email" value="${esc(S.f.e||'')}"><textarea data-f="m" id="cm" rows="3" placeholder="Message" aria-label="Message">${esc(S.f.m||'')}</textarea><button class="pxbtn">Insert coin & send</button><div class="note" id="cfn"></div></form>`;
  h+=t.kind==='hub'?`<div class="bfoot"><span class="note">Pick a line above, or click any station on the map.</span><button class="pxbtn express-btn" id="nx">Start exploring ▸</button></div>`
    :`<div class="bfoot">${prev?`<button class="pxbtn" data-go="${prev}">◂ ${nm(prev)}</button>`:'<span></span>'}<button class="pxbtn" id="shareB">Copy link</button>${next?`<button class="pxbtn" data-go="${next}">${nm(next)} ▸</button>`:'<span class="note">End of the line</span>'}</div>`;
  const c=$('card');c.innerHTML=h;c.hidden=false;c.scrollTop=0;$('veil').classList.add('on');c.focus({preventScroll:true});
  $('cx').onclick=()=>closeCard();if($('nx'))$('nx').onclick=()=>closeCard();
  c.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  c.querySelectorAll('[data-line]').forEach(b=>b.onclick=()=>{focusLine(b.dataset.line);closeCard()});
  setHash(t.kind==='hub'?'':slug(id));if($('resB'))$('resB').onclick=askResume;if($('shareB'))$('shareB').onclick=()=>share(id);
  const f=$('cf');if(f){f.oninput=e=>{S.f[e.target.dataset.f]=e.target.value};f.onsubmit=e=>{e.preventDefault();sendForm('cn','ce','cm','cfn')}}
}
function sendForm(n,e,m,out){const ok=$(n).value.trim()&&/\S+@\S+\.\S+/.test($(e).value)&&$(m).value.trim();
  $(out).textContent=ok?'Message ready! In the full build this goes straight to my inbox.':'Please fill in your name, a valid email and a message.';
  if(ok){S.f={};[n,e,m].forEach(i=>$(i).value='');beep(1319,.15);S.score+=300;hud()}}
$('veil').onclick=()=>closeCard();

export { closeCard, card, sendForm };
