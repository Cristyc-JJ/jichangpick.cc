import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

function walkHtml(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walkHtml(distDir);
const titles = new Map();
const descriptions = new Map();
const errors = [];
const warnings = [];

for (const file of htmlFiles) {
  const rel = '/' + path.relative(distDir, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');

  // 1. Title check
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`Missing <title>: ${rel}`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      errors.push(`Duplicate <title> "${t}" on ${rel} and ${titles.get(t)}`);
    } else {
      titles.set(t, rel);
    }
  }

  // 2. Meta description check
  const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`Missing meta description: ${rel}`);
  } else {
    const d = descMatch[1].trim();
    if (descriptions.has(d)) {
      errors.push(`Duplicate meta description on ${rel} and ${descriptions.get(d)}`);
    } else {
      descriptions.set(d, rel);
    }
  }

  // 3. Single H1 check
  const h1s = html.match(/<h1[\s>]/gi) || [];
  if (h1s.length !== 1) {
    errors.push(`Expected 1 <h1>, found ${h1s.length}: ${rel}`);
  }

  // 4. Canonical check
  if (!/<link rel="canonical" href="https:\/\/jichangpick\.cc/i.test(html)) {
    errors.push(`Missing or invalid canonical: ${rel}`);
  }

  // 5. Image alt check
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  for (const img of imgs) {
    if (!/\balt="/i.test(img)) {
      errors.push(`Image missing alt attribute on ${rel}: ${img.slice(0, 80)}`);
    }
  }

  // 6. Internal link existence check
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/gi)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href === '/' || href === '/favicon.svg' || href === '/apple-touch-icon.png' || href === '/rss.xml') continue;
    const clean = href.replace(/^\//, '');
    const candidateFile = path.join(distDir, clean);
    const candidateIndex = path.join(distDir, clean, 'index.html');
    if (!fs.existsSync(candidateFile) && !fs.existsSync(candidateIndex)) {
      errors.push(`Broken internal link "${href}" on ${rel}`);
    }
  }
}

console.log(`Audited ${htmlFiles.length} HTML files.`);
console.log(`Unique titles: ${titles.size}, Unique descriptions: ${descriptions.size}`);
if (warnings.length) console.warn('Warnings:\n' + warnings.join('\n'));
if (errors.length) {
  console.error('AUDIT ERRORS:\n' + errors.join('\n'));
  process.exit(1);
} else {
  console.log('AUDIT PASS: 0 errors found across all pages.');
}
