// Builds the site from page.html (the landing page) and demo-page.html (the
// demo request page): embeds the mark and the logo as data URIs, shares the
// landing page's stylesheet with the demo page, copies img/, and writes
// dist/index.html + dist/demo.html (full documents for hosting) plus
// dist/page.embedded.html (what the preview artifact publishes as its page).
const fs = require("fs");
const path = require("path");
const here = __dirname;
const mark = fs.readFileSync(path.join(here, "assets", "mark-128.png")).toString("base64");
const logo = fs.readFileSync(path.join(here, "assets", "logo.png")).toString("base64");
// The logo's navy lettering cannot be read on the dark header, so every header carries a second, light copy
// (assets/logo-dark.png: the same logo with the navy turned light) and the shared styles show one or the other.
const logoDark = fs.readFileSync(path.join(here, "assets", "logo-dark.png")).toString("base64");
const LOGO_IMG = '<img src="data:image/png;base64,__LOGO__" alt="Opus Juris">';
const LOGO_PAIR = '<img class="logo-light" src="data:image/png;base64,__LOGO__" alt="Opus Juris"><img class="logo-dark" src="data:image/png;base64,__LOGO_DARK__" alt="Opus Juris">';
const fill = (s) => s.split(LOGO_IMG).join(LOGO_PAIR).replace(/__MARK__/g, mark).replace(/__LOGO__/g, logo).replace(/__LOGO_DARK__/g, logoDark);
// The footer every page shares: the entity and the year, the legal pages, the ways to reach us.
// The legal entity, one setting: a placeholder until the company is formed.
const ENTITY = "Opus Juris, LLC";
// The business address, one setting, one line per array entry.
const ADDRESS = ["185 Hudson Street, Suite 2940", "Jersey City, NJ 07311"];
const YEAR = new Date().getFullYear();
const FOOTER = `<div class="edge">
  <footer>
    <span>\u00a9 ${YEAR} ${ENTITY}. ${ADDRESS.join(", ")}.</span>
    <nav aria-label="Site"><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="security.html">Security</a><a href="accessibility.html">Accessibility</a><a href="mailto:info@opusjuris.com">info@opusjuris.com</a><a href="tel:+15513510500">+1 (551) 351-0500</a></nav>
  </footer>
</div>`;
// The product feature pages (features.js) and the header's Full Suite link to them.
const FEATURES = require("./features.js");
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const CHEVRON = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>';
// One script runs every header menu, so only one is ever open: opening one closes the other. A mouse opens a menu by
// pointing at it (a click keeps it open); touch and the keyboard toggle it. Escape, leaving it or a click outside closes it.
const MENU_SCRIPT = `<script>(function(){var ms=[].slice.call(document.currentScript.parentNode.querySelectorAll(".menu")),t;function show(o){clearTimeout(t);ms.forEach(function(m){m.classList.toggle("open",m===o);m.querySelector(".menu-btn").setAttribute("aria-expanded",m===o?"true":"false");});}ms.forEach(function(m){var b=m.querySelector(".menu-btn"),mouse=false;m.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")show(m);});m.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse"){clearTimeout(t);t=setTimeout(function(){show(null);},150);}});b.addEventListener("pointerdown",function(e){mouse=e.pointerType==="mouse";});b.addEventListener("click",function(e){var keep=mouse&&e.detail>0;mouse=false;show(keep||!m.classList.contains("open")?m:null);});m.addEventListener("focusout",function(e){if(e.relatedTarget&&!m.contains(e.relatedTarget)&&m.classList.contains("open"))show(null);});});document.addEventListener("click",function(e){if(!ms.some(function(m){return m.contains(e.target);}))show(null);});document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;ms.forEach(function(m){if(m.classList.contains("open")){var f=m.contains(document.activeElement);show(null);if(f)m.querySelector(".menu-btn").focus();}});});})();</script>`;
// The Opus Juris Full Suite is one link in the header, to one overview page (/full-suite) that lists the feature pages in
// chapters (the owner, 2026-12-29: fifteen links in one menu is not a normal convention). The link is lit on that page
// and on every feature page.
const SUITE_GROUPS = [
  ["Case management", ["case-management", "collaboration", "case-communications", "workflows"]],
  ["Documents and signatures", ["pdf-tools", "electronic-signatures"]],
  ["Accounting and integrations", ["billing", "trust-accounting", "reports", "integrations"]],
  ["Drafting", ["ai-assisted-drafting", "smart-drafting", "precision-drafting", "collaborative-drafting", "word-add-in"]],
  ["Research and analysis", ["legal-research", "legal-analysis", "brief-validator"]],
  ["Discovery and trial", ["case-explorer", "discovery", "transcript-analyzer", "exhibit-creator", "trial-toolkit"]],
  ["Firm and security", ["data-privacy", "more"]],
];
// Every feature page is in exactly one group, or the build stops. The group is what a feature page offers at its end.
const grouped = SUITE_GROUPS.flatMap((g) => g[1]);
if (grouped.slice().sort().join() !== FEATURES.map((f) => f.slug).sort().join()) throw new Error("SUITE_GROUPS and features.js do not list the same pages");
const features = (current) => `<a class="suite" href="full-suite.html"${current === "full-suite" ? ' aria-current="page"' : grouped.includes(current) ? ' aria-current="true"' : ""}>Full Suite</a>`;
// The Opus Juris MCP menu, beside the Opus Juris Full Suite link: the pages only (the owner, 2026-12-13: no links to the
// parts of the MCP page, and no pricing entry; Member sign in is already in the header).
// Page names only, no descriptions, and no free trial entry: the trial is the button at the right of the MCP pages' header
// (the owner, 2026-12-29).
const MCP_MENU = [
  ["mcp.html", "Overview"],
  ["mcp-setup.html", "Setup guide"],
  ["mcp-tutorial.html", "Tutorial"],
];
// A header menu: its name, its pages, and whether the page being built is one of them.
const menu = (id, name, items, here, current) => `<div class="menu"${here ? " data-here" : ""}><span class="menu-label">${name}</span><button type="button" class="menu-btn" aria-expanded="false" aria-controls="${id}">${name} ${CHEVRON}</button><div class="menu-list" id="${id}"><div class="menu-card">${items.map(([href, label]) => `<a href="${href}"${href === current + ".html" ? ' aria-current="page"' : ""}>${esc(label)}</a>`).join("")}</div></div></div>`;
const mcpMenu = (current) => menu("mcp-menu", "MCP", MCP_MENU, current.startsWith("mcp"), current);
// Opus in Word (the owner, 2026-12-30: "Say opus in Word"): the add-in for Microsoft Word that stands on its own, with
// the same three pages as the MCP menu. "Opus in Word" is how the site speaks of it; its formal name, where one is
// needed (the installer, the sign-in page), is Opus Juris Word. It is not the Full Suite's Word Add-in feature page
// (word-add-in), so a Word page is told by its name, never by how the name begins.
const WORD_NAME = "Opus in Word";
const WORD_MENU = [
  ["word.html", "Overview"],
  ["word-setup.html", "Setup guide"],
  ["word-tutorial.html", "Tutorial"],
];
const isWord = (current) => WORD_MENU.some(([href]) => href === current + ".html");
// The menu's own label (the owner, 2026-12-30: "The menu item Opus in Word should be Word Plugin"); the pages still say Opus in Word.
const WORD_MENU_LABEL = "Word Plugin";
const wordMenu = (current) => menu("word-menu", WORD_MENU_LABEL, WORD_MENU, isWord(current), current);
// What the Word pages ask the visitor to do. Sign-up and buying are not open to the public yet, so the button asks for
// access by email and the note beside it says so. The day sign-up opens: WORD_CTA_HREF becomes
// https://app.opusjuris.com/join/#word, WORD_CTA_LABEL the words for it (for example "Get started"), and
// WORD_CTA_NOTE the line that belongs under the button then. Every Word page and the header's button on them read
// these three; nothing else has to change for the button.
const WORD_CTA_HREF = "https://app.opusjuris.com/join/?for=word";   // sign-up is open (the owner, 2026-12-30): the registration page
const WORD_CTA_LABEL = "7-Day Trial";   // the owner, 2026-12-30: instead of "Request access"
const WORD_CTA_NOTE = 'Sign-up is open. No card is needed to start. Questions? Email <a href="mailto:info@opusjuris.com">info@opusjuris.com</a>.';
// What the Word pages' close-ups need beyond the shared styles (word-closeups.css), placed with __WORD_CSS__ in the Word
// pages only, so no other page changes when a Word close-up does.
const WORD_CSS = fs.readFileSync(path.join(here, "word-closeups.css"), "utf8").trim();
const wordFill = (html) => html.replace("__WORD_CSS__", () => WORD_CSS).replace(/__WORD_CTA_HREF__/g, () => esc(WORD_CTA_HREF)).replace(/__WORD_CTA_LABEL__/g, () => esc(WORD_CTA_LABEL)).replace(/__WORD_CTA_NOTE__/g, () => WORD_CTA_NOTE);
// The header every page shares: the logo, the links, one button. On a phone the links fold behind the last button.
const NAV_SCRIPT = `<script>(function(){var h=document.currentScript.parentNode,b=h.querySelector(".nav-toggle");function set(o){h.classList.toggle("nav-open",o);b.setAttribute("aria-expanded",o?"true":"false");b.setAttribute("aria-label",o?"Close menu":"Open menu");}b.addEventListener("click",function(){set(!h.classList.contains("nav-open"));});document.addEventListener("click",function(e){if(!h.contains(e.target))set(false);});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&h.classList.contains("nav-open")){set(false);b.focus();}});})();</script>`;
const header = (current) => {
  const isMcp = current.startsWith("mcp");
  const signin = isMcp ? '<a class="signin" href="https://app.opusjuris.com/member/">Member sign in</a>' : '<a class="signin" href="https://app.opusjuris.com">Sign in</a>';
  const button = isMcp ? '<a class="btn" href="https://app.opusjuris.com/join/">Start free trial</a>'
    : isWord(current) ? `<a class="btn" href="${esc(WORD_CTA_HREF)}">${esc(WORD_CTA_LABEL)}</a>`
    : '<a class="btn" href="demo.html">Request a demo</a>';
  return fill(`<header>
  <div class="nav">
    <a class="logo" href="index.html" aria-label="Opus Juris home">${LOGO_IMG}</a>
    <nav class="nav-links" id="nav-links" aria-label="Main">${features(current)}${mcpMenu(current)}${wordMenu(current)}${MENU_SCRIPT}${signin}</nav>
    ${button}
    <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path class="bars" d="M4 8.5h16M4 15.5h16"/><path class="x" d="m6 6 12 12M18 6 6 18"/></svg></button>
  </div>
  ${NAV_SCRIPT}
</header>`);
};
// The last word on the pages that sell the firm product.
const CLOSING = `  <section class="contact" id="contact">
    <div class="page plain">
      <h2>See it on a real motion.</h2>
      <p>Built and used daily in New York, New Jersey, Florida and federal practice. Licensed per firm, with setup and training.</p>
      <a class="btn" href="demo.html">Request a demo</a>
      <div class="reach"><a href="mailto:info@opusjuris.com">info@opusjuris.com</a><a href="tel:+15513510500">+1 (551) 351-0500</a></div>
    </div>
  </section>`;
