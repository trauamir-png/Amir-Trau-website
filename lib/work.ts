import fs from "node:fs";
import path from "node:path";

const WORK_DIR = path.join(process.cwd(), "public", "images", "work");
const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif)$/i;

// Read at build time: drop images into public/images/work and they appear on the next build.
export function getWorkImages(): string[] {
  try {
    return fs
      .readdirSync(WORK_DIR)
      .filter((file) => IMAGE_EXT.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => `/images/work/${encodeURIComponent(file)}`);
  } catch {
    return [];
  }
}
