/* Metro lines and tracks: each line's name and colour, and the tracks the train rides between stations. */

/* Line key → [display name, colour] */
export const lines = {
  p: ['Projects', '#f0642e'],
  l: ['Labs', '#2f80d8'],
  j: ['Journey', '#7d5cf0'],
  s: ['Skills', '#2fae5c'],
  u: ['Under construction', '#8a8f9c']
};

/* Tracks. pts lists station ids in riding order; an [x, y] pair is a bend or an end point with no station.
   Two tracks sharing a station make it an interchange. dash: 1 draws a dashed "under construction" track. */
export const tracks = [
  { k: 's', pts: ['py', 'gdg', 'ai', 'apis', 'web'] },
  { k: 'l', pts: ['campus', 'discord', [200, 600], 'unity', 'arduino'] },
  { k: 'p', pts: [[80, 380], 'campus', 'krishi', 'central', 'vibe', 'nifty'] },
  { k: 'u', pts: ['nifty', 'soon'], dash: 1 },
  { k: 'j', pts: ['c12', 'gdg', 'tark', 'central', 'intern', 'contact'] }
];
