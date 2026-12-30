/* Map easter eggs: train honk, sun/moon switch, the three bricks, the question block, the locked stage,
   the Konami code and the console message. The map's click handler in js/main.js calls the first four. */
import { D, S } from '../core/state.js';
import { $ } from '../core/utils.js';
import { beep } from '../core/sound.js';
import { hud, toast } from '../core/hud.js';
import { linkedIn } from '../core/links.js';
import { toNight } from '../features/day-night.js';
import { boom } from './coins.js';

/* ======= Map click eggs ======= */
function honk(){const h=$('th');h.classList.remove('hop');void h.getBBox();h.classList.add('hop');S.honk=(S.honk||0)+1;beep(330,.15);setTimeout(()=>beep(262,.2),160);if(S.honk===1){S.score+=150;hud()}toast(S.honk%5===0?'The driver politely asks you to stop poking the train.':'Choo choo! All aboard.')}
function sunMoon(){toNight(!S.night);beep(S.night?440:880,.12);toast(S.night?'You switched off the sun. Night service begins.':'Good morning! Day service resumes.')}
function bumpBrick(bk){bk.classList.remove('bump');void bk.getBBox();bk.classList.add('bump');beep(200,.06);const i=+bk.dataset.b;S.bk=S.bk||[];if(!S.bk.includes(i)){S.bk.push(i);S.score+=50;hud();if(S.bk.length===3){S.score+=500;hud();toast('All three bricks bumped! +500. You really do read every pixel.')}}}
function questionBlock(qb){qb.classList.remove('bump');void qb.getBBox();qb.classList.add('bump');if(!S.q){S.q=1;S.score+=500;hud()}beep(660,.1);toast('Fun fact: '+D.facts[Math.floor(Math.random()*D.facts.length)])}
$('stage').onclick=()=>{beep(220,.12);toast('Stage 1-2 is locked. It opens when the next project ships.')};
const KC=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];let kp=0;
document.addEventListener('keydown',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;kp=k===KC[kp]?kp+1:(k===KC[0]?1:0);if(kp===KC.length){kp=0;if(S.express)return;boom();if(!S.kon){S.kon=1;S.score+=3000;hud()}toast('Konami code! +30 lives… well, +3000 points.')}});
try{console.log('%cZych Metro','font:16px monospace;color:#ffcf4a;background:#1b1b2f;padding:4px 8px','\nPeeking under the hood? You\'re my kind of person. Say hi on LinkedIn: '+linkedIn())}catch(e){}

export { honk, sunMoon, bumpBrick, questionBlock };
