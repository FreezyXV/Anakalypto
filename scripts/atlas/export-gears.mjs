import sharp from "sharp";
import { fileURLToPath } from "node:url";

for (const count of [12, 18]) {
  const source = fileURLToPath(new URL(`./gear-${count}.png`, import.meta.url));
  const dest = fileURLToPath(new URL(`../../public/atlas/roue-${count}.webp`, import.meta.url));
  await sharp(source).webp({ quality: 93, alphaQuality: 99 }).toFile(dest);
}
