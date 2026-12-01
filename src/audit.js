// Structural audit, pasted into the page through the browser tool (the artifact CSP blocks eval).
// Synchronous: every route × "as of" point × hints, with every tab, accordion, collapsible and
// "show more" opened, then the quick-look Sheet for every entry and the menus. Reports anything broken or leaked.
window.__run = () => {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const C = window.CASE, E = new Map(C.entities.map((e) => [e.id, e]));
  const problems = [];
  const go = (h) => { history.replaceState(null, "", "#" + h); window.dispatchEvent(new HashChangeEvent("hashchange")); };
  const nesting = (root) => [...root.querySelectorAll("a a, a button, button a, button button")].map((el) => `<${el.tagName.toLowerCase()}> nested`);
  const check = (where, asOf) => {
    for (const root of [$("#app"), $("#layer-sheet"), $("#layer-dialog"), $("#layer-nav"), $("#layer-popover")]) {
      for (const n of nesting(root)) problems.push(`${where}: ${n}`);
      for (const el of root.querySelectorAll("a, button")) if (!(el.textContent.trim() || el.getAttribute("aria-label") || el.querySelector("img, svg, image"))) problems.push(`${where}: empty <${el.tagName.toLowerCase()}>`);
      for (const a of root.querySelectorAll('a[href^="#e-"]')) {
        const e = E.get(a.getAttribute("href").slice(3));
        if (!e) problems.push(`${where}: link to missing entry ${a.getAttribute("href")}`);
        else if (e.r != null && e.r > asOf) problems.push(`${where}: LEAK ${e.id} (Ch idx ${e.r}) as of ${asOf}`);
      }
      for (const a of root.querySelectorAll('a[href^="#journey-"]')) { const s = C.story.investigation.find((x) => x.id === a.getAttribute("href").slice(9)); if (!s) problems.push(`${where}: link to missing chapter ${a.getAttribute("href")}`); else if (s.r > asOf) problems.push(`${where}: LEAK chapter ${s.id} as of ${asOf}`); }
      if (/\bundefined\b|\[object Object\]|\bNaN\b/.test(root.textContent)) problems.push(`${where}: undefined/NaN in text`);
    }
    if (document.documentElement.scrollWidth > innerWidth + 1) problems.push(`${where}: ${document.documentElement.scrollWidth - innerWidth}px horizontal overflow`);
    for (const h of $$("#app h1, #app h2, #app h3")) { const r = h.getBoundingClientRect(); if (r.width && r.right > innerWidth + 1) problems.push(`${where}: heading runs off screen "${h.textContent.trim().slice(0, 30)}"`); }
  };
  const setAsOf = (n) => { $("[data-select-trigger]").click(); $(`[data-option="${n}"]`).click(); };
  const setHints = (on) => { const b = $("#app [data-act=hints]"); if ((b.getAttribute("aria-checked") === "true") !== on) b.click(); };
  const openAll = () => { for (let pass = 0; pass < 4; pass++) { for (const b of $$('#app [data-disclose][aria-expanded="false"]')) b.click(); for (const m of $$("#app [data-more]")) m.click(); } };
  const types = ["lead", "person", "org", "place", "event", "object", "term", "document"];
  const routes = ["home", "journey", ...C.story.investigation.map((s) => "journey-" + s.id), "chronicle", ...C.story.picture.map((s) => "chronicle-" + s.id), "timeline", "connections", "questions", "browse", ...types.map((t) => "browse-" + t), ...C.connections.slice(0, 3).map((c) => "connections-" + c.id), ...C.entities.map((e) => "e-" + e.id)];
  const points = [0, 2, C.chapters.length - 2, C.chapters.length - 1];
  let renders = 0;
  for (const asOf of points) {
    setAsOf(asOf);
    for (const hints of [false, true]) {
      setHints(hints);
      for (const r of routes) {
        go(r);
        const where = `${r} @${asOf}${hints ? " +hints" : ""}`;
        check(where, asOf); renders++;
        const tabIds = [...new Set($$("#app [data-tab-trigger]").map((t) => t.dataset.tabTrigger))];
        for (const id of tabIds) for (const t of $$(`#app [data-tab-trigger="${CSS.escape(id)}"]`)) { t.click(); openAll(); check(`${where} tab ${id}=${t.dataset.value}`, asOf); renders++; }
        openAll(); check(`${where} (all open)`, asOf); renders++;
      }
    }
  }
  setAsOf(points.at(-1)); setHints(true); go("browse");
  for (const e of C.entities) {
    const a = document.createElement("a"); a.href = "#e-" + e.id; a.dataset.peek = e.id; a.textContent = "x"; document.body.appendChild(a); a.click(); a.remove();
    if (!$("#layer-sheet [data-slot=sheet-title]")?.textContent.trim()) problems.push(`peek ${e.id}: no title`);
    check(`peek ${e.id}`, points.at(-1));
    $("#layer-sheet [data-act=peek-close][aria-label]")?.click();
  }
  // Menus: the Index NavigationMenu, the mobile Sheet, the Command palette.
  const mt = $("[data-menu-trigger]"); mt.click(); if (!$("#layer-popover [data-menu]")) problems.push("index menu did not open"); check("index menu", points.at(-1)); mt.click(); if ($("#layer-popover [data-menu]")) problems.push("index menu did not close");
  $("[data-act=menu]").click(); if (!$("#layer-nav [data-slot=sheet-content]")) problems.push("mobile nav did not open"); check("mobile nav", points.at(-1)); $("#layer-nav [data-act=nav-close][aria-label]").click();
  setHints(false); go("home");
  return { renders, problems: problems.length, list: [...new Set(problems)].slice(0, 40) };
};
