/* The "Now boarding" ticker under the HUD. */
import { D } from '../core/state.js';
import { $, esc } from '../core/utils.js';

/* ======= Ticker ======= */
$('tk').innerHTML=[...D.ticker,...D.ticker].map(t=>`<span>▸ ${esc(t)}</span>`).join('');

