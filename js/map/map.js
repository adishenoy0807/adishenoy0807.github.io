/* The metro map: draws the whole SVG (sky, skyline, ground, blocks and coins, tracks, icons, stations, labels, line signs) and highlights a line.
   The map is 1600 x 860 units. The scenery runs from X0 to X1, wider than the map, so it fills the sides of wide screens. */
import { D, L, S } from '../core/state.js';
import { $, esc } from '../core/utils.js';
import { hit, spr } from '../core/sprites.js';
import { TRACKS, pathD } from './geometry.js';
import { train, place } from './train.js';
import { SEASON, TREE_PAL, groundDecor, season } from '../features/seasonal.js';
import { IL } from '../eggs/icon-labels.js';

/* ======= Map drawing ======= */
const X0=-700,X1=2300,GY=800;   /* scenery edges, and the ground line */
/* Coins float in an arc over the blocks. The coin easter egg counts them, so add or remove freely. */
const COINS=[[354,540],[402,522],[450,516],[498,522],[546,540]];
/* The row of blocks: three bricks (an easter egg needs all three) around the question block */
const BLOCKS=[[378,584,'b'],[426,584,'q'],[474,584,'b'],[522,584,'b']];

const ks=id=>{const a=new Set([D.st[id].line,...L.filter(l=>l.pts.includes(id)).map(l=>l.k)]);if(a.has('u'))a.add('p');return [...a].join(' ')};
function focusLine(k){S.focus=k||'';document.querySelectorAll('#map [data-ks]').forEach(el=>el.classList.toggle('dim',!!S.focus&&!el.dataset.ks.split(' ').includes(S.focus)));document.querySelectorAll('#map .sign').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.focus))}
/* A soft city skyline far behind the map: [x, width, height] blocks repeated along the horizon, with a few lit windows at night */
function skyline(){const B=[[0,70,90],[70,46,150],[116,84,64],[200,54,190],[254,66,110],[320,96,74],[416,50,136],[466,74,98],[540,60,56]];let o='',w='';
  for(let x=X0,n=0;x<X1;x+=600,n++)B.forEach(([dx,bw,bh],i)=>{const h=bh+((n*37+i*23)%5)*8;o+=`<rect x="${x+dx}" y="${GY-h}" width="${bw}" height="${h}"/>`;
    if((i+n)%2)for(let k=0;k<3;k++)w+=`<rect x="${x+dx+12+((k*17+i*5)%(bw-24))}" y="${GY-h+16+k*20}" width="6" height="8"/>`});
  return `<g id="pCity" aria-hidden="true" pointer-events="none"><g fill="var(--city)">${o}</g><g class="citylights" fill="#ffe27a">${w}</g></g>`}
