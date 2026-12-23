/* Shared state: the site content (built from data/), the track layout, the visitor's progress (S), runtime values (V) and save(). */
import profile from '../../data/profile.js';
import stations from '../../data/stations.js';
import { lines, tracks } from '../../data/lines.js';
import ticker from '../../data/ticker.js';
import facts from '../../data/facts.js';
import activity from '../../data/activity.js';
import reviews from '../../data/reviews.js';
import { seasons, lightsMonths } from '../../data/seasons.js';
import tour from '../../data/tour.js';

/* ======= Content: assembled from the data/ files (edit those, not this) ======= */
const D={...profile,facts,ticker,activity,reviews,seasons,lightsMonths,lines,st:stations};
/* ======= Track layout (data/lines.js) ======= */
const L=tracks;
const S={focus:'',night:false,express:false,sound:false,visited:[],got:[],coins:0,score:0,at:'central',q:0,f:{}};
/* Runtime values shared between files: T = seconds left on the HUD timer */
const V={T:300};
/* Saved between visits (localStorage 'zm'): day/night, sound, visited stations, score and coins. v is the format version. */
const SAVE_V=1;let lastSave='';
function save(){try{const s=JSON.stringify({v:SAVE_V,night:S.night,sound:S.sound,visited:S.visited,score:S.score,coins:S.coins});if(s!==lastSave){localStorage.setItem('zm',s);lastSave=s}}catch(e){}}
/* Read what was saved. Anything missing, corrupt, out of date or for stations that no longer exist is ignored, so it can never stop the page loading. */
function loadSaved(){const o={};let p=null;try{p=JSON.parse(localStorage.getItem('zm'))}catch(e){}
  if(!p||typeof p!=='object'||Array.isArray(p))return o;
  if(typeof p.night==='boolean')o.night=p.night;if(typeof p.sound==='boolean')o.sound=p.sound;
  if(p.v===SAVE_V){const num=(x,max)=>Number.isFinite(x)&&x>=0?Math.min(Math.floor(x),max):undefined;   /* caps keep the HUD's digits */
    if(Array.isArray(p.visited))o.visited=[...new Set(p.visited.filter(id=>typeof id==='string'&&Object.prototype.hasOwnProperty.call(D.st,id)))];
    if(num(p.score,999999)!==undefined)o.score=num(p.score,999999);if(num(p.coins,999)!==undefined)o.coins=num(p.coins,999)}
  return o}

export { D, L, S, V, save, loadSaved, tour };