// The product close-ups (vignettes.js), placed by name.
const VIGNETTES = require("./vignettes.js");
const assemble = (file, current) => fill(fs.readFileSync(path.join(here, file), "utf8"))
  .replace("__HEADER__", () => header(current)).replace("__CLOSING__", () => CLOSING).replace("__FOOTER__", () => FOOTER)
  .replace(/__V_([A-Z]+)__/g, (m, n) => { if (!VIGNETTES[n]) throw new Error("No close-up named " + n); return VIGNETTES[n]; });
const page = assemble("page.html", "");
const sharedCss = (page.match(/<style>[\s\S]*?<\/style>/) || [""])[0];
const demo = assemble("demo-page.html", "").replace("__SHARED_CSS__", () => sharedCss);
// The MCP membership page (mcp-page.html), served at /mcp.
const mcp = assemble("mcp-page.html", "mcp").replace("__SHARED_CSS__", () => sharedCss);
// The setup guide (setup.js through mcp-setup-page.html), served at /mcp-setup: how a member adds Opus Juris to
// Claude or ChatGPT, step by step, with a picture at each step.
//
// LISTED says whether Opus Juris can be found in each app's own directory today. While it is false for an app, that
// app's guide leads with adding Opus Juris by its address (which works now) and says nothing of the directory; set it
// to true the day the listing is approved, and the guide leads with the directory and offers the address under it.
// The site does not say Opus Juris is listed before it is (the owner, 2026-12-13).
//   node build.js --listed=claude,chatgpt   builds as if listed, to see that version before the day
//   node build.js --gaps                    draws a marked box where a step's picture is still to be taken
const LISTED = { claude: false, chatgpt: false };
const ARGS = process.argv.slice(2);
const asIf = ARGS.find((a) => a.startsWith("--listed="));
if (asIf) for (const k of Object.keys(LISTED)) LISTED[k] = asIf.slice(9).split(",").includes(k);
const GAPS = ARGS.includes("--gaps");
const SETUP = require("./setup.js");
// A picture's width and height, read from the file itself (PNG or JPEG).
const picSize = (file) => {
  const d = fs.readFileSync(file);
  if (d.readUInt32BE(0) === 0x89504e47) return [d.readUInt32BE(16), d.readUInt32BE(20)];
  for (let i = 2; i < d.length - 9;) {
    const m = d[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [d.readUInt16BE(i + 7), d.readUInt16BE(i + 5)];
    i += 2 + d.readUInt16BE(i + 2);
  }
  throw new Error("Cannot read the size of " + file);
};
const setupMissing = [];
const setupPic = (s) => {
  if (!s.file) return "";
  const name = [".png", ".jpg"].map((x) => s.file + x).find((n) => fs.existsSync(path.join(here, "img", n)));
  if (!name) {
    setupMissing.push(s.file + ": " + s.need);
    return GAPS ? `<div class="gap"><b>Picture needed</b><span>${esc(s.need)}</span><code>img/${esc(s.file)}.png</code></div>` : "";
  }
  const [w, h] = picSize(path.join(here, "img", name));
  if (!s.alt) throw new Error("setup.js: " + s.file + " has a picture and no alt text");
  const spot = s.spot ? `<i class="spot${s.spot[2] ? " wide" : ""}" style="left:${s.spot[0]}%;top:${s.spot[1]}%"></i>` : "";
  return `<figure class="shot"><span class="frame"style="max-width:${s.half ? Math.round(w / 2) : w}px"><img src="img/${name}" alt="${esc(s.alt)}" width="${w}" height="${h}" loading="lazy">${spot}</span></figure>`;
};
const setupStep = (s) => {
  const pic = setupPic(s);
  const copy = s.copy ? `<div class="addr"><code>${esc(SETUP.ADDRESS)}</code><button type="button">Copy</button></div>` : "";
  const say = s.say ? `<p class="say-this">${esc(s.say)}</p>` : "";
  return `        <li${pic ? "" : ' class="plain"'}><div class="txt"><h3>${esc(s.title)}</h3><p>${s.text}</p>${copy}${say}</div>${pic}</li>`;
};
const setupApp = (a) => {
  const listed = LISTED[a.id];
  const lead = listed ? a.listed : a.address;
  const other = listed ? `
      <details class="other-way" id="${a.id}-address"><summary>Cannot find Opus Juris in ${esc(a.directory)}? Add it by its address</summary><div>
      <ol class="guide">
${a.address.map(setupStep).join("\n")}
      </ol>
      <p class="note" style="padding-bottom:28px">Then sign in to Opus Juris as shown above.</p>
      </div></details>` : "";
  return `    <section class="app" id="${a.id}" aria-labelledby="${a.id}-title">
      <h2 id="${a.id}-title">In ${esc(a.name)}</h2>
      <ol class="guide">
${[...lead, ...a.signIn, a.ask].map(setupStep).join("\n")}
      </ol>${other}
      <p class="note plan-note">${a.plan}</p>
    </section>`;
};
const setupPage = assemble("mcp-setup-page.html", "mcp-setup").replace("__SHARED_CSS__", () => sharedCss)
  .replace("__WHICH__", () => SETUP.apps.map((a) => `<button type="button" data-app="${a.id}" aria-pressed="false">${esc(a.name)}</button>`).join(""))
  .replace("__APPS__", () => SETUP.apps.map(setupApp).join("\n"))
  .replace("__TROUBLES__", () => SETUP.troubles.map((t) => `      <details><summary>${esc(t[0])}</summary><p>${t[1]}</p></details>`).join("\n"));
// The MCP page's own short step, in the same words as the guide's setting.
const CONNECT_STEP = SETUP.apps.every((a) => LISTED[a.id]) ? "Find Opus Juris in Claude's connectors or ChatGPT's plugins, and click Connect."
  : "Add Opus Juris to Claude or ChatGPT. The setup guide shows every step.";
// The MCP tutorial (mcp-tutorial-page.html), served at /mcp-tutorial (the owner, 2026-12-12: the How to moved off the MCP page).
const mcpTutorial = assemble("mcp-tutorial-page.html", "mcp-tutorial").replace("__SHARED_CSS__", () => sharedCss);
// Opus in Word: the page (word-page.html, served at /word), the setup guide (word-setup.js through word-setup-page.html,
// /word-setup) and the tutorial (word-tutorial-page.html, /word-tutorial).
const wordPage = wordFill(assemble("word-page.html", "word").replace("__SHARED_CSS__", () => sharedCss));
const WORD_SETUP = require("./word-setup.js");
const wordSetupPage = wordFill(assemble("word-setup-page.html", "word-setup").replace("__SHARED_CSS__", () => sharedCss)
  .replace("__STEPS__", () => WORD_SETUP.steps.map(setupStep).join("\n"))
  .replace("__AFTER__", () => WORD_SETUP.after.map((a) => `      <li><strong>${esc(a[0])}</strong><span>${a[1]}</span></li>`).join("\n"))
  .replace("__TROUBLES__", () => WORD_SETUP.troubles.map((t) => `      <details><summary>${esc(t[0])}</summary><p>${t[1]}</p></details>`).join("\n")));
const wordTutorial = wordFill(assemble("word-tutorial-page.html", "word-tutorial").replace("__SHARED_CSS__", () => sharedCss));
// The text pages: each file in legal/ is the content of one page built through doc-page.html.
const docTemplate = assemble("doc-page.html", "").replace("__SHARED_CSS__", () => sharedCss);
const docs = fs.readdirSync(path.join(here, "legal")).filter((f) => f.endsWith(".html")).map((f) => {
  const content = fs.readFileSync(path.join(here, "legal", f), "utf8").trim();
  const title = (content.match(/<h1>([^<]+)<\/h1>/) || [, f])[1];
  return { name: f, title, html: docTemplate.replace("__TITLE__", title + " | Opus Juris").replace("__CONTENT__", content).replace(/__ENTITY__/g, ENTITY).replace(/__ADDRESS__/g, ADDRESS.join("<br>")) };
});
// The feature pages (features.js says what each part is).
const featureTemplate = (current) => assemble("feature-page.html", current).replace("__SHARED_CSS__", () => sharedCss);
const picture = (p, lazy = true) => `<figure${p.bare ? ' class="bare"' : ""} style="max-width:${p.w}px"><img src="img/${p.src}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}"${lazy ? ' loading="lazy"' : ""}>${p.label ? `<figcaption>${esc(p.label)}</figcaption>` : ""}</figure>`;
const pairs = (list, tag = "li") => list.map((n) => `<${tag}><strong>${esc(n[0])}</strong><span>${esc(n[1])}</span></${tag}>`).join("");
const closeUp = (name) => { if (!VIGNETTES[name]) throw new Error("No close-up named " + name); return VIGNETTES[name]; };
const featurePages = FEATURES.map((f) => {
  // At the end, only the other pages of the same group; the Full Suite page has the rest.
  const [groupName, groupSlugs] = SUITE_GROUPS.find((g) => g[1].includes(f.slug));
  const others = groupSlugs.filter((s) => s !== f.slug).map((s) => FEATURES.find((o) => o.slug === s)).map((o) => `<a href="${o.slug}.html"><strong>${esc(o.menu)}</strong><span>${esc(o.blurb)}</span></a>`).join("");
  const stage = !f.stage ? "" : typeof f.stage === "string" ? `<div class="stage one">${closeUp(f.stage)}</div>` : `<div class="window">${picture(f.stage, false)}</div>`;
  const links = (s) => (s.links ? `<p class="on">${s.links.map((l) => `<a class="go-on" href="${l[1]}.html">${esc(l[0])}</a>`).join("")}</p>` : "");
  // A section with one picture and notes stands side by side; otherwise the words come first and the pictures under them.
  const section = (s) => {
    const say = `<h2>${esc(s.title)}</h2><p>${esc(s.text)}</p>${links(s)}`;
    if (!s.pics) return `  <section class="chapter page"><div class="say">${say}</div></section>`;
    if (s.notes) return `  <section class="chapter page"><div class="say">${say}</div><div class="beside"><div class="shots">${s.pics.map((p) => picture(p)).join("")}</div><ul>${pairs(s.notes)}</ul></div></section>`;
    return `  <section class="chapter page"><div class="say">${say}</div><div class="shots${s.pics.length > 1 ? ' two" style="--cols:' + s.pics.map((p) => (p.w / p.h).toFixed(3) + "fr").join(" ") : ""}">${s.pics.map((p) => picture(p)).join("")}</div></section>`;
  };
  const content = [
    `  <div class="page">
    <div class="hero">
      <p class="eyebrow">${esc(f.menu)}</p>
      <h1>${esc(f.title)}</h1>
      <p>${esc(f.lead)}</p>
      <a class="btn" href="demo.html">Request a demo</a>
    </div>
    ${stage}
    ${f.points ? `<ul class="three">${pairs(f.points)}</ul>` : ""}
    ${f.cards ? `<ul class="cards">${pairs(f.cards)}</ul>` : ""}
  </div>`,
    f.window ? `  <div class="chapter page whole"><div class="window">${picture(f.window)}</div></div>` : "",
    ...(f.sections || []).map(section),
    f.details ? `  <section class="chapter page" aria-labelledby="details-title"><div class="details"><h2 id="details-title">And the details.</h2><ul>${pairs(f.details)}</ul></div></section>` : "",
    `  <section class="chapter page more" aria-labelledby="more-title">
    <div class="more-head"><h2 id="more-title">More in ${esc(groupName.toLowerCase())}</h2><a class="go-on" href="full-suite.html">See the Full Suite</a></div>
    <div class="more-grid">${others}</div>
  </section>`,
  ].filter(Boolean).join("\n");
  return { name: f.slug + ".html", slug: f.slug, description: f.description, html: featureTemplate(f.slug).replace("__TITLE__", esc(f.menu) + " | Opus Juris").replace("__CONTENT__", () => content) };
});
// The Full Suite page (suite-page.html), served at /full-suite: every feature page has its place on it, or the build stops.
const suitePage = assemble("suite-page.html", "full-suite").replace("__SHARED_CSS__", () => sharedCss);
for (const f of FEATURES) if (!suitePage.includes(`href="${f.slug}.html"`)) throw new Error("suite-page.html does not lead to " + f.slug);
fs.mkdirSync(path.join(here, "dist", "img"), { recursive: true });
for (const f of fs.readdirSync(path.join(here, "img"))) fs.copyFileSync(path.join(here, "img", f), path.join(here, "dist", "img", f));
// The embedded form (what the artifact wraps itself).
fs.writeFileSync(path.join(here, "dist", "page.embedded.html"), page);
// Hosted pages link to clean addresses: GitHub Pages serves demo.html at /demo,
// so the links say /demo, and the home page is /. The sources keep the file
// names so the embedded preview copy, which has no server, still works.
const CLEAN = { "index.html": "/", "demo.html": "/demo", "full-suite.html": "/full-suite", "mcp.html": "/mcp", "mcp-setup.html": "/mcp-setup", "mcp-tutorial.html": "/mcp-tutorial", "word.html": "/word", "word-setup.html": "/word-setup", "word-tutorial.html": "/word-tutorial", "privacy.html": "/privacy", "terms.html": "/terms", "security.html": "/security", "accessibility.html": "/accessibility" };
for (const f of FEATURES) CLEAN[f.slug + ".html"] = "/" + f.slug;
const cleanLinks = (html) => html.replace(/href="([a-z-]+\.html)(#[a-z-]+)?"/g, (m, f, h) => (CLEAN[f] ? 'href="' + CLEAN[f] + (h || "") + '"' : m));
// Visit log (the owner, 2026-12-15): each hosted page reports itself to the
// accounts server (opusjuris-backend site_visits.py) when it opens, as it is
// read (10 s, 30 s, 60 s, then each minute in front of the visitor) and when
// it is left: path, referrer, time zone, language, screen, seconds in front
// of the visitor, how far it was scrolled. No cookie; the visit id lives in
// the tab (sessionStorage) and ends with it. Pages opened anywhere but
// opusjuris.com report nothing (window.OJ_VISIT_URL points a test at a local server).
const VISIT_SCRIPT = `<script>(function(){try{var E=/(^|\\.)opusjuris\\.com$/.test(location.hostname)?"https://api.opusjuris.com/api/site/visit":window.OJ_VISIT_URL;if(!E||(navigator.webdriver&&!window.OJ_VISIT_URL))return;function rid(){var a=new Uint8Array(12);crypto.getRandomValues(a);return Array.prototype.map.call(a,function(b){return("0"+b.toString(16)).slice(-2);}).join("");}var s,n=1;try{var t=window.sessionStorage;s=t.getItem("ojv");n=(+t.getItem("ojn")||0)+1;if(!s){s=rid();t.setItem("ojv",s);}t.setItem("ojn",String(n));}catch(e){s=s||rid();}var v=rid(),q=new URLSearchParams(location.search),u={source:q.get("utm_source")||"",medium:q.get("utm_medium")||"",campaign:q.get("utm_campaign")||""},tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";}catch(e){}var ms=0,since=document.visibilityState==="visible"?Date.now():0,sc=0,steps=[10,30,60],next=0;function secs(){return Math.round((ms+(since?Date.now()-since:0))/1000);}function scrolled(){var d=document.documentElement,h=d.scrollHeight-window.innerHeight,p=h>0?Math.round(100*window.scrollY/h):100;if(p>sc)sc=Math.min(100,p);}function send(){scrolled();var b=JSON.stringify({v:v,s:s,n:n,p:location.pathname,t:document.title,r:document.referrer,utm:u,tz:tz,l:navigator.language||"",w:screen.width,h:screen.height,sec:secs(),sc:sc});try{if(navigator.sendBeacon&&navigator.sendBeacon(E,b))return;}catch(e){}try{fetch(E,{method:"POST",body:b,mode:"no-cors",keepalive:true});}catch(e){}}window.addEventListener("scroll",scrolled,{passive:true});document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"){if(since){ms+=Date.now()-since;since=0;}send();}else if(!since){since=Date.now();}});window.addEventListener("pagehide",function(){if(since){ms+=Date.now()-since;since=0;}send();});setInterval(function(){var due=next<steps.length?steps[next]:60*(next-steps.length+2);if(since&&secs()>=due){next++;send();}},2000);send();}catch(e){}})();</script>`;
// A full document for hosting: head parts first, then the rest in the body.
const wrap = (src, description) => {
  src = cleanLinks(src);
  const headEnd = src.indexOf("<header");
  const headPart = src.slice(0, headEnd);
  const bodyPart = src.slice(headEnd);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="${description}">
<link rel="icon" href="data:image/png;base64,${mark}">
${headPart}
</head>
<body>
${bodyPart}
${VISIT_SCRIPT}
</body>
</html>
`;
};
const indexDoc = wrap(page, "AI Native Software for Litigation Firms. Draft from your files, verify citations and manage cases, deadlines, signatures, billing and trust ledgers in Opus Juris.");
const demoDoc = wrap(demo, "Request a demo of Opus Juris: a walkthrough of the app on a real motion.");
fs.writeFileSync(path.join(here, "dist", "index.html"), indexDoc);
// GitHub Pages: the custom domain, and no Jekyll pass over the output.
fs.writeFileSync(path.join(here, "dist", "CNAME"), "opusjuris.com\n");
fs.writeFileSync(path.join(here, "dist", ".nojekyll"), "");
fs.writeFileSync(path.join(here, "dist", "demo.html"), demoDoc);
fs.writeFileSync(path.join(here, "dist", "mcp.html"), wrap(mcp.replace("__CONNECT_STEP__", () => CONNECT_STEP), "Opus Juris MCP: legal research with checked citations, citation and quotation validation, and the law library, inside Claude and ChatGPT. $95 a month after a 7-day free trial."));
fs.writeFileSync(path.join(here, "dist", "mcp-setup.html"), wrap(setupPage, "How to add Opus Juris to Claude or ChatGPT, step by step with pictures: add it, sign in with the email you joined with, and ask your first question."));
fs.writeFileSync(path.join(here, "dist", "mcp-tutorial.html"), wrap(mcpTutorial, "How to use Opus Juris MCP in Claude and ChatGPT: research with checked citations, citation validation, reading authorities, and putting an authority in the chat."));
fs.writeFileSync(path.join(here, "dist", "word.html"), wrap(wordPage, "Opus in Word: case validation and quotation checks, AI assisted drafting, the whole library of opinions, statutes and rules, and an AI review of your brief, in a pane inside Microsoft Word. No monthly fee: pay as you go, and share your tokens with your firm."));
fs.writeFileSync(path.join(here, "dist", "word-setup.html"), wrap(wordSetupPage, "How to set up Opus in Word: run the installer, press Draft on the Home tab of Microsoft Word, and sign in with a code sent to your email."));
fs.writeFileSync(path.join(here, "dist", "word-tutorial.html"), wrap(wordTutorial, "How to use Opus in Word: validate citations, check quotations, draft with the assistant, read opinions, statutes and rules, run the analysis and build the table of authorities, with what each step costs."));
for (const doc of docs) fs.writeFileSync(path.join(here, "dist", doc.name), wrap(doc.html, doc.title + " for opusjuris.com, the website of " + ENTITY + "."));
fs.writeFileSync(path.join(here, "dist", "full-suite.html"), wrap(suitePage, "Explore the Opus Juris Full Suite, from drafting, research and discovery to PDF tools, signatures, group tasks, case chat, timesheets, trust accounting and reports."));
for (const p of featurePages) fs.writeFileSync(path.join(here, "dist", p.name), wrap(p.html, p.description));
console.log("built " + featurePages.map((p) => "dist/" + p.name).join(", "));
console.log("built " + docs.map((d) => "dist/" + d.name).join(", "));
console.log("setup guide: " + SETUP.apps.map((a) => a.name + (LISTED[a.id] ? " as listed" : " by address")).join(", ") + (setupMissing.length ? "; pictures still to take: " + new Set(setupMissing.map((m) => m.split(":")[0])).size : "; every picture is in"));
console.log("built dist/word.html, dist/word-setup.html, dist/word-tutorial.html");
console.log("built dist/index.html (" + Math.round(indexDoc.length / 1024) + " KB), dist/demo.html (" + Math.round(demoDoc.length / 1024) + " KB) and dist/page.embedded.html");
