// Phase 5: generate AVIF variants alongside existing WebP/JPG for smaller
// downloads. Run: npm run optimize:images
import sharp from "sharp";
import { readdir } from "node:fs/promises";
import { join, extname, basename, dirname } from "node:path";

const ROOTS = ["public/images", "public/images/chapters"];

async function processDir(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (!e.isFile()) continue;
    const ext = extname(e.name).toLowerCase();
    if (![".webp", ".jpg", ".jpeg", ".png"].includes(ext)) continue;
    const src = join(dir, e.name);
    const out = join(dirname(src), `${basename(e.name, ext)}.avif`);
    await sharp(src).avif({ quality: 55, effort: 4 }).toFile(out);
    console.log(`avif: ${out}`);
  }
}

for (const r of ROOTS) {
  await processDir(r);
}
console.log("done.");
