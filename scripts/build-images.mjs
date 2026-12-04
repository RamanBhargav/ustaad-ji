import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const INPUT_DIR = path.resolve('src/assets/food');
const OUTPUT_DIR = path.resolve('public/images/food');
const MANIFEST_PATH = path.resolve('src/data/imageManifest.js');
const WIDTHS = [480, 768, 1280];

async function run() {
  fs.mkdirSync(INPUT_DIR, { recursive: true });
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const files = fs
    .readdirSync(INPUT_DIR)
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

  const manifest = {};

  for (const file of files) {
    const slot = path.basename(file, path.extname(file));
    const inputPath = path.join(INPUT_DIR, file);
    manifest[slot] = true;

    for (const width of WIDTHS) {
      await sharp(inputPath)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(OUTPUT_DIR, `${slot}-${width}.webp`));

      await sharp(inputPath)
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: 62 })
        .toFile(path.join(OUTPUT_DIR, `${slot}-${width}.avif`));
    }
    console.log(`Processed ${slot} -> WebP & AVIF (${WIDTHS.join(', ')}w)`);
  }

  const content = `export const availableImageSlots = ${JSON.stringify(manifest, null, 2)};\n`;
  fs.writeFileSync(MANIFEST_PATH, content, 'utf8');
  console.log(`Updated ${MANIFEST_PATH} with ${Object.keys(manifest).length} slot(s).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
