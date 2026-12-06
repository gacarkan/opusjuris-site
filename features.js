// The product feature pages: one entry per page, in menu order. build.js
// renders each through feature-page.html to dist/<slug>.html (served at
// /<slug>) and lists them in the header's Product features menu.
//
// The screenshots are of a made-up sample matter (Harbor Point Supply LLC v.
// Meridian Fabrication Corp.); never a real client's case. Copy rules: no em
// or en dashes, no vendor names, no invented statistics.
module.exports = [
  {
    slug: "smart-drafting",
    menu: "Smart Drafting",
    blurb: "Cut drafting time while staying in control.",
    eyebrow: "Smart Drafting",
    title: "Cut drafting time while staying in control.",
    lead: "Pick the matter and the relief you are asking for. Opus Juris reads the case file, lays out a plan, and drafts every paper the motion needs in your firm's own templates. You approve the plan before a word is written.",
    description: "Smart Drafting in Opus Juris: a plan from the case file, then every paper of the motion drafted in the firm's own templates, with the attorney in control.",
    hero: { src: "f-draft-hero.jpg", w: 1920, h: 1080, alt: "Smart Drafting on a sample motion for summary judgment: the plan beside the chat, the memorandum's arguments and the papers being drafted" },
    notes: [
      ["A plan first.", "The papers to produce, the facts from the record, the arguments and the open questions, on one screen for your approval."],
      ["Every paper in one pass.", "Notice of motion, memorandum of law, affirmations, proposed order and certification of service, drafted together and kept consistent."],
    ],
    rows: [
      { t: "Facts straight from the record.", p: "Each fact is drawn from the documents in the case folder, with its source, and marked as supporting, critical or context. You see what helps the motion and what still needs an answer.", img: "f-draft-facts.jpg", w: 1280, h: 976, alt: "The Facts tab of a sample draft: facts grouped by topic and marked supporting, critical or context" },
      { t: "You stay in charge.", p: "Answer the open questions, change the plan, undo any step. The draft tells you what must be fixed before filing, and nothing leaves the office until you generate the final documents.", img: "f-draft-plan.jpg", w: 640, h: 1016, alt: "The drafting chat summarizing the papers and listing what must be fixed before filing", narrow: true },
    ],
  },
  {
    slug: "legal-research",
    menu: "Legal Research and Citation Validation",
    blurb: "Every citation checked against the law itself.",
    eyebrow: "Deep legal research",
    title: "Every citation checked against the law itself.",
    lead: "Search opinions, statutes and court rules from one library, ask questions about a decision, and validate every authority in a brief before it leaves the office.",
    description: "Legal research and citation validation in Opus Juris: opinions, statutes and court rules in one library, and every authority in a brief checked before filing.",
    hero: { src: "f-research-opinion.jpg", w: 1920, h: 1080, alt: "A Supreme Court opinion open in the reader, with the assistant answering a question and citing the pages" },
    notes: [
      ["Read the decision itself.", "The full opinion with its page numbers, and an assistant that answers questions about it with pinpoint pages."],
      ["Statutes and rules included.", "Federal and state codes and court rules, searchable and one click away from the brief that cites them."],
    ],
    rows: [
      { t: "Validation in one click.", p: "Every case, statute and rule in the document is checked: that it exists, that the citation is in the court's style, and that the authority supports the point it is cited for.", img: "f-research-validate.jpg", w: 1148, h: 830, alt: "Validation results for a sample memorandum of law: each case and statute marked valid, with its style checked" },
      { t: "Authorities at a glance.", p: "Each draft keeps the list of cases and statutes it relies on, with a check mark for those verified and a flag for anything still to read.", img: "f-research-auth.jpg", w: 640, h: 976, alt: "The Authorities tab of a sample draft: cases and statutes with check marks", narrow: true },
    ],
  },
  {
    slug: "legal-analysis",
    menu: "Legal Analysis",
    blurb: "Analyze issues and draft stronger arguments.",
    eyebrow: "Legal analysis",
    title: "Analyze issues and draft stronger arguments.",
    lead: "A second reader for every memorandum of law. Opus Juris reviews the whole brief for legal accuracy, the record behind each point, and the arguments the other side is likely to raise.",
    description: "Legal analysis in Opus Juris: a full review of the memorandum of law for legal accuracy, record support and the other side's likely arguments.",
    hero: { src: "f-analysis-memo.jpg", w: 1148, h: 830, alt: "The analysis of a sample memorandum of law: the bottom line, then legal accuracy point by point" },
    notes: [
      ["The bottom line first.", "A short verdict on where the motion stands and the issues that will decide it."],
      ["Specific and checkable.", "Each point names the passage it concerns and the authority behind it, so the fix is quick to make."],
    ],
    rows: [
      { t: "Arguments laid out point by point.", p: "Each point of the memorandum with its sub-arguments, the facts and authorities it rests on, and the conclusion it reaches, so the structure is clear before you polish the prose.", img: "f-analysis-args.jpg", w: 640, h: 976, alt: "The arguments of a sample memorandum of law, point by point", narrow: true },
      { t: "Weak spots flagged before filing.", p: "Gaps in the record, risky characterizations and unverified authorities are flagged for you to resolve, not discovered in the opposition papers.", img: "f-analysis-flags.jpg", w: 640, h: 976, alt: "Flags raised on a sample draft before filing", narrow: true },
    ],
  },
  {
    slug: "transcript-analyzer",
    menu: "Transcript Analyzer",
    blurb: "Extract testimony insights with speed and clarity.",
    eyebrow: "Transcript Analyzer",
    title: "Extract testimony insights with speed and clarity.",
    lead: "Load a deposition or hearing transcript and ask what the witness said. Answers come back with page and line cites, and one click turns the transcript to the testimony.",
    description: "Transcript Analyzer in Opus Juris: ask what a witness said and get answers with page and line cites into the deposition or hearing transcript.",
    hero: { src: "f-transcript.jpg", w: 1920, h: 1080, alt: "A sample deposition transcript beside an answer about the witness's testimony, with page and line cites" },
    notes: [
      ["Any transcript in the case.", "Load it from the case folder or from your computer, and ask in plain words."],
      ["Ready for the brief.", "Answers quote the testimony with the record cite attached, ready for an affirmation or a memorandum of law."],
    ],
    rows: [
      { t: "Cites you can check.", p: "Every answer cites page and line. Click a cite and the transcript turns to that page, so you read the testimony in context before you rely on it.", img: "f-transcript-jump.jpg", w: 1920, h: 1080, alt: "The transcript turned to the page of a cite clicked in the answer", wide: true },
    ],
  },
  {
    slug: "exhibit-creator",
    menu: "Exhibit Creator",
    blurb: "Compile files into a polished labeled PDF.",
    eyebrow: "Exhibit Creator",
    title: "Compile files into a polished labeled PDF.",
    lead: "Pick the documents, put them in order, and build one exhibit binder with tab pages, Bates numbers and a list of exhibits, ready to file or serve.",
    description: "Exhibit Creator in Opus Juris: compile the case documents into one labeled PDF with tab pages, Bates numbers and a list of exhibits.",
    hero: { src: "f-exhibit.jpg", w: 1920, h: 1080, alt: "The Exhibit Creator with eight exhibits of a sample matter, Bates numbering and cover sheets set" },
    notes: [
      ["Lettered or numbered.", "Exhibit A, B, C or 1, 2, 3, with a tab page for each exhibit and an optional list of exhibits up front."],
      ["Bates numbering your way.", "Choose the prefix, the starting number and the digits, stamped on every page."],
    ],
    rows: [
      { t: "See it before you build it.", p: "The preview shows each tab page and document in order. Drag to reorder, pick the pages to include, then build the binder and save it to the case folder.", img: "f-exhibit-preview.jpg", w: 1084, h: 811, alt: "The Exhibit Creator preview showing a tab page and the first document of an exhibit" },
    ],
  },
  {
    slug: "discovery",
    menu: "Discovery Exchange",
    blurb: "Serve discovery and answer it, from one place.",
    eyebrow: "Discovery exchange",
    title: "Serve discovery and answer it, from one place.",
    lead: "Draft interrogatories, notices to produce and requests for admission from the pleadings, and answer the other side's demands with objections and responses, all in the court's format.",
    description: "Discovery in Opus Juris: interrogatories, notices to produce and requests for admission drafted from the pleadings, and responses with objections in the court's format.",
    hero: { src: "f-discovery-requests.jpg", w: 1920, h: 1080, alt: "Interrogatories proposed for a sample matter, each with the reason for the request" },
    notes: [
      ["Requests aimed at the issues.", "Opus Juris reads the pleading and proposes requests aimed at the facts in dispute, each with the reason for asking."],
      ["Responses with the right objections.", "Pick the objections, write or draft the answer, and generate the formatted response."],
    ],
    rows: [
      { t: "Answer request by request.", p: "Each demand on its own page with the objections beside it. Move through the set, then review and generate the full response.", img: "f-discovery-response.jpg", w: 1920, h: 1080, alt: "A response to an interrogatory being written, with the compound objection selected", wide: true },
      { t: "Preview before you serve.", p: "The finished set in the court's format, ready to download, print or serve.", img: "f-discovery-preview.jpg", w: 1920, h: 1080, alt: "A preview of generated interrogatories for a sample matter", wide: true },
    ],
  },
];
