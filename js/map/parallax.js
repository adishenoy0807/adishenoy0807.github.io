/* Cursor parallax: stars, sun/moon, clouds and seasonal effects drift gently with the mouse. */
import { $, RM } from '../core/utils.js';

/* ======= Cursor parallax ======= */
let mx=0,my=0,px=0,py=0,praf=0;
function par(){px+=(mx-px)*.1;py+=(my-py)*.1;
  [['pStars',8],['pSky',16],['pClouds',30],['pCity',10],['pSnow',20]].forEach(([id,k])=>{const g=$(id);if(g)g.setAttribute('transform',`translate(${(-px*k).toFixed(1)} ${(-py*k*.6).toFixed(1)})`)});
  praf=Math.abs(mx-px)+Math.abs(my-py)>.002?requestAnimationFrame(par):0}
if(!RM){const sc=document.querySelector('.scene');
  sc.addEventListener('pointermove',e=>{const r=$('map').getBoundingClientRect();mx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));my=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));if(!praf)praf=requestAnimationFrame(par)});
  sc.addEventListener('pointerleave',()=>{mx=my=0;if(!praf)praf=requestAnimationFrame(par)})}

