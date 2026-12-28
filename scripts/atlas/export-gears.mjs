import sharp from "sharp";
import { fileURLToPath } from "node:url";

for (const [file, name] of [
  ["gear-12", "roue-12"],
  ["gear-18", "roue-18"],
  ["rotor", "rotor"],
]) {
  const source = fileURLToPath(new URL(`./${file}.png`, import.meta.url));
  const dest = fileURLToPath(new URL(`../../public/atlas/${name}.webp`, import.meta.url));
  await sharp(source).webp({ quality: 93, alphaQuality: 99 }).toFile(dest);
}
