/* Sound: chiptune beeps and the sound on/off button. */
import { S, save } from './state.js';
import { $ } from './utils.js';
import { ICON } from './icons.js';

let ac=null;
/* ======= Sound ======= */
function beep(f,d){if(!S.sound)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.value=.04;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
$('soundBtn').onclick=toggleSound;
function setSoundUI(){const b=$('soundBtn');b.innerHTML=S.sound?ICON.son:ICON.soff;b.setAttribute('aria-pressed',S.sound);b.setAttribute('aria-label',S.sound?'Sound on':'Sound off')}
function toggleSound(){S.sound=!S.sound;setSoundUI();beep(880,.08);save()}

export { beep, setSoundUI, toggleSound };
