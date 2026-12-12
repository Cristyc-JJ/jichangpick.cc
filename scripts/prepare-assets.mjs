import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const brainDir = 'C:\\Users\\Administrator\\.gemini\\antigravity\\brain\\dd1df09d-28a9-42ee-8d02-6d98b768015e';
const inkDir = 'c:\\Users\\Administrator\\Desktop\\jichangpick.cc\\public\\images\\ink';
const artDir = 'c:\\Users\\Administrator\\Desktop\\jichangpick.cc\\public\\images\\articles';
const brandDir = 'c:\\Users\\Administrator\\Desktop\\jichangpick.cc\\public\\images\\brands';

fs.mkdirSync(artDir, { recursive: true });
fs.mkdirSync(brandDir, { recursive: true });

// 1. Resize hero-shanshui.webp to 1920x900
await sharp(path.join(brainDir, 'hero_guofeng_shuimohua_1797059811670.jpg'))
  .resize(1920, 900, { fit: 'cover', position: 'center' })
  .webp({ quality: 84 })
  .toFile(path.join(inkDir, 'hero-shanshui.webp'));
console.log('Resized hero-shanshui.webp -> 1920x900');

// 2. Convert 16:9 (1200x675) article covers
const covers = [
  ['shuimohua_mountain_scroll_1797059834338.jpg', 'ranking-guide.webp'],
  ['shuimohua_still_life_v2_1797059872182.jpg', 'pricing-calc.webp'],
  ['shuimohua_archive_mountains_1797059845486.jpg', 'brand-verify.webp'],
  ['shuimohua_milestone_path_1797059853065.jpg', 'budget-scene.webp'],
  ['shuimohua_river_peaks_1797059816694.jpg', 'line-arch.webp'],
  ['shuimohua_landscape_1797059818050.jpg', 'recommend-overview.webp'],
  ['shuimohua_handscroll_desk_1797059837063.jpg', 'rules-check.webp'],
  ['shuimohua_devices_mist_1797059860371.jpg', 'multi-device.webp'],
];

for (const [src, dest] of covers) {
  await sharp(path.join(brainDir, src))
    .resize(1200, 675, { fit: 'cover', position: 'center' })
    .webp({ quality: 83 })
    .toFile(path.join(artDir, dest));
}
console.log('Generated 8 16:9 (1200x675) article covers');

// 3. Create 12 square 80x80 SVG brand seal logos
const brands = [
  { slug: 'edgenova', char: '边', bg: '#B44735', fg: '#F7F2E8', border: '#963626' },
  { slug: 'jilianyun', char: '极', bg: '#516A72', fg: '#F7F2E8', border: '#3B5057' },
  { slug: 'guangnianti', char: '光', bg: '#516A72', fg: '#F7F2E8', border: '#3B5057' },
  { slug: 'sujie', char: '速', bg: '#FCF9F2', fg: '#1F1B18', border: '#516A72' },
  { slug: 'kuaili', char: '狸', bg: '#FCF9F2', fg: '#1F1B18', border: '#516A72' },
  { slug: 'kexinyun', char: '信', bg: '#FCF9F2', fg: '#1F1B18', border: '#516A72' },
  { slug: 'dalaoyun', char: '佬', bg: '#FCF9F2', fg: '#1F1B18', border: '#516A72' },
  { slug: 'yunjiexian', char: '界', bg: '#F2ECE0', fg: '#5F584F', border: '#8B8378' },
  { slug: 'huanqiuti', char: '环', bg: '#F2ECE0', fg: '#5F584F', border: '#8B8378' },
  { slug: 'shandianshu', char: '闪', bg: '#F2ECE0', fg: '#5F584F', border: '#8B8378' },
  { slug: 'liulianyun', char: '榴', bg: '#F2ECE0', fg: '#5F584F', border: '#8B8378' },
  { slug: 'shenxing', char: '神', bg: '#F2ECE0', fg: '#5F584F', border: '#8B8378' },
];

for (const b of brands) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
  <rect x="2" y="2" width="76" height="76" rx="14" fill="${b.bg}" stroke="${b.border}" stroke-width="2.5"/>
  <rect x="8" y="8" width="64" height="64" rx="10" fill="none" stroke="${b.fg}" stroke-opacity="0.22" stroke-width="1"/>
  <text x="40" y="52" font-family="serif" font-size="34" font-weight="bold" fill="${b.fg}" text-anchor="middle">${b.char}</text>
</svg>`;
  fs.writeFileSync(path.join(brandDir, `${b.slug}.svg`), svg, 'utf8');
}
console.log('Generated 12 square 80x80 SVG brand logos');
