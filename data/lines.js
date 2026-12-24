/* Metro lines and tracks: each line's name and colour, and the tracks the train rides between stations. */

/* Line key → [display name, colour] */
export const lines = {
  p: ['Projects', '#f0642e'],
  j: ['Journey', '#7d5cf0'],
  s: ['Skills', '#2fae5c'],
  u: ['Under construction', '#8a8f9c']
};

/* Tracks. pts lists station ids in riding order; an [x, y] pair is a bend or an end point with no station.
   Two tracks sharing a station make it an interchange. dash: 1 draws a dashed "under construction" track. */
export const tracks = [
  { k: 's', pts: ['py', 'ai', 'c12', 'apis', 'web'] },
  { k: 'p', pts: [[40, 380], 'arduino', 'discord', 'campus', 'krishi', 'central', 'vibe', 'nifty', 'unity'] },
  { k: 'u', pts: ['unity', 'soon'], dash: 1 },
  { k: 'j', pts: ['c12', 'central', 'intern', 'contact'] }
];
