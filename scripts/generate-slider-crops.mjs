import { mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PAIR_DIR = path.join(ROOT, "public", "images", "real", "pairs", "crown-repair-pair");
const WIDTH = 860;
const HEIGHT = 645;

async function exists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

const beforeCandidates = [
  path.join(ROOT, "photos", "crown repair before.jpeg"),
  path.join(ROOT, "photos", "crown-repair-before.jpeg"),
];
const afterCandidates = [
  path.join(ROOT, "photos", "crown repair after.jpeg"),
  path.join(ROOT, "photos", "crown-repair-after.jpeg"),
];

async function firstExisting(paths) {
  for (const filePath of paths) {
    if (await exists(filePath)) {
      return filePath;
    }
  }
  return null;
}

const before = await firstExisting(beforeCandidates);
const after = await firstExisting(afterCandidates);

if (!before || !after) {
  console.log("Crown pair sources not found in photos/. Skipping slider crops.");
  process.exit(0);
}

await mkdir(PAIR_DIR, { recursive: true });

async function writeMatched(input, name) {
  const buffer = await readFile(input);
  await sharp(buffer)
    .rotate()
    .resize(WIDTH, HEIGHT, { fit: "cover", position: "top" })
    .webp({ quality: 80 })
    .toFile(path.join(PAIR_DIR, `${name}.webp`));
  console.log(`Wrote ${name}.webp`);
}

await writeMatched(before, "before");
await writeMatched(after, "after");
