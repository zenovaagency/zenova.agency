/**
 * Build the project showcase images in src/assets/works/.
 *
 * - NEXA, Savore and HomeEase are design showcases supplied as ~2 MB PNGs.
 *   They are resized to 1600px wide and written as WebP, which is what
 *   astro:assets then resizes again per srcset at build time.
 * - Truplexy is not built here. It is a live site, so its pages hotlink the
 *   images truplexy.com publishes (src/lib/remote-image.ts).
 *
 * Run: node scripts/works-art.mjs <dir-with-the-original-pngs>
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const originals = process.argv[2];
if (!originals) throw new Error('Usage: node scripts/works-art.mjs <dir-with-the-original-pngs>');

const outDir = fileURLToPath(new URL('../src/assets/works/', import.meta.url));
await mkdir(outDir, { recursive: true });

const webp = { quality: 82, effort: 6 };

/**
 * Each project gets three images, one per tile frame on /work (see .tile--img in
 * work/index.astro). The default is the full showcase; small and wide are crops
 * of the lead screen at the frame's ratio, so the picture fills its frame
 * instead of being cut by it. `-full` is the whole showcase at its own ratio,
 * for the detail page, where nothing should be cropped or padded.
 */
const FRAMES = { feature: 1.1, small: 1.8, wide: 1.5 };
const OUT_W = 1600;

/** Crop rects are [left, top, width] in source pixels; the height follows the frame ratio. */
const SHOWCASES = {
  'nexa-properties': {
    from: 'Nexa Properties Real Estate UI Showcase.png',
    small: [12, 12, 870],
    wide: [12, 12, 870],
  },
  savore: {
    from: 'Savoré Restaurant App Showcase.png',
    small: [0, 0, 1312],
    wide: [0, 0, 1312],
  },
  homeease: {
    from: 'HomeEase Services UI Showcase.png',
    small: [30, 14, 630],
    wide: [30, 14, 630],
  },
};

async function write(input, name, ratio) {
  const info = await sharp(input)
    .resize(OUT_W, Math.round(OUT_W / ratio), { fit: 'cover', position: 'top' })
    .webp(webp)
    .toFile(path.join(outDir, name));
  console.log(`${name}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB`);
}

/** A crop of `file` at the frame's ratio. */
const crop = (file, [left, top, width], ratio) =>
  sharp(file).extract({ left, top, width, height: Math.round(width / ratio) }).toBuffer();

for (const [slug, { from, small, wide }] of Object.entries(SHOWCASES)) {
  const file = path.join(originals, from);
  const { width, height } = await sharp(file).metadata();
  // The full showcase, padded with its own background colour where its ratio
  // differs from the feature frame's, never cropped.
  const bg = await sharp(file).extract({ left: 1, top: 1, width: 1, height: 1 }).raw().toBuffer();
  const needH = Math.round(width / FRAMES.feature);
  const padded = await sharp(file)
    .extend({
      top: Math.max(0, Math.floor((needH - height) / 2)),
      bottom: Math.max(0, Math.ceil((needH - height) / 2)),
      background: { r: bg[0], g: bg[1], b: bg[2] },
    })
    .toBuffer();
  await write(padded, `${slug}.webp`, FRAMES.feature);
  await write(file, `${slug}-full.webp`, width / height);
  await write(await crop(file, small, FRAMES.small), `${slug}-small.webp`, FRAMES.small);
  await write(await crop(file, wide, FRAMES.wide), `${slug}-wide.webp`, FRAMES.wide);
}
