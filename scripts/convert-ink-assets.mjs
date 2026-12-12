import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';

const brainDir = 'C:\\Users\\Administrator\\.gemini\\antigravity\\brain\\dd1df09d-28a9-42ee-8d02-6d98b768015e';
const outDir = 'c:\\Users\\Administrator\\Desktop\\jichangpick.cc\\public\\images\\ink';
fs.mkdirSync(outDir, { recursive: true });

const jobs = [
  { src: 'hero_guofeng_shuimohua_1797059811670.jpg', dest: 'hero-shanshui.webp', width: 1920, height: 1080 },
  { src: 'ink_wash_mountain_panorama_1797059808081.jpg', dest: 'hero-mountain-layer.webp', width: 1920, height: 700 },
  { src: 'shuimohua_mountain_routing_1797059814976.jpg', dest: 'edgenova-ink-feature.webp', width: 1200, height: 760 },
  { src: 'shuimohua_landscape_1797059818050.jpg', dest: 'airport-recommend.webp', width: 1000, height: 650 },
  { src: 'shuimohua_mountain_scroll_1797059834338.jpg', dest: 'airport-ranking.webp', width: 1000, height: 650 },
  { src: 'shuimohua_river_peaks_1797059816694.jpg', dest: 'airport-line.webp', width: 1000, height: 650 },
  { src: 'shuimohua_devices_mist_1797059860371.jpg', dest: 'clash-guide.webp', width: 1000, height: 650 },
  { src: 'shuimohua_milestone_path_1797059853065.jpg', dest: 'airport-beginner.webp', width: 1000, height: 650 },
  { src: 'shuimohua_handscroll_desk_1797059837063.jpg', dest: 'airport-faq.webp', width: 1000, height: 650 },
  { src: 'shuimohua_archive_mountains_1797059845486.jpg', dest: 'brand-archive.webp', width: 1000, height: 650 },
];

for (const job of jobs) {
  const srcPath = path.join(brainDir, job.src);
  if (!fs.existsSync(srcPath)) {
    console.warn(`Missing: ${srcPath}`);
    continue;
  }
  await sharp(srcPath)
    .resize(job.width, job.height, { fit: 'cover', position: 'center' })
    .webp({ quality: 84 })
    .toFile(path.join(outDir, job.dest));
  console.log(`Converted -> ${job.dest} (${job.width}x${job.height})`);
}

// Generate OG image (1200x630) and Apple Touch Icon (180x180)
const heroSrc = path.join(brainDir, 'hero_guofeng_shuimohua_1797059811670.jpg');
if (fs.existsSync(heroSrc)) {
  await sharp(heroSrc)
    .resize(1200, 630, { fit: 'cover', position: 'center' })
    .webp({ quality: 85 })
    .toFile('c:\\Users\\Administrator\\Desktop\\jichangpick.cc\\public\\og-image.webp');
  console.log('Generated -> public/og-image.webp (1200x630)');
}

const squareSvg = 'c:\\Users\\Administrator\\Desktop\\jichangpick.cc\\public\\images\\ink\\logo-square.svg';
if (fs.existsSync(squareSvg)) {
  await sharp(squareSvg)
    .resize(180, 180)
    .png()
    .toFile('c:\\Users\\Administrator\\Desktop\\jichangpick.cc\\public\\apple-touch-icon.png');
  console.log('Generated -> public/apple-touch-icon.png (180x180)');
}
