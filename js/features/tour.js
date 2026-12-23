/* Auto-ride tour: rides through the stops in data/tour.js, pausing at each board. */
import { S, tour } from '../core/state.js';
import { $, RM } from '../core/utils.js';
import { toast } from '../core/hud.js';
import { closeM } from '../core/modal.js';
import { go } from '../map/train.js';
import { closePlanner } from './search.js';

/* ======= Auto-ride tour ======= */
const TOUR=tour; /* stop order lives in data/tour.js */let tourI=0,tourT=0;
function updPill(){$('tourpill').innerHTML=`<span>Tour · stop ${tourI+1} of ${TOUR.length}</span><button class="pxbtn" id="tourStop">Stop</button>`;$('tourStop').onclick=()=>stopTour()}
function startTour(){closePlanner();closeM();S.touring=true;document.documentElement.classList.add('touring');tourI=0;$('tourBtn').textContent='Stop the tour';$('tourpill').hidden=false;updPill();go(TOUR[0])}
function stopTour(msg){if(!S.touring)return;S.touring=false;document.documentElement.classList.remove('touring');clearTimeout(tourT);$('tourpill').hidden=true;$('tourBtn').textContent='Take the tour';if(msg)toast(msg)}
function tourNext(id){if(!S.touring||TOUR[tourI]!==id)return;clearTimeout(tourT);tourT=setTimeout(()=>{if(!S.touring)return;tourI++;if(tourI>=TOUR.length){stopTour('Tour complete! That was the whole network.');return}updPill();go(TOUR[tourI])},RM?7000:5500)}
$('tourBtn').onclick=()=>S.touring?stopTour():startTour();
document.querySelector('.mapwrap').addEventListener('pointerdown',e=>{if(S.touring&&e.isTrusted&&!e.target.closest('#tourpill'))stopTour()},true);

export { TOUR, updPill, startTour, stopTour, tourNext };
