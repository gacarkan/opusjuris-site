# opusjuris.com

The marketing site for Opus Juris. One static page, no framework, no build
step beyond `node build.js`, which embeds the mark and writes `dist/`.

- `page.html` is the home page: the styles every page shares at the top, then the content.
- `assets/mark-128.png` is the mark (from the application's icon).
- `build.js` writes `dist/index.html` (the file a host serves) and
  `dist/page.embedded.html` (the preview artifact form).

## Text pages

- legal/privacy.html, legal/terms.html, legal/security.html and legal/accessibility.html are the contents of the Privacy Policy, Terms of Use, Security and Accessibility pages; build.js wraps each in doc-page.html (same header and footer) and writes dist/privacy.html, dist/terms.html, dist/security.html.
- The footer on every page (entity, year, address, the four links, email and phone) is the FOOTER string in build.js. The entity name (ENTITY) and the business address (ADDRESS) are settings at the top of build.js; the entity name is a placeholder until the company is formed.

## Hosting

GitHub Pages, from the repository gacarkan/opusjuris-site, with the domain at GoDaddy:

- .github/workflows/pages.yml builds the site (node build.js) and publishes dist/ on every push to main. dist/ and unused/ are not committed.
- build.js writes dist/CNAME (opusjuris.com) and dist/.nojekyll, and rewrites page links to clean addresses (/demo, /privacy; the home page is /) because GitHub Pages serves demo.html at /demo. The sources keep the file names.
- DNS at GoDaddy: four A records for @ to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153, and a CNAME for www to gacarkan.github.io. The custom domain is set in the repository's Pages settings; Enforce HTTPS goes on once GitHub has issued the certificate.
- The mailbox info@opusjuris.com must exist (a GoDaddy mailbox or forwarding) before the site goes live; the demo form opens the visitor's mail app to it, or posts to a form service when data-endpoint is set in demo-page.html.

Rules carried over from the application: no em or en dashes anywhere, no
vendor names in the copy (the citation database, the library), nothing
invented as a statistic.


## Design (2026-12-29)

- One idea to a screen: a very large headline, one sentence, one close-up of the product. Few words; details live on the feature pages.
- The product is shown in readable close-ups drawn in HTML (vignettes.js), placed in a page with `__V_NAME__`. They show what the app shows, on the made-up sample matter or public law. Do not shrink a whole app window until its words cannot be read, and put no real links inside a close-up (it may stand in a tile that is a link).
- The header (`__HEADER__`), the closing band (`__CLOSING__`) and the footer (`__FOOTER__`) come from build.js. On a phone the header's links fold behind one button.
- `suite-page.html` is the Full Suite page (/full-suite). Every feature page must have a tile on it; the build stops if one is missing.

## Demo request page

- Source: demo-page.html (shares the landing page stylesheet at build time). Built to dist/demo.html by node build.js. Every "Request a demo" link on the landing page points at demo.html.
- Today the form has no form service: on submit it opens the visitor's mail app with the request pre-filled to info@opusjuris.com (works on GitHub Pages with nothing to set up).
- To receive requests without the mail app: create a form endpoint (for example a Formspree form, free tier) and put its URL in the form's data-endpoint attribute in demo-page.html; the page then posts the fields as JSON and shows the thank-you state. Rebuild and publish.
- Fields: first name, last name, email, phone (optional), firm, firm size, where they file (optional).

## Product feature pages

- features.js lists the feature pages (slug, menu label, copy, screenshots). A section can carry links to other feature pages (links: [[label, slug]]). build.js renders each through feature-page.html to dist/<slug>.html, served at /<slug>, and needs a tile for it on the Full Suite page (suite-page.html) and a place in SUITE_GROUPS (build.js: the related pages offered at its end); the build stops if either is missing.
- Screenshots are img/s-*.jpg: tight crops faded at the edges (or a full window), so they give a feel without showing the workflow. They are taken from a made-up sample matter (Harbor Point Supply LLC v. Meridian Fabrication Corp.). Never a real client's case, and no firm names or addresses in the frame.

## MCP membership page

- Source: mcp-page.html (shares the landing page stylesheet at build time). Built to dist/mcp.html by node build.js and served at /mcp.
- It sells the MCP-only membership: research, validation, reading the library and drafting court papers inside Claude and ChatGPT, $95 a month after a 7-day free trial. Its buttons go to the accounts site (app.opusjuris.com/join/, /member/ and /agreement/), which must be live before this page is.
- Taken out on 2026-12-13 because it was not true yet (the owner): in the "Connect it to Claude or ChatGPT" section, the words "Opus Juris is listed in both Claude's and ChatGPT's directories;" before "you connect it once". Put them back once Opus Juris is listed in both directories.

## MCP setup guide

- Source: setup.js (the steps) through mcp-setup-page.html. Built to dist/mcp-setup.html, served at /mcp-setup. It is
  where the MCP page, the tutorial and the MCP menu send a member who asks how to add Opus Juris to Claude or ChatGPT.
- `LISTED` in build.js says whether Opus Juris is in each app's own directory today. While false, that app's guide
  leads with adding Opus Juris by its address, which works now. Set it to true the day a listing is approved: the
  guide then leads with the directory and keeps the address under it. The site does not say Opus Juris is listed
  before it is.
- Pictures: a step shows img/<its file name>.png or .jpg as soon as that file exists; nothing else to change.
  `node build.js --gaps` draws a marked box at each step whose picture is still to be taken, and every build prints
  how many are missing. `node build.js --listed=claude,chatgpt` shows the listed version before the day.
- Pictures of Claude and ChatGPT are real screenshots, cropped to the part that matters, with no name, email or other
  connector of the person who took them in view. The three sign-in pictures (setup-signin-1 to 3) are the real
  sign-in page (opusjuris-billing/connect) with a made-up email.

The Opus Juris MCP menu: build.js MCP_MENU, beside the Full Suite link on every page. It links to the
pages only: the MCP page (/mcp), the setup guide (/mcp-setup) and the tutorial (/mcp-tutorial). Page names only, no descriptions, and no links to parts
of a page. The free trial (the Join page) is the button at the right of the header on the two MCP pages.

## Opus in Word

- The add-in for Microsoft Word that stands on its own (Windows): no monthly fee, pay as you go with tokens, and one pool of
  tokens shared with the people the buyer chooses. The site calls it "Opus in Word" (the owner, 2026-12-30); its formal
  name, where one is needed (the installer, the sign-in page), is Opus Juris Word. It is not the Full Suite feature page
  Word Add-in (/word-add-in).
- Pages: word-page.html (dist/word.html, /word), word-setup.js through word-setup-page.html (dist/word-setup.html,
  /word-setup) and word-tutorial-page.html (dist/word-tutorial.html, /word-tutorial). The header menu is WORD_MENU in
  build.js, beside the MCP menu on every page; the home page has a tile for it.
- Sign-up and buying are not open yet, so no page has a Buy or Sign up button. The button and the line under it are three
  settings in build.js: WORD_CTA_HREF, WORD_CTA_LABEL and WORD_CTA_NOTE. The day sign-up opens, WORD_CTA_HREF becomes
  https://app.opusjuris.com/join/#word and the other two the words for it. Then also change step 1 of word-setup.js
  ("You receive the installer after you sign up") to say where the installer is.
- The prices and what is free are written out in word-page.html (the price card, the table, the questions) and in
  word-tutorial-page.html (under each step and in the summary). Change both when a price changes.
- The order of the overview is the owner's (2026-12-30). After the hero, four chapters: case validation with the quotation
  check (one chapter, validation first, the citation style as a supporting point), AI assisted drafting, the whole library
  of opinions, statutes and rules, and the analysis. Then the eight tools, the prices, the shared pool, setup, the
  questions. The weight is on what each feature does, said plainly; the pictures are secondary. Do not promise that an
  error cannot happen: validation says an authority is real, not that it supports the point.
- No screenshots of the Word pane (the owner, 2026-12-30). The pages use close-ups drawn in code, as the rest of the site
  does: vignettes.js WDESK, WCITES, WQUOTES, WASSIST, WOPINION and WRULE (and ANALYSIS, which the Full Suite also uses).
  Their styles beyond the shared ones are word-closeups.css, which build.js puts in the Word pages only (`__WORD_CSS__`),
  so a change to a Word close-up changes no other page. The document in them is made up (Sample Supply Co. v. Meridian
  Example LLC). The authorities are public and cited as they are, and where the words of one are shown they are its own
  words and nothing more: Ashcroft v. Iqbal, 556 U.S. 662, 678 (2009) and Fed. R. Civ. P. 8(a). Smith v. Jones, 999 F.3d
  1234, is made up on purpose (not found), and "Celotex Corp. v. Carter" is a wrong name on purpose (the name does not
  match the citation).
- What the Word pages say the library holds is what the MCP page says (mcp-page.html, "A complete library behind every
  answer."), in the same words: it is the same library. Change both together.
- The setup guide is steps in words. A step in word-setup.js takes a picture the way setup.js does (file, alt, need).
