import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PHOTO_DIR = path.join(ROOT, "photos");
const ASSET_DIR = path.join(ROOT, "assets");
const PUBLIC_REAL = path.join(ROOT, "public", "images", "real");
const PUBLIC_AI = path.join(ROOT, "public", "images", "ai");
const WIDTHS = [640, 960, 1280];

function slugify(name) {
  return name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function exists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

async function convertDir(sourceDir, destDir, role) {
  if (!(await exists(sourceDir))) {
    console.log(`Skip ${role}: ${sourceDir} not found`);
    return;
  }

  await mkdir(destDir, { recursive: true });
  const files = (await readdir(sourceDir)).filter((file) => /\.(jpe?g|png|webp)$/i.test(file));

  for (const file of files) {
    const input = path.join(sourceDir, file);
    const slug = slugify(file);
    const buffer = await readFile(input);

    for (const width of WIDTHS) {
      const output = path.join(destDir, `${slug}-${width}.webp`);
      await sharp(buffer)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(output);
      console.log(`Wrote ${path.relative(ROOT, output)}`);
    }
  }
}

await convertDir(PHOTO_DIR, PUBLIC_REAL, "real");
await convertDir(ASSET_DIR, PUBLIC_AI, "ai");

const faviconSvg = path.join(ROOT, "public", "favicon.svg");
const brandDir = path.join(ROOT, "public", "images", "brand");
const apolloLogo = path.join(brandDir, "apollo-logo.png");
if (await exists(apolloLogo)) {
  console.log("Keep Apollo logo favicons");
} else if (await exists(faviconSvg)) {
  await mkdir(brandDir, { recursive: true });
  const svg = await readFile(faviconSvg);
  await sharp(svg).resize(192, 192).png().toFile(path.join(brandDir, "favicon-192.png"));
  await sharp(svg).resize(512, 512).png().toFile(path.join(brandDir, "favicon-512.png"));
  console.log("Wrote favicon PNGs");
}