/* Labels sit under their station unless the station gives lx/ly; icons sit above it unless it gives ix/iy */
const labelAt=t=>t.lx===undefined?[t.x,t.y+52,'middle']:[t.lx,t.ly,t.la||(t.lx===t.x?'middle':'start')];
const iconAt=t=>[t.ix??t.x,t.iy??t.y-64];
function draw(){
  let s=`<defs><pattern id="brick" width="44" height="22" patternUnits="userSpaceOnUse"><rect width="44" height="22" fill="#c8642c"/><rect width="44" height="3" fill="#6e2f12"/><rect y="11" width="44" height="3" fill="#6e2f12"/><rect width="3" height="11" fill="#6e2f12"/><rect x="22" y="11" width="3" height="11" fill="#6e2f12"/><rect x="6" y="5" width="12" height="2" fill="#e8925a"/></pattern></defs>`;
  let st='';for(let i=0;i<46;i++){const z=i%4?3:5;st+=`<rect x="${X0+(i*811)%(X1-X0)}" y="${20+(i*167)%560}" width="${z}" height="${z}" fill="#fff" opacity="${i%3?.4:.8}"/>`}
  s+=`<g id="pStars"><g id="stars">${st}</g></g><g id="pSky"><g id="sun">${hit('sun',110,95,7,10)}${spr('sun',110,95,7)}</g><g id="moon">${hit('moon',110,95,7,10)}${spr('moon',110,95,7)}</g></g><g id="pClouds">`;
  [[-330,150,7],[330,70,6],[1270,80,6],[1560,190,7],[1980,120,7]].forEach(([x,y,z],i)=>{s+=`<g class="cloud" style="animation-delay:-${i*1.7}s">${spr('cloud',x,y,z)}</g>`});
  s+='</g>'+skyline()+season();
  s+=`<rect x="${X0}" y="${GY+4}" width="${X1-X0}" height="400" fill="var(--ground)"/><rect x="${X0}" y="${GY}" width="${X1-X0}" height="12" fill="var(--grass)"/>`;
  for(let x=X0;x<X1;x+=74)s+=`<rect x="${x}" y="${GY+24+((x-X0)%3)*9}" width="10" height="7" fill="var(--dirt)"/>`;
  const tp=TREE_PAL[SEASON];[[-420,6],[-60,6],[30,5],[1575,6],[1660,5],[2010,6]].forEach(([x,z])=>{s+=spr('tree',x,GY-6*z+2,z,tp)});s+=groundDecor();
  let b=0;BLOCKS.forEach(([x,y,k])=>{s+=k==='q'?`<g class="qb" id="qb" role="button" tabindex="0" aria-label="Question block: fun fact">${hit('q',x,y,5,2)}${spr('q',x,y,5)}</g>`
    :`<g class="brick" data-b="${b++}"><rect x="${x-22}" y="${y-22}" width="44" height="44" fill="url(#brick)" stroke="#3a180a" stroke-width="3"/></g>`});
  COINS.forEach(([x,y],i)=>{const g=S.got.includes(i);s+=`<g class="coin${g?' got':''}" data-c="${i}" role="button" tabindex="${g?-1:0}" aria-label="Collect coin">${hit('coin',x,y,4,6)}${spr('coin',x,y,4)}</g>`});
  L.forEach((l,i)=>{const d=pathD(TRACKS[i]),c=D.lines[l.k][1];s+=`<g class="track" data-ks="${l.k==='u'?'p u':l.k}">`;
    s+=l.dash?`<path d="${d}" stroke="${c}" stroke-width="10" fill="none" stroke-dasharray="16 12"/>`:`<path d="${d}" stroke="#1b1b2f" stroke-width="24"/><path d="${d}" stroke="${c}" stroke-width="15"/><path d="${d}" stroke="#fff" stroke-opacity=".28" stroke-width="3"/>`;s+='</g>'});
  /* Line name signs, on the track itself like a real network map. Click one to highlight that line. */
  L.forEach(l=>{if(!l.sign)return;const [x,y]=l.sign,[n,c]=D.lines[l.k],w=n.length*14+26;
    s+=`<g class="sign" data-k="${l.k}" data-ks="${l.k}" role="button" tabindex="0" aria-pressed="false" aria-label="Highlight the ${esc(n)} line"><rect x="${x-w/2}" y="${y-18}" width="${w}" height="36" fill="${c}" stroke="#1b1b2f" stroke-width="4"/><text x="${x+1}" y="${y+6}" text-anchor="middle">${esc(n)}</text></g>`});
  for(const id in D.st){const t=D.st[id];if(!t.icon)continue;const [ix,iy]=iconAt(t);s+=`<g data-sid="${id}" data-ks="${ks(id)}"${IL[t.icon]?` class="ico ${t.icon}" role="button" tabindex="0" aria-label="${IL[t.icon]}"`:''}>${IL[t.icon]?hit(t.icon,ix,iy,4.5,8):''}${spr(t.icon,ix,iy,4.5)}</g>`}
  s+=`<g id="train"${S.egg?' class="gold"':''}>${train()}</g>`;
  for(const id in D.st){const t=D.st[id],c=D.lines[t.line][1],seen=S.visited.includes(id)?' seen':'',[lx,ly,la]=labelAt(t);let m;
    if(t.kind==='hub')m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="28" fill="#fff" stroke="#1b1b2f" stroke-width="6"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="15" fill="#fff" stroke="#e04848" stroke-width="7"/>`;
    else if(t.kind==='inter')m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="22" fill="#fff" stroke="#1b1b2f" stroke-width="6"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="10" fill="#fff" stroke="${c}" stroke-width="6"/>`;
    else if(t.kind==='soon')m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="18" fill="var(--sky)" stroke="${c}" stroke-width="5" stroke-dasharray="6 4"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="5" fill="${c}"/>`;
    else if(t.kind==='end')m=`<rect class="ring" x="${t.x-30}" y="${t.y-9}" width="60" height="18" fill="${c}" stroke="#1b1b2f" stroke-width="4"/><rect class="dot" x="${t.x-6}" y="${t.y-4}" width="12" height="8" fill="#fff"/>`;
    else m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="19" fill="${c}" stroke="#1b1b2f" stroke-width="5"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="8" fill="#fff" fill-opacity=".9"/>`;
    s+=`<g class="st${seen}" data-id="${id}" data-sid="${id}" data-ks="${ks(id)}" role="button" tabindex="0" aria-label="${esc(t.name)} station">${m}</g>`;
    s+=`<text data-sid="${id}" data-ks="${ks(id)}" class="lbl${t.kind==='hub'?' big':''}" x="${lx}" y="${ly}" text-anchor="${la}">${esc(t.name)}</text>`}
  $('map').innerHTML=s;
  place(D.st[S.at].x,D.st[S.at].y);
  focusLine(S.focus);
}

export { ks, focusLine, draw, COINS };
