/* Pixel icons for the HUD buttons (sun, moon, sound on, sound off). */
/* ======= Icons ======= */
const pix=(d,c)=>`<svg viewBox="0 0 8 8" width="22" height="22" aria-hidden="true" shape-rendering="crispEdges"><path d="${d}" fill="${c}"/></svg>`;
const ICON={moon:pix('M3 0h3v1H3zM2 1h2v1H2zM1 2h2v4H1zM2 6h2v1H2zM3 7h3v1H3zM6 6h1v1H6z','#3b3f8f'),sun:pix('M3 0h2v1H3zM3 7h2v1H3zM0 3h1v2H0zM7 3h1v2H7zM2 2h4v4H2zM1 1h1v1H1zM6 1h1v1H6zM1 6h1v1H1zM6 6h1v1H6z','#e09a00'),
  son:pix('M0 3h2v2H0zM2 2h1v4H2zM3 1h1v6H3zM5 2h1v1H5zM6 3h1v2H6zM5 5h1v1H5z','#1b1b2f'),soff:pix('M0 3h2v2H0zM2 2h1v4H2zM3 1h1v6H3zM5 2h1v1H5zM7 2h1v1H7zM6 3h1v2H6zM5 5h1v1H5zM7 5h1v1H7z','#8a8f9c')};

export { pix, ICON };
