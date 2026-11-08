// Turns assets-src/hero-original.jpg into the two WebP files the page preloads.
import sharp from 'sharp';
const src = 'assets-src/hero-original.jpg';
await sharp(src).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 68 }).toFile('public/assets/img/hero-1600.webp');
await sharp(src).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 66 }).toFile('public/assets/img/hero-800.webp');
console.log('Wrote public/assets/img/hero-1600.webp and hero-800.webp');
