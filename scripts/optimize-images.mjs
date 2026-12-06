import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { importedGarments } from '../src/data/garments.imported.ts';

const publicDir = path.resolve('public');
const sourceDir = path.join(publicDir, 'prendas');
const outputDir = path.join(publicDir, 'optimized');
await mkdir(outputDir, { recursive: true });

const localImages = [...new Set(importedGarments
  .map(({ imageUrl }) => imageUrl)
  .filter((url) => url?.startsWith('/prendas/')) )];
let sourceBytes = 0;
let optimizedBytes = 0;

for (const imageUrl of localImages) {
  const filename = path.basename(decodeURIComponent(imageUrl.slice('/prendas/'.length)));
  const sourcePath = path.join(sourceDir, filename);
  const outputName = filename.replace(/\.(?:jpe?g|png)$/i, '.webp');
  const outputPath = path.join(outputDir, outputName);
  const source = await stat(sourcePath);
  await sharp(sourcePath)
    .rotate()
    .resize({ width: 1200, height: 1600, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(outputPath);
  const output = await stat(outputPath);
  sourceBytes += source.size;
  optimizedBytes += output.size;
}

console.log(`Image optimization: ${localImages.length} files, ${(sourceBytes / 1024 / 1024).toFixed(2)} MiB → ${(optimizedBytes / 1024 / 1024).toFixed(2)} MiB (${(100 - optimizedBytes / sourceBytes * 100).toFixed(1)}% smaller)`);
