// GitHub Pages can't resize images on request, so every size is made ahead of time.
import { copyFile, mkdir, readdir, stat } from "node:fs/promises";
import sharp from "sharp";
import { deviceSizes, imageSizes } from "../lib/image-sizes.mjs";

const from = "public/screens";
const files = (await readdir(from)).filter((f) => f.endsWith(".webp"));
let made = 0;
for (const width of [...imageSizes, ...deviceSizes]) {
  await mkdir(`${from}/w${width}`, { recursive: true });
  for (const file of files) {
    const src = `${from}/${file}`;
    const out = `${from}/w${width}/${file}`;
    const [original, existing] = await Promise.all([stat(src), stat(out).catch(() => null)]);
    if (existing && existing.mtimeMs >= original.mtimeMs) continue;
    if ((await sharp(src).metadata()).width > width) await sharp(src).resize(width).webp({ quality: 82, effort: 6 }).toFile(out);
    else await copyFile(src, out);
    made += 1;
  }
}
console.log(`images: ${made} made`);
