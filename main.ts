// news-image-20261129 entry program.
// Copies the bundled poster (entry.png next to this file) to /output/entry.png.
// Node standard library only; no network access. Deterministic: the output
// bytes are always identical to the bundled entry.png.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = "/output/entry.png";

if (!existsSync(source)) {
  console.error(`entry.png not found next to main.ts: ${source}`);
  process.exit(1);
}

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);

const sourceSize = statSync(source).size;
const targetSize = statSync(target).size;
if (sourceSize !== targetSize) {
  console.error(`Copy size mismatch: source ${sourceSize} bytes, target ${targetSize} bytes`);
  process.exit(1);
}

console.log(`Wrote ${target} (${targetSize} bytes)`);
