import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const pub = path.join(root, 'public');
const filesToScan = [
  path.join(root, 'index.html'),
  path.join(root, 'src', 'assets', 'brand', 'brandConfig.ts'),
  path.join(root, 'src', 'data', 'profile.ts'),
  path.join(root, 'src', 'data', 'projects.ts'),
  path.join(root, 'src', 'data', 'gallery.ts'),
  path.join(root, 'src', 'data', 'experiences.ts'),
];

const missing = [];
const checked = new Set();

for (const file of filesToScan) {
  const txt = fs.readFileSync(file, 'utf-8');
  const matches = txt.matchAll(
    /['"](?:\/|\.?\/)?((?:images|models|audio|videos|cv|icons|brand)\/[^'"]+|favicon\.svg)['"]/g
  );
  for (const m of matches) {
    const rel = m[1];
    if (checked.has(rel)) continue;
    checked.add(rel);
    const full = path.join(pub, rel);
    if (!fs.existsSync(full)) missing.push(rel);
  }
}

// Verify ZERO AI-generated image filenames remain anywhere in public/
const aiForbidden = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (/avatar-creator|concept-eco|concept-tremor|concept-zenit|gemini_generated/i.test(entry.name)) {
      aiForbidden.push(path.relative(root, p));
    }
  }
}
walk(pub);

console.log(`Checked ${checked.size} public assets.`);
if (aiForbidden.length > 0) {
  console.error('FORBIDDEN AI IMAGES STILL PRESENT:', aiForbidden);
  process.exit(1);
}
if (missing.length > 0) {
  console.error('MISSING PUBLIC ASSETS:', missing);
  process.exit(1);
}
console.log('ALL REAL ASSETS EXIST & ZERO AI IMAGES FOUND.');
