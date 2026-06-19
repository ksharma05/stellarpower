// One-off: convert generated PNG art into web-ready WebP/JPG in public/images.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";

const SRC =
  "/home/khushal/.cursor/projects/home-khushal-Desktop-Client-Projects-Stellar/assets";
const OUT = "public/images";
const CH = `${OUT}/chapters`;

await mkdir(CH, { recursive: true });

const chapters = [
  "hero",
  "problem",
  "solution",
  "services",
  "packages",
  "proof",
  "contact",
];

for (const name of chapters) {
  const src = `${SRC}/${name}.png`;
  if (!existsSync(src)) {
    console.warn(`missing ${src}`);
    continue;
  }
  await sharp(src)
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(`${CH}/${name}.webp`);
  console.log(`chapters/${name}.webp`);
}

// fallback hero
await sharp(`${SRC}/fallback-hero.png`)
  .resize({ width: 1920, withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile(`${OUT}/fallback-hero.webp`);
console.log("fallback-hero.webp");

// OG image: exact 1200x630 jpg
await sharp(`${SRC}/og-image.png`)
  .resize(1200, 630, { fit: "cover" })
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(`${OUT}/og-image.jpg`);
console.log("og-image.jpg");
