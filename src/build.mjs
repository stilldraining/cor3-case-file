// Builds ../index.html from ../content/**/*.yaml + template.html + app.js.
//
// Content files: any .yaml under content/. Each holds either
//   { type, items: [ ...entities ] }   (many entities of one type), or
//   { type, id, ... }                  (a single entity), and case.yaml adds meta/caseLines/questions/chapters.
// Run:  node src/build.mjs
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { spawnSync } from "node:child_process";
import { icons as lucideIcons } from "lucide";

const src = dirname(fileURLToPath(import.meta.url));
const root = join(src, "..");
const read = (p) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const errors = [], warnings = [];

// ── load ──────────────────────────────────────────────────────────────
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith(".yaml") ? [p] : []; });
const entities = [];
let meta = {}, caseLines = [], questions = [], chapters = [], story = { investigation: [], picture: [] }, connections = [];
for (const file of walk(join(root, "content"))) {
  const doc = YAML.parse(read(file));
  const rel = relative(root, file);
  if (doc.meta) meta = doc.meta;
  if (doc.caseLines) caseLines = doc.caseLines;
  if (doc.questions) questions = doc.questions;
  if (doc.chapters) chapters = doc.chapters;
  if (doc.story) story = doc.story;
  if (doc.connections) connections = doc.connections;
  const list = doc.items ? doc.items.map((x) => ({ type: doc.type, ...x })) : doc.id ? [doc] : [];
  for (const e of list) { if (!e.type) errors.push(`${rel}: ${e.id} has no type`); e._file = rel; entities.push(e); }
}

// ── transcripts ───────────────────────────────────────────────────────
const transcript = (name) => { const t = read(join(root, "text", name)); const i = t.indexOf("\n\n"); return (i >= 0 ? t.slice(i + 2) : t).trim(); };
for (const e of entities.filter((x) => x.type === "document")) {
  if (e.transcript) { try { e.text = transcript(e.transcript); } catch { errors.push(`${e._file}: transcript ${e.transcript} not found`); } }
}

// ── validate ids & references ─────────────────────────────────────────
const byId = new Map();
for (const e of entities) { if (byId.has(e.id)) errors.push(`duplicate id: ${e.id} (${e._file} and ${byId.get(e.id)._file})`); byId.set(e.id, e); if (!/^[a-z0-9-]+$/.test(e.id)) errors.push(`id must be lowercase letters, digits and hyphens: ${e.id}`); }
const chapterIds = new Set(chapters.map((c) => c.id));
const ref = (where, id) => { if (!byId.has(id)) errors.push(`${where}: unknown id "${id}"`); };
for (const e of entities) {
  const w = `${e._file} › ${e.id}`;
  if (!e.summary) errors.push(`${w}: missing summary`);
  if (e.chapter && !chapterIds.has(e.chapter)) errors.push(`${w}: unknown chapter ${e.chapter}`);
  (e.facts || []).forEach((f, i) => { if (!f.src) errors.push(`${w}: fact ${i + 1} has no source`); else ref(`${w} fact ${i + 1}`, f.src); });
  (e.related || []).forEach((r) => ref(`${w} related`, r));
  (e.mentions || []).forEach((r) => ref(`${w} mentions`, r));
  if (e.type === "document" && e.kind === "image" && !e.src) errors.push(`${w}: image document has no src`);
}
for (const q of questions) { (q.about || []).forEach((a) => ref(`question ${q.id}`, a)); if (q.src) ref(`question ${q.id} src`, q.src); }
for (const q of questions) if (q.settled) { if (!q.settled.text) errors.push(`question ${q.id}: settled needs text`); if (q.settled.src) ref(`question ${q.id} settled.src`, q.settled.src); if (q.settled.chapter && !chapterIds.has(q.settled.chapter)) errors.push(`question ${q.id}: unknown settled chapter ${q.settled.chapter}`); }
(meta.current?.docs || []).forEach((d) => ref("meta.current.docs", d));
// Story: every source and figure must be a document; every context key must exist.
const isDoc = (id) => byId.get(id)?.type === "document";
for (const [part, list] of Object.entries(story)) for (const s of list) {
  const w = `story.${part} › ${s.id}`;
  if (part === "investigation" && !chapterIds.has(s.id)) errors.push(`${w}: id must be a chapter id`);
  (s.keys || []).forEach((k) => ref(`${w} keys`, k));
  (s.blocks || []).forEach((b, i) => {
    if (b.figure && !isDoc(b.figure)) errors.push(`${w} block ${i + 1}: figure "${b.figure}" is not a document`);
    (b.src || []).forEach((d) => { if (!isDoc(d)) errors.push(`${w} block ${i + 1}: source "${d}" is not a document`); });
    if (!b.p && !b.figure) errors.push(`${w} block ${i + 1}: needs p or figure`);
  });
}

