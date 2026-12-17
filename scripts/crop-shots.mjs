// Crops the repository's public monitor screenshots into legible regions.
// Source images: docs/screenshots/ of the PEROVOWL repository (copy them into src/assets/ first).
import sharp from 'sharp';
await sharp('src/assets/monitor-dft-cribado.png').extract({ left: 0, top: 195, width: 1690, height: 1070 }).toFile('src/assets/shot-screening.png');
await sharp('src/assets/monitor-dft-estructura.png').extract({ left: 640, top: 215, width: 1830, height: 1160 }).toFile('src/assets/shot-structure.png');
console.log('ok');
