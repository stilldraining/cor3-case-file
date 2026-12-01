// COR3 Case File — built from shadcn/ui components (new-york, neutral), reproduced in plain JS.
// Every class string comes from the official component source (web/src/components/ui, added with the
// shadcn CLI). Behaviour mirrors the Radix primitive each component wraps.
(() => {
  const C = window.CASE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // cn(): joins classes, and (like tailwind-merge, for the utilities used here) lets a later class
  // replace an earlier one that sets the same property, so overrides on shadcn defaults take effect.
  const DISPLAY = new Set(["flex", "grid", "block", "inline-flex", "inline-block", "hidden", "contents"]);
  const twKey = (tok) => {
    const i = tok.lastIndexOf(":"); const v = tok.slice(0, i + 1), u = tok.slice(i + 1);
    if (DISPLAY.has(u)) return v + "display";
    if (/^flex-(wrap|nowrap)$/.test(u)) return v + "flex-wrap";
    if (/^flex-(1|none|auto|initial)$/.test(u)) return v + "flex";
    if (/^rounded(-(none|xs|sm|md|lg|xl|2xl|full))?$/.test(u)) return v + "rounded";
    if (/^text-(left|center|right|justify)$/.test(u)) return v + "text-align";
    if (/^text-(balance|pretty|wrap|nowrap)$/.test(u)) return v + "text-wrap";
    if (/^text-(xs|sm|base|lg|\d?xl|\[\d)/.test(u)) return v + "text-size";
    if (/^text-/.test(u)) return v + "text-color";
    const m = /^-?(gap-x|gap-y|gap|px|py|pt|pb|pl|pr|p|max-w|min-w|w|h|top|translate-y|z|basis)-/.exec(u);
    return m ? v + m[1] : null;
  };
  const cn = (...a) => {
    const out = []; const at = new Map();
    for (const tok of a.filter(Boolean).join(" ").split(" ").filter(Boolean)) {
      const k = twKey(tok);
      if (k && at.has(k)) out[at.get(k)] = null;
      if (k) at.set(k, out.length);
      out.push(tok);
    }
    return out.filter(Boolean).join(" ");
  };
  const E = new Map(C.entities.map((e) => [e.id, e]));
  const Q = new Map(C.questions.map((q) => [q.id, q]));
  const CN = new Map(C.connections.map((c) => [c.id, c]));
  const CH = new Map(C.chapters.map((c) => [c.id, c]));
  const NOW = C.chapters.length - 1;
  const nameOf = (e) => (e ? (e.type === "document" ? e.title : e.name) : "");

  // ───────────────────────── icons (lucide, baked in at build time) ─────────────────────────
  const icon = (name, cls = "") => {
    const svg = (window.ICONS || {})[name];
    return svg ? svg.replace("<svg ", `<svg class="lucide ${/\bsize-/.test(cls) ? "" : "size-4 "}${cls}" aria-hidden="true" `) : "";
  };

  // ───────────────────────── shadcn/ui class recipes ─────────────────────────
  const S = {
    button: "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none cursor-pointer focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    buttonV: {
      default: "bg-primary text-primary-foreground hover:bg-primary/90",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
      ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
      link: "text-primary underline-offset-4 hover:underline",
    },
    buttonS: { default: "h-9 px-4 py-2 has-[>svg]:px-3", sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5", lg: "h-10 px-6 has-[>svg]:px-4", icon: "size-9", "icon-sm": "size-8" },
    badge: "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3",
    badgeV: {
      default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
      secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
      outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
    },
    card: "flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",
    cardHeader: "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto]",
    cardTitle: "leading-none font-semibold",
    cardDescription: "text-sm text-muted-foreground",
    cardAction: "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
    cardContent: "px-6",
    cardFooter: "flex items-center px-6",
    input: "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground md:text-sm dark:bg-input/30 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
    kbd: "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none",
    tabs: "group/tabs flex gap-2 flex-col",
    tabsList: "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground h-9",
    tabsListV: { default: "bg-muted", line: "gap-1 bg-transparent rounded-none" },
    tabsTrigger: "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all cursor-pointer hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 after:absolute after:bg-foreground after:opacity-0 after:transition-opacity after:inset-x-0 after:bottom-[-5px] after:h-0.5",
    tabsTriggerV: {
      default: "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 dark:data-[state=active]:text-foreground",
      line: "bg-transparent data-[state=active]:text-foreground data-[state=active]:after:opacity-100",
    },
    tabsContent: "flex-1 outline-none",
    accItem: "border-b last:border-b-0",
    accTrigger: "flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none cursor-pointer hover:underline focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
    accChevron: "pointer-events-none size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200",
    accContent: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
    collContent: "overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down",
    item: "group/item flex flex-wrap items-center rounded-md border text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-accent/50",
    itemV: { default: "border-transparent bg-transparent", outline: "border-border", muted: "border-transparent bg-muted/50" },
    itemS: { default: "gap-4 p-4", sm: "gap-2.5 px-4 py-3" },
    itemMedia: "flex shrink-0 items-center justify-center gap-2 group-has-[[data-slot=item-description]]/item:translate-y-0.5 group-has-[[data-slot=item-description]]/item:self-start [&_svg]:pointer-events-none",
    itemContent: "flex min-w-0 flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none",
    itemTitle: "flex w-fit items-center gap-2 text-sm leading-snug font-medium",
    itemDescription: "line-clamp-2 text-sm leading-normal font-normal text-balance text-muted-foreground",
    itemActions: "flex items-center gap-2",
    itemFooter: "flex basis-full items-center justify-between gap-2",
    avatar: "relative flex shrink-0 overflow-hidden rounded-full select-none",
    avatarImage: "aspect-square size-full object-cover",
    avatarFallback: "flex size-full items-center justify-center rounded-full bg-muted text-muted-foreground",
    alert: "relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current bg-card text-card-foreground",
    alertTitle: "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
    alertDescription: "col-start-2 grid justify-items-start gap-1 text-sm text-muted-foreground [&_p]:leading-relaxed",
    empty: "flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border border-dashed p-6 text-center text-balance md:p-12",
    emptyHeader: "flex max-w-sm flex-col items-center gap-2 text-center",
    emptyMedia: "mb-2 flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-6",
    emptyTitle: "text-lg font-medium tracking-tight",
    emptyDescription: "text-sm/relaxed text-muted-foreground",
    toggleGroup: "group/toggle-group flex w-fit items-center rounded-md shadow-xs",
    toggleItem: "inline-flex items-center justify-center gap-2 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none cursor-pointer focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border border-input bg-transparent hover:bg-accent hover:text-accent-foreground h-8 min-w-8 px-3",
    toggleInGroup: "rounded-none shadow-none first:rounded-l-md last:rounded-r-md border-l-0 first:border-l focus:z-10 focus-visible:z-10",
    selectTrigger: "flex w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none cursor-pointer focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 h-8 dark:bg-input/30 dark:hover:bg-input/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
    selectContent: "fixed z-50 max-h-80 min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95",
    selectItem: "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0",
    switchRoot: "peer inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none cursor-pointer focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80",
    switchThumb: "pointer-events-none block size-4 rounded-full bg-background ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground",
    breadcrumbList: "flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground sm:gap-2.5",
    breadcrumbItem: "inline-flex items-center gap-1.5",
    breadcrumbLink: "transition-colors hover:text-foreground",
    breadcrumbPage: "font-normal text-foreground",
    overlay: "fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
    sheet: "fixed z-50 flex flex-col gap-4 bg-background shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:animate-in data-[state=open]:duration-500",
    sheetRight: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-md",
    sheetLeft: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
    sheetClose: "absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity cursor-pointer hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden",
    sheetHeader: "flex flex-col gap-1.5 p-4",
    sheetFooter: "mt-auto flex flex-col gap-2 p-4",
    sheetTitle: "font-semibold text-foreground",
    dialog: "fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background shadow-lg duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
    command: "flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
    commandInputWrap: "flex h-12 items-center gap-2 border-b px-3",
    commandInput: "flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground",
    commandList: "max-h-[400px] scroll-py-1 overflow-x-hidden overflow-y-auto",
    commandGroup: "overflow-hidden p-1 text-foreground",
    commandHeading: "px-2 py-1.5 text-xs font-medium text-muted-foreground",
    commandItem: "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
    commandEmpty: "py-6 text-center text-sm",
    // NavigationMenu (navigationMenuTriggerStyle, NavigationMenuContent viewport, NavigationMenuLink).
    navTrigger: "group inline-flex h-9 w-max items-center justify-center gap-1 rounded-md bg-transparent px-3 py-2 text-sm font-medium text-muted-foreground transition-[color,box-shadow] outline-none cursor-pointer hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 data-[active=true]:text-foreground data-[state=open]:bg-accent/50 data-[state=open]:text-accent-foreground",
    navViewport: "fixed z-50 overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg animate-in fade-in-0 zoom-in-95",
    navLink: "flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[active=true]:bg-accent/50 [&_svg:not([class*='text-'])]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
    // Pagination (PaginationLink with size "default", used for previous / next).
    pageLink: "group/page flex min-w-0 flex-1 flex-col gap-1 rounded-lg border bg-card/60 p-4 transition-colors hover:border-primary/40 hover:bg-card",
  };
  const button = (v = "default", s = "default", extra = "") => cn(S.button, S.buttonV[v], S.buttonS[s], extra);
  const badge = (v = "secondary", extra = "") => cn(S.badge, S.badgeV[v], extra);
  // Certainty marks, drawn from the theme's own chart tokens.
  const KIND = {
    stated: { label: "Stated", tip: "Both ends are in the documents and the link is explicit", cls: badge("secondary") },
    inferred: { label: "Inferred", tip: "A link this case file draws; the documents don't say it", cls: badge("outline", "border-chart-3/50 text-chart-3") },
    open: { label: "Open", tip: "The documents raise it but can't settle it", cls: badge("outline", "border-dashed text-muted-foreground") },
  };
  const inferredBadge = () => `<span class="${KIND.inferred.cls}" data-tip="${KIND.inferred.tip}">Inferred</span>`;
  const theoryBadge = () => `<span class="${badge("outline", "border-chart-2/50 text-chart-2")}" data-tip="A theory: hidden unless Hints is on">Theory</span>`;

  const TYPES = {
    lead: { many: "Leads", one: "Lead", icon: "search", blurb: "The four lines of enquiry from your diary." },
    person: { many: "People", one: "Person", icon: "user-round", blurb: "Everyone named in the files, and your Messenger contacts." },
    org: { many: "Organisations", one: "Organisation", icon: "building-2", blurb: "Companies, forces, factions and governing bodies." },
    place: { many: "Places", one: "Place", icon: "map-pin", blurb: "Locations, facilities and worlds." },
    event: { many: "Events", one: "Event", icon: "zap", blurb: "Things that happened, pieced together across documents." },
    object: { many: "Objects", one: "Object", icon: "box", blurb: "The couplings, prototypes and cargo." },
    term: { many: "Terms", one: "Term", icon: "book-open", blurb: "Programmes, protocols and jargon, explained." },
    document: { many: "Documents", one: "Document", icon: "file-text", blurb: "Every in-game file, with the original and a transcript." },
  };
  const TYPE_ORDER = ["lead", "person", "org", "place", "event", "object", "term", "document"];
  const KIND_ICON = { image: "image", text: "file-text", video: "film", audio: "audio-lines", table: "table-2" };
  const typeIcon = (e) => (e.type === "document" ? KIND_ICON[e.kind] || "file-text" : TYPES[e.type].icon);
  const typeLabel = (e) => (e.type === "document" ? `Document · ${e.kind}` : TYPES[e.type].one);

  // ───────────────────────── state ─────────────────────────
  const store = { get(k, d) { try { const v = localStorage.getItem("cf." + k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem("cf." + k, JSON.stringify(v)); } catch {} } };
  const state = {
    route: { view: "home" }, hints: store.get("hints", false), asOf: Math.min(store.get("asOf", NOW), NOW),
    mobileNav: false, connKind: "all", browseQ: "", manifestHl: false,
    lightbox: null, zoom: false, palette: false, pq: "", pi: 0,
  };
  // What you've opened (accordions, collapsibles, tabs, "show more"), kept across re-renders.
  const ui = { open: new Map(), tab: new Map(), more: new Map() };
  const isOpen = (id, dflt = false) => (ui.open.has(id) ? ui.open.get(id) : dflt);
  const tabOf = (id, dflt) => ui.tab.get(id) ?? dflt;

  // ───────────────────────── "as of": what was known at the chosen point ─────────────────────────
  const known = (x) => !!x && (x.r == null || x.r <= state.asOf);
  const knownId = (id) => known(E.get(id));
  const isNew = (x) => !!x && x.r != null && x.r === state.asOf && state.asOf > 0;
  const visible = (list) => (list || []).filter((x) => known(x) && (state.hints || !x.hint));
  // A question stays open until the chapter that settles it; from then on it is listed as settled.
  const isOpenQ = (q) => !(q.settled && q.settled.r != null && q.settled.r <= state.asOf);
  const settledList = () => {
    const done = visible(C.questions).filter((q) => !isOpenQ(q));
    if (!done.length) return "";
    return `<div class="flex flex-col gap-3 pt-4">${label("Settled")}<ul class="flex flex-col gap-3">${done.map((q) => `<li data-slot="item" class="${cn(S.item, S.itemV.outline, S.itemS.default, "flex-col items-start gap-2")}"><p class="text-sm text-muted-foreground line-through decoration-muted-foreground/40">${esc(q.text)}</p><p class="text-pretty">${linkify(q.settled.text, null)} ${q.settled.r === state.asOf && state.asOf > 0 ? `<span class="${badge("default", "px-1.5 py-0 text-[10px]")}">New</span>` : ""}</p>${q.settled.src && knownId(q.settled.src) ? `<div>${docLink(E.get(q.settled.src))}</div>` : ""}</li>`).join("")}</ul></div>`;
  };
  const hiddenHints = (list) => (state.hints ? 0 : (list || []).filter((x) => known(x) && x.hint).length);
  const chapterName = (r) => { const c = C.chapters[r]; return c ? `Ch. ${c.no} · ${c.title}` : ""; };
  const chapterText = (cid) => { const c = CH.get(cid); return c ? `Ch. ${esc(c.no)} · ${esc(c.title)}` : ""; };
  const newBadge = (x) => (isNew(x) ? `<span class="${badge("default", "px-1.5 py-0 text-[10px]")}" data-tip="Found in ${esc(chapterName(state.asOf))}">New</span>` : "");

  // ───────────────────────── text ─────────────────────────
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const ALIAS = new Map(C.aliases);
  const ALIAS_RX = new RegExp(`(?<![\\w'’-])(${C.aliases.map(([a]) => reEsc(a)).join("|")})(?![\\w-])`, "g");
  const marks = (html) => html.replace(/(-redacted-|\[redacted\]|-corrupt-)/g, (m) => (m === "-corrupt-" ? `<code class="rounded bg-destructive/15 px-1 font-mono text-[0.85em] text-destructive">-corrupt-</code>` : `<span class="cf-redact" title="Redacted in the original"></span>`));
  // Links the first mention of each known entry in a block; a plain click opens it in the side Sheet.
  function linkify(text, selfId, seen = new Set()) {
    const s = String(text ?? ""); let out = "", last = 0;
    for (const m of s.matchAll(ALIAS_RX)) {
      const id = ALIAS.get(m[1]);
      out += marks(esc(s.slice(last, m.index)));
      if (id && id !== selfId && knownId(id) && !seen.has(id)) { seen.add(id); out += `<a href="#e-${id}" data-peek="${id}" data-preview="${id}" class="font-medium underline decoration-primary/35 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary">${esc(m[1])}</a>`; }
      else out += esc(m[1]);
      last = m.index + m[1].length;
    }
    return out + marks(esc(s.slice(last)));
  }

  // ───────────────────────── component builders ─────────────────────────
  const href = (id) => `#e-${id}`;
  function card({ title, description, action, content, footer, cls = "" }) {
    const head = title || description || action;
    return `<div data-slot="card" class="${cn(S.card, cls)}">
      ${head ? `<div data-slot="card-header" class="${S.cardHeader}">${title ? `<div data-slot="card-title" class="${S.cardTitle}">${title}</div>` : ""}${description ? `<div data-slot="card-description" class="${S.cardDescription}">${description}</div>` : ""}${action ? `<div data-slot="card-action" class="${S.cardAction}">${action}</div>` : ""}</div>` : ""}
      ${content != null ? `<div data-slot="card-content" class="${S.cardContent}">${content}</div>` : ""}
      ${footer ? `<div data-slot="card-footer" class="${S.cardFooter}">${footer}</div>` : ""}
    </div>`;
  }
  const TITLES = /^(the|sgt\.|lt\.|major|maj\.|brother|precentor|doctor|dr\.|cpt\.|colonel)\s+/i;
  const initials = (e) => nameOf(e).replace(/["“”…().]/g, "").replace(TITLES, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";
  const imageFor = (e) => e.avatar || e.thumb || (e.cover && knownId(e.cover) && E.get(e.cover)?.thumb) || (e.appearsIn || []).map((a) => E.get(a.doc)).filter(known).map((d) => d.thumb).find(Boolean);
  // Avatar for people; an image tile (ItemMedia variant="image") for everything else.
  function media(e, size = "size-10") {
    if (e.type === "person") return `<span data-slot="avatar" class="${cn(S.avatar, size)}">${e.avatar ? `<img data-slot="avatar-image" src="${e.avatar}" alt="" loading="lazy" class="${S.avatarImage}">` : `<span data-slot="avatar-fallback" class="${cn(S.avatarFallback, /size-(1[2-9]|2\d)/.test(size) ? "text-lg" : "text-xs")}">${esc(initials(e))}</span>`}</span>`;
    const img = imageFor(e);
    if (img) return `<span class="${cn("cf-scan block shrink-0 overflow-hidden rounded-md border", size)}"><img src="${img}" alt="" loading="lazy" class="size-full object-cover object-top"></span>`;
    return `<span class="${cn("flex shrink-0 items-center justify-center rounded-md border bg-muted text-muted-foreground", size)}">${icon(typeIcon(e))}</span>`;
  }
  function chip(id) {
    const e = E.get(id); if (!known(e)) return "";
    return `<a href="${href(id)}" data-peek="${id}" data-preview="${id}" class="${badge("outline", "py-1 font-normal")}">${icon(typeIcon(e))}<span class="max-w-[14rem] truncate">${esc(nameOf(e))}</span></a>`;
  }
  const docLink = (d) => `<a href="${href(d.id)}" data-peek="${d.id}" data-preview="${d.id}" class="inline-flex items-center gap-1 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">${icon(KIND_ICON[d.kind], "size-3")}${esc(d.title)}</a>`;

  // Tabs (Radix Tabs). All panels are rendered; only the active one is shown.
  function tabs(id, items, { variant = "default", dflt, listCls = "", cls = "", fill = false } = {}) {
    const active = items.some((t) => t.value === tabOf(id)) ? tabOf(id) : dflt ?? items[0]?.value;
    return `<div data-slot="tabs" class="${cn(S.tabs, cls)}">
      <div role="tablist" data-slot="tabs-list" class="${cn(S.tabsList, S.tabsListV[variant], "max-w-full justify-start overflow-x-auto overflow-y-hidden [scrollbar-width:none]", listCls)}">${items.map((t) => `<button role="tab" type="button" data-slot="tabs-trigger" data-tab-trigger="${id}" data-value="${t.value}" data-state="${t.value === active ? "active" : "inactive"}" aria-selected="${t.value === active}" tabindex="${t.value === active ? 0 : -1}" class="${cn(S.tabsTrigger, S.tabsTriggerV[variant], fill ? "" : "flex-none")}">${t.label}${t.count != null ? `<span class="font-mono text-[11px] opacity-60">${t.count}</span>` : ""}</button>`).join("")}</div>
      ${items.map((t) => `<div role="tabpanel" data-slot="tabs-content" data-tab-panel="${id}" data-value="${t.value}" ${t.value === active ? "" : "hidden"} class="${S.tabsContent}">${t.content}</div>`).join("")}
    </div>`;
  }
  // Accordion (Radix Accordion, type="multiple").
  function accordion(id, items, { cls = "" } = {}) {
    return `<div data-slot="accordion" class="${cn("w-full", cls)}">${items.map((it) => {
      const key = `${id}:${it.value}`; const open = isOpen(key, !!it.open);
      return `<div data-slot="accordion-item" class="${S.accItem}" data-state="${open ? "open" : "closed"}" ${it.attrs || ""}>
        <h3 class="flex"><button type="button" data-slot="accordion-trigger" data-disclose="${key}" aria-expanded="${open}" data-state="${open ? "open" : "closed"}" class="${cn(it.plain ? S.accTrigger.replace(" hover:underline", "") : S.accTrigger, it.triggerCls)}">${it.trigger}${icon("chevron-down", S.accChevron)}</button></h3>
        <div data-slot="accordion-content" data-disclose-panel="${key}" data-state="${open ? "open" : "closed"}" ${open ? "" : "hidden"} class="${S.accContent}"><div class="${cn("pb-4", it.contentCls)}">${it.content}</div></div>
      </div>`;
    }).join("")}</div>`;
  }
  // Collapsible (Radix Collapsible). The trigger carries both labels and swaps them by data-state.
  function collapsible(key, { closed, opened, content, variant = "ghost", btnCls = "-ml-3", dflt = false }) {
    const open = isOpen(key, dflt);
    return {
      trigger: `<button type="button" data-slot="collapsible-trigger" data-disclose="${key}" aria-expanded="${open}" data-state="${open ? "open" : "closed"}" class="${button(variant, "sm", cn("group/coll", btnCls))}"><span class="contents group-data-[state=open]/coll:hidden">${icon("chevron-down")}${closed}</span><span class="hidden group-data-[state=open]/coll:contents">${icon("chevron-up")}${opened}</span></button>`,
      content: `<div data-slot="collapsible-content" data-disclose-panel="${key}" data-state="${open ? "open" : "closed"}" ${open ? "" : "hidden"} class="${S.collContent}">${content}</div>`,
    };
  }
  // "Show more": reveal a long list in steps rather than all at once.
  function moreList(key, list, render, { step = 8, wrap = (s) => s, label = "more" } = {}) {
    const n = Math.min(list.length, ui.more.get(key) ?? step);
    const rest = list.length - n;
    const ctl = rest > 0 ? `<button type="button" data-more="${key}" data-step="${step}" class="${button("outline", "sm")}">${icon("chevrons-down")}Show ${Math.min(rest, step)} ${label}${rest > step ? ` (${rest} left)` : ""}</button>`
      : n > step ? `<button type="button" data-less="${key}" class="${button("ghost", "sm")}">${icon("chevrons-up")}Show fewer</button>` : "";
    return wrap(list.slice(0, n).map(render).join("")) + (ctl ? `<div class="mt-3">${ctl}</div>` : "");
  }
  const empty = ({ iconName = "search", title, description, action = "" }) => `
    <div data-slot="empty" class="${S.empty}"><div class="${S.emptyHeader}"><div class="${S.emptyMedia}">${icon(iconName)}</div><div class="${S.emptyTitle}">${title}</div><div class="${S.emptyDescription}">${description}</div></div>${action}</div>`;
  const hintNote = (n) => (n ? `<button type="button" data-act="hints-on" class="${button("ghost", "sm", "w-fit text-muted-foreground")}">${icon("eye-off")}${n} hint${n > 1 ? "s" : ""} hidden · Show</button>` : "");
  // The page head, drawn in the full-width header band: breadcrumb, eyebrow, display title, description.
  const bandHead = ({ eyebrow = "", title, description = "", extra = "", crumbs: cr = true }) => `<div class="cf-rise flex flex-col gap-3">
      ${cr ? crumbs() : ""}
      ${eyebrow ? `<div class="cf-label text-primary/80">${eyebrow}</div>` : ""}
      <h1 class="cf-title text-4xl sm:text-5xl">${title}</h1>
      ${description ? `<p class="max-w-[62ch] text-base leading-relaxed text-muted-foreground sm:text-lg">${description}</p>` : ""}
      ${extra}
    </div>`;
  const label = (t, cls = "") => `<div class="${cn("cf-label", cls)}">${t}</div>`;
  // A section heading inside a page: display label, optional count and action on the right.
  const sectionHead = (t, { count, action = "", description = "" } = {}) => `<div class="flex flex-wrap items-end justify-between gap-x-4 gap-y-1"><div class="flex flex-col gap-1"><h2 class="cf-title flex items-center gap-2 text-xl">${t}${count != null ? `<span class="font-mono text-xs font-normal text-muted-foreground">${count}</span>` : ""}</h2>${description ? `<p class="text-sm text-muted-foreground">${description}</p>` : ""}</div>${action}</div>`;

  // An entry as an Item (Item + ItemMedia + ItemContent + ItemActions).
  function entryItem(e, { variant = "default", size = "default", cls = "" } = {}) {
    return `<a href="${href(e.id)}" data-preview="${e.id}" data-slot="item" class="${cn(S.item, S.itemV[variant], S.itemS[size], cls)}">
      <div data-slot="item-media" class="${S.itemMedia}">${media(e, size === "sm" ? "size-8" : "size-10")}</div>
      <div data-slot="item-content" class="${S.itemContent}"><div data-slot="item-title" class="${S.itemTitle}"><span class="truncate">${esc(nameOf(e))}</span>${e.contact ? `<span class="${badge("secondary", "px-1.5 py-0 text-[10px]")}">Contact</span>` : ""}${newBadge(e)}</div><p data-slot="item-description" class="${cn(S.itemDescription, size === "sm" ? "line-clamp-1" : "")}">${esc(e.summary)}</p></div>
      <div data-slot="item-actions" class="${S.itemActions}">${icon("chevron-right", "text-muted-foreground")}</div>
    </a>`;
  }
  // A connection as an Item; its reasoning and evidence sit in a Collapsible.
  function connItem(c, scope) {
    const k = KIND[c.kind];
    const coll = collapsible(`conn:${scope}:${c.id}`, {
      closed: "Why", opened: "Hide", btnCls: "",
      content: `<div class="flex flex-col gap-3 pt-1"><p class="max-w-prose leading-relaxed text-muted-foreground">${linkify(c.text)}</p><div class="flex flex-wrap gap-x-3 gap-y-1">${(c.src || []).map((d) => E.get(d)).filter(known).map(docLink).join("")}</div></div>`,
    });
    return `<div id="c-${c.id}" data-hl="${c.id}" data-slot="item" class="${cn(S.item, S.itemV.outline, S.itemS.default, "scroll-mt-24 bg-card/40 hover:border-primary/30")}">
      <div data-slot="item-content" class="${S.itemContent}">
        <div data-slot="item-title" class="${cn(S.itemTitle, "w-auto flex-wrap")}"><span class="${k.cls}" data-tip="${k.tip}">${k.label}</span>${c.hint ? theoryBadge() : ""}${newBadge(c)}<span>${esc(c.title)}</span></div>
        <div class="flex flex-wrap items-center gap-1.5 pt-1">${(c.links || []).filter(knownId).map(chip).join("")}</div>
      </div>
      <div data-slot="item-actions" class="${cn(S.itemActions, "self-start")}">${coll.trigger}</div>
      <div data-slot="item-footer" class="${S.itemFooter}">${coll.content}</div>
    </div>`;
  }
  const shortLead = (l) => ((n) => n[0].toUpperCase() + n.slice(1))(l.name.replace(/^(Find|Trace) the /, "").replace(/^The /, "").replace(" and the LRMD", ""));

  // ───────────────────────── OVERVIEW ─────────────────────────
  // First visit: the hero, where you are on the track, three ways in, then the leads as image tiles.
  // The brief, questions and evidence show their first few items; the rest is one click away.
  function progressTrack() {
    const list = C.story.investigation;
    const here = state.asOf === NOW ? C.meta.current.chapter : null;
    const step = (s, i) => {
      const reached = known(s); const cur = s.id === here;
      const dot = `<span class="${cn("relative z-10 flex size-8 items-center justify-center rounded-full border font-mono text-xs transition-colors", cur ? "border-primary bg-primary text-primary-foreground ring-4 ring-primary/20" : reached ? "border-primary/50 bg-card text-primary group-hover:bg-primary/15" : "border-dashed bg-background text-muted-foreground")}">${cur ? icon("map-pin", "size-3.5") : reached ? esc(CH.get(s.id)?.no) : icon("lock", "size-3")}</span>`;
      const name = `<span class="${cn("line-clamp-2 text-xs leading-snug", cur ? "font-medium text-foreground" : "text-muted-foreground group-hover:text-foreground")}">${reached ? esc(s.title) : "Hidden"}</span>`;
      const lineL = i ? `<span aria-hidden="true" class="${cn("absolute top-[15px] right-1/2 left-0 h-0.5", reached ? "bg-primary/50" : "bg-border")}"></span>` : "";
      const lineR = `<span aria-hidden="true" class="${cn("absolute top-[15px] right-0 left-1/2 h-0.5", i < list.length - 1 && known(list[i + 1]) ? "bg-primary/50" : "bg-border", i === list.length - 1 && !here ? "hidden" : "")}"></span>`;
      return `<li class="relative flex min-w-[4.5rem] flex-1 flex-col items-center px-1 text-center">${lineL}${lineR}${reached
        ? `<a href="#journey-${s.id}" class="group flex flex-col items-center gap-2" data-tip="${esc(`Chapter ${CH.get(s.id)?.no} · ${s.title}`)}">${dot}${name}</a>`
        : `<div class="flex flex-col items-center gap-2 opacity-60">${dot}${name}</div>`}</li>`;
    };
    const next = here ? `<li class="relative flex min-w-[4.5rem] flex-1 flex-col items-center gap-2 px-1 text-center"><span aria-hidden="true" class="absolute top-[15px] right-1/2 left-0 h-0.5 bg-border"></span><span class="relative z-10 flex size-8 items-center justify-center rounded-full border border-dashed bg-background text-muted-foreground">${icon("ellipsis", "size-3.5")}</span><span class="text-xs leading-snug text-muted-foreground">Still to play</span></li>` : "";
    return `<ol class="cf-noscroll -mx-2 flex overflow-x-auto pb-1">${list.map(step).join("")}${next}</ol>`;
  }
  function leadTile(l, { cls = "" } = {}) {
    const cover = knownId(l.cover) ? E.get(l.cover) : null;
    const n = visible(C.connections).filter((c) => c.thread === l.id).length;
    const rel = (l.related || []).filter(knownId).length;
    return `<a href="${href(l.id)}" class="${cn("cf-tile group flex min-h-56 flex-col justify-end gap-2 rounded-xl border bg-card p-5 transition-colors hover:border-primary/40", cls)}">
        ${cover?.thumb ? `<img src="${cover.thumb}" alt="">` : ""}
        <span class="flex items-center gap-2">${label(chapterText(l.chapter), "text-primary/80")}${newBadge(l)}</span>
        <span class="cf-title text-2xl group-hover:text-primary">${esc(l.name)}</span>
        <span class="line-clamp-2 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">${esc(l.summary)}</span>
        <span class="flex flex-wrap items-center gap-x-3 font-mono text-[11px] text-muted-foreground"><span>${n} link${n === 1 ? "" : "s"}</span><span>${rel} entries</span><span class="ml-auto inline-flex items-center gap-1 font-sans text-xs text-primary/80 opacity-0 transition-opacity group-hover:opacity-100">Open${icon("arrow-right", "size-3.5")}</span></span>
      </a>`;
  }
  // A document as a scanned tile: the original on a matte, title and date beneath.
  function docTile(d, { meta } = {}) {
    const face = d.thumb ? `<img src="${d.thumb}" alt="" loading="lazy" class="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]">`
      : d.text ? `<span class="absolute inset-0 overflow-hidden p-3 font-mono text-[10px] leading-relaxed whitespace-pre-wrap text-muted-foreground [mask-image:linear-gradient(to_bottom,black_45%,transparent)]">${marks(esc(d.text.slice(0, 380)))}</span>`
      : `<span class="flex size-full items-center justify-center text-muted-foreground">${icon(KIND_ICON[d.kind], "size-6")}</span>`;
    return `<a href="${href(d.id)}" data-peek="${d.id}" data-preview="${d.id}" class="group flex flex-col gap-2">
        <span class="cf-scan relative block aspect-[3/4] overflow-hidden rounded-lg border transition-colors group-hover:border-primary/50">${face}${isNew(d) ? `<span class="${badge("default", "absolute top-2 right-2 z-10")}">New</span>` : ""}<span class="${badge("secondary", "absolute bottom-2 left-2 z-10 bg-background/80 font-mono font-normal backdrop-blur")}">${icon(KIND_ICON[d.kind])}${esc(d.kind)}</span></span>
        <span class="line-clamp-2 text-sm leading-snug font-medium group-hover:text-primary">${esc(d.title)}</span>
        <span class="font-mono text-xs text-muted-foreground">${meta ?? (d.date ? esc(d.date.label) : `Ch. ${esc(CH.get(d.chapter)?.no || "")}`)}</span>
      </a>`;
  }
  function viewHome() {
    const ch = CH.get(C.meta.current.chapter);
    const atNow = state.asOf === NOW;
    const lines = C.caseLines.filter(known);
    const leads = C.entities.filter((e) => e.type === "lead" && known(e));
    const qs = visible(C.questions).filter(isOpenQ);
    const conns = visible(C.connections);
    const docs = C.entities.filter((e) => e.type === "document" && known(e) && e.thumb);
    const latestR = Math.max(0, ...docs.map((d) => d.r ?? 0));
    const latestDocs = [...docs.filter((d) => d.r === latestR), ...docs.filter((d) => d.r !== latestR).reverse()].slice(0, 10);
    const docCount = C.entities.filter((e) => e.type === "document" && known(e)).length;
    const contacts = C.entities.filter((e) => e.contact && known(e));
    const photo = E.get("fromafriend");
    const reached = C.story.investigation.filter(known).length;
    const lineRow = (l, i) => `<li class="grid grid-cols-[2rem_1fr] gap-2 leading-relaxed"><span class="cf-title pt-0.5 text-sm text-primary/70">${String(i + 1).padStart(2, "0")}</span><span>${linkify(l.text)} ${newBadge(l)}</span></li>`;
    const brief = collapsible("home:brief", { closed: `Read the full summary (${lines.length - 2} more)`, opened: "Show less", content: `<ol class="flex flex-col gap-4 pt-4">${lines.slice(2).map((l, i) => lineRow(l, i + 2)).join("")}</ol>` });

    const head = `<div class="cf-rise flex max-w-3xl flex-col gap-5 py-4 sm:py-12">
        ${label(`CORIE // Case file · ${esc(C.meta.act)} · ${esc(C.meta.mode || "Hardcore")}`, "text-primary/80")}
        <h1 class="cf-title text-4xl sm:text-6xl">“They think it's all connected.”</h1>
        <p class="max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-lg">Everything the game has revealed so far: how you found it, what it adds up to, and how it ties together.</p>
        <button type="button" data-act="palette" class="${button("outline", "lg", "h-11 w-full max-w-xl justify-start gap-3 bg-background/70 px-4 font-normal text-muted-foreground backdrop-blur hover:border-primary/40")}">${icon("search")}<span class="truncate">Look up anyone, any place, any term…</span><kbd data-slot="kbd" class="${cn(S.kbd, "ml-auto hidden sm:inline-flex")}">Ctrl K</kbd></button>
      </div>`;

    const nowCard = `<section data-slot="card" class="${cn(S.card, "gap-0 overflow-hidden py-0")}">
        <div class="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
          <div class="flex flex-col gap-3 p-6">
            ${atNow ? `<div class="flex items-center gap-2"><span class="relative flex size-2"><span class="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden"></span><span class="relative inline-flex size-2 rounded-full bg-primary"></span></span>${label(`You are here · Chapter ${esc(ch?.no)}`, "text-primary")}</div>` : `<div class="flex items-center gap-2 text-chart-3">${icon("history", "size-3.5")}${label("Viewing an earlier point", "text-chart-3")}</div>`}
            <h2 class="cf-title text-2xl">${atNow ? esc(C.meta.current.text) : `As of ${esc(chapterName(state.asOf))}`}</h2>
            <p class="max-w-prose text-muted-foreground">${atNow ? linkify((C.story.investigation.find((s) => s.id === ch?.id) || {}).lede || "") : "Anything found after this chapter is hidden everywhere in the case file, so you can reread it without spoilers."}</p>
            <div class="mt-2 flex flex-wrap gap-2">${atNow
              ? `${C.meta.current.docs.filter(knownId).map((d, i) => `<a href="${href(d)}" data-peek="${d}" class="${button(i ? "outline" : "default", "sm")}">${icon(KIND_ICON[E.get(d).kind])}${esc(E.get(d).title)}</a>`).join("")}<a href="#journey-${ch?.id}" class="${button("ghost", "sm")}">Read the chapter${icon("arrow-right")}</a>`
              : `<button type="button" data-act="asof-now" class="${button("outline", "sm")}">${icon("rotate-ccw")}Back to now</button>`}</div>
          </div>
          <div class="flex flex-col justify-center gap-5 border-t bg-background/40 p-6 lg:border-t-0 lg:border-l">
            <div class="flex items-center justify-between gap-3">${label("Progress through the case")}<span class="font-mono text-xs text-muted-foreground">${reached} / ${C.story.investigation.length} chapters</span></div>
            ${progressTrack()}
          </div>
        </div>
      </section>`;

    const doors = [
      ["journey", "I", "Journey", "How you got here: what you went looking for and what each find opened up.", `${reached} chapters`],
      ["chronicle", "II", "Chronicle", "What actually happened, reconstructed in story order from the 2050s to now.", `${C.story.picture.filter((s) => (s.blocks || []).some(known)).length} eras`],
      ["connections", "III", "Connections", "How it all ties together, mapped lead by lead, with the evidence for each link.", `${conns.length} links`],
    ];
    const carouselNav = latestDocs.length > 2 ? `<div class="flex items-center gap-1"><button type="button" data-carousel-move="-1" data-carousel-for="home:evidence" class="${button("outline", "icon-sm", "rounded-full")}" aria-label="Previous slide">${icon("arrow-left")}</button><button type="button" data-carousel-move="1" data-carousel-for="home:evidence" class="${button("outline", "icon-sm", "rounded-full")}" aria-label="Next slide">${icon("arrow-right")}</button></div>` : "";

    const body = `<div class="flex flex-col gap-12">
        ${nowCard}
        <div class="grid gap-4 md:grid-cols-3">${doors.map(([h, no, t, d, n]) => `
          <a href="#${h}" class="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-3 gap-y-3 rounded-xl border bg-card/60 p-4 transition-colors hover:border-primary/40 hover:bg-card sm:flex sm:flex-col sm:items-stretch sm:p-5">
            <span class="flex items-center justify-between gap-3"><span class="cf-title text-3xl text-primary/70">${no}</span><span class="${badge("secondary", "hidden font-mono font-normal sm:inline-flex")}">${n}</span></span>
            <span class="cf-title text-2xl group-hover:text-primary">${t}</span>
            <span class="font-mono text-xs text-muted-foreground sm:hidden">${n}</span>
            <span class="hidden text-sm leading-relaxed text-muted-foreground sm:block">${d}</span>
            <span class="mt-auto hidden items-center gap-1 pt-1 text-sm text-primary/80 group-hover:text-primary sm:inline-flex">Open ${t}${icon("arrow-right", "transition-transform group-hover:translate-x-0.5")}</span>
          </a>`).join("")}</div>
        ${leads.length ? `<section class="flex flex-col gap-4">${sectionHead("Leads", { count: leads.length, description: "Your diary's lines of enquiry. Each one opens to everything it touches." })}<div class="grid gap-4 sm:grid-cols-2">${leads.map((l) => leadTile(l)).join("")}</div></section>` : ""}
        <div class="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          ${card({ title: `<span class="cf-title text-xl font-semibold">The case in brief</span>`, description: "The two things to know first.", content: `<ol class="flex flex-col gap-4">${lines.slice(0, 2).map(lineRow).join("")}</ol>${lines.length > 2 ? `${brief.content}<div class="mt-3">${brief.trigger}</div>` : ""}` })}
          ${card({ title: `<span class="cf-title text-xl font-semibold">Open questions</span>`, description: "What the files raise but don't settle.", action: qs.length > 4 ? `<a href="#questions" class="${button("ghost", "sm")}">All ${qs.length}${icon("arrow-right")}</a>` : "", content: qs.length ? accordion("home:q", qs.slice(0, 4).map((q) => ({ value: q.id, trigger: `<span>${esc(q.text)} ${newBadge(q)}</span>`, content: `<div class="flex flex-col gap-3">${q.src && knownId(q.src) ? `<div>${docLink(E.get(q.src))}</div>` : ""}<div class="flex flex-wrap gap-1.5">${(q.about || []).map(chip).join("")}</div></div>` }))) : `<p class="text-sm text-muted-foreground">None yet.</p>` })}
        </div>
        ${latestDocs.length ? `<section class="flex flex-col gap-4">${sectionHead("Latest evidence", { count: docCount, description: "Newest first. Click any file for a quick look.", action: `<div class="flex items-center gap-2">${carouselNav}<a href="#browse-document" class="${button("ghost", "sm")}">All documents${icon("arrow-right")}</a></div>` })}
          <div data-slot="carousel" data-carousel="home:evidence" class="relative" role="region" aria-roledescription="carousel"><div data-carousel-track class="cf-track -ml-4 flex overflow-x-auto">${latestDocs.map((d) => `<div data-slot="carousel-item" role="group" aria-roledescription="slide" class="min-w-0 shrink-0 grow-0 basis-1/2 pl-4 sm:basis-1/4 lg:basis-1/5">${docTile(d, { meta: `Ch. ${esc(CH.get(d.chapter)?.no || "")}${d.date ? ` · ${esc(d.date.label)}` : ""}` })}</div>`).join("")}</div></div>
        </section>` : ""}
        ${contacts.length ? `<section class="flex flex-col gap-4">${sectionHead("People you can message", { count: contacts.length, description: "Hover for a summary; click for the full picture." })}<div class="flex flex-wrap gap-x-3 gap-y-5">${contacts.map((p) => `<a href="${href(p.id)}" data-peek="${p.id}" data-preview="${p.id}" class="group flex w-24 flex-col items-center gap-2 text-center"><span class="rounded-full ring-2 ring-transparent ring-offset-2 ring-offset-background transition-shadow group-hover:ring-primary/60">${media(p, "size-16")}</span><span class="text-xs leading-tight text-muted-foreground group-hover:text-foreground">${esc(p.name)}</span></a>`).join("")}</div></section>` : ""}
      </div>`;
    return { band: "hero", media: photo ? `<img src="${photo.src || photo.thumb}" alt="">` : "", head, body };
  }

  // ───────────────────────── JOURNEY & CHRONICLE ─────────────────────────
  // A reader: the chapter (or era) rail on the left, one section at a time in the middle,
  // and the context for that section on the right. Previous / next move through the rest.
  const PARTS = {
    journey: { key: "investigation", no: "I", title: "Journey", unit: "Chapter", units: "Chapters", blurb: "How you got here: what you went looking for, what you found, and what it opened up. A chapter is added each time you finish one in the game." },
    chronicle: { key: "picture", no: "II", title: "Chronicle", unit: "Era", units: "Eras", blurb: "What actually happened, in story order. It fills in out of order as you play, so each paragraph says which chapter you learned it in." },
  };
  const partNav = (active) => `<nav aria-label="Parts of the case" class="cf-noscroll mt-3 flex gap-1 overflow-x-auto border-b">${[["journey", "I", "Journey"], ["chronicle", "II", "Chronicle"], ["connections", "III", "Connections"]].map(([k, no, t]) => `<a href="#${k}" ${k === active ? 'aria-current="page"' : ""} data-state="${k === active ? "active" : "inactive"}" class="${cn(S.tabsTrigger, S.tabsTriggerV.line, "h-10 flex-none rounded-none px-3 after:bottom-[-1px] after:bg-primary")}"><span class="font-mono text-[11px] opacity-60">${no}</span>${t}</a>`).join("")}</nav>`;
  const sectionDocs = (s) => [...new Set((s.blocks || []).filter(known).flatMap((b) => [...(b.src || []), ...(b.figure ? [b.figure] : [])]))].filter(knownId);
  const sectionKicker = (part, s) => (part === "journey" ? `Chapter ${esc(CH.get(s.id)?.no)}` : esc(s.period));
  const railKicker = (part, s) => (part === "journey" ? `Ch. ${esc(CH.get(s.id)?.no)}` : esc(s.period));

  function storyBlock(b, seen, part) {
    if (b.figure) {
      const d = E.get(b.figure);
      return `<figure class="flex flex-col gap-2">
        <button type="button" data-act="lightbox" data-src="${d.src || d.thumb}" data-title="${esc(d.title)}" class="cf-scan group relative block h-[min(420px,58svh)] cursor-zoom-in overflow-hidden rounded-xl border p-4 sm:p-6"><img src="${d.src || d.thumb}" alt="${esc(d.title)}" loading="lazy" class="relative mx-auto h-full w-auto object-contain"><span class="${badge("secondary", "absolute right-3 bottom-3 z-10 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100")}">${icon("maximize-2")}Enlarge</span></button>
        <figcaption class="text-sm text-muted-foreground">${docLink(d)}${b.caption ? ` · ${linkify(b.caption, null, seen)}` : ""}</figcaption>
      </figure>`;
    }
    const src = (b.src || []).map((d) => E.get(d)).filter(known);
    const learned = part === "chronicle" && b.r != null ? `<span class="font-mono text-xs text-muted-foreground" data-tip="The chapter where the evidence for this turned up">Learned in Ch. ${esc(C.chapters[b.r]?.no)}</span>` : "";
    return `<div class="${b.inferred ? "border-l-2 border-chart-3/60 pl-4" : b.hint ? "border-l-2 border-chart-2/60 pl-4" : ""}">
      <p class="max-w-[68ch] text-base leading-[1.8]">${linkify(b.p, null, seen)} ${newBadge(b)}</p>
      ${src.length || b.inferred || b.hint || learned ? `<div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">${b.inferred ? inferredBadge() : ""}${b.hint ? theoryBadge() : ""}${learned}${src.map(docLink).join("")}</div>` : ""}
    </div>`;
  }
  // The context for one section, split into Tabs so it never becomes one long column.
  function contextTabs(part, s) {
    const keys = (s.keys || []).map((k) => E.get(k)).filter(known);
    const people = keys.filter((e) => e.type === "person");
    const things = keys.filter((e) => e.type !== "person" && e.type !== "document");
    const docs = sectionDocs(s).map((d) => E.get(d));
    const conns = part === "journey" ? visible(C.connections).filter((c) => c.r === s.r) : visible(C.connections).filter((c) => (c.links || []).some((l) => (s.keys || []).includes(l)));
    const items = [
      people.length && { value: "people", label: "People", content: `<div class="flex flex-col">${people.map((p) => `<a href="${href(p.id)}" data-peek="${p.id}" data-preview="${p.id}" data-slot="item" class="${cn(S.item, S.itemV.default, "-mx-2 gap-3 p-2")}"><div class="${S.itemMedia}">${media(p, "size-9")}</div><div class="${S.itemContent}"><div class="${S.itemTitle}">${esc(p.name)}${part === "journey" && p.r === s.r ? `<span class="${badge("secondary", "px-1.5 py-0 text-[10px]")}">New here</span>` : ""}</div><p data-slot="item-description" class="${cn(S.itemDescription, "line-clamp-1")}">${esc(p.summary)}</p></div></a>`).join("")}</div>` },
      things.length && { value: "things", label: "Involved", content: `<div class="flex flex-wrap gap-1.5 pt-1">${things.map((e) => chip(e.id)).join("")}</div>` },
      conns.length && { value: "links", label: "Links", content: `<div class="flex flex-col pt-1">${conns.map((c) => `<a href="#connections-${c.id}" class="-mx-2 flex items-start gap-2 rounded-md p-2 text-sm hover:bg-accent/50">${icon("link-2", "mt-0.5 text-primary/70")}<span>${esc(c.title)}</span></a>`).join("")}</div>` },
      docs.length && { value: "docs", label: "Sources", content: `<div class="grid grid-cols-3 gap-2 pt-1">${docs.map((d) => `<a href="${href(d.id)}" data-peek="${d.id}" data-preview="${d.id}" aria-label="${esc(d.title)}" class="cf-scan block aspect-[3/4] overflow-hidden rounded-md border hover:border-primary/50">${d.thumb ? `<img src="${d.thumb}" alt="" loading="lazy" class="size-full object-cover object-top">` : `<span class="flex size-full items-center justify-center text-muted-foreground">${icon(KIND_ICON[d.kind])}</span>`}</a>`).join("")}</div>` },
    ].filter(Boolean);
    return items.length ? tabs(`ctx:${part}:${s.id}`, items, { cls: "gap-3", listCls: "w-full", fill: true }) : `<p class="text-sm text-muted-foreground">Nothing linked yet.</p>`;
  }
  let activeSection = null;
  function storySections(part) {
    const all = C.story[PARTS[part].key] || [];
    return part === "journey" ? all.filter(known) : all.filter((s) => (s.blocks || []).some(known));
  }
  function storyReader(part) {
    const P = PARTS[part];
    const all = C.story[P.key] || [];
    const list = storySections(part);
    const later = part === "journey" ? all.length - list.length : 0;
    const here = part === "journey" && state.asOf === NOW ? C.meta.current.chapter : null;
    const dflt = part === "journey" ? (list.find((s) => s.id === here) || list[list.length - 1])?.id : list[0]?.id;
    const curId = list.some((s) => s.id === tabOf(`story:${part}`)) ? tabOf(`story:${part}`) : dflt;
    activeSection = curId;
    const i = list.findIndex((s) => s.id === curId); const s = list[i];
    if (!s) return empty({ iconName: "eye-off", title: "Nothing here yet", description: "Nothing in this part is uncovered at the point you're viewing." });
    const seen = new Set();
    const blocks = (s.blocks || []).filter((b) => known(b) && (state.hints || !b.hint));
    const hidden = state.hints ? 0 : (s.blocks || []).filter((b) => known(b) && b.hint).length;
    const d = sectionDocs(s).length, p = (s.keys || []).filter((k) => E.get(k)?.type === "person" && knownId(k)).length;
    const l = part === "journey" ? visible(C.connections).filter((c) => c.r === s.r).length : 0;
    const counts = [d && `${d} source${d > 1 ? "s" : ""}`, p && `${p} ${p > 1 ? "people" : "person"}`, l && `${l} new link${l > 1 ? "s" : ""}`].filter(Boolean);
    const prev = list[i - 1], next = list[i + 1];
    const nextPart = part === "journey" ? ["chronicle", "Part II", "The Chronicle"] : ["connections", "Part III", "Connections"];

    const rail = `<nav aria-label="${P.units}" class="flex flex-col gap-3">
        ${label(P.units, "px-3")}
        <ol class="flex flex-col border-l">${list.map((x) => { const on = x.id === curId; return `<li><a href="#${part}-${x.id}" ${on ? 'aria-current="true"' : ""} class="${cn("-ml-px flex flex-col gap-0.5 border-l-2 py-2 pr-2 pl-3 transition-colors", on ? "border-primary bg-primary/[0.06]" : "border-transparent hover:border-muted-foreground/40 hover:bg-accent/40")}">
          <span class="${cn("flex items-center gap-1.5 font-mono text-[11px]", on ? "text-primary" : "text-muted-foreground")}">${railKicker(part, x)}${x.id === here ? icon("map-pin", "size-3") : ""}${isNew(x) ? `<span class="${badge("default", "px-1 py-0 text-[9px]")}">New</span>` : ""}</span>
          <span class="${cn("text-sm leading-snug", on ? "font-medium text-foreground" : "text-muted-foreground")}">${esc(x.title)}</span></a></li>`; }).join("")}</ol>
        ${later ? `<p class="flex items-center gap-1.5 px-3 text-xs text-muted-foreground">${icon("eye-off", "size-3")}${later} later chapter${later > 1 ? "s" : ""} hidden</p>` : ""}
      </nav>`;
    const pills = `<nav aria-label="${P.units}" class="cf-noscroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">${list.map((x) => `<a href="#${part}-${x.id}" ${x.id === curId ? 'aria-current="true"' : ""} class="${button(x.id === curId ? "default" : "outline", "sm", "font-normal")}"><span class="font-mono text-[11px] opacity-70">${railKicker(part, x)}</span>${esc(x.title)}</a>`).join("")}</nav>`;
    const pageLink = (x, dir) => `<a href="#${part}-${x.id}" class="${cn(S.pageLink, dir === "next" ? "items-end text-right" : "")}"><span class="flex items-center gap-1 text-xs text-muted-foreground">${dir === "next" ? `Next${icon("chevron-right", "size-3.5")}` : `${icon("chevron-left", "size-3.5")}Previous`}</span><span class="font-mono text-[11px] text-primary/80">${railKicker(part, x)}</span><span class="line-clamp-1 font-medium group-hover/page:text-primary">${esc(x.title)}</span></a>`;

    return `<div class="flex flex-col gap-6">
        ${pills}
        <div id="reader" class="grid scroll-mt-24 gap-8 lg:grid-cols-[13rem_minmax(0,1fr)_18rem] xl:grid-cols-[14rem_minmax(0,1fr)_20rem]">
          <aside class="hidden lg:block"><div class="sticky top-24">${rail}</div></aside>
          <article id="s-${s.id}" data-section="${s.id}" class="flex min-w-0 flex-col gap-7">
            <header class="flex flex-col gap-3 border-b pb-6">
              <div class="flex flex-wrap items-center gap-2">${label(sectionKicker(part, s), "text-primary/80")}${s.id === here ? `<span class="${badge("default")}">${icon("map-pin")}You are here</span>` : ""}${isNew(s) ? `<span class="${badge("default")}">New</span>` : ""}</div>
              <h2 class="cf-title text-3xl sm:text-4xl">${esc(s.title)}</h2>
              ${s.lede ? `<p class="max-w-[62ch] text-lg leading-relaxed text-muted-foreground">${esc(s.lede)}</p>` : ""}
              ${counts.length ? `<div class="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">${counts.map((c) => `<span>${c}</span>`).join("")}</div>` : ""}
            </header>
            ${hidden ? `<div>${hintNote(hidden)}</div>` : ""}
            <div class="flex flex-col gap-7">${blocks.map((b) => storyBlock(b, seen, part)).join("")}</div>
            <div class="rounded-xl border bg-card/60 p-4 lg:hidden">${label("Context", "mb-3")}${contextTabs(part, s)}</div>
            <nav aria-label="pagination" data-slot="pagination" class="flex flex-col gap-3 border-t pt-6 sm:flex-row">
              ${prev ? pageLink(prev, "prev") : `<span class="hidden flex-1 sm:block"></span>`}
              ${next ? pageLink(next, "next") : `<a href="#${nextPart[0]}" class="${cn(S.pageLink, "items-end text-right")}"><span class="flex items-center gap-1 text-xs text-muted-foreground">Continue${icon("chevron-right", "size-3.5")}</span><span class="font-mono text-[11px] text-primary/80">${nextPart[1]}</span><span class="font-medium group-hover/page:text-primary">${nextPart[2]}</span></a>`}
            </nav>
            ${later ? `<div data-slot="alert" class="${S.alert}">${icon("eye-off")}<div class="${S.alertTitle}">${later} later chapter${later > 1 ? "s" : ""} hidden</div><div class="${S.alertDescription}"><p>You're viewing the case as of ${esc(chapterName(state.asOf))}.</p><button type="button" data-act="asof-now" class="${button("link", "sm", "h-auto px-0")}">Show everything</button></div></div>` : ""}
          </article>
          <aside class="hidden lg:block"><div class="sticky top-24">${card({ cls: "gap-4 py-5", title: `<span class="cf-label text-foreground">Context</span>`, description: `${sectionKicker(part, s)} · ${esc(s.title)}`, content: contextTabs(part, s) })}</div></aside>
        </div>
      </div>`;
  }
  const viewJourney = () => ({ head: bandHead({ eyebrow: "Part I", title: "Journey", description: PARTS.journey.blurb, extra: partNav("journey") }), body: storyReader("journey") });
  function timelineBody() {
    const items = C.entities.filter((e) => e.date && known(e) && (e.type === "document" || e.type === "event")).sort((a, b) => a.date.sort.localeCompare(b.date.sort) || (a.type === "event" ? -1 : 1));
    const groups = [];
    for (const e of items) { const dec = e.date.sort.slice(0, 3) + "0s"; let g = groups.find((x) => x.dec === dec); if (!g) groups.push((g = { dec, items: [] })); g.items.push(e); }
    const row = (e) => `<li class="relative pb-7 pl-7 last:pb-0">
        <span aria-hidden="true" class="${cn("absolute top-1.5 -left-[6px] size-[11px] rounded-full border-2", e.type === "event" ? "border-primary bg-primary" : "border-primary/60 bg-background")}"></span>
        <a href="${href(e.id)}" data-peek="${e.id}" data-preview="${e.id}" class="group flex gap-4">
          ${e.thumb ? `<span class="cf-scan hidden h-20 w-16 shrink-0 overflow-hidden rounded-md border group-hover:border-primary/50 sm:block"><img src="${e.thumb}" alt="" loading="lazy" class="size-full object-cover object-top"></span>` : ""}
          <span class="flex min-w-0 flex-col gap-1"><span class="font-mono text-xs text-primary/80">${esc(e.date.label)}</span><span class="flex flex-wrap items-center gap-2 font-medium group-hover:text-primary">${esc(nameOf(e))}${e.type === "event" ? `<span class="${badge("secondary")}">Event</span>` : ""}${newBadge(e)}</span><span class="line-clamp-2 text-sm text-muted-foreground">${esc(e.summary)}</span>${e.date.note ? `<span class="text-xs text-chart-3">${esc(e.date.note)}</span>` : ""}</span>
        </a></li>`;
    return `<div class="flex flex-col gap-10 pt-4">
        <p class="max-w-prose text-sm text-muted-foreground">Every dated document and event, by decade. Dates are as written in each file; where they disagree, it's flagged in amber.</p>
        ${groups.map((g) => `<section class="grid gap-4 md:grid-cols-[10rem_minmax(0,1fr)]">
          <div class="flex items-baseline gap-3 md:sticky md:top-24 md:flex-col md:gap-1 md:self-start"><h3 class="cf-title text-4xl text-primary/80">${g.dec}</h3><span class="font-mono text-xs text-muted-foreground">${g.items.length} entr${g.items.length > 1 ? "ies" : "y"}</span></div>
          <div>${moreList(`timeline:${g.dec}`, g.items, row, { step: 4, wrap: (s) => `<ol class="relative ml-1.5 border-l border-primary/25">${s}</ol>`, label: `more from the ${g.dec}` })}</div>
        </section>`).join("")}
      </div>`;
  }
  function viewChronicle() {
    return {
      head: bandHead({ eyebrow: "Part II", title: "Chronicle", description: PARTS.chronicle.blurb, extra: partNav("chronicle") }),
      body: tabs("chronicle:mode", [
        { value: "narrative", label: `${icon("scroll-text")}Narrative`, content: `<div class="pt-6">${storyReader("chronicle")}</div>` },
        { value: "timeline", label: `${icon("calendar-range")}Timeline`, content: timelineBody() },
      ]),
    };
  }

  // ───────────────────────── CONNECTIONS ─────────────────────────
  // A map of each lead: everything its links touch sits on a ring around it, joined by the links themselves.
  const EDGE = { stated: "stroke-primary/80", inferred: "stroke-chart-3 [stroke-dasharray:6_4]", open: "stroke-muted-foreground [stroke-dasharray:2_5]" };
  function linkGraph(gid, conns, center) {
    const ids = [];
    for (const c of conns) for (const l of c.links || []) if (knownId(l) && l !== center?.id && !ids.includes(l)) ids.push(l);
    if (ids.length < 2) return "";
    const big = ids.length > 8;
    const W = 860, H = big ? 500 : 380, cx = W / 2, cy = H / 2, rx = big ? 300 : 270, ry = big ? 190 : 125, r = 21;
    const ang = new Map(ids.map((id, i) => [id, -Math.PI / 2 + (i / ids.length) * Math.PI * 2]));
    const pos = new Map(ids.map((id) => { const a = ang.get(id); return [id, [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]]; }));
    if (center) pos.set(center.id, [cx, cy]);
    const f = (n) => n.toFixed(1);
    const edges = [];
    if (center) for (const id of ids) { const [x, y] = pos.get(id); edges.push(`<line x1="${f(cx)}" y1="${f(cy)}" x2="${f(x)}" y2="${f(y)}" class="stroke-border" stroke-width="1"/>`); }
    for (const c of conns) {
      const ls = (c.links || []).filter((l) => pos.has(l));
      for (let k = 0; k < ls.length - 1; k++) {
        const [x1, y1] = pos.get(ls[k]), [x2, y2] = pos.get(ls[k + 1]);
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, qx = mx + (cx - mx) * 0.4, qy = my + (cy - my) * 0.4;
        edges.push(`<path d="M${f(x1)} ${f(y1)} Q${f(qx)} ${f(qy)} ${f(x2)} ${f(y2)}" data-c="${c.id}" class="${cn("cf-edge fill-none", EDGE[c.kind])}" stroke-width="1.6"><title>${esc(c.title)}</title></path>`);
      }
    }
    const node = (id, [x, y], rad, isCenter) => {
      const e = E.get(id); const img = e.type === "person" ? e.avatar : imageFor(e);
      const cs = conns.filter((c) => (c.links || []).includes(id)).map((c) => c.id).join(" ");
      const nm = nameOf(e); const short = nm.length > 20 ? nm.slice(0, 19) + "…" : nm;
      // Labels point away from the ring: out to the side on the left and right, above or below at the top and bottom.
      const ca = isCenter ? 0 : Math.cos(ang.get(id)), side = Math.abs(ca) > 0.42;
      const tx = side ? (ca > 0 ? rad + 7 : -(rad + 7)) : 0, ty = isCenter ? rad + 18 : side ? 4 : y < cy - 1 ? -(rad + 9) : rad + 17;
      const anchor = side ? (ca > 0 ? "start" : "end") : "middle";
      return `<a href="${href(id)}" data-peek="${id}" data-preview="${id}" data-conns="${cs}" aria-label="${esc(nm)}" class="cf-node group cursor-pointer outline-none"><g transform="translate(${f(x)} ${f(y)})">
          <circle r="${rad}" class="${cn("cf-ring stroke-border transition-colors group-hover:stroke-primary", isCenter ? "fill-primary/10 stroke-primary/60" : "fill-card")}" stroke-width="1.5"/>
          ${img ? `<image href="${img}" x="${-rad + 2}" y="${-rad + 2}" width="${2 * rad - 4}" height="${2 * rad - 4}" preserveAspectRatio="xMidYMin slice" clip-path="url(#${gid}-${isCenter ? "c" : "n"})"/>` : `<g class="${isCenter ? "text-primary" : "text-muted-foreground group-hover:text-primary"}">${icon(typeIcon(e), isCenter ? "size-6" : "").replace("<svg ", `<svg x="${isCenter ? -12 : -8}" y="${isCenter ? -12 : -8}" `)}</g>`}
          <text x="${tx}" y="${ty}" text-anchor="${anchor}" class="${cn("font-sans", isCenter ? "fill-foreground text-[13px] font-medium" : "fill-muted-foreground text-[12px] group-hover:fill-foreground")}">${esc(short)}</text>
        </g></a>`;
    };
    return `<svg viewBox="0 0 ${W} ${H}" data-graph="${gid}" class="cf-graph h-auto w-full" role="group" aria-label="Map of the links">
        <defs><clipPath id="${gid}-n"><circle r="${r - 2}"/></clipPath><clipPath id="${gid}-c"><circle r="${30 - 2}"/></clipPath></defs>
        <g>${edges.join("")}</g>
        ${center ? node(center.id, [cx, cy], 30, true) : ""}
        ${ids.map((id) => node(id, pos.get(id), r, false)).join("")}
      </svg>`;
  }
  const edgeLegend = () => `<div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">${["stated", "inferred", "open"].map((k) => `<span class="inline-flex items-center gap-1.5" data-tip="${KIND[k].tip}"><svg width="22" height="6" aria-hidden="true"><line x1="1" y1="3" x2="21" y2="3" class="${EDGE[k]}" stroke-width="2"/></svg>${KIND[k].label}</span>`).join("")}</div>`;
  // Tabs with orientation="vertical" on large screens (a scrolling row on small ones).
  function vtabs(id, items, { dflt } = {}) {
    const active = items.some((t) => t.value === tabOf(id)) ? tabOf(id) : dflt ?? items[0]?.value;
    return `<div data-slot="tabs" data-orientation="vertical" class="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
      <div role="tablist" aria-orientation="vertical" data-slot="tabs-list" class="cf-noscroll -mx-4 flex gap-1 overflow-x-auto px-4 lg:sticky lg:top-24 lg:mx-0 lg:w-64 lg:shrink-0 lg:flex-col lg:overflow-visible lg:px-0">${items.map((t) => `<button role="tab" type="button" data-slot="tabs-trigger" data-tab-trigger="${id}" data-value="${t.value}" data-state="${t.value === active ? "active" : "inactive"}" aria-selected="${t.value === active}" tabindex="${t.value === active ? 0 : -1}" class="flex shrink-0 cursor-pointer items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-left text-sm text-muted-foreground transition-colors outline-none hover:bg-accent/50 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=active]:border-border data-[state=active]:bg-card data-[state=active]:text-foreground lg:w-full">${t.label}${t.count != null ? `<span class="ml-auto pl-2 font-mono text-[11px] opacity-60">${t.count}</span>` : ""}</button>`).join("")}</div>
      ${items.map((t) => `<div role="tabpanel" data-slot="tabs-content" data-tab-panel="${id}" data-value="${t.value}" ${t.value === active ? "" : "hidden"} class="min-w-0 flex-1 outline-none">${t.content}</div>`).join("")}
    </div>`;
  }
  function viewConnections() {
    const all = visible(C.connections);
    const list = all.filter((c) => state.connKind === "all" || c.kind === state.connKind);
    const threads = [...C.entities.filter((e) => e.type === "lead" && known(e)).map((l) => ({ id: l.id, name: shortLead(l), lead: l })), { id: "across", name: "Across leads" }];
    const qs = visible(C.questions).filter(isOpenQ);
    const kinds = [["all", "All"], ["stated", "Stated"], ["inferred", "Inferred"], ["open", "Open"]].map(([k, t]) => [k, t, k === "all" ? all.length : all.filter((c) => c.kind === k).length]);
    const firstWith = threads.find((t) => list.some((c) => c.thread === t.id))?.id || "questions";
    const thumb = (t) => { const cv = t.lead && knownId(t.lead.cover) ? E.get(t.lead.cover) : null; return cv?.thumb ? `<span class="cf-scan block size-8 shrink-0 overflow-hidden rounded-md border"><img src="${cv.thumb}" alt="" class="size-full object-cover object-top"></span>` : `<span class="flex size-8 shrink-0 items-center justify-center rounded-md border bg-muted text-muted-foreground">${icon(t.lead ? "search" : "waypoints")}</span>`; };
    const tabItems = [
      ...threads.map((t) => {
        const l = list.filter((c) => c.thread === t.id);
        const graph = linkGraph(`g-${t.id}`, l, t.lead);
        return { value: t.id, label: `${thumb(t)}<span class="truncate">${esc(t.name)}</span>`, count: l.length, content: `<div class="flex flex-col gap-6">
          <div class="flex flex-col gap-2">${label(t.lead ? `Lead · ${chapterText(t.lead.chapter)}` : "Between the leads", "text-primary/80")}<h2 class="cf-title text-3xl">${esc(t.lead ? t.lead.name : t.name)}</h2><p class="max-w-prose text-muted-foreground">${t.lead ? `${esc(t.lead.summary)} <a href="${href(t.id)}" data-peek="${t.id}" class="text-primary underline-offset-4 hover:underline">About this lead</a>` : "Links that run between the leads. This is where “it's all connected” shows up."}</p></div>
          ${graph ? `<div class="hidden flex-col gap-2 rounded-xl border bg-card/40 p-3 sm:flex">${graph}<div class="flex flex-wrap items-center justify-between gap-2 px-2 pb-1">${edgeLegend()}<span class="text-xs text-muted-foreground">Hover a link below to trace it. Click a node for a quick look.</span></div></div>` : ""}
          ${l.length ? moreList(`conns:${t.id}:${state.connKind}`, l, (c) => connItem(c, t.id), { step: 5, wrap: (s) => `<div data-slot="item-group" class="flex flex-col gap-3">${s}</div>`, label: "more links" }) : empty({ iconName: "link-2", title: "No links here", description: state.connKind === "all" ? "Nothing connects to this lead yet." : "None with this certainty. Try All.", action: hintNote(hiddenHints(C.connections.filter((c) => c.thread === t.id && (state.connKind === "all" || c.kind === state.connKind)))) })}
        </div>` };
      }),
      { value: "questions", label: `<span class="flex size-8 shrink-0 items-center justify-center rounded-md border bg-muted text-muted-foreground">${icon("circle-help")}</span><span class="truncate">Open questions</span>`, count: qs.length, content: `<div class="flex flex-col gap-4">${label("Unsettled", "text-primary/80")}<h2 class="cf-title text-3xl">Open questions</h2><p class="max-w-prose text-muted-foreground">What the files raise but can't settle yet. Open one to see what it touches.</p>${card({ cls: "gap-0 px-6 py-1", content: accordion("conn:q", qs.map((q) => ({ value: q.id, trigger: `<span>${esc(q.text)} ${newBadge(q)}</span>`, content: `<div class="flex flex-col gap-3">${q.src && knownId(q.src) ? `<div>${docLink(E.get(q.src))}</div>` : ""}<div class="flex flex-wrap gap-1.5">${(q.about || []).map(chip).join("")}</div></div>` }))) }).replace(`class="${S.cardContent}"`, 'class=""')}${hintNote(hiddenHints(C.questions))}${settledList()}</div>` },
    ];
    const toolbar = `<div class="flex flex-wrap items-center gap-3">
        <div role="group" data-slot="toggle-group" aria-label="Filter by certainty" class="${S.toggleGroup}">${kinds.map(([k, t, n]) => `<button type="button" data-slot="toggle-group-item" data-act="connkind" data-kind="${k}" data-state="${state.connKind === k ? "on" : "off"}" aria-pressed="${state.connKind === k}" class="${cn(S.toggleItem, S.toggleInGroup)}"${k !== "all" ? ` data-tip="${KIND[k].tip}"` : ""}>${t}<span class="font-mono text-[11px] opacity-60">${n}</span></button>`).join("")}</div>
        ${hintNote(hiddenHints(C.connections))}
      </div>`;
    return {
      head: bandHead({ eyebrow: "Part III", title: "Connections", description: "How it all ties together. Each link names what it connects and how sure it is; open it for the reasoning and the evidence.", extra: `${partNav("connections")}<div class="pt-3">${toolbar}</div>` }),
      body: vtabs("connections:thread", tabItems, { dflt: firstWith }),
    };
  }

  // ───────────────────────── INDEX ─────────────────────────
  // People as portrait cards, documents as scanned tiles, leads as image tiles, everything else as Items.
  function personCard(p) {
    const doc = !p.avatar ? imageFor(p) : null;
    const face = p.avatar ? `<img src="${p.avatar}" alt="" loading="lazy" class="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]">`
      : `${doc ? `<img src="${doc}" alt="" loading="lazy" class="absolute inset-0 size-full object-cover object-top opacity-20 grayscale">` : ""}<span class="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent"></span><span class="cf-title absolute inset-0 flex items-center justify-center text-4xl text-primary/60">${esc(initials(p))}</span>`;
    return `<a href="${href(p.id)}" data-preview="${p.id}" class="group flex flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary/40">
        <span class="cf-scan relative block aspect-[4/3] overflow-hidden border-b">${face}${p.contact ? `<span class="${badge("secondary", "absolute top-2 left-2 z-10 bg-background/80 backdrop-blur")}">${icon("message-square")}Contact</span>` : ""}${isNew(p) ? `<span class="${badge("default", "absolute top-2 right-2 z-10")}">New</span>` : ""}</span>
        <span class="flex flex-col gap-1 p-3"><span class="truncate font-medium group-hover:text-primary">${esc(p.name)}</span><span class="line-clamp-2 text-xs leading-relaxed text-muted-foreground">${esc(p.summary)}</span></span>
      </a>`;
  }
  const entryCard = (e) => `<a href="${href(e.id)}" data-preview="${e.id}" class="group flex items-start gap-3 rounded-xl border bg-card/60 p-4 transition-colors hover:border-primary/40 hover:bg-card">${media(e, "size-12")}<span class="flex min-w-0 flex-col gap-1"><span class="flex flex-wrap items-center gap-2 font-medium group-hover:text-primary">${esc(nameOf(e))}${newBadge(e)}</span><span class="line-clamp-2 text-sm leading-relaxed text-muted-foreground">${esc(e.summary)}</span></span></a>`;
  const GRID = { person: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5", document: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5", lead: "sm:grid-cols-2", other: "sm:grid-cols-2 lg:grid-cols-3" };
  const cardFor = (t) => (t === "person" ? personCard : t === "document" ? (d) => docTile(d) : t === "lead" ? (l) => leadTile(l, { cls: "min-h-48" }) : entryCard);
  const typeNav = (active) => `<nav aria-label="Index sections" class="cf-noscroll mt-3 flex gap-1 overflow-x-auto border-b">${[["", "All", "library"], ...TYPE_ORDER.map((t) => [t, TYPES[t].many, TYPES[t].icon])].map(([t, lbl, ic]) => { const on = (active || "") === t; const n = t ? C.entities.filter((e) => e.type === t && known(e)).length : null; return `<a href="#browse${t ? "-" + t : ""}" ${on ? 'aria-current="page"' : ""} data-state="${on ? "active" : "inactive"}" class="${cn(S.tabsTrigger, S.tabsTriggerV.line, "h-10 flex-none rounded-none px-3 after:bottom-[-1px] after:bg-primary")}">${icon(ic)}${lbl}${n != null ? `<span class="font-mono text-[11px] opacity-60">${n}</span>` : ""}</a>`; }).join("")}</nav>`;
  function viewBrowse(type) {
    const q = state.browseQ.trim().toLowerCase();
    const match = (e) => known(e) && (!q || [nameOf(e), e.summary, ...(e.aliases || [])].join(" ").toLowerCase().includes(q));
    const filter = `<div class="relative w-full sm:max-w-xs">${icon("search", "pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground")}<input id="bq" type="search" value="${esc(state.browseQ)}" placeholder="Filter by name…" aria-label="Filter by name" autocomplete="off" class="${cn(S.input, "pl-8")}"></div>`;
    const head = bandHead({ eyebrow: "Index", title: type ? TYPES[type].many : "Everything", description: type ? TYPES[type].blurb : "Every entry in the case file, by kind. The reference underneath the story.", extra: typeNav(type) });
    if (!type) {
      const sections = TYPE_ORDER.map((t) => {
        const l = C.entities.filter((e) => e.type === t && match(e));
        if (!l.length) return "";
        const n = t === "person" ? 5 : t === "document" ? 5 : t === "lead" ? 4 : 3;
        return `<section class="flex flex-col gap-4">${sectionHead(`${icon(TYPES[t].icon, "size-5 text-primary/80")}${TYPES[t].many}`, { count: l.length, description: TYPES[t].blurb, action: l.length > n ? `<a href="#browse-${t}" class="${button("ghost", "sm")}">All ${l.length}${icon("arrow-right")}</a>` : "" })}<div class="${cn("grid gap-4", GRID[t] || GRID.other)}">${l.slice(0, n).map(cardFor(t)).join("")}</div></section>`;
      }).join("");
      return { head, body: `<div class="flex flex-col gap-12">${filter}${sections || empty({ title: "Nothing matches", description: `Nothing matches “${esc(state.browseQ)}”.` })}</div>` };
    }
    const list = C.entities.filter((e) => e.type === type && match(e)).sort((a, b) => (b.contact ? 1 : 0) - (a.contact ? 1 : 0) || nameOf(a).localeCompare(nameOf(b)));
    if (type === "document") {
      const chs = C.chapters.map((c) => [c, list.filter((d) => d.chapter === c.id)]).filter(([, l]) => l.length);
      return { head, body: `<div class="flex flex-col gap-6">${filter}
        ${chs.length ? tabs("browse:docs", chs.map(([c, l]) => ({ value: c.id, label: `Ch. ${esc(c.no)}`, count: l.length, content: `<div class="flex flex-col gap-4 pt-4"><div class="flex items-baseline gap-3"><span class="cf-title text-2xl text-primary/80">${esc(c.no)}</span><span class="cf-title text-xl">${esc(c.title)}</span></div><div class="${cn("grid gap-4", GRID.document)}">${l.map((d) => docTile(d)).join("")}</div></div>` })), { dflt: chs[chs.length - 1][0].id }) : empty({ title: "No documents match", description: `Nothing matches “${esc(state.browseQ)}”.` })}</div>` };
    }
    return { head, body: `<div class="flex flex-col gap-6">${filter}
      ${list.length ? moreList(`browse:${type}:${q}`, list, cardFor(type), { step: type === "person" ? 15 : 12, wrap: (s) => `<div class="${cn("grid gap-4", GRID[type] || GRID.other)}">${s}</div>`, label: "more" }) : empty({ title: "Nothing matches", description: `No ${TYPES[type].many.toLowerCase()} match “${esc(state.browseQ)}”.` })}</div>` };
  }

  // ───────────────────────── ENTRY PAGE ─────────────────────────
  function viewEntity(id) {
    const e = E.get(id);
    if (!e) return empty({ title: "No such entry", description: `Nothing is called “${esc(id)}”.`, action: `<a href="#home" class="${button("outline", "sm")}">Back to the overview</a>` });
    if (!known(e)) return empty({ iconName: "eye-off", title: "Not uncovered yet", description: `You're viewing the case as of ${esc(chapterName(state.asOf))}. This turns up in ${esc(chapterName(e.r))}.`, action: `<button type="button" data-act="asof-now" class="${button("outline", "sm")}">Show everything</button>` });
    const isDoc = e.type === "document";
    const all = isDoc ? e.points : e.facts;
    const items = visible(all);
    const qs = (e.questions || []).map((q) => Q.get(q)).filter((q) => known(q) && isOpenQ(q) && (state.hints || !q.hint));
    const conns = (e.connections || []).map((c) => CN.get(c)).filter((c) => known(c) && (state.hints || !c.hint));
    const appear = (e.appearsIn || []).map((a) => ({ ...a, d: E.get(a.doc) })).filter((a) => known(a.d)).sort((a, b) => (a.d.date?.sort || "9999").localeCompare(b.d.date?.sort || "9999"));
    const aliases = (e.aliases || []).filter((a) => a !== e.name);
    const journeyCh = C.story.investigation.find((s) => s.id === e.chapter && known(s));
    const seen = new Set();
    const srcIds = [...new Set(items.filter((f) => f.src).map((f) => f.src))].filter(knownId);

    const factRow = (f) => `<li class="flex flex-col gap-1.5 ${f.inferred ? "border-l-2 border-chart-3/60 pl-4" : ""}"><p class="max-w-prose leading-7">${linkify(f.text, e.id, seen)} ${newBadge(f)}</p>${f.inferred || f.hint || (!isDoc && f.src && knownId(f.src)) ? `<div class="flex flex-wrap items-center gap-x-3 gap-y-1">${f.inferred ? inferredBadge() : ""}${f.hint ? theoryBadge() : ""}${!isDoc && f.src && knownId(f.src) ? docLink(E.get(f.src)) : ""}</div>` : ""}</li>`;
    const SHOW = 4;
    const factsColl = items.length > SHOW ? collapsible(`entity:${id}:facts`, { closed: `Show all ${items.length}`, opened: "Show fewer", content: `<ul class="flex flex-col gap-5 pt-5">${items.slice(SHOW).map(factRow).join("")}</ul>` }) : null;
    const overview = `<div class="flex flex-col gap-6 pt-2">
      ${items.length ? `<div class="flex flex-col gap-3"><h2 class="text-sm font-medium text-muted-foreground">${isDoc ? "What it says" : "What we know"}</h2><ul class="flex flex-col gap-5">${items.slice(0, SHOW).map(factRow).join("")}</ul>${factsColl ? `${factsColl.content}<div>${factsColl.trigger}</div>` : ""}${hintNote(hiddenHints(all))}</div>` : `<p class="text-muted-foreground">Nothing more is known yet beyond the summary.</p>${hintNote(hiddenHints(all))}`}
      ${qs.map((q) => `<div data-slot="alert" role="note" class="${S.alert}">${icon("circle-help")}<div class="${S.alertTitle}">Open question</div><div class="${S.alertDescription}"><p>${linkify(q.text, e.id)}</p></div></div>`).join("")}
    </div>`;
    const tabItems = isDoc ? [
      e.src && (e.kind === "image" || e.kind === "video") && { value: "original", label: e.kind === "video" ? `${icon("image")}Still` : `${icon("image")}Original`, content: `<div class="pt-2"><button type="button" data-act="lightbox" data-src="${e.src}" data-title="${esc(e.title)}" class="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border bg-muted/40 p-4 sm:p-6"><img src="${e.src}" alt="${esc(e.title)}" class="mx-auto max-h-[75svh] w-auto"><span class="${badge("secondary", "absolute right-3 bottom-3 opacity-0 transition-opacity group-hover:opacity-100")}">${icon("maximize-2")}Enlarge</span></button></div>` },
      e.kind === "table" && { value: "table", label: `${icon("table-2")}Manifest`, content: `<div class="pt-2">${manifestTable(e)}</div>` },
      (e.kind === "video" || e.kind === "audio") && e.cdn && { value: "media", label: e.kind === "video" ? `${icon("film")}Video` : `${icon("audio-lines")}Audio`, content: `<div class="pt-2">${empty({ iconName: e.kind === "video" ? "film" : "audio-lines", title: "Not embedded", description: `The ${e.kind === "video" ? "clip" : "recording"} opens from the game's own file server.`, action: `<a href="${e.cdn}" target="_blank" rel="noopener" class="${button("outline", "sm")}">${icon("external-link")}Open the original (${esc(e.cdn.split(".").pop())})</a>` })}</div>` },
      { value: "points", label: `${icon("list")}Key points`, count: items.length, content: overview },
      e.text && e.kind !== "table" && { value: "transcript", label: `${icon("file-text")}Transcript`, content: `<div class="pt-2">${card({ cls: "gap-4", title: `<span class="font-mono text-sm font-normal">${esc(e.file)}</span>`, action: `<button type="button" data-act="copy" data-id="${e.id}" class="${button("outline", "sm")}">${icon("copy")}Copy</button>`, content: `<div data-slot="scroll-area" class="max-h-[60svh] overflow-y-auto"><p class="max-w-prose font-mono text-[13px] leading-relaxed whitespace-pre-wrap">${linkify(e.text, e.id)}</p></div>` })}</div>` },
      e.mentions?.some(knownId) && { value: "mentions", label: "Mentions", count: e.mentions.filter(knownId).length, content: `<div class="flex flex-col gap-4 pt-2">${TYPE_ORDER.filter((t) => t !== "document").map((t) => { const l = e.mentions.filter((m) => E.get(m)?.type === t && knownId(m)); return l.length ? `<div class="flex flex-col gap-2">${label(TYPES[t].many)}<div class="flex flex-wrap gap-1.5">${l.map(chip).join("")}</div></div>` : ""; }).join("")}</div>` },
    ].filter(Boolean) : [
      { value: "overview", label: "Overview", content: overview },
      conns.length && { value: "connections", label: "Connections", count: conns.length, content: `<div class="flex flex-col gap-3 pt-2">${conns.map((c) => connItem(c, id)).join("")}</div>` },
      appear.length && { value: "appears", label: "Appears in", count: appear.length, content: `<div class="pt-2">${moreList(`entity:${id}:appears`, appear, (a) => `<a href="${href(a.d.id)}" data-peek="${a.d.id}" data-preview="${a.d.id}" data-slot="item" class="${cn(S.item, S.itemV.outline, S.itemS.default)}"><div class="${S.itemMedia}"><span class="block h-14 w-11 overflow-hidden rounded-sm border bg-muted">${a.d.thumb ? `<img src="${a.d.thumb}" alt="" loading="lazy" class="size-full object-cover object-top">` : `<span class="flex size-full items-center justify-center text-muted-foreground">${icon(KIND_ICON[a.d.kind])}</span>`}</span></div><div class="${S.itemContent}"><div class="${S.itemTitle}">${esc(a.d.title)}</div><p data-slot="item-description" class="${S.itemDescription}">${a.excerpt ? `“${marks(esc(a.excerpt))}”` : esc(a.d.summary)}</p><p class="font-mono text-xs text-muted-foreground">${a.d.date ? esc(a.d.date.label) : "Undated"} · found in ${esc(chapterName(a.d.r))}</p></div></a>`, { step: 5, wrap: (s) => `<div data-slot="item-group" class="flex flex-col gap-3">${s}</div>`, label: "more documents" })}</div>` },
      srcIds.length && { value: "sources", label: "Sources", count: srcIds.length, content: `<ol class="flex flex-col gap-2 pt-2">${srcIds.map((s, i) => `<li class="flex items-baseline gap-3 text-sm"><span class="font-mono text-xs text-muted-foreground">[${i + 1}]</span>${docLink(E.get(s))}</li>`).join("")}</ol>` },
    ].filter(Boolean);
    const related = TYPE_ORDER.flatMap((t) => (e.related || []).filter((r) => E.get(r)?.type === t && knownId(r)));
    const relatedColl = related.length > 8 ? collapsible(`entity:${id}:related`, { closed: `${related.length - 8} more`, opened: "Show fewer", content: `<div class="flex flex-wrap gap-1.5 pt-1.5">${related.slice(8).map(chip).join("")}</div>` }) : null;
    const rows = [["Type", typeLabel(e)]];
    if (e.chapter) rows.push(["First seen", chapterText(e.chapter)]);
    if (e.date) rows.push(["Date", `${esc(e.date.label)}${e.date.note ? `<span class="mt-1 block text-xs text-chart-3">${esc(e.date.note)}</span>` : ""}`]);
    if (e.path) rows.push(["In game", `<span class="font-mono text-xs leading-relaxed">${esc(e.path)}</span>`]);
    if (!isDoc) rows.push(["Documents", `<span class="font-mono">${appear.length}</span>`]);
    const fileBtns = [journeyCh && `<a href="#journey-${journeyCh.id}" class="${button("outline", "sm", "w-full")}">${icon("route")}Where it came up · Ch. ${esc(CH.get(journeyCh.id)?.no)}</a>`, e.cdn && `<a href="${e.cdn}" target="_blank" rel="noopener" class="${button("ghost", "sm", "w-full")}">${icon("external-link")}Original on cdn.cor3.gg</a>`].filter(Boolean);

    // The portrait: a photo for people who have one, the scanned original for documents, otherwise the best image on file.
    const img = e.type === "person" ? e.avatar : isDoc ? e.thumb : imageFor(e);
    const portrait = isDoc && e.thumb
      ? `<button type="button" data-act="lightbox" data-src="${e.src || e.thumb}" data-title="${esc(e.title)}" aria-label="Enlarge ${esc(e.title)}" class="cf-scan group relative block h-40 w-32 shrink-0 cursor-zoom-in overflow-hidden rounded-lg border shadow-lg transition-colors hover:border-primary/50 sm:h-48 sm:w-36"><img src="${e.thumb}" alt="" class="size-full object-cover object-top"></button>`
      : img ? `<span class="cf-scan block size-28 shrink-0 overflow-hidden rounded-xl border shadow-lg sm:size-36"><img src="${img}" alt="" class="size-full object-cover object-top"></span>`
      : `<span class="flex size-28 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br from-muted to-background shadow-lg sm:size-36">${e.type === "person" ? `<span class="cf-title text-4xl text-primary/70">${esc(initials(e))}</span>` : icon(typeIcon(e), "size-10 text-primary/70")}</span>`;
    const head = `<div class="cf-rise flex flex-col gap-5">
        ${crumbs()}
        <div class="flex flex-col gap-5 sm:flex-row sm:items-end">
          ${portrait}
          <div class="flex min-w-0 flex-col gap-2.5">
            <div class="flex flex-wrap items-center gap-2">${label(`${typeLabel(e)}${e.r != null ? ` · first seen Ch. ${esc(C.chapters[e.r]?.no)}` : ""}`, "text-primary/80")}${e.contact ? `<span class="${badge("outline")}">${icon("message-square")}Messenger contact</span>` : ""}${newBadge(e)}</div>
            <h1 class="cf-title text-3xl break-words sm:text-5xl">${esc(nameOf(e))}</h1>
            <p class="max-w-[62ch] text-base leading-relaxed text-muted-foreground sm:text-lg">${linkify(e.summary, e.id)}</p>
            ${aliases.length ? `<p class="text-sm text-muted-foreground">Also called ${aliases.map((a) => `<span class="text-foreground">${esc(a)}</span>`).join(", ")}</p>` : ""}
          </div>
        </div>
      </div>`;
    const body = `
      <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div class="flex min-w-0 flex-col gap-6">
          ${e.quote ? `<blockquote class="border-l-2 border-primary/50 pl-4 text-lg italic text-muted-foreground">“${esc(e.quote)}”<span class="cf-label mt-2 block not-italic">Your diary</span></blockquote>` : ""}
          ${tabs(`entity:${id}`, tabItems)}
        </div>
        <aside class="flex flex-col gap-4">
          ${card({ cls: "gap-4", title: `<span class="cf-label text-foreground">File card</span>`, content: `<dl class="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-3 text-sm">${rows.map(([k, v]) => `<dt class="cf-label pt-0.5">${k}</dt><dd class="min-w-0 break-words">${v}</dd>`).join("")}</dl>`, footer: fileBtns.length ? `<div class="flex w-full flex-col gap-2">${fileBtns.join("")}</div>` : "" })}
          ${related.length ? card({ cls: "gap-4", title: `<span class="cf-label text-foreground">Related</span>`, description: "Click for a quick look without leaving this page.", content: `<div class="flex flex-wrap gap-1.5">${related.slice(0, 8).map(chip).join("")}</div>${relatedColl ? `${relatedColl.content}<div class="mt-2">${relatedColl.trigger}</div>` : ""}` }) : ""}
        </aside>
      </div>`;
    return { head, body };
  }
  function manifestTable(d) {
    const rows = []; const rx = /Date: (\S+) \| Ship: (.+?) \| Registry: (.+?)\nCargo: (.+)/g; let m;
    while ((m = rx.exec(d.text || ""))) rows.push({ date: m[1], ship: m[2], reg: m[3], cargo: m[4] });
    const HL = "28.07.2189"; const on = state.hints && state.manifestHl;
    return card({
      cls: "gap-4 py-4",
      title: `<span class="font-mono text-sm font-normal">${esc(d.file)} · ${rows.length} entries</span>`,
      description: `Origin, destination and captain are ${marks("-corrupt-")} on every row.`,
      action: state.hints ? `<button type="button" data-act="hl" aria-pressed="${on}" data-state="${on ? "on" : "off"}" class="${cn(S.toggleItem, "rounded-md shadow-xs")}">${icon("highlighter")}${on ? "Clear highlight" : `Highlight ${HL}`}</button>` : "",
      content: `<div data-slot="table-container" class="relative max-h-[60svh] w-full overflow-auto rounded-md border"><table data-slot="table" class="w-full caption-bottom text-sm"><thead data-slot="table-header" class="sticky top-0 z-10 bg-card [&_tr]:border-b"><tr data-slot="table-row" class="border-b">${["#", "Date", "Ship", "Registry", "Cargo"].map((h) => `<th data-slot="table-head" class="h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground">${h}</th>`).join("")}</tr></thead><tbody data-slot="table-body" class="[&_tr:last-child]:border-0">${rows.map((r, i) => `<tr data-slot="table-row" class="border-b transition-colors hover:bg-muted/50 ${on && r.date !== HL ? "opacity-35" : ""} ${on && r.date === HL ? "bg-muted" : ""}"><td class="p-2 align-top font-mono text-xs text-muted-foreground">${i + 1}</td><td class="p-2 align-top font-mono text-xs whitespace-nowrap">${esc(r.date)}</td><td class="p-2 align-top font-mono text-xs whitespace-nowrap">${esc(r.ship)}</td><td class="p-2 align-top font-mono text-xs whitespace-nowrap">${r.reg === "(blank)" ? "—" : esc(r.reg)}</td><td class="min-w-[260px] p-2 align-top text-xs text-muted-foreground">${esc(r.cargo)}</td></tr>`).join("")}</tbody></table></div>`,
    });
  }

  // ───────────────────────── layers (Radix Presence: animate out, then unmount) ─────────────────────────
  function openLayer(root, html) { clearTimeout(root._t); root.innerHTML = html; syncScrollLock(); }
  function closeLayer(root) {
    const kids = [...root.children].filter((el) => el.dataset.state === "open");
    if (!kids.length) { if (!root._t) { root.innerHTML = ""; syncScrollLock(); } return; }
    kids.forEach((k) => (k.dataset.state = "closed"));
    clearTimeout(root._t);
    root._t = setTimeout(() => { root._t = null; root.innerHTML = ""; syncScrollLock(); }, 300);
    syncScrollLock();
  }
  const isLayerOpen = (root) => [...root.children].some((el) => el.dataset.state === "open");
  // Lock page scrolling under an overlay the way Radix does: the scrollbar's width becomes padding, so nothing
  // behind the overlay moves sideways and the overlay still covers the whole window.
  function syncScrollLock() {
    const lock = ["#layer-nav", "#layer-sheet", "#layer-dialog", "#layer-command"].some((s) => isLayerOpen($(s))), de = document.documentElement;
    if (lock && de.style.overflow !== "hidden") { const w = innerWidth - de.clientWidth; Object.assign(de.style, { scrollbarGutter: "auto", paddingRight: w ? `${w}px` : "", overflow: "hidden" }); }
    else if (!lock) Object.assign(de.style, { scrollbarGutter: "", paddingRight: "", overflow: "" });
  }

  // ───────────────────────── Sheet: quick look ─────────────────────────
  const peek = { stack: [] };
  function renderPeek() {
    const root = $("#layer-sheet");
    const id = peek.stack[peek.stack.length - 1];
    if (!id) return closeLayer(root);
    const e = E.get(id); if (!known(e)) { peek.stack.pop(); return renderPeek(); }
    const isDoc = e.type === "document";
    const items = visible(isDoc ? e.points : e.facts).slice(0, 3);
    const conns = (e.connections || []).map((c) => CN.get(c)).filter((c) => known(c) && (state.hints || !c.hint)).slice(0, 3);
    const appear = (e.appearsIn || []).map((a) => E.get(a.doc)).filter(known).slice(0, 6);
    const seen = new Set();
    const body = `
      <div data-slot="sheet-header" class="${cn(S.sheetHeader, "border-b pr-12")}">
        ${peek.stack.length > 1 ? `<button type="button" data-act="peek-back" class="${button("ghost", "sm", "-ml-2 w-fit")}">${icon("arrow-left")}Back to ${esc(nameOf(E.get(peek.stack[peek.stack.length - 2])))}</button>` : ""}
        <div class="flex items-start gap-3">${!isDoc ? media(e, "size-12") : ""}<div class="flex min-w-0 flex-col gap-1"><h2 data-slot="sheet-title" id="sheet-title" class="${cn(S.sheetTitle, "cf-title text-xl leading-tight")}">${esc(nameOf(e))}</h2><p data-slot="sheet-description" class="text-sm text-muted-foreground">${typeLabel(e)}${e.date ? ` · ${esc(e.date.label)}` : ""}${e.r != null ? ` · first seen Ch. ${esc(C.chapters[e.r]?.no)}` : ""}</p></div></div>
      </div>
      <div class="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4">
        ${isDoc && e.thumb ? `<button type="button" data-act="lightbox" data-src="${e.src || e.thumb}" data-title="${esc(e.title)}" class="cf-scan block cursor-zoom-in overflow-hidden rounded-md border p-3"><img src="${e.thumb}" alt="${esc(e.title)}" class="mx-auto max-h-72 w-auto"></button>` : ""}
        <p class="leading-relaxed">${linkify(e.summary, e.id, seen)}</p>
        ${items.length ? `<div class="flex flex-col gap-2">${label(isDoc ? "What it says" : "What we know")}<ul class="flex flex-col gap-3">${items.map((f) => `<li class="text-sm leading-relaxed ${f.inferred ? "border-l-2 border-chart-3/60 pl-3" : ""}">${linkify(f.text, e.id, seen)}${!isDoc && f.src && knownId(f.src) ? `<span class="mt-1 block">${docLink(E.get(f.src))}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
        ${conns.length ? `<div class="flex flex-col gap-2">${label("How it connects")}${conns.map((c) => `<a href="#connections-${c.id}" class="flex items-start gap-2 rounded-md border p-2.5 text-sm hover:bg-accent/50">${icon("link-2", "mt-0.5 text-muted-foreground")}<span class="flex-1">${esc(c.title)}</span><span class="${KIND[c.kind].cls}">${KIND[c.kind].label}</span></a>`).join("")}</div>` : ""}
        ${!isDoc && appear.length ? `<div class="flex flex-col gap-2">${label("Appears in")}<div class="grid grid-cols-3 gap-2">${appear.map((d) => `<a href="${href(d.id)}" data-peek="${d.id}" aria-label="${esc(d.title)}" class="block aspect-[3/4] overflow-hidden rounded-md border bg-muted">${d.thumb ? `<img src="${d.thumb}" alt="" loading="lazy" class="size-full object-cover object-top">` : `<span class="flex size-full items-center justify-center text-muted-foreground">${icon(KIND_ICON[d.kind])}</span>`}</a>`).join("")}</div></div>` : ""}
      </div>
      <div data-slot="sheet-footer" class="${cn(S.sheetFooter, "border-t")}"><a href="${href(e.id)}" class="${button("default")}">Open full entry${icon("arrow-right")}</a></div>
      <button type="button" data-act="peek-close" class="${S.sheetClose}" aria-label="Close">${icon("x")}</button>`;
    const content = $("[data-slot=sheet-content][data-state=open]", root);
    if (content) { content.innerHTML = body; return; }
    openLayer(root, `<div data-slot="sheet-overlay" data-state="open" data-act="peek-close" class="${S.overlay}"></div><div data-slot="sheet-content" role="dialog" aria-modal="true" aria-labelledby="sheet-title" data-state="open" class="${cn(S.sheet, S.sheetRight, "gap-0")}">${body}</div>`);
    $("[data-act=peek-close][aria-label]", root)?.focus({ preventScroll: true });
  }
  const openPeek = (id) => { hideHover(); if (peek.stack[peek.stack.length - 1] !== id) peek.stack.push(id); renderPeek(); };
  const closePeek = () => { peek.stack = []; renderPeek(); };

  // ───────────────────────── Dialog: image viewer ─────────────────────────
  function renderLightbox() {
    const root = $("#layer-dialog");
    if (!state.lightbox) return closeLayer(root);
    const { src, title } = state.lightbox;
    openLayer(root, `<div data-slot="dialog-overlay" data-state="open" data-act="lb-close" class="${cn(S.overlay, "bg-black/80")}"></div>
      <div data-slot="dialog-content" role="dialog" aria-modal="true" aria-label="${esc(title)}" data-state="open" class="${cn(S.dialog, "h-[min(92svh,1100px)] grid-rows-[auto_1fr] gap-0 overflow-hidden p-0 sm:max-w-5xl")}">
        <div data-slot="dialog-header" class="flex items-center gap-2 border-b p-3"><h2 data-slot="dialog-title" class="mr-auto truncate text-sm font-semibold">${esc(title)}</h2>
          <button type="button" data-act="zoom" data-state="${state.zoom ? "on" : "off"}" aria-pressed="${state.zoom}" class="${button("outline", "sm")}">${icon(state.zoom ? "zoom-out" : "zoom-in")}${state.zoom ? "Fit" : "Zoom"}</button>
          <button type="button" data-act="lb-close" class="${button("ghost", "icon-sm")}" aria-label="Close">${icon("x")}</button></div>
        <div data-slot="scroll-area" class="min-h-0 overflow-auto bg-muted/30 p-4"><img src="${src}" alt="${esc(title)}" data-act="zoom" class="${state.zoom ? "mx-auto w-[180%] max-w-none cursor-zoom-out" : "mx-auto max-h-full max-w-full cursor-zoom-in object-contain"}"></div>
      </div>`);
  }

  // ───────────────────────── Command: search ─────────────────────────
  const INDEX = C.entities.map((e) => ({ e, name: nameOf(e).toLowerCase(), aliases: (e.aliases || []).map((a) => a.toLowerCase()), summary: (e.summary || "").toLowerCase(), body: [(e.text || ""), ...(e.facts || []).map((f) => f.text), ...(e.points || []).map((p) => p.text)].join(" ") }));
  function search(q) {
    q = q.trim().toLowerCase(); if (!q) return [];
    const out = [];
    for (const it of INDEX) {
      if (!known(it.e)) continue;
      let s = 0, where = "";
      if (it.name === q || it.aliases.includes(q)) s = 100;
      else if (it.name.startsWith(q)) s = 80;
      else if ([it.name, ...it.aliases].some((a) => a.split(/[\s"'“”.,()-]+/).some((w) => w.startsWith(q)))) s = 75;
      else if (it.aliases.some((a) => a.startsWith(q))) s = 70;
      else if (it.name.includes(q)) s = 60;
      else if (it.aliases.some((a) => a.includes(q))) s = 50;
      else if (it.summary.includes(q)) s = 30;
      else { const i = it.body.toLowerCase().indexOf(q); if (i >= 0) { s = 10; const a = Math.max(0, i - 50); where = (a ? "…" : "") + it.body.slice(a, i + q.length + 70).replace(/\s+/g, " ") + "…"; } }
      if (s) out.push({ ...it, s: s - (it.e.type === "document" && s > 10 ? 15 : 0), where });
    }
    return out.sort((a, b) => b.s - a.s || a.name.localeCompare(b.name)).slice(0, 40);
  }
  function renderPalette() {
    const root = $("#layer-command");
    if (!state.palette) return closeLayer(root);
    const res = search(state.pq);
    const groups = TYPE_ORDER.map((t) => [t, res.filter((r) => r.e.type === t)]).filter(([, l]) => l.length).sort((a, b) => b[1][0].s - a[1][0].s);
    let k = -1;
    const hl = (s) => { const q = state.pq.trim(); const i = q ? s.toLowerCase().indexOf(q.toLowerCase()) : -1; return i < 0 ? esc(s) : esc(s.slice(0, i)) + `<mark class="rounded-sm bg-accent text-foreground">${esc(s.slice(i, i + q.length))}</mark>` + esc(s.slice(i + q.length)); };
    const nav = [["Overview", "#home", "house"], ["Journey", "#journey", "route"], ["Chronicle", "#chronicle", "scroll-text"], ["Connections", "#connections", "waypoints"], ["Open questions", "#questions", "circle-help"]];
    const body = !state.pq.trim()
      ? `<div data-slot="command-group" class="${S.commandGroup}"><div class="${S.commandHeading}">Go to</div>${nav.map(([t, h, ic]) => { k++; return `<a href="${h}" data-idx="${k}" data-slot="command-item" data-selected="${k === state.pi}" class="${S.commandItem}">${icon(ic)}${t}</a>`; }).join("")}</div>
         <div data-slot="command-separator" class="-mx-1 h-px bg-border"></div>
         <div data-slot="command-group" class="${S.commandGroup}"><div class="${S.commandHeading}">Try</div><div class="flex flex-wrap gap-1.5 px-2 pb-2">${["Skylift", "CORE", "Nordman", "CMU", "couplings", "Artemis", "redacted"].map((s) => `<button type="button" data-act="suggest" data-q="${s}" class="${badge("outline", "cursor-pointer font-normal hover:bg-accent")}">${s}</button>`).join("")}</div></div>`
      : !res.length ? `<div data-slot="command-empty" class="${S.commandEmpty}">No results for “${esc(state.pq)}”.</div>`
      : groups.map(([t, l]) => `<div data-slot="command-group" class="${S.commandGroup}"><div class="${S.commandHeading}">${TYPES[t].many}</div>${l.map((r) => { k++; return `<a href="${href(r.e.id)}" data-idx="${k}" data-slot="command-item" data-selected="${k === state.pi}" class="${S.commandItem}">${media(r.e, "size-7")}<span class="min-w-0 flex-1"><span class="block truncate">${hl(nameOf(r.e))}</span><span class="block truncate text-xs text-muted-foreground">${r.where ? hl(r.where) : esc(r.e.summary)}</span></span></a>`; }).join("")}</div>`).join("");
    if (!isLayerOpen(root)) {
      openLayer(root, `<div data-slot="dialog-overlay" data-state="open" data-act="palette-close" class="${S.overlay}"></div>
        <div data-slot="dialog-content" role="dialog" aria-modal="true" aria-label="Search the case file" data-state="open" class="${cn(S.dialog, "overflow-hidden p-0 sm:max-w-xl")}">
          <div data-slot="command" class="${S.command}">
            <div data-slot="command-input-wrapper" class="${S.commandInputWrap}">${icon("search", "size-4 shrink-0 opacity-50")}<input id="pq" data-slot="command-input" value="" placeholder="Search people, places, terms, transcripts…" aria-label="Search" autocomplete="off" spellcheck="false" class="${S.commandInput}"></div>
            <div id="p-list" data-slot="command-list" role="listbox" class="${S.commandList}"></div>
            <div class="hidden items-center gap-2 border-t px-3 py-2 text-xs text-muted-foreground sm:flex"><kbd data-slot="kbd" class="${S.kbd}">↑</kbd><kbd data-slot="kbd" class="${S.kbd}">↓</kbd>move<kbd data-slot="kbd" class="${cn(S.kbd, "ml-2")}">Enter</kbd>open<kbd data-slot="kbd" class="${cn(S.kbd, "ml-auto")}">Esc</kbd>close</div>
          </div>
        </div>`);
    }
    $("#p-list", root).innerHTML = body;
    const inp = $("#pq", root); if (inp.value !== state.pq) inp.value = state.pq;
    if (document.activeElement !== inp) inp.focus();
    $(`[data-idx="${state.pi}"]`, root)?.scrollIntoView({ block: "nearest" });
  }
  const openPalette = () => { state.palette = true; state.pq = ""; state.pi = 0; renderPalette(); };
  const closePalette = () => { state.palette = false; renderPalette(); };

  // ───────────────────────── Select: "As of" ─────────────────────────
  function openSelect(trigger) {
    const root = $("#layer-popover");
    const r = trigger.getBoundingClientRect();
    const opts = C.chapters.map((c, i) => `<div role="option" data-slot="select-item" data-option="${i}" aria-selected="${i === state.asOf}" ${i === state.asOf ? "data-highlighted" : ""} class="${S.selectItem}"><span class="flex flex-col"><span>${i === NOW ? "Now" : `As of Ch. ${esc(c.no)}`}</span><span class="text-xs text-muted-foreground">${esc(c.title)}</span></span>${i === state.asOf ? `<span class="absolute right-2 flex size-3.5 items-center justify-center">${icon("check")}</span>` : ""}</div>`).join("");
    const below = r.bottom + 340 < innerHeight;
    root.innerHTML = `<div data-act="select-close" class="fixed inset-0 z-[49]"></div><div data-slot="select-content" role="listbox" aria-label="View the case as of" class="${S.selectContent}">${opts}</div>`;
    // Positioned through the CSSOM: the artifact's CSP forbids style="" attributes.
    const pop = $("[data-slot=select-content]", root);
    pop.style.left = `${Math.max(8, r.left)}px`; pop.style.width = `${Math.max(r.width, 224)}px`;
    if (below) pop.style.top = `${r.bottom + 4}px`; else pop.style.bottom = `${innerHeight - r.top + 4}px`;
    trigger.setAttribute("aria-expanded", "true");
    $("[data-highlighted]", root)?.scrollIntoView({ block: "nearest" });
  }
  const closeSelect = () => { clearTimeout(menuTimer); $("#layer-popover").innerHTML = ""; $$("[data-select-trigger]").forEach((t) => t.setAttribute("aria-expanded", "false")); $$("[data-menu-trigger]").forEach((t) => { t.dataset.state = "closed"; t.setAttribute("aria-expanded", "false"); }); };
  function setAsOf(v) { state.asOf = v; store.set("asOf", v); closeSelect(); rerender(); }

  // ───────────────────────── HoverCard & Tooltip ─────────────────────────
  let hoverTimer = null, hoverFor = null, tipTimer = null;
  function showHover(a) {
    const e = E.get(a.dataset.preview); if (!known(e) || !a.isConnected) return;
    const hc = $("#hovercard"); const r = a.getBoundingClientRect();
    hc.innerHTML = `<div class="flex gap-3">${media(e, "size-12")}<div class="flex min-w-0 flex-col gap-1"><div class="text-xs text-muted-foreground">${typeLabel(e)}${e.date ? ` · ${esc(e.date.label)}` : ""}</div><h4 class="text-sm font-semibold">${esc(nameOf(e))}</h4><p class="text-sm text-muted-foreground">${esc(e.summary)}</p></div></div>`;
    const w = 320; const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
    const below = r.bottom + 180 < innerHeight;
    hc.style.cssText = `left:${left}px;${below ? `top:${r.bottom + 8}px` : `bottom:${innerHeight - r.top + 8}px`}`;
    hc.dataset.side = below ? "bottom" : "top"; hc.dataset.state = "open";
  }
  function hideHover() { clearTimeout(hoverTimer); hoverFor = null; $("#hovercard").dataset.state = "closed"; }
  function showTip(el, text) {
    if (!el.isConnected) return;
    const tip = $("#tooltip"); tip.textContent = text; tip.dataset.state = "open";
    const r = el.getBoundingClientRect(), t = tip.getBoundingClientRect();
    const side = el.dataset.tipSide === "right";
    tip.style.left = `${side ? r.right + 8 : Math.min(Math.max(8, r.left + r.width / 2 - t.width / 2), innerWidth - t.width - 8)}px`;
    tip.style.top = `${side ? r.top + r.height / 2 - t.height / 2 : r.top - t.height - 6 < 8 ? r.bottom + 6 : r.top - t.height - 6}px`;
  }
  const hideTip = () => { clearTimeout(tipTimer); $("#tooltip").dataset.state = "closed"; };

  // ───────────────────────── back trail ─────────────────────────
  const trail = [{ hash: location.hash || "#home", y: 0, label: "" }];
  function placeLabel() {
    const r = state.route;
    if (r.view === "entity") return nameOf(E.get(r.id)) || "the entry";
    if (r.view === "journey" || (r.view === "chronicle" && tabOf("chronicle:mode", "narrative") === "narrative")) {
      const part = r.view; const s = storySections(part).find((x) => x.id === activeSection);
      return s ? `${PARTS[part].title} · ${s.title}` : PARTS[part].title;
    }
    if (r.view === "chronicle") return "the timeline";
    if (r.view === "browse") return r.type ? TYPES[r.type].many : "the index";
    if (r.view === "connections") return "Connections";
    return "the overview";
  }

  // ───────────────────────── NavigationMenu, Select, Switch (the header) ─────────────────────────
  const MAIN = [["home", "Overview", "house"], ["journey", "Journey", "route"], ["chronicle", "Chronicle", "scroll-text"], ["connections", "Connections", "waypoints"]];
  const typeCount = (t) => C.entities.filter((e) => e.type === t && known(e)).length;
  const indexActive = () => state.route.view === "browse" || state.route.view === "entity";
  const asOfTrigger = (id, cls = "") => `<button type="button" id="${id}" data-select-trigger aria-haspopup="listbox" aria-expanded="false" aria-label="View the case as of a chapter" data-tip="View the case as it stood at an earlier chapter" data-slot="select-trigger" class="${cn(S.selectTrigger, "w-auto gap-1.5", state.asOf < NOW ? "border-chart-3/50 text-chart-3 [&_svg:not([class*='text-'])]:text-chart-3" : "", cls)}">${icon("history")}<span data-slot="select-value" class="truncate">${state.asOf === NOW ? "Now" : "As of"} · Ch. ${esc(C.chapters[state.asOf].no)}</span>${icon("chevron-down", "size-4 opacity-50")}</button>`;
  const hintSwitch = (id) => `<button type="button" id="${id}" role="switch" aria-label="Show hints" aria-checked="${state.hints}" data-act="hints" data-slot="switch" data-state="${state.hints ? "checked" : "unchecked"}" data-tip="Hints: theories and nudges this case file adds. Off by default." class="${S.switchRoot}"><span data-slot="switch-thumb" data-state="${state.hints ? "checked" : "unchecked"}" class="${S.switchThumb}"></span></button>`;
  const logo = `<span class="cf-title grid h-7 place-content-center rounded-sm bg-primary px-1.5 text-[13px] tracking-wider text-primary-foreground">COR3</span>`;
  function headerHtml() {
    return `<header class="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div class="mx-auto flex h-14 max-w-7xl items-center gap-2 px-4 sm:px-6">
          <button type="button" data-act="menu" class="${button("ghost", "icon-sm", "-ml-1.5 md:hidden")}" aria-label="Open navigation">${icon("menu")}</button>
          <a href="#home" class="mr-2 flex shrink-0 items-center gap-2.5" aria-label="Case file overview">${logo}<span class="cf-label hidden text-foreground lg:inline">Case file</span></a>
          <nav aria-label="Main" data-slot="navigation-menu" class="hidden md:flex"><ul data-slot="navigation-menu-list" class="flex items-center gap-0.5">
            ${MAIN.map(([k, t]) => { const on = state.route.view === k; return `<li data-slot="navigation-menu-item"><a href="#${k}" data-slot="navigation-menu-link" data-active="${on}" ${on ? 'aria-current="page"' : ""} class="${S.navTrigger}">${t}</a></li>`; }).join("")}
            <li data-slot="navigation-menu-item"><button type="button" data-menu-trigger="index" data-slot="navigation-menu-trigger" data-active="${indexActive()}" data-state="closed" aria-expanded="false" aria-haspopup="true" class="${S.navTrigger}">Index${icon("chevron-down", "relative top-px size-3 transition duration-300 group-data-[state=open]:rotate-180")}</button></li>
          </ul></nav>
          <div class="ml-auto flex items-center gap-2">
            ${asOfTrigger("asof-h")}
            <button type="button" data-act="palette" class="${button("outline", "sm", "w-8 px-0 text-muted-foreground lg:w-52 lg:justify-start lg:px-3")}" aria-label="Search">${icon("search")}<span class="hidden lg:inline">Search…</span><kbd data-slot="kbd" class="${cn(S.kbd, "ml-auto hidden lg:inline-flex")}">Ctrl K</kbd></button>
            <div class="hidden items-center gap-2 pl-1 md:flex"><label for="hints-h" class="cursor-pointer text-sm text-muted-foreground">Hints</label>${hintSwitch("hints-h")}</div>
          </div>
        </div>
        ${state.asOf < NOW ? `<div class="border-t border-chart-3/25 bg-chart-3/[0.07]"><div class="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 text-sm sm:px-6">${icon("history", "text-chart-3")}<span>Viewing the case as it stood at <span class="text-chart-3">${esc(chapterName(state.asOf))}</span>. Anything found later is hidden.</span><button type="button" data-act="asof-now" class="${button("ghost", "sm", "ml-auto h-7 text-chart-3 hover:text-chart-3")}">Back to now</button></div></div>` : ""}
      </header>`;
  }
  // NavigationMenu content for "Index": every kind of entry, with a count and what it holds.
  let menuTimer = null, menuHold = 0;
  function openIndexMenu(trigger) {
    clearTimeout(menuTimer);
    const root = $("#layer-popover");
    if ($("[data-menu=index]", root)) return;
    closeSelect();
    const r = trigger.getBoundingClientRect();
    root.innerHTML = `<div data-slot="navigation-menu-viewport" data-menu="index" class="${S.navViewport}">
        <ul class="grid w-[min(36rem,calc(100vw-2rem))] gap-1 p-2 sm:grid-cols-2">${TYPE_ORDER.map((t) => `<li><a href="#browse-${t}" data-slot="navigation-menu-link" data-active="${state.route.view === "browse" && state.route.type === t}" class="${S.navLink}"><span class="flex items-center gap-2 font-medium">${icon(TYPES[t].icon)}${TYPES[t].many}<span class="ml-auto font-mono text-xs font-normal text-muted-foreground">${typeCount(t)}</span></span><span class="line-clamp-2 text-xs leading-snug text-muted-foreground">${TYPES[t].blurb}</span></a></li>`).join("")}
          <li class="mt-1 border-t pt-1 sm:col-span-2"><a href="#browse" data-slot="navigation-menu-link" class="${cn(S.navLink, "flex-row items-center gap-2")}">${icon("library")}Everything in the index${icon("arrow-right", "ml-auto")}</a></li></ul>
      </div>`;
    const pop = $("[data-menu=index]", root);
    pop.style.left = `${Math.max(8, Math.min(r.left - 8, innerWidth - pop.offsetWidth - 8))}px`; pop.style.top = `${r.bottom + 6}px`;
    trigger.dataset.state = "open"; trigger.setAttribute("aria-expanded", "true");
  }
  const menuOpen = () => !!$("#layer-popover [data-menu]");

  // Mobile: the same navigation in a Sheet from the left.
  function renderMobileNav() {
    const root = $("#layer-nav");
    if (!state.mobileNav) return closeLayer(root);
    const row = (h, t, ic, on, n) => `<a href="${h}" data-active="${on}" ${on ? 'aria-current="page"' : ""} class="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground data-[active=true]:bg-accent data-[active=true]:text-foreground">${icon(ic)}<span class="flex-1">${t}</span>${n != null ? `<span class="font-mono text-xs">${n}</span>` : ""}</a>`;
    openLayer(root, `<div data-slot="sheet-overlay" data-state="open" data-act="nav-close" class="${S.overlay}"></div>
      <div data-slot="sheet-content" role="dialog" aria-modal="true" aria-label="Navigation" data-state="open" class="${cn(S.sheet, S.sheetLeft, "w-80 gap-0 p-0")}">
        <div data-slot="sheet-header" class="${cn(S.sheetHeader, "flex-row items-center gap-2.5 border-b pr-12")}">${logo}<span class="cf-label text-foreground">Case file</span></div>
        <div class="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-3">
          <nav aria-label="Main" class="flex flex-col gap-0.5">${MAIN.map(([k, t, ic]) => row(`#${k}`, t, ic, state.route.view === k)).join("")}</nav>
          <nav aria-label="Index" class="flex flex-col gap-0.5">${label("Index", "px-3 pb-1")}${TYPE_ORDER.map((t) => row(`#browse-${t}`, TYPES[t].many, TYPES[t].icon, (state.route.view === "browse" && state.route.type === t) || (state.route.view === "entity" && E.get(state.route.id)?.type === t), typeCount(t))).join("")}</nav>
        </div>
        <div data-slot="sheet-footer" class="${cn(S.sheetFooter, "gap-3 border-t")}">
          <div class="flex flex-col gap-1.5">${label("View the case as of")}${asOfTrigger("asof-m", "w-full")}</div>
          <div class="flex items-center justify-between gap-3"><label for="hints-m" class="flex flex-col text-sm">Show hints<span class="text-xs text-muted-foreground">Theories and nudges</span></label>${hintSwitch("hints-m")}</div>
        </div>
        <button type="button" data-act="nav-close" class="${S.sheetClose}" aria-label="Close">${icon("x")}</button>
      </div>`);
  }

  // ───────────────────────── shell & routing ─────────────────────────
  function parseHash(h) {
    h = decodeURIComponent((h ?? location.hash).replace(/^#/, ""));
    if (h.startsWith("e-")) return { view: "entity", id: h.slice(2) };
    if (h.startsWith("browse-") && TYPES[h.slice(7)]) return { view: "browse", type: h.slice(7) };
    if (h === "browse") return { view: "browse" };
    if (h === "timeline") return { view: "chronicle", mode: "timeline" };
    if (h === "connections") return { view: "connections" };
    if (h === "questions") return { view: "connections", thread: "questions" };
    if (h.startsWith("connections-")) { const c = CN.get(h.slice(12)); return c ? { view: "connections", thread: c.thread, anchor: "c-" + c.id, open: `conn:${c.thread}:${c.id}` } : { view: "connections" }; }
    const sm = /^(journey|chronicle|story|picture)(?:-(.+))?$/.exec(h);
    if (sm) {
      const part = { story: "journey", picture: "chronicle" }[sm[1]] || sm[1];
      return sm[2] ? { view: part, mode: part === "chronicle" ? "narrative" : undefined, section: sm[2], anchor: "reader" } : { view: part };
    }
    if (h.startsWith("ref-")) return null;
    return { view: "home" };
  }
  function crumbs() {
    const r = state.route; const out = [["Case file", "#home"]];
    if (r.view === "journey") out.push(["Journey"]);
    else if (r.view === "chronicle") out.push(["Chronicle"]);
    else if (r.view === "connections") out.push(["Connections"]);
    else if (r.view === "browse") { out.push(["Index", "#browse"]); if (r.type) out.push([TYPES[r.type].many]); }
    else if (r.view === "entity") { const e = E.get(r.id); out.push(["Index", "#browse"]); if (e) { out.push([TYPES[e.type].many, `#browse-${e.type}`]); out.push([nameOf(e)]); } }
    else out.push(["Overview"]);
    return `<nav aria-label="breadcrumb" data-slot="breadcrumb" class="min-w-0"><ol data-slot="breadcrumb-list" class="${S.breadcrumbList.replace("flex-wrap", "flex-nowrap")}">${out.map(([t, h], i) => { const last = i === out.length - 1; return `${i ? `<li role="presentation" aria-hidden="true" data-slot="breadcrumb-separator" class="shrink-0 [&>svg]:size-3.5">${icon("chevron-right")}</li>` : ""}<li data-slot="breadcrumb-item" class="${cn(S.breadcrumbItem, last ? "min-w-0" : "shrink-0")}">${!last ? `<a data-slot="breadcrumb-link" href="${h}" class="${S.breadcrumbLink}">${esc(t)}</a>` : `<span data-slot="breadcrumb-page" role="link" aria-disabled="true" aria-current="page" class="${cn(S.breadcrumbPage, "truncate")}">${esc(t)}</span>`}</li>`; }).join("")}</ol></nav>`;
  }
  function render(scroll = "top") {
    const r = state.route;
    const v = r.view === "journey" ? viewJourney() : r.view === "chronicle" ? viewChronicle() : r.view === "connections" ? viewConnections() : r.view === "entity" ? viewEntity(r.id) : r.view === "browse" ? viewBrowse(r.type) : viewHome();
    const { band = "grid", media: bandMedia = "", head = "", body = "" } = typeof v === "string" ? { body: v } : v;
    const prev = trail[trail.length - 2];
    const html = `
      <div class="relative flex min-h-svh flex-col">
        ${headerHtml()}
        <main class="flex-1">
          ${head ? `<section class="${cn("cf-band border-b", band === "hero" ? "cf-hero" : "")}">${bandMedia}<div class="mx-auto w-full max-w-7xl px-4 pt-6 pb-7 sm:px-6 sm:pt-8">${head}</div></section>` : ""}
          <div class="mx-auto w-full max-w-7xl px-4 py-8 pb-24 sm:px-6 sm:py-10">${body}</div>
        </main>
        <footer class="border-t"><div class="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-6 text-xs text-muted-foreground sm:px-6"><span class="cf-title rounded-sm bg-muted px-1.5 py-0.5 text-[11px] tracking-wider text-foreground">COR3</span><span>Case file for Fragmentary Order · ${esc(C.meta.act)} · ${esc(C.meta.mode || "Hardcore")}</span><span class="sm:ml-auto">Updated ${esc(C.meta.updated)} · Fan-made, not affiliated with the game.</span></div></footer>
        ${prev ? `<button type="button" data-act="trail-back" class="${button("secondary", "sm", "fixed right-4 bottom-4 z-30 max-w-[calc(100%-2rem)] border shadow-lg sm:right-6")}">${icon("arrow-left")}<span class="truncate">Back to ${esc(prev.label)}</span></button>` : ""}
      </div>`;
    hideHover(); hideTip();
    // In-page changes (show more, filters, switches) patch the page in place: nothing replays its entrance,
    // images aren't recreated, and the browser's scroll anchoring keeps what you're looking at still.
    if (scroll === "keep") { const t = document.createElement("template"); t.innerHTML = html; morphChildren($("#app"), t.content); return; }
    $("#app").innerHTML = html;
    if (typeof scroll === "number") { const go = () => window.scrollTo(0, scroll); go(); setTimeout(go, 150); setTimeout(go, 600); return; }
    if (r.anchor) { const go = () => document.getElementById(r.anchor)?.scrollIntoView({ block: "start" }); go(); setTimeout(go, 350); setTimeout(go, 1000); return; }
    window.scrollTo(0, 0);
  }
  const rerender = () => render("keep");
  function morph(a, b) {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) return a.replaceWith(b);
    if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
    for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
    for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
    if (a.tagName === "INPUT" && a !== document.activeElement && a.value !== b.value) a.value = b.value;
    morphChildren(a, b);
  }
  function morphChildren(a, b) {
    const ac = [...a.childNodes], bc = [...b.childNodes];
    bc.forEach((n, i) => (i < ac.length ? morph(ac[i], n) : a.appendChild(n)));
    for (let i = bc.length; i < ac.length; i++) ac[i].remove();
  }
  // Switching tabs can make the page shorter; if you were scrolled down, the browser would yank you up.
  // Hold the page at least tall enough that nothing on screen moves.
  function holdHeight(change) {
    const main = $("main"), y = scrollY;
    if (!main) return change();
    main.style.minHeight = `${main.offsetHeight}px`;
    change();
    const natural = [...main.children].reduce((h, c) => h + c.offsetHeight, 0);
    const docH = document.documentElement.scrollHeight - main.offsetHeight + natural;
    const need = y + innerHeight - docH;
    main.style.minHeight = need > 0 ? `${natural + need}px` : "";
    if (scrollY !== y) window.scrollTo(0, y);
  }
  function applyRoute(r) {
    if (r.open) ui.open.set(r.open, true);
    if (r.section) ui.tab.set(`story:${r.view}`, r.section);
    if (r.view === "chronicle") ui.tab.set("chronicle:mode", r.mode || "narrative");
    if (r.view === "connections") { if (r.thread) ui.tab.set("connections:thread", r.thread); else ui.tab.delete("connections:thread"); }
  }
  function route() {
    const newHash = location.hash || "#home";
    const r = parseHash(newHash); if (!r) return;
    const here = trail[trail.length - 1];
    here.y = window.scrollY; here.label = placeLabel();
    let restore = null;
    if (trail.length >= 2 && trail[trail.length - 2].hash === newHash) { trail.pop(); restore = trail[trail.length - 1].y; }
    else if (here.hash !== newHash) trail.push({ hash: newHash, y: 0, label: "" });
    // Moving between sections of the same reader keeps your place on the page instead of jumping to the top.
    menuHold = Date.now() + 600;
    const same = !!r.section && state.route.view === r.view;
    if (same && restore == null) { const el = $("#reader"); if (el && el.getBoundingClientRect().top < 0) r.anchor = "reader"; else delete r.anchor; }
    state.route = r; applyRoute(r);
    state.lightbox = null; renderLightbox(); peek.stack = []; renderPeek(); state.mobileNav = false; renderMobileNav(); closeSelect();
    if (state.palette) closePalette();
    render(restore ?? (same && !r.anchor ? "keep" : "top"));
  }

  // ───────────────────────── disclosure behaviour ─────────────────────────
  // Opens or closes an accordion item or collapsible in place, with shadcn's height animation.
  function setOpen(key, open) {
    ui.open.set(key, open);
    const trig = $(`[data-disclose="${CSS.escape(key)}"]`), panel = $(`[data-disclose-panel="${CSS.escape(key)}"]`);
    if (!trig || !panel) return;
    const st = open ? "open" : "closed";
    trig.setAttribute("aria-expanded", String(open)); trig.dataset.state = st;
    const item = trig.closest("[data-slot=accordion-item]"); if (item) item.dataset.state = st;
    clearTimeout(panel._t);
    if (open) panel.hidden = false;
    const h = `${panel.scrollHeight}px`;
    panel.style.setProperty("--radix-accordion-content-height", h);
    panel.style.setProperty("--radix-collapsible-content-height", h);
    panel.dataset.state = st;
    if (!open) panel._t = setTimeout(() => { if (panel.dataset.state === "closed") panel.hidden = true; }, 200);
  }
  function setTab(id, value) {
    ui.tab.set(id, value);
    $$(`[data-tab-trigger="${CSS.escape(id)}"]`).forEach((t) => { const on = t.dataset.value === value; t.dataset.state = on ? "active" : "inactive"; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
    holdHeight(() => $$(`[data-tab-panel="${CSS.escape(id)}"]`).forEach((p) => (p.hidden = p.dataset.value !== value)));
  }

  // ───────────────────────── events ─────────────────────────
  document.addEventListener("click", (ev) => {
    const t = ev.target;
    const plain = !ev.ctrlKey && !ev.metaKey && !ev.shiftKey && ev.button === 0;
    const pk = t.closest("a[data-peek]");
    if (pk && plain) { ev.preventDefault(); if (state.palette) closePalette(); if (state.mobileNav) { state.mobileNav = false; renderMobileNav(); } return openPeek(pk.dataset.peek); }
    const thr = t.closest("a[data-thread]"); if (thr) ui.tab.set("connections:thread", thr.dataset.thread);
    const opt = t.closest("[data-option]"); if (opt) return setAsOf(Number(opt.dataset.option));
    const sel = t.closest("[data-select-trigger]"); if (sel) return $("#layer-popover [data-option]") ? closeSelect() : (closeSelect(), openSelect(sel));
    const mt = t.closest("[data-menu-trigger]"); if (mt) return menuOpen() && mt.dataset.state === "open" ? closeSelect() : openIndexMenu(mt);
    if (menuOpen() && !t.closest("[data-menu]")) closeSelect();
    const dis = t.closest("[data-disclose]"); if (dis) return setOpen(dis.dataset.disclose, dis.getAttribute("aria-expanded") !== "true");
    const tab = t.closest("[data-tab-trigger]"); if (tab) return setTab(tab.dataset.tabTrigger, tab.dataset.value);
    const more = t.closest("[data-more]"); if (more) { const k = more.dataset.more, step = Number(more.dataset.step); ui.more.set(k, (ui.more.get(k) ?? step) + step); return rerender(); }
    const less = t.closest("[data-less]"); if (less) {
      // Folding a long list back up: keep its toggle under the pointer instead of leaving you lower down the page.
      const k = less.dataset.less, top = less.getBoundingClientRect().top;
      ui.more.delete(k); rerender();
      const now = $(`[data-more="${CSS.escape(k)}"], [data-less="${CSS.escape(k)}"]`); if (now) window.scrollBy(0, now.getBoundingClientRect().top - top);
      return;
    }
    const mv = t.closest("[data-carousel-move]"); if (mv) { const track = $(`[data-carousel="${CSS.escape(mv.dataset.carouselFor)}"] [data-carousel-track]`); return track?.scrollBy({ left: Number(mv.dataset.carouselMove) * track.clientWidth * 0.9, behavior: "smooth" }); }
    // Links inside a layer navigate; the route handler closes the layer.
    const a = t.closest("[data-act]");
    if (!a) return;
    const act = a.dataset.act;
    if (act === "palette") return openPalette();
    if (act === "palette-close") return closePalette();
    if (act === "peek-close") return closePeek();
    if (act === "peek-back") { peek.stack.pop(); return renderPeek(); }
    if (act === "nav-close") { state.mobileNav = false; return renderMobileNav(); }
    if (act === "select-close") return closeSelect();
    if (act === "menu") { state.mobileNav = true; return renderMobileNav(); }
    if (act === "trail-back") { const prev = trail[trail.length - 2]; if (prev) location.hash = prev.hash; return; }
    if (act === "suggest") { state.pq = a.dataset.q; state.pi = 0; return renderPalette(); }
    if (act === "hints") { state.hints = !state.hints; store.set("hints", state.hints); rerender(); if (state.mobileNav) renderMobileNav(); return; }
    if (act === "hints-on") { state.hints = true; store.set("hints", true); return rerender(); }
    if (act === "asof-now") return setAsOf(NOW);
    if (act === "connkind") { state.connKind = a.dataset.kind; return rerender(); }
    if (act === "hl") { state.manifestHl = !state.manifestHl; return rerender(); }
    if (act === "lightbox") { state.lightbox = { src: a.dataset.src, title: a.dataset.title }; state.zoom = false; return renderLightbox(); }
    if (act === "lb-close") { state.lightbox = null; return renderLightbox(); }
    if (act === "zoom") { state.zoom = !state.zoom; return renderLightbox(); }
    if (act === "copy") { const d = E.get(a.dataset.id); navigator.clipboard?.writeText(d.text || "").then(() => { a.innerHTML = icon("check") + "Copied"; }, () => { a.textContent = "Copy blocked"; }); }
  });
  document.addEventListener("input", (ev) => {
    if (ev.target.id === "pq") { state.pq = ev.target.value; state.pi = 0; renderPalette(); }
    if (ev.target.id === "bq") { state.browseQ = ev.target.value; const pos = ev.target.selectionStart; rerender(); const i = $("#bq"); i.focus(); i.setSelectionRange(pos, pos); }
  });
  document.addEventListener("keydown", (ev) => {
    const typing = /input|textarea|select/i.test(document.activeElement?.tagName || "");
    if (ev.key === "k" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); return state.palette ? closePalette() : openPalette(); }
    if (ev.key === "/" && !typing && !state.palette) { ev.preventDefault(); return openPalette(); }
    if (menuOpen() && ev.key === "Escape") { const mt = $("[data-menu-trigger]"); menuHold = Date.now() + 1500; closeSelect(); return mt?.focus(); }
    if ($("#layer-popover [data-option]")) {
      const opts = $$("[data-option]"); let i = opts.findIndex((o) => o.hasAttribute("data-highlighted"));
      if (ev.key === "Escape") return closeSelect();
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") { ev.preventDefault(); opts[i]?.removeAttribute("data-highlighted"); i = (i + (ev.key === "ArrowDown" ? 1 : -1) + opts.length) % opts.length; opts[i].setAttribute("data-highlighted", ""); opts[i].scrollIntoView({ block: "nearest" }); return; }
      if (ev.key === "Enter") { ev.preventDefault(); return setAsOf(Number(opts[i]?.dataset.option ?? state.asOf)); }
      return;
    }
    if (state.palette) {
      const items = $$("#layer-command [data-idx]");
      if (ev.key === "Escape") return closePalette();
      if ((ev.key === "ArrowDown" || ev.key === "ArrowUp") && items.length) { ev.preventDefault(); state.pi = (state.pi + (ev.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; items.forEach((el) => (el.dataset.selected = String(Number(el.dataset.idx) === state.pi))); items[state.pi].scrollIntoView({ block: "nearest" }); return; }
      if (ev.key === "Enter") { ev.preventDefault(); const a = $(`#layer-command [data-idx="${state.pi}"]`); if (a) location.hash = a.getAttribute("href"); return; }
      return;
    }
    if (ev.key === "Escape") {
      if (state.lightbox) { state.lightbox = null; return renderLightbox(); }
      if (peek.stack.length) return closePeek();
      if (state.mobileNav) { state.mobileNav = false; return renderMobileNav(); }
    }
    // Tabs keyboard support (Radix roving focus): arrows move between triggers.
    const trig = document.activeElement?.closest?.("[data-tab-trigger]");
    const fwd = ev.key === "ArrowRight" || ev.key === "ArrowDown", back = ev.key === "ArrowLeft" || ev.key === "ArrowUp";
    if (trig && (fwd || back) && (trig.closest("[aria-orientation=vertical]") || ev.key === "ArrowRight" || ev.key === "ArrowLeft")) {
      ev.preventDefault();
      const all = $$(`[data-tab-trigger="${CSS.escape(trig.dataset.tabTrigger)}"]`).filter((x) => x.closest("[data-slot=tabs-list]") === trig.closest("[data-slot=tabs-list]"));
      const next = all[(all.indexOf(trig) + (fwd ? 1 : -1) + all.length) % all.length]; next.focus(); setTab(next.dataset.tabTrigger, next.dataset.value);
    }
  });
  const canHover = () => matchMedia("(hover: hover)").matches;
  const graphOf = (el) => el.closest("[data-tab-panel], main")?.querySelector(".cf-graph");
  function traceLinks(g, ids, nodeId) {
    if (!g) return;
    g.classList.toggle("is-focus", !!ids.length);
    $$(".cf-edge", g).forEach((p) => p.classList.toggle("is-hl", ids.includes(p.dataset.c)));
    $$(".cf-node", g).forEach((n) => n.classList.toggle("is-hl", !!ids.length && (n.dataset.peek === nodeId || (n.dataset.conns || "").split(" ").some((c) => ids.includes(c)))));
  }
  document.addEventListener("mouseover", (ev) => {
    const mt = ev.target.closest("[data-menu-trigger]");
    if (mt && canHover()) { clearTimeout(menuTimer); if (Date.now() > menuHold) menuTimer = setTimeout(() => openIndexMenu(mt), 120); }
    else if (ev.target.closest("[data-menu]")) clearTimeout(menuTimer);
    else if (menuOpen() && canHover()) { clearTimeout(menuTimer); menuTimer = setTimeout(() => { if (menuOpen()) closeSelect(); }, 250); }
    const hl = ev.target.closest("[data-hl]"); if (hl) traceLinks(graphOf(hl), [hl.dataset.hl]);
    const nd = ev.target.closest(".cf-node"); if (nd) traceLinks(nd.closest(".cf-graph"), (nd.dataset.conns || "").split(" ").filter(Boolean), nd.dataset.peek);
    const tipEl = ev.target.closest("[data-tip], [data-tip-collapsed]");
    if (tipEl && canHover()) {
      const text = tipEl.dataset.tip;
      clearTimeout(tipTimer); if (text) tipTimer = setTimeout(() => showTip(tipEl, text), 400);
    }
    const a = ev.target.closest("[data-preview]");
    if (!a || !canHover() || state.palette || peek.stack.length || hoverFor === a) return;
    clearTimeout(hoverTimer); hoverFor = a;
    hoverTimer = setTimeout(() => showHover(a), 500);
  });
  document.addEventListener("mouseout", (ev) => {
    const hl = ev.target.closest("[data-hl], .cf-node"); if (hl && !hl.contains(ev.relatedTarget)) traceLinks(hl.closest(".cf-graph") || graphOf(hl), []);
    const a = ev.target.closest("[data-preview]"); if (a && !a.contains(ev.relatedTarget)) hideHover();
    const tipEl = ev.target.closest("[data-tip], [data-tip-collapsed]"); if (tipEl && !tipEl.contains(ev.relatedTarget)) hideTip();
  });
  let scrollQueued = false;
  window.addEventListener("scroll", () => { hideHover(); hideTip(); if (!scrollQueued) { scrollQueued = true; setTimeout(() => { scrollQueued = false; }, 80); } }, { passive: true });
  window.addEventListener("resize", () => { closeSelect(); hideTip(); });
  window.addEventListener("hashchange", route);

  state.route = parseHash() || { view: "home" };
  applyRoute(state.route);
  render();
})();
