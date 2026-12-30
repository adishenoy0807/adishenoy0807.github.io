/* Metro lines and tracks: each line's name and colour, and the tracks the train rides between stations. */

/* Line key → [display name, colour] */
export const lines = {
  p: ['Projects', '#f0642e'],
  j: ['Journey', '#7d5cf0'],
  s: ['Skills', '#2fae5c'],
  u: ['Under construction', '#8a8f9c']
};

/* Tracks. pts lists station ids in riding order; an [x, y] pair is a turn (drawn rounded) or an end point with no station.
   Two tracks sharing a station make it an interchange. dash: 1 draws a dashed "under construction" track.
   sign: [x, y] is where the line's name sign sits on the track. */
export const tracks = [
  { k: 's', pts: ['py', [300, 265], [390, 175], 'ai', 'c12', 'apis', [1210, 175], [1300, 265], 'web'], sign: [670, 175] },
  { k: 'p', pts: ['arduino', 'discord', [110, 670], 'gdg', [110, 430], 'campus', 'krishi', 'central', 'vibe', 'nifty', [1490, 430], 'site', [1490, 670], 'unity'], sign: [415, 430] },
  { k: 'u', pts: ['unity', 'soon'], dash: 1 },
  { k: 'j', pts: ['c12', 'central', 'intern', 'contact'], sign: [800, 302] }
];
