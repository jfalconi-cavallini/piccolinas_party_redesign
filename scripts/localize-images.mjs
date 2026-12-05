// Downloads the redesign's generated images into /public/images/site and
// switches lib/media.ts to serve them locally.  Usage: npm run localize-images
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const mediaFile = path.join(root, "lib", "media.ts");
const outDir = path.join(root, "public", "images", "site");

const src = await readFile(mediaFile, "utf8");
const cdn = src.match(/const CDN = "([^"]+)"/)?.[1];
const block = src.match(/remoteFiles = \{([\s\S]*?)\} as const/)?.[1];
if (!cdn || !block) throw new Error("Could not read lib/media.ts");

const entries = [...block.matchAll(/(\w+):\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]);
await mkdir(outDir, { recursive: true });

for (const [key, file] of entries) {
  const res = await fetch(cdn + file);
  if (!res.ok) throw new Error(`Failed to download ${key}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(path.join(outDir, `${key}.png`), buf);
  console.log(`saved public/images/site/${key}.png (${Math.round(buf.length / 1024)} KB)`);
}

await writeFile(mediaFile, src.replace("export const USE_LOCAL = false;", "export const USE_LOCAL = true;"));
console.log("\nDone. lib/media.ts now serves images from /public/images/site.");
