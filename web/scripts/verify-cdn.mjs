// Crawls every jsDelivr module the built page imports (and everything they import), and fails if
// more than one version of React or ReactDOM would load. Two Reacts on one page break all hooks.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist", "app");
const roots = new Set();
for (const f of readdirSync(dist).filter((x) => x.endsWith(".js"))) {
  for (const m of readFileSync(path.join(dist, f), "utf8").matchAll(/["'](https:\/\/cdn\.jsdelivr\.net\/npm\/[^"']+)["']/g)) roots.add(m[1]);
}
const seen = new Set(), queue = [...roots], versions = { react: new Set(), "react-dom": new Set() };
while (queue.length) {
  const url = queue.shift();
  if (seen.has(url)) continue;
  seen.add(url);
  const res = await fetch(url);
  if (!res.ok) { console.error(`FAILED ${res.status} ${url}`); process.exit(1); }
  const src = await res.text();
  for (const m of src.matchAll(/["'](\/npm\/[^"']+)["']/g)) {
    const dep = "https://cdn.jsdelivr.net" + m[1];
    const v = /\/npm\/(react|react-dom)@([\d.]+)\//.exec(m[1]);
    if (v) versions[v[1]].add(v[2]);
    queue.push(dep);
  }
  const self = /\/npm\/(react|react-dom)@([\d.]+)\//.exec(url);
  if (self) versions[self[1]].add(self[2]);
}
console.log(`CDN graph: ${seen.size} modules · react ${[...versions.react].join(", ")} · react-dom ${[...versions["react-dom"]].join(", ")}`);
if (versions.react.size > 1 || versions["react-dom"].size > 1) { console.error("More than one React version in the CDN graph."); process.exit(1); }
