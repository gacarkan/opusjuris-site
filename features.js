// The product feature pages: one entry per page, in menu order. build.js
// renders each through feature-page.html to dist/<slug>.html (served at
// /<slug>) and lists them in the header's Product features menu.
//
// The screenshot on each page is one tight crop (the page fades it at the edges) so it gives a feel without showing the workflow. It is of a made-up sample matter (Harbor Point Supply LLC v.
// Meridian Fabrication Corp.); never a real client's case. Copy rules: no em
// or en dashes, no vendor names, no invented statistics.
module.exports = [
  {
    "slug": "smart-drafting",
    "menu": "Smart Drafting",
    "blurb": "Cut drafting time while staying in control.",
    "eyebrow": "Smart Drafting",
    "title": "Cut drafting time while staying in control.",
    "lead": "Pick the matter and the relief you are asking for. Opus Juris reads the case file, lays out a plan, and drafts every paper the motion needs in your firm's own templates. You approve the plan before a word is written.",
    "description": "Smart Drafting in Opus Juris: a plan from the case file, then every paper of the motion drafted in the firm's own templates, with the attorney in control.",
    "hero": {
      "src": "s-drafting.jpg",
      "w": 560,
      "h": 600,
      "alt": "A page of a memorandum of law drafted for a sample motion"
    },
    "notes": [
      [
        "A plan first.",
        "The papers to produce, the facts from the record, the arguments and the open questions, on one screen for your approval."
      ],
      [
        "Every paper in one pass.",
        "Notice of motion, memorandum of law, affirmations, proposed order and certification of service, drafted together and kept consistent."
      ],
      [
        "Facts straight from the record.",
        "Each fact is drawn from the documents in the case folder, with its source, and marked as supporting, critical or context. You see what helps the motion and what still needs an answer."
      ],
      [
        "You stay in charge.",
        "Answer the open questions, change the plan, undo any step. The draft tells you what must be fixed before filing, and nothing leaves the office until you generate the final documents."
      ]
    ]
  },
  {
    "slug": "legal-research",
    "menu": "Legal Research and Citation Validation",
    "blurb": "Every citation checked against the law itself.",
    "eyebrow": "Deep legal research",
    "title": "Every citation checked against the law itself.",
    "lead": "Search opinions, statutes and court rules from one library, ask questions about a decision, and validate every authority in a brief before it leaves the office.",
    "description": "Legal research and citation validation in Opus Juris: opinions, statutes and court rules in one library, and every authority in a brief checked before filing.",
    "hero": {
      "src": "s-research.jpg",
      "w": 1118,
      "h": 590,
      "alt": "Cases and statutes from a sample brief, each checked"
    },
    "notes": [
      [
        "Read the decision itself.",
        "The full opinion with its page numbers, and an assistant that answers questions about it with pinpoint pages."
      ],
      [
        "Statutes and rules included.",
        "Federal and state codes and court rules, searchable and one click away from the brief that cites them."
      ],
      [
        "Validation in one click.",
        "Every case, statute and rule in the document is checked: that it exists, that the citation is in the court's style, and that the authority supports the point it is cited for."
      ],
      [
        "Authorities at a glance.",
        "Each draft keeps the list of cases and statutes it relies on, with a check mark for those verified and a flag for anything still to read."
      ]
    ]
  },
  {
    "slug": "legal-analysis",
    "menu": "Legal Analysis",
    "blurb": "Analyze issues and draft stronger arguments.",
    "eyebrow": "Legal analysis",
    "title": "Analyze issues and draft stronger arguments.",
    "lead": "A second reader for every memorandum of law. Opus Juris reviews the whole brief for legal accuracy, the record behind each point, and the arguments the other side is likely to raise.",
    "description": "Legal analysis in Opus Juris: a full review of the memorandum of law for legal accuracy, record support and the other side's likely arguments.",
    "hero": {
      "src": "s-analysis.jpg",
      "w": 1090,
      "h": 540,
      "alt": "Part of the analysis of a sample memorandum of law"
    },
    "notes": [
      [
        "The bottom line first.",
        "A short verdict on where the motion stands and the issues that will decide it."
      ],
      [
        "Specific and checkable.",
        "Each point names the passage it concerns and the authority behind it, so the fix is quick to make."
      ],
      [
        "Arguments laid out point by point.",
        "Each point of the memorandum with its sub-arguments, the facts and authorities it rests on, and the conclusion it reaches, so the structure is clear before you polish the prose."
      ],
      [
        "Weak spots flagged before filing.",
        "Gaps in the record, risky characterizations and unverified authorities are flagged for you to resolve, not discovered in the opposition papers."
      ]
    ]
  },
  {
    "slug": "transcript-analyzer",
    "menu": "Transcript Analyzer",
    "blurb": "Extract testimony insights with speed and clarity.",
    "eyebrow": "Transcript Analyzer",
    "title": "Extract testimony insights with speed and clarity.",
    "lead": "Load a deposition or hearing transcript and ask what the witness said. Answers come back with page and line cites, and one click turns the transcript to the testimony.",
    "description": "Transcript Analyzer in Opus Juris: ask what a witness said and get answers with page and line cites into the deposition or hearing transcript.",
    "hero": {
      "src": "s-transcript.jpg",
      "w": 648,
      "h": 430,
      "alt": "An answer about a witness’s testimony with page and line cites"
    },
    "notes": [
      [
        "Any transcript in the case.",
        "Load it from the case folder or from your computer, and ask in plain words."
      ],
      [
        "Ready for the brief.",
        "Answers quote the testimony with the record cite attached, ready for an affirmation or a memorandum of law."
      ],
      [
        "Cites you can check.",
        "Every answer cites page and line. Click a cite and the transcript turns to that page, so you read the testimony in context before you rely on it."
      ]
    ]
  },
  {
    "slug": "exhibit-creator",
    "menu": "Exhibit Creator",
    "blurb": "Compile files into a polished labeled PDF.",
    "eyebrow": "Exhibit Creator",
    "title": "Compile files into a polished labeled PDF.",
    "lead": "Pick the documents, put them in order, and build one exhibit binder with tab pages, Bates numbers and a list of exhibits, ready to file or serve.",
    "description": "Exhibit Creator in Opus Juris: compile the case documents into one labeled PDF with tab pages, Bates numbers and a list of exhibits.",
    "hero": {
      "src": "s-exhibit.jpg",
      "w": 810,
      "h": 528,
      "alt": "Two exhibits of a sample matter, lettered and titled"
    },
    "notes": [
      [
        "Lettered or numbered.",
        "Exhibit A, B, C or 1, 2, 3, with a tab page for each exhibit and an optional list of exhibits up front."
      ],
      [
        "Bates numbering your way.",
        "Choose the prefix, the starting number and the digits, stamped on every page."
      ],
      [
        "See it before you build it.",
        "The preview shows each tab page and document in order. Drag to reorder, pick the pages to include, then build the binder and save it to the case folder."
      ]
    ]
  },
  {
    "slug": "discovery",
    "menu": "Discovery Exchange",
    "blurb": "Serve discovery and answer it, from one place.",
    "eyebrow": "Discovery exchange",
    "title": "Serve discovery and answer it, from one place.",
    "lead": "Draft interrogatories, notices to produce and requests for admission from the pleadings, and answer the other side's demands with objections and responses, all in the court's format.",
    "description": "Discovery in Opus Juris: interrogatories, notices to produce and requests for admission drafted from the pleadings, and responses with objections in the court's format.",
    "hero": {
      "src": "s-discovery.jpg",
      "w": 816,
      "h": 640,
      "alt": "A page of interrogatories drafted for a sample matter"
    },
    "notes": [
      [
        "Requests aimed at the issues.",
        "Opus Juris reads the pleading and proposes requests aimed at the facts in dispute, each with the reason for asking."
      ],
      [
        "Responses with the right objections.",
        "Pick the objections, write or draft the answer, and generate the formatted response."
      ],
      [
        "Answer request by request.",
        "Each demand on its own page with the objections beside it. Move through the set, then review and generate the full response."
      ],
      [
        "Preview before you serve.",
        "The finished set in the court's format, ready to download, print or serve."
      ]
    ]
  }
];
