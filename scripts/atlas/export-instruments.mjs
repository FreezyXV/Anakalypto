import sharp from "sharp";
import { fileURLToPath } from "node:url";
for (const name of ["anemo", "alti", "vario"]) {
  const input = fileURLToPath(new URL(`./${name}.png`, import.meta.url));
  const dest = fileURLToPath(new URL(`../../public/atlas/${name}.webp`, import.meta.url));
  await sharp(input).webp({ quality: 94, alphaQuality: 99 }).toFile(dest);
}
