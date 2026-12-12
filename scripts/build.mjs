import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const publicDir = join(root, "public");

// Source files that must not be published: heavy originals and unused art.
const SKIP = new Set([
  "fondo-card.png",
  "fondo-card1.png",
  "fondo-card2.jpg",
  "ejemplo-card.jpeg",
  "amorah-logo.png"
]);

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const file of ["index.html", "styles.css", "_headers"]) {
  if (existsSync(join(root, file))) {
    await cp(join(root, file), join(dist, file));
  }
}

await cp(publicDir, join(dist, "public"), {
  recursive: true,
  filter: (src) => {
    const name = src.split(/[\\/]/).pop();
    return !SKIP.has(name);
  }
});

const files = await readdir(dist, { recursive: true });
console.log(`dist/ listo · ${files.length} archivos`);
