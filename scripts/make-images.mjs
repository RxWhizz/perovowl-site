// Generates public/og-image.png and public/apple-touch-icon.png from SVG.
// Run: node scripts/make-images.mjs
import sharp from 'sharp';

const owl = (s, x, y) => `
<g transform="translate(${x} ${y}) scale(${s})" fill="none">
  <path d="M5 4.5 L11.5 9 H20.5 L27 4.5 L27.5 17.5 L16 28 L4.5 17.5 Z" stroke="#e7ecf1" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M11.5 15.5 L16 20.5 L20.5 15.5" stroke="#e7ecf1" stroke-width="1.1" opacity="0.55"/>
  <circle cx="11.5" cy="15.5" r="3.3" stroke="#3fd0c9" stroke-width="1.5"/>
  <circle cx="20.5" cy="15.5" r="3.3" stroke="#3fd0c9" stroke-width="1.5"/>
  <circle cx="11.5" cy="15.5" r="1.1" fill="#3fd0c9"/>
  <circle cx="20.5" cy="15.5" r="1.1" fill="#3fd0c9"/>
  <path d="M16 19 L17.4 20.6 L16 22.4 L14.6 20.6 Z" fill="#e7ecf1"/>
</g>`;

let lattice = '';
const S = 70, h = 35;
for (let j = 0; j < 10; j++) for (let i = 0; i < 9; i++) {
  const x = 640 + i * S, y = j * S - 20;
  lattice += `<path d="M${x} ${y - h} L${x + h} ${y} L${x} ${y + h} L${x - h} ${y} Z" fill="rgba(63,208,201,0.03)" stroke="rgba(143,163,199,0.28)"/>`;
  lattice += `<circle cx="${x}" cy="${y}" r="3" fill="rgba(231,236,241,0.45)"/>`;
}
const path = [[1,7],[2,6],[3,6],[4,5],[4,4],[5,3],[6,3],[7,2]].map(([i,j]) => [640 + i*S, j*S - 20]);
const d = path.map(([x,y],k) => `${k?'L':'M'}${x} ${y}`).join(' ');
const nodes = path.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#0b1118" stroke="#3fd0c9" stroke-width="2.5"/>`).join('');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="f" x1="0" x2="1"><stop offset="0.45" stop-color="#0b1118" stop-opacity="1"/><stop offset="0.75" stop-color="#0b1118" stop-opacity="0"/></linearGradient>
    <pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="rgba(143,163,199,0.07)"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="#0b1118"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  ${lattice}
  <path d="${d}" fill="none" stroke="rgba(63,208,201,0.18)" stroke-width="12" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="#3fd0c9" stroke-width="3" stroke-dasharray="10 7"/>
  ${nodes}
  <rect width="1200" height="630" fill="url(#f)"/>
  ${owl(2.2, 80, 70)}
  <text x="160" y="118" font-family="Consolas, 'IBM Plex Mono', monospace" font-size="26" font-weight="600" letter-spacing="6" fill="#e7ecf1">PEROVOWL</text>
  <text x="80" y="290" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="60" font-weight="600" fill="#e7ecf1" letter-spacing="-1.5">From scientific knowledge</text>
  <text x="80" y="362" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="60" font-weight="600" fill="#e7ecf1" letter-spacing="-1.5">to autonomous discovery.</text>
  <text x="80" y="440" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="25" fill="#b6c2ce">AI-native infrastructure for materials discovery</text>
  <text x="80" y="474" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="25" fill="#b6c2ce">and scientific research automation.</text>
  <rect x="80" y="540" width="28" height="2" fill="#3fd0c9"/>
  <text x="122" y="548" font-family="Consolas, 'IBM Plex Mono', monospace" font-size="18" letter-spacing="2" fill="#8796a6">EARLY-STAGE DEEP-TECH INITIATIVE</text>
</svg>`;

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#0b1118"/>${owl(0.8, 3.2, 3.2)}</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og-image.png');
await sharp(Buffer.from(icon)).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('ok');
