// One-off helper: wrap unquoted free-text YAML values (text/summary/quote/note/title/lede) in double quotes,
// so prose containing ": " or "#" can't break parsing. Safe to re-run; already-quoted values are left alone.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "content");
const keys = "text|summary|quote|note|title|name";
const rx = new RegExp(`^(\\s*(?:- )?(?:${keys}): )(?!["'{\\[|>])(.+)$`);
for (const f of readdirSync(dir).filter((x) => x.endsWith(".yaml"))) {
  const p = join(dir, f);
  let n = 0;
  const out = readFileSync(p, "utf8").replace(/\r\n/g, "\n").split("\n").map((line) => {
    const m = rx.exec(line);
    if (!m) return line;
    n++;
    return m[1] + '"' + m[2].replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
  }).join("\n");
  writeFileSync(p, out);
  console.log(`${f}: quoted ${n} values`);
}