// Connections: links and sources must exist.
for (const c of connections) {
  const w = `connection ${c.id}`;
  if (!["stated", "inferred", "open"].includes(c.kind)) errors.push(`${w}: kind must be stated, inferred or open`);
  (c.links || []).forEach((l) => ref(`${w} links`, l));
  (c.src || []).forEach((d) => { if (byId.get(d)?.type !== "document") errors.push(`${w}: source "${d}" is not a document`); });
  if (c.thread !== "across") ref(`${w} thread`, c.thread);
}
const qIds = new Set(questions.map((q) => q.id));

// ── aliases → auto-linking ────────────────────────────────────────────
const aliasOwner = new Map();
for (const e of entities) {
  if (e.type === "document") continue;
  const names = new Set([...(e.aliases || [])]);
  if (!/["“”…()]/.test(e.name) && !/^The /.test(e.name)) names.add(e.name);
  for (const a of names) {
    if (!a || a.length < 3) continue;
    if (aliasOwner.has(a) && aliasOwner.get(a) !== e.id) warnings.push(`alias "${a}" claimed by ${aliasOwner.get(a)} and ${e.id}; keeping the first`);
    else aliasOwner.set(a, e.id);
  }
}
const aliases = [...aliasOwner.entries()].sort((a, b) => b[0].length - a[0].length);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const aliasRx = new RegExp(`(?<![\\w'’-])(${aliases.map(([a]) => esc(a)).join("|")})(?![\\w-])`, "g");
const matchIds = (text) => { const ids = new Set(); for (const m of (text || "").matchAll(aliasRx)) ids.add(aliasOwner.get(m[1])); return ids; };

// ── mentions & excerpts ───────────────────────────────────────────────
const docs = entities.filter((e) => e.type === "document");
const appears = new Map(); // entityId -> Map(docId -> excerpt|null)
const addAppear = (eid, did, excerpt = null) => { if (eid === did) return; if (!appears.has(eid)) appears.set(eid, new Map()); const m = appears.get(eid); if (!m.has(did) || (!m.get(did) && excerpt)) m.set(did, excerpt); };
for (const d of docs) {
  const found = new Set([...(d.mentions || []), ...matchIds(d.text), ...matchIds(d.summary), ...(d.points || []).flatMap((p) => [...matchIds(p.text)])]);
  d.mentions = [...found].filter((id) => byId.has(id) && id !== d.id);
  for (const id of d.mentions) {
    let excerpt = null;
    if (d.text) {
      const own = aliases.filter(([, o]) => o === id).map(([a]) => a);
      for (const a of own) { const m = new RegExp(`(?<![\\w'’-])${esc(a)}(?![\\w-])`).exec(d.text); if (m) { const s = Math.max(0, m.index - 110), t = Math.min(d.text.length, m.index + a.length + 140); excerpt = (s > 0 ? "…" : "") + d.text.slice(s, t).replace(/\s+/g, " ").trim() + (t < d.text.length ? "…" : ""); break; } }
    }
    addAppear(id, d.id, excerpt);
  }
}
for (const e of entities) for (const f of e.facts || []) if (byId.get(f.src)?.type === "document") addAppear(e.id, f.src);

// ── backlinks (related, both directions) ──────────────────────────────
const relatedSet = new Map(entities.map((e) => [e.id, new Set(e.related || [])]));
for (const e of entities) for (const r of e.related || []) relatedSet.get(r)?.add(e.id);

// ── output ────────────────────────────────────────────────────────────
for (const e of entities) {
  e.appearsIn = [...(appears.get(e.id) || new Map()).entries()].map(([doc, excerpt]) => ({ doc, excerpt }));
  e.related = [...(relatedSet.get(e.id) || [])].filter((r) => byId.has(r) && r !== e.id);
  e.questions = questions.filter((q) => (q.about || []).includes(e.id)).map((q) => q.id);
  delete e._file;
}
// ── When was each thing uncovered? (chapter index, in play order) ──
// Worked out from sources, so nothing is stamped by hand: a fact is known once its document is.
const chIdx = new Map(chapters.map((c, i) => [c.id, i]));
const rOf = (id) => { const e = byId.get(id); return e?.chapter ? chIdx.get(e.chapter) : null; };
const maxR = (ids) => { const rs = ids.map(rOf).filter((x) => x != null); return rs.length ? Math.max(...rs) : null; };
for (const e of entities) {
  e.r = e.chapter ? chIdx.get(e.chapter) : null;
  for (const fct of e.facts || []) fct.r = maxR([fct.src]);
  for (const p of e.points || []) p.r = e.r;
  e.connections = connections.filter((c) => (c.links || []).includes(e.id)).map((c) => c.id);
}
for (const q of questions) q.r = q.src ? rOf(q.src) : 0;
for (const q of questions) if (q.settled) q.settled.r = chIdx.get(q.settled.chapter) ?? maxR([q.settled.src].filter(Boolean));
for (const c of connections) c.r = maxR(c.src || []);
for (const l of caseLines) l.r = chIdx.get(l.chapter) ?? 0;
for (const [part, list] of Object.entries(story)) for (const s of list) {
  s.r = part === "investigation" ? chIdx.get(s.id) : null;
  for (const b of s.blocks || []) b.r = maxR([...(b.src || []), ...(b.figure ? [b.figure] : [])]) ?? s.r;
  if (part === "picture") s.r = Math.min(...(s.blocks || []).map((b) => b.r ?? 99));
}
const data = { meta, caseLines, chapters, questions, entities, aliases, story, connections };

if (warnings.length) console.warn("Warnings:\n  " + warnings.join("\n  "));
if (errors.length) { console.error("Errors:\n  " + errors.join("\n  ")); process.exit(1); }

// ── CSS: compile Tailwind now, so the page never generates styles in the browser ──
const cli = join(root, "node_modules", "@tailwindcss", "cli", "dist", "index.mjs");
const tmpCss = join(src, ".styles.out.css");
const tw = spawnSync(process.execPath, [cli, "-i", join(src, "styles.css"), "-o", tmpCss, "--minify"], { cwd: src, encoding: "utf8" });
if (tw.status !== 0) { console.error("Tailwind build failed:\n" + tw.stderr); process.exit(1); }
const css = read(tmpCss);

// ── Icons: bake the lucide SVGs the app uses into the page ──
const appJs = read(join(src, "app.js"));
const toSvg = ([tag, attrs, children = []]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(" ")}>${children.map(toSvg).join("")}</${tag}>`;
const pascal = (k) => k.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
const iconMap = {};
for (const [, name] of appJs.matchAll(/"([a-z][a-z0-9-]*)"/g)) { const node = lucideIcons[pascal(name)]; if (node && !iconMap[name]) iconMap[name] = toSvg(node); }

// ── Output: index.html with no inline code, plus the artifact's own files in app/ ──
const out = join(root, "app");
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "styles.css"), css);
// icons.js loads first, so it also carries a tiny error reporter: if anything later fails in the viewer,
// the page says what went wrong instead of silently showing a broken layout.
const reporter = `window.addEventListener("error", function (e) {
  var b = document.getElementById("boot") || document.body.appendChild(document.createElement("p"));
  b.className = "p-8 font-mono text-sm text-red-400";
  b.textContent = "Case file error: " + (e.message || (e.target && e.target.src ? "could not load " + e.target.src : e.type));
}, true);\n`;
writeFileSync(join(out, "icons.js"), reporter + "window.ICONS = " + JSON.stringify(iconMap) + ";\n");
writeFileSync(join(out, "data.js"), "window.CASE = " + JSON.stringify(data) + ";\n");
writeFileSync(join(out, "app.js"), appJs);
const html = read(join(src, "template.html"));
if (/<script>(?!\s*<\/script>)|<style>/.test(html)) { console.error("template.html must not contain inline <script> or <style>"); process.exit(1); }
writeFileSync(join(root, "index.html"), html);

const count = (t) => entities.filter((e) => e.type === t).length;
console.log(`index.html + app/ written (${((html.length + css.length + JSON.stringify(data).length + appJs.length) / 1024).toFixed(0)} KB) · ${entities.length} entries: ${["document", "person", "org", "place", "object", "term", "event", "lead"].map((t) => `${count(t)} ${t}`).join(", ")} · ${questions.length} questions · ${aliases.length} link aliases`);
