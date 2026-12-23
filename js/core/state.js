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
function save(){try{localStorage.setItem('zm',JSON.stringify({night:S.night,sound:S.sound}))}catch(e){}}

export { D, L, S, V, save, tour };
