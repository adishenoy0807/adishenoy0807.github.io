/* The metro map: draws the whole SVG (sky, ground, coins, tracks, icons, stations, labels) and highlights a line. */
import { D, L, S } from '../core/state.js';
import { $, esc } from '../core/utils.js';
import { hit, spr } from '../core/sprites.js';
import { train, place } from './train.js';
import { SEASON, TREE_PAL, groundDecor, season } from '../features/seasonal.js';
import { IL } from '../eggs/icon-labels.js';

/* ======= Map drawing ======= */
/* Coins: three above each brick row (bricks are drawn just above). The coin easter egg counts them, so add or remove freely. */
const COINS=[[126,520],[158,520],[190,520],[896,520],[928,520],[960,520],[126,232],[158,232],[190,232]];
const pt=v=>typeof v==='string'?[D.st[v].x,D.st[v].y]:v;
const ADJ={};
L.forEach(l=>{const ids=l.pts.filter(v=>typeof v==='string');ids.forEach((a,i)=>{const b=ids[i+1];if(!b)return;(ADJ[a]=ADJ[a]||[]).push(b);(ADJ[b]=ADJ[b]||[]).push(a)})});

const ks=id=>{const a=new Set([D.st[id].line,...L.filter(l=>l.pts.includes(id)).map(l=>l.k)]);if(a.has('u'))a.add('p');return [...a].join(' ')};
function focusLine(k){S.focus=k||'';document.querySelectorAll('#map [data-ks]').forEach(el=>el.classList.toggle('dim',!!S.focus&&!el.dataset.ks.split(' ').includes(S.focus)));document.querySelectorAll('.linesel button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.focus))}
function draw(){
  let s=`<defs><pattern id="brick" width="32" height="16" patternUnits="userSpaceOnUse"><rect width="32" height="16" fill="#c8642c"/><rect width="32" height="2" fill="#6e2f12"/><rect y="8" width="32" height="2" fill="#6e2f12"/><rect width="2" height="8" fill="#6e2f12"/><rect x="16" y="8" width="2" height="8" fill="#6e2f12"/><rect x="3" y="3" width="8" height="2" fill="#e8925a"/></pattern></defs>`;
  let st='';const seed=[37,211,90,402,515,688,744,830,905,1010,1122,168,295,470,560,640,960,1160,60,1080];
  seed.forEach((x,i)=>{st+=`<rect x="${x}" y="${(i*53)%300+20}" width="${i%3?4:6}" height="${i%3?4:6}" fill="#fff"/>`});
  s+=`<g id="pStars"><g id="stars">${st}</g></g><g id="pSky"><g id="sun">${hit('sun',150,70,6,10)}${spr('sun',150,70,6)}</g><g id="moon">${hit('moon',150,70,6,10)}${spr('moon',150,70,6)}</g></g><g id="pClouds">`;
  [[330,48],[770,40],[1100,80],[1060,262]].forEach(([x,y],i)=>{s+=`<g class="cloud" style="animation-delay:-${i*1.7}s">${spr('cloud',x,y,5)}</g>`});
  s+='</g>';s+=season();
  s+=`<rect x="0" y="656" width="1200" height="44" fill="var(--ground)"/><rect x="0" y="652" width="1200" height="10" fill="var(--grass)"/>`;
  for(let x=14;x<1200;x+=46)s+=`<rect x="${x}" y="${672+(x%3)*7}" width="8" height="6" fill="var(--dirt)"/>`;
  const tp=TREE_PAL[SEASON];s+=spr('tree',40,622,5,tp)+spr('tree',1155,622,5,tp)+spr('tree',1105,632,4,tp)+groundDecor();
  [[110,262,3],[110,560,3],[880,560,3]].forEach(([x,y,n],i)=>{s+=`<rect class="brick" data-b="${i}" x="${x}" y="${y}" width="${n*32}" height="32" fill="url(#brick)" stroke="#3a180a" stroke-width="3"/>`});
  COINS.forEach(([x,y],i)=>{const g=S.got.includes(i);s+=`<g class="coin${g?' got':''}" data-c="${i}" role="button" tabindex="${g?-1:0}" aria-label="Collect coin">${hit('coin',x,y,3,8)}${spr('coin',x,y,3)}</g>`});
  s+=`<g class="qb" id="qb" role="button" tabindex="0" aria-label="Question block: fun fact">${spr('q',470,520,4)}</g>`;
  L.forEach(l=>{const d='M'+l.pts.map(v=>pt(v).join(' ')).join(' L');const c=D.lines[l.k][1];s+=`<g data-ks="${l.k==='u'?'p u':l.k}">`;
    s+=l.dash?`<path d="${d}" stroke="${c}" stroke-width="9" fill="none" stroke-dasharray="14 10"/>`:`<path d="${d}" stroke="#1b1b2f" stroke-width="22" fill="none" stroke-linejoin="miter"/><path d="${d}" stroke="${c}" stroke-width="13" fill="none" stroke-linejoin="miter"/><path d="${d}" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" transform="translate(0,-3)"/>`;s+='</g>'});
  for(const id in D.st){const t=D.st[id];if(t.icon)s+=`<g data-sid="${id}" data-ks="${ks(id)}"${IL[t.icon]?` class="ico ${t.icon}" role="button" tabindex="0" aria-label="${IL[t.icon]}"`:''}>${IL[t.icon]?hit(t.icon,t.ix,t.iy,4,16):''}${spr(t.icon,t.ix,t.iy,4)}</g>`}
  s+=`<g data-ks="p u" transform="translate(1110,486)"><rect x="-44" y="-16" width="88" height="32" fill="#ffcf4a" stroke="#1b1b2f" stroke-width="3"/><text x="0" y="6" text-anchor="middle" style="font:12px var(--px);fill:#1b1b2f">WIP</text><rect x="-36" y="16" width="6" height="22" fill="#1b1b2f"/><rect x="30" y="16" width="6" height="22" fill="#1b1b2f"/></g>`;
  s+=`<g id="train"${S.egg?' class="gold"':''}>${train()}</g>`;
  for(const id in D.st){const t=D.st[id],c=D.lines[t.line][1],seen=S.visited.includes(id)?' seen':'';let m;
    if(t.kind==='hub')m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="24" fill="#fff" stroke="#1b1b2f" stroke-width="6"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="13" fill="#fff" stroke="#e04848" stroke-width="6"/>`;
    else if(t.kind==='inter')m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="19" fill="#fff" stroke="#1b1b2f" stroke-width="6"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="8" fill="#fff" stroke="${c}" stroke-width="5"/>`;
    else if(t.kind==='soon')m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="14" fill="var(--sky)" stroke="${c}" stroke-width="5" stroke-dasharray="6 4"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="4" fill="${c}"/>`;
    else if(t.kind==='end')m=`<rect class="ring" x="${t.x-30}" y="${t.y-9}" width="60" height="18" fill="${c}" stroke="#1b1b2f" stroke-width="4"/><rect class="dot" x="${t.x-6}" y="${t.y-4}" width="12" height="8" fill="#fff"/>`;
    else m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="15" fill="${c}" stroke="#1b1b2f" stroke-width="5"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="6" fill="#fff" fill-opacity=".85"/>`;
    s+=`<g class="st${seen}" data-id="${id}" data-sid="${id}" data-ks="${ks(id)}" role="button" tabindex="0" aria-label="${esc(t.name)} station">${m}</g>`;
    s+=`<text data-sid="${id}" data-ks="${ks(id)}" class="lbl${t.kind==='hub'?' big':''}" x="${t.lx}" y="${t.ly}" text-anchor="${t.la||(t.lx===t.x?'middle':'start')}">${esc(t.name)}</text>`}
  $('map').innerHTML=s;
  place(D.st[S.at].x,D.st[S.at].y);
  focusLine(S.focus);
}
document.querySelector('.linesel').onclick=e=>{const b=e.target.closest('button');if(b)focusLine(b.dataset.k===S.focus?'':b.dataset.k)};

export { pt, ADJ, ks, focusLine, draw, COINS };
