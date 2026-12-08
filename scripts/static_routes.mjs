import { mkdir, readFile, writeFile } from "node:fs/promises";
const html = await readFile("dist/index.html", "utf8");
for (const route of [
  "evolution",
  "analytics",
  "proposal",
  "lab",
  "sources",
  "strategy",
  "fan-perspective",
]) {
  await mkdir(`dist/${route}`, { recursive: true });
  await writeFile(`dist/${route}/index.html`, html);
}
await writeFile("dist/404.html", html);
