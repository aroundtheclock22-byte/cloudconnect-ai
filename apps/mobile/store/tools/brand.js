// Shared artwork for the app icon, store icon and feature graphic.
// Handset path: Material Design "call" icon (Apache-2.0), 24x24 viewBox.
const HANDSET = 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z';

/** The mark (handset + signal arcs + AI spark) drawn in a 1024 box, centred, scaled by `s` (1 = icon size). */
function mark({ color = '#fff', s = 1, spark = '#FDE68A' } = {}) {
  const k = 1024 * 0.5 * s / 24; // handset width = 50% of the canvas at s=1
  const ox = 512 - 12 * k - 40 * s, oy = 512 - 12 * k + 40 * s;
  return `
    <g transform="translate(${ox} ${oy}) scale(${k})"><path d="${HANDSET}" fill="${color}"/></g>
    <g fill="none" stroke="${color}" stroke-linecap="round" stroke-width="${46 * s}" transform="translate(${512 - 40 * s} ${512 + 40 * s})">
      <path d="M ${80 * s} ${-250 * s} A ${170 * s} ${170 * s} 0 0 1 ${250 * s} ${-80 * s}"/>
      <path d="M ${80 * s} ${-380 * s} A ${300 * s} ${300 * s} 0 0 1 ${380 * s} ${-80 * s}"/>
    </g>
    ${spark ? `<g transform="translate(${512 + 300 * s} ${512 - 300 * s}) scale(${s})"><path d="M0 -70 C 10 -18 18 -10 70 0 C 18 10 10 18 0 70 C -10 18 -18 10 -70 0 C -18 -10 -10 -18 0 -70 Z" fill="${spark}"/></g>` : ''}`;
}
const GRADIENT = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B6BFF"/><stop offset="0.55" stop-color="#2550EB"/><stop offset="1" stop-color="#5B21B6"/></linearGradient></defs>`;
const svg = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;

module.exports = { mark, GRADIENT, svg };
