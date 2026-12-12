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
const fill = (s) => s.replace(/__MARK__/g, mark).replace(/__LOGO__/g, logo);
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
// The product feature pages (features.js) and the header's Product features menu that lists them.
const FEATURES = require("./features.js");
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const CHEVRON = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>';
// The menu opens on hover (a mouse), on click (touch) and on focus (the keyboard); Escape and a click outside close it.
const MENU_SCRIPT = `<script>(function(){var m=document.currentScript.parentNode,b=m.querySelector(".menu-btn");function set(o){m.classList.toggle("open",o);b.setAttribute("aria-expanded",o?"true":"false");}b.addEventListener("click",function(e){e.stopPropagation();set(!m.classList.contains("open"));});m.addEventListener("focusin",function(e){var k=e.target!==b;if(!k){try{k=b.matches(":focus-visible");}catch(_){}}if(k)set(true);});m.addEventListener("focusout",function(e){if(!m.contains(e.relatedTarget))set(false);});document.addEventListener("click",function(e){if(!m.contains(e.target))set(false);});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&m.classList.contains("open")){set(false);b.focus();}});})();</script>`;
const features = (current) => `<div class="menu"><button type="button" class="menu-btn" aria-expanded="false" aria-controls="features-menu">Opus Juris Full Suite ${CHEVRON}</button><div class="menu-list" id="features-menu"><nav class="menu-card" aria-label="Opus Juris Full Suite">${FEATURES.map((f) => `<a href="${f.slug}.html"${f.slug === current ? ' aria-current="page"' : ""}><strong>${esc(f.menu)}</strong></a>`).join("")}</nav></div>${MENU_SCRIPT}</div>`;
// The Opus Juris MCP menu (the owner, 2026-12-11): the MCP membership page and its parts, beside the Opus Juris Full Suite menu (the owner renamed Product features, 2026-12-11).
const MCP_MENU = [
  ["mcp.html", "Overview", "Legal research and authority validation inside Claude and ChatGPT"],
  ["mcp.html#validate", "No more hallucinated cases", "How every citation is checked"],
  ["mcp.html#engine", "The research engine", "How Opus Juris finds the cases that fit"],
  ["mcp.html#harness", "AI harnessing", "How Opus Juris feeds your AI assistant the law"],
  ["mcp.html#library", "The library", "Every published U.S. court opinion, with codes and rules"],
  ["mcp.html#read", "Read the full text", "Opinions, statutes and rules, opened inside the chat"],
  ["mcp.html#how", "Connect to Claude or ChatGPT", "Find Opus Juris in the app directory and sign in"],
  ["mcp-tutorial.html", "Tutorial", "Research, validation, and opening authorities in the chat"],
  ["mcp.html#price", "Pricing", "$95 a month after a 7-day free trial"],
  ["https://app.opusjuris.com/join/", "Start free trial", ""],
  ["https://app.opusjuris.com/member/", "Member sign in", ""],
];
const mcpMenu = (current) => `<div class="menu"><button type="button" class="menu-btn" aria-expanded="false" aria-controls="mcp-menu">Opus Juris MCP ${CHEVRON}</button><div class="menu-list" id="mcp-menu"><nav class="menu-card" aria-label="Opus Juris MCP">${MCP_MENU.map(([href, label, blurb]) => `<a href="${href}"${(current === "mcp" && href === "mcp.html") || (current === "mcp-tutorial" && href === "mcp-tutorial.html") ? ' aria-current="page"' : ""}><strong>${esc(label)}</strong>${blurb ? `<span>${esc(blurb)}</span>` : ""}</a>`).join("")}</nav></div>${MENU_SCRIPT}</div>`;
const menu = (current) => features(current) + mcpMenu(current);
const page = fill(fs.readFileSync(path.join(here, "page.html"), "utf8")).replace("__FOOTER__", FOOTER).replace("__FEATURES_MENU__", menu(""));
const sharedCss = (page.match(/<style>[\s\S]*?<\/style>/) || [""])[0];
const demo = fill(fs.readFileSync(path.join(here, "demo-page.html"), "utf8")).replace("__SHARED_CSS__", sharedCss).replace("__FOOTER__", FOOTER).replace("__FEATURES_MENU__", menu(""));
// The MCP membership page (mcp-page.html), served at /mcp.
const mcp = fill(fs.readFileSync(path.join(here, "mcp-page.html"), "utf8")).replace("__SHARED_CSS__", sharedCss).replace("__FOOTER__", FOOTER).replace("__FEATURES_MENU__", menu("mcp"));
// The MCP tutorial (mcp-tutorial-page.html), served at /mcp-tutorial (the owner, 2026-12-12: the How to moved off the MCP page).
const mcpTutorial = fill(fs.readFileSync(path.join(here, "mcp-tutorial-page.html"), "utf8")).replace("__SHARED_CSS__", sharedCss).replace("__FOOTER__", FOOTER).replace("__FEATURES_MENU__", menu("mcp-tutorial"));
// The text pages: each file in legal/ is the content of one page built through doc-page.html.
const docTemplate = fill(fs.readFileSync(path.join(here, "doc-page.html"), "utf8")).replace("__SHARED_CSS__", sharedCss).replace("__FOOTER__", FOOTER).replace("__FEATURES_MENU__", menu(""));
const docs = fs.readdirSync(path.join(here, "legal")).filter((f) => f.endsWith(".html")).map((f) => {
  const content = fs.readFileSync(path.join(here, "legal", f), "utf8").trim();
  const title = (content.match(/<h1>([^<]+)<\/h1>/) || [, f])[1];
  return { name: f, title, html: docTemplate.replace("__TITLE__", title + " | Opus Juris").replace("__CONTENT__", content).replace(/__ENTITY__/g, ENTITY).replace(/__ADDRESS__/g, ADDRESS.join("<br>")) };
});
// The feature pages: the headline, one tight screenshot faded at its edges, the notes, then the other features.
const featureTemplate = fill(fs.readFileSync(path.join(here, "feature-page.html"), "utf8")).replace("__SHARED_CSS__", sharedCss).replace("__FOOTER__", FOOTER);
const img = (i, cls) => `<img class="pic${cls ? " " + cls : ""}" src="img/${i.src || i.img}" alt="${esc(i.alt)}" width="${i.w}" height="${i.h}" loading="lazy">`;
const featurePages = FEATURES.map((f) => {
  const others = FEATURES.filter((o) => o.slug !== f.slug).map((o) => `<a href="${o.slug}.html"><strong>${esc(o.menu)}</strong><span>${esc(o.blurb)}</span></a>`).join("");
  // The screenshots: the first above the notes, the rest after them. A full shot is a framed window, the others fade into the page.
  // soft: a very light blur in the page (the picture itself stays sharp); label: a short line under the picture
  const shot = (i, n) => `      <div class="shot${i.full ? " full" : ""}${i.bare ? " bare" : ""}${i.soft ? " soft" : ""}" style="max-width:${i.display || i.w}px">${n ? img(i) : img(i).replace(' loading="lazy"', "")}${i.label ? `<p class="shot-label">${esc(i.label)}</p>` : ""}</div>`;
  const shots = f.shots || [];
  const notes = f.notes ? `      <div class="band-notes">\n${f.notes.map((n) => `        <div${n[2] ? ' class="key"' : ""}><strong>${esc(n[0])}</strong> ${esc(n[1])}</div>`).join("\n")}\n      </div>` : "";
  const cards = f.cards ? `      <div class="cards">${f.cards.map((c) => `<div><strong>${esc(c[0])}</strong><span>${esc(c[1])}</span></div>`).join("")}</div>` : "";
  // side: the first screenshot on the left, the notes beside it on the right.
  // pair: two pictures side by side above the notes, each column sized to its picture so both stand the same height.
  const pairHtml = (p) => `      <div class="shot-row" style="grid-template-columns:${p.map((i) => (i.w / i.h).toFixed(3) + "fr").join(" ")};max-width:${f.pairMax || 1200}px;margin-top:0">
${p.map((i, k) => shot(i, k)).join("\n")}
      </div>`;
  const top = f.pair ? [pairHtml(f.pair), notes].join("\n") : f.side && shots[0] ? `      <div class="side">
${shot(shots[0], 0)}
${notes}
      </div>` : [shots[0] ? shot(shots[0], 0) : "", notes].filter(Boolean).join("\n");
  // Shots marked row sit side by side, three across.
  const rest = shots.slice(1), plain = rest.filter((i) => !i.row), row = rest.filter((i) => i.row);
  const rowHtml = row.length ? `      <div class="shot-row" style="--n:${row.length}">\n${row.map((i) => shot(i, 1)).join("\n")}\n      </div>` : "";
  // sections: a heading, a line of text and their own screenshots side by side, after the main pictures.
  // links: a line of links to other feature pages, under a section's text or its notes.
  const links = (s) => (s.links ? `        <p class="feat-links">${s.links.map((l) => `<a href="${l[1]}.html">${esc(l[0])}</a>`).join("")}</p>\n` : "");
  const sideSec = (s) => `      <section class="feat-sec">
        <h2>${esc(s.title)}</h2>
        <p>${esc(s.text)}</p>
        <div class="side rev${s.picLeft ? " pic-left" : ""}">
      <div class="band-notes${s.ink ? " ink" : ""}">
${s.notes.map((n) => `        <div><strong>${esc(n[0])}</strong> ${esc(n[1])}</div>`).join("\n")}
${links(s)}      </div>
${shot(s.shots[0], 1)}
        </div>
      </section>`;
  const secs = (f.sections || []).map((s) => s.side ? sideSec(s) : `      <section class="feat-sec">
        <h2>${esc(s.title)}</h2>
        <p>${esc(s.text)}</p>
${links(s)}${(s.shots || []).length ? `        <div class="shot-row" style="--n:${s.shots.length};max-width:${s.max || 1200}px">
${s.shots.map((i) => shot(i, 1)).join("\n")}
        </div>
` : ""}      </section>`);
  const body = [top, cards, ...plain.map((i) => shot(i, 1)), rowHtml, ...secs].filter(Boolean).join("\n");
  const content = `  <div class="wrap">
    <div class="hero">
      <p class="eyebrow">${esc(f.eyebrow)}</p>
      <h1>${esc(f.title)}</h1>
      <p>${esc(f.lead)}</p>
      <a class="btn" href="demo.html">Request a demo</a>
    </div>
  </div>
  <div class="wrap">
    <div class="band">
${body}
    </div>
  </div>
  <div class="wrap">
    <section class="more" aria-labelledby="more-title">
      <h2 id="more-title">More from Opus Juris</h2>
      <div class="more-grid">${others}</div>
    </section>
  </div>`;
  return { name: f.slug + ".html", slug: f.slug, description: f.description, html: featureTemplate.replace("__TITLE__", esc(f.menu) + " | Opus Juris").replace("__FEATURES_MENU__", menu(f.slug)).replace("__CONTENT__", content) };
});
fs.mkdirSync(path.join(here, "dist", "img"), { recursive: true });
for (const f of fs.readdirSync(path.join(here, "img"))) fs.copyFileSync(path.join(here, "img", f), path.join(here, "dist", "img", f));
// The embedded form (what the artifact wraps itself).
fs.writeFileSync(path.join(here, "dist", "page.embedded.html"), page);
// Hosted pages link to clean addresses: GitHub Pages serves demo.html at /demo,
// so the links say /demo, and the home page is /. The sources keep the file
// names so the embedded preview copy, which has no server, still works.
const CLEAN = { "index.html": "/", "demo.html": "/demo", "mcp.html": "/mcp", "mcp-tutorial.html": "/mcp-tutorial", "privacy.html": "/privacy", "terms.html": "/terms", "security.html": "/security", "accessibility.html": "/accessibility" };
for (const f of FEATURES) CLEAN[f.slug + ".html"] = "/" + f.slug;
const cleanLinks = (html) => html.replace(/href="([a-z-]+\.html)(#[a-z-]+)?"/g, (m, f, h) => (CLEAN[f] ? 'href="' + CLEAN[f] + (h || "") + '"' : m));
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
</body>
</html>
`;
};
const indexDoc = wrap(page, "AI powered court drafting software. Lawyer controlled, AI assisted: save hours on drafting and discovery, with court filings drafted from court-ready templates and every citation checked against a full law library.");
const demoDoc = wrap(demo, "Request a demo of Opus Juris: a walkthrough of the app on a real motion.");
fs.writeFileSync(path.join(here, "dist", "index.html"), indexDoc);
// GitHub Pages: the custom domain, and no Jekyll pass over the output.
fs.writeFileSync(path.join(here, "dist", "CNAME"), "opusjuris.com\n");
fs.writeFileSync(path.join(here, "dist", ".nojekyll"), "");
fs.writeFileSync(path.join(here, "dist", "demo.html"), demoDoc);
fs.writeFileSync(path.join(here, "dist", "mcp.html"), wrap(mcp, "Opus Juris MCP: legal research with checked citations, citation and quotation validation, and the law library, inside Claude and ChatGPT. $95 a month after a 7-day free trial."));
fs.writeFileSync(path.join(here, "dist", "mcp-tutorial.html"), wrap(mcpTutorial, "How to use Opus Juris MCP in Claude and ChatGPT: research with checked citations, citation validation, reading authorities, and putting an authority in the chat."));
for (const doc of docs) fs.writeFileSync(path.join(here, "dist", doc.name), wrap(doc.html, doc.title + " for opusjuris.com, the website of " + ENTITY + "."));
for (const p of featurePages) fs.writeFileSync(path.join(here, "dist", p.name), wrap(p.html, p.description));
console.log("built " + featurePages.map((p) => "dist/" + p.name).join(", "));
console.log("built " + docs.map((d) => "dist/" + d.name).join(", "));
console.log("built dist/index.html (" + Math.round(indexDoc.length / 1024) + " KB), dist/demo.html (" + Math.round(demoDoc.length / 1024) + " KB) and dist/page.embedded.html");
