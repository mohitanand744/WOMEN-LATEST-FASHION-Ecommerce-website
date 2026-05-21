import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, 'public');

async function optimizeImages() {
  console.log('Optimizing images in public directory...');
  const files = fs.readdirSync(publicDir);

  for (const file of files) {
    if (file.toLowerCase().endsWith('.png') && file !== 'favicon.png' && file !== 'paymentCards.png') {
      const inputPath = path.join(publicDir, file);
      const outputPath = path.join(publicDir, file.replace(/\.png$/i, '.webp'));

      try {
        await sharp(inputPath)
          .webp({ quality: 80 })
          .toFile(outputPath);
        
        console.log(`Converted ${file} to ${path.basename(outputPath)}`);
        
        // Remove the original png to save space, but only if it's large (to prevent deleting small icons if any)
        const stats = fs.statSync(inputPath);
        if (stats.size > 100 * 1024) { // larger than 100kb
          fs.unlinkSync(inputPath);
          console.log(`Deleted original large png: ${file}`);
        }
      } catch (error) {
        console.error(`Error converting ${file}:`, error);
      }
    }
  }
  console.log('Image optimization complete.');
}

optimizeImages();
