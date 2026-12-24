/* The "Now boarding" ticker on the platform sign under the map. */
import { D } from '../core/state.js';
import { $, esc } from '../core/utils.js';

/* ======= Ticker ======= */
$('tk').innerHTML=[...D.ticker,...D.ticker].map(t=>`<span>▸ ${esc(t)}</span>`).join('');

