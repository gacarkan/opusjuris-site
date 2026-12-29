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
  ["mcp-tutorial.html", "Tutorial"],
];
const mcpMenu = (current) => `<div class="menu"${current.startsWith("mcp") ? " data-here" : ""}><span class="menu-label">MCP</span><button type="button" class="menu-btn" aria-expanded="false" aria-controls="mcp-menu">MCP ${CHEVRON}</button><div class="menu-list" id="mcp-menu"><div class="menu-card">${MCP_MENU.map(([href, label]) => `<a href="${href}"${href === current + ".html" ? ' aria-current="page"' : ""}>${esc(label)}</a>`).join("")}</div></div></div>`;
// The header every page shares: the logo, the links, one button. On a phone the links fold behind the last button.
const NAV_SCRIPT = `<script>(function(){var h=document.currentScript.parentNode,b=h.querySelector(".nav-toggle");function set(o){h.classList.toggle("nav-open",o);b.setAttribute("aria-expanded",o?"true":"false");b.setAttribute("aria-label",o?"Close menu":"Open menu");}b.addEventListener("click",function(){set(!h.classList.contains("nav-open"));});document.addEventListener("click",function(e){if(!h.contains(e.target))set(false);});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&h.classList.contains("nav-open")){set(false);b.focus();}});})();</script>`;
const header = (current) => {
  const isMcp = current.startsWith("mcp");
  const signin = isMcp ? '<a class="signin" href="https://app.opusjuris.com/member/">Member sign in</a>' : '<a class="signin" href="https://app.opusjuris.com">Sign in</a>';
  const button = isMcp ? '<a class="btn" href="https://app.opusjuris.com/join/">Start free trial</a>' : '<a class="btn" href="demo.html">Request a demo</a>';
  return fill(`<header>
  <div class="nav">
    <a class="logo" href="index.html" aria-label="Opus Juris home">${LOGO_IMG}</a>
    <nav class="nav-links" id="nav-links" aria-label="Main">${features(current)}${mcpMenu(current)}${MENU_SCRIPT}${signin}</nav>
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
// The MCP tutorial (mcp-tutorial-page.html), served at /mcp-tutorial (the owner, 2026-12-12: the How to moved off the MCP page).
const mcpTutorial = assemble("mcp-tutorial-page.html", "mcp-tutorial").replace("__SHARED_CSS__", () => sharedCss);
// The text pages: each file in legal/ is the content of one page built through doc-page.html.
const docTemplate = assemble("doc-page.html", "").replace("__SHARED_CSS__", () => sharedCss);
const docs = fs.readdirSync(path.join(here, "legal")).filter((f) => f.endsWith(".html")).map((f) => {
  const content = fs.readFileSync(path.join(here, "legal", f), "utf8").trim();
  const title = (content.match(/<h1>([^<]+)<\/h1>/) || [, f])[1];
  return { name: f, title, html: docTemplate.replace("__TITLE__", title + " | Opus Juris").replace("__CONTENT__", content).replace(/__ENTITY__/g, ENTITY).replace(/__ADDRESS__/g, ADDRESS.join("<br>")) };
});
// The feature pages: the headline, one tight screenshot faded at its edges, the notes, then the other features.
const featureTemplate = (current) => assemble("feature-page.html", current).replace("__SHARED_CSS__", () => sharedCss);
const img = (i, cls) => `<img class="pic${cls ? " " + cls : ""}" src="img/${i.src || i.img}" alt="${esc(i.alt)}" width="${i.w}" height="${i.h}" loading="lazy">`;
const featurePages = FEATURES.map((f) => {
  // At the end, only the other pages of the same group; the Full Suite page has the rest.
  const [groupName, groupSlugs] = SUITE_GROUPS.find((g) => g[1].includes(f.slug));
  const others = groupSlugs.filter((s) => s !== f.slug).map((s) => FEATURES.find((o) => o.slug === s)).map((o) => `<a href="${o.slug}.html"><strong>${esc(o.menu)}</strong><span>${esc(o.blurb)}</span></a>`).join("");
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
      <div class="more-head"><h2 id="more-title">More in ${esc(groupName.toLowerCase())}</h2><a class="go-on" href="full-suite.html">See the Full Suite</a></div>
      <div class="more-grid">${others}</div>
    </section>
  </div>`;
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
const CLEAN = { "index.html": "/", "demo.html": "/demo", "full-suite.html": "/full-suite", "mcp.html": "/mcp", "mcp-tutorial.html": "/mcp-tutorial", "privacy.html": "/privacy", "terms.html": "/terms", "security.html": "/security", "accessibility.html": "/accessibility" };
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
fs.writeFileSync(path.join(here, "dist", "full-suite.html"), wrap(suitePage, "The Opus Juris Full Suite: court drafting, legal research and citation validation, discovery and trial preparation, built around the case file."));
for (const p of featurePages) fs.writeFileSync(path.join(here, "dist", p.name), wrap(p.html, p.description));
console.log("built " + featurePages.map((p) => "dist/" + p.name).join(", "));
console.log("built " + docs.map((d) => "dist/" + d.name).join(", "));
console.log("built dist/index.html (" + Math.round(indexDoc.length / 1024) + " KB), dist/demo.html (" + Math.round(demoDoc.length / 1024) + " KB) and dist/page.embedded.html");
