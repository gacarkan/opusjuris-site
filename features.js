// The product feature pages: one entry per page. build.js renders each through
// feature-page.html to dist/<slug>.html (served at /<slug>) and each has a
// tile on the Full Suite page (suite-page.html) and a group (SUITE_GROUPS in build.js).
//
// A page, top to bottom: title and lead (one sentence); stage, the large
// picture (the name of a close-up in vignettes.js, or an image); points, the
// three things to remember; window, the app itself, whole; sections, a
// headline, one sentence, pictures, and at most three notes; details, all the
// rest, as a quiet list at the end. more has cards instead.
//
// Pictures show a made-up sample matter (Harbor Point Supply LLC v. Meridian
// Fabrication Corp.); never a real client's case. The copy says what each tool
// solves, not how it works. Copy rules: no em or en dashes, no vendor names,
// no invented statistics.
module.exports = [
  {
    "slug": "data-privacy",
    "menu": "Data Privacy",
    "blurb": "Client data kept private and secure, never used to train AI.",
    "title": "No training. No outside access. Your data stays yours.",
    "lead": "Your client files stay in your firm’s own secure storage, and only the people you allow can see them.",
    "description": "Data privacy in Opus Juris: client data is never used to train AI models, stays in the firm's own storage, is reached only by the users the firm allows, and travels over encrypted connections.",
    "points": [
      [
        "Never used to train AI.",
        "When a draft or a document goes to an AI model, it is used to produce your result and for nothing else."
      ],
      [
        "Your firm’s own storage.",
        "Each firm’s documents live in storage set up for that firm alone. No other firm’s users can reach them, and no one at Opus Juris works inside your documents."
      ],
      [
        "Only the people you allow.",
        "Users join by invitation from the firm’s administrator, who decides each user’s role and which matters each user can open. Actions in the app are logged for the firm."
      ]
    ],
    "sections": [
      {
        "title": "Read it in full.",
        "text": "How client files are kept, and what the website collects.",
        "links": [
          [
            "Security",
            "security"
          ],
          [
            "Privacy policy",
            "privacy"
          ]
        ]
      }
    ],
    "details": [
      [
        "No keys on the laptop.",
        "The desktop app carries no keys to the services behind it. Every request goes through servers set up for your firm, which check who is asking before anything is read or written, so a stolen laptop does not open your files."
      ],
      [
        "Encrypted connections.",
        "Everything between the app and the services behind it travels encrypted, and the app trusts only the certificates it expects."
      ],
      [
        "Yours when you leave.",
        "Your data belongs to your firm. If you stop using Opus Juris, your documents remain in your firm’s storage, and the account data held for your firm is removed on request."
      ]
    ]
  },
  {
    "slug": "ai-assisted-drafting",
    "menu": "AI Assisted Drafting",
    "blurb": "The boilerplate filled in from the case itself.",
    "title": "The boilerplate, filled in from the case itself.",
    "lead": "Opus Juris reads the case documents and fills in the court, the parties and the dates, so you start with the substance.",
    "description": "AI Assisted Drafting in Opus Juris: the AI learns the case from its documents and fills in the court name, index or docket number, parties and dates in every paper, and keeps learning as you draft.",
    "stage": "CAPTION",
    "points": [
      [
        "Learns the case from its documents.",
        "Pleadings, orders and correspondence teach the AI who the parties are, which court hears the matter and where the case stands."
      ],
      [
        "Every value shown with its source.",
        "Each filled field says where it came from, the case file, a lookup or the assistant, so you can check it at a glance and change anything."
      ],
      [
        "Template driven, in your format.",
        "Court-ready templates are provided, and the firm can customize every one of them: captions, layout, signature blocks and wording, so every paper looks the way the firm wants."
      ]
    ],
    "sections": [
      {
        "title": "The caption, the signatures, the certificate of service.",
        "text": "State or federal, every part of a filing that is not the argument is filled in from the case.",
        "pics": [
          {
            "src": "s-ai-vars.jpg",
            "w": 625,
            "h": 705,
            "alt": "Details of a sample motion filled in from the case: index number, client, court address, return date and the relief requested, each with its source"
          },
          {
            "src": "s-signature.jpg",
            "w": 650,
            "h": 480,
            "alt": "A word count certification with the signature block of the signing attorney, from a sample memorandum of law"
          }
        ]
      },
      {
        "title": "Styling errors, corrected.",
        "text": "Pick Bluebook, New York or New Jersey style, and the whole paper follows. One click puts the corrected form in.",
        "pics": [
          {
            "src": "s-style-flag.png",
            "w": 1520,
            "h": 880,
            "alt": "Citations of a sample brief checked for style: a statute written CPLR 306-B is flagged, and its tooltip shows the change to C.P.L.R. § 306-B in Bluebook style"
          }
        ]
      },
      {
        "title": "Draft or dictate by voice.",
        "text": "Say what you need, the way you would dictate to an assistant. Review the words, and send.",
        "pics": [
          {
            "src": "s-dictation.png",
            "w": 636,
            "h": 76,
            "bare": true,
            "alt": "The chat box while dictating: the recording wave, a stop button and a send button"
          }
        ]
      },
      {
        "title": "Your drafts, inside Claude and ChatGPT.",
        "text": "With the firm's connector, attorneys open their drafts, exhibit sets and case files right in the chat, with the same access the firm gives them in the app.",
        "pics": [
          {
            "src": "s-connector-claude.jpg",
            "w": 840,
            "h": 634,
            "label": "In Claude",
            "alt": "The Smart Draft panel in a Claude chat, with the papers of a sample motion for summary judgment"
          },
          {
            "src": "s-connector-chatgpt.jpg",
            "w": 840,
            "h": 634,
            "label": "In ChatGPT",
            "alt": "The exhibit sets panel in a ChatGPT chat, with the exhibits of a sample case"
          }
        ]
      }
    ],
    "details": [
      [
        "Boilerplate filled in for you.",
        "Court name, index or docket number, parties, judge, court address and key dates go into every paper without retyping."
      ],
      [
        "Keeps learning as you draft.",
        "As the papers take shape, what you write and what you add to the file teaches it more, so each new document starts further along."
      ],
      [
        "Flexible where it helps.",
        "Generative AI does the writing where judgment and language matter, inside the structure your templates set."
      ],
      [
        "Control over the drafting.",
        "This is not another chat box that hands back a block of text. You decide what goes where, review every value and every section, and nothing is final until you say so."
      ]
    ]
  },
  {
    "slug": "smart-drafting",
    "menu": "Smart Drafting",
    "blurb": "Cut drafting time while staying in control.",
    "title": "Cut drafting time while staying in control.",
    "lead": "A complete first draft to review, so your time goes to judgment instead of assembly.",
    "description": "Smart Drafting in Opus Juris: a plan from the case file, then every paper of the motion drafted in the firm's own templates, with the attorney in control.",
    "stage": "FACTS",
    "points": [
      [
        "Start from a draft, not a blank page.",
        "Every paper the motion needs, ready for your review."
      ],
      [
        "Facts you can trust.",
        "Every fact traces back to a document in the case file, so nothing in the papers is unsupported."
      ],
      [
        "Your call at every step.",
        "Nothing leaves the office until you are satisfied with it."
      ]
    ],
    "window": {
      "src": "s-smart-draft.jpg",
      "w": 1897,
      "h": 1022,
      "alt": "Smart Drafting on a sample matter: the chat, the legal review of the memorandum point by point, and the paper beside it"
    },
    "sections": [
      {
        "title": "The facts and the arguments, laid out.",
        "text": "Every fact is grouped and marked supporting, critical or context, and every point of the memorandum carries the reasons behind it.",
        "pics": [
          {
            "src": "s-sd-facts2.jpg",
            "w": 616,
            "h": 810,
            "alt": "Facts of a sample case, grouped by topic and marked supporting, critical or context"
          },
          {
            "src": "s-sd-args2.jpg",
            "w": 616,
            "h": 810,
            "alt": "The arguments of a sample memorandum of law, point by point"
          }
        ]
      },
      {
        "title": "From first draft to Precision Drafting.",
        "text": "Confirm the first draft, then keep writing right on the page, with every citation checked before the papers are filed.",
        "links": [
          [
            "Precision Drafting",
            "precision-drafting"
          ]
        ]
      }
    ],
    "details": [
      [
        "Consistent across the set.",
        "The notice, the memorandum, the affirmations and the order tell the same story."
      ],
      [
        "Grounded in your file.",
        "Drafts come from the record of the case, not from guesswork."
      ],
      [
        "Arguments that hold together.",
        "Each point of the memorandum lines up with the facts and authorities behind it."
      ],
      [
        "Fewer surprises at filing.",
        "Gaps and loose ends surface while there is still time to fix them, not after the papers are served."
      ],
      [
        "In your firm's own format.",
        "Papers come out in your templates, with your captions and signature blocks, ready to file."
      ]
    ]
  },
  {
    "slug": "precision-drafting",
    "menu": "Precision Drafting",
    "blurb": "AI-assisted drafting, section by section.",
    "title": "AI-assisted drafting, section by section.",
    "lead": "A smart word processor for court papers, with AI assistance at your side and every citation checked before you file.",
    "description": "Precision Drafting in Opus Juris: AI-assisted drafting section by section in the firm’s court-ready templates, with every citation checked as you write.",
    "stage": "EDIT",
    "points": [
      [
        "A smart word processor.",
        "Type, edit and format directly on the page, the way you already work in a word processor, with the paper laid out as it will be filed."
      ],
      [
        "AI assisted, attorney led.",
        "Suggestions and rewrites when you ask for them; the words that go out are yours."
      ],
      [
        "Citations checked as you write.",
        "Every case and statute verified against the law itself before the papers leave the office."
      ]
    ],
    "window": {
      "src": "s-precision-argument.jpg",
      "w": 1902,
      "h": 1017,
      "alt": "Precision Drafting on a sample matter: the argument of the memorandum on the page, the toolbar, and every citation of the whole memo validated beside it"
    },
    "sections": [
      {
        "title": "Write right on the page.",
        "text": "Select a passage, say what should change, and AI rewrites only that text for you to keep or discard.",
        "pics": [
          {
            "src": "s-pd-type.jpg",
            "w": 850,
            "h": 590,
            "alt": "Typing into the argument of a sample memorandum of law, right on the page"
          },
          {
            "src": "s-pd-select.jpg",
            "w": 850,
            "h": 605,
            "alt": "A sentence selected in a sample memorandum, with the box to ask AI to change it"
          }
        ]
      },
      {
        "title": "Analysis beside the paper.",
        "text": "See how the memorandum holds up while there is still time to change it.",
        "pics": [
          {
            "src": "s-precision-analysis.jpg",
            "w": 800,
            "h": 816,
            "alt": "The analysis of a sample memorandum of law: the bottom line, then legal accuracy point by point"
          }
        ],
        "notes": [
          [
            "The bottom line first.",
            "A short verdict on the memorandum and the issues that will decide the motion."
          ],
          [
            "Nothing taken on trust.",
            "Anything the review could not confirm is marked VERIFY, to be checked before you rely on it."
          ],
          [
            "Ask, revise, re-run.",
            "Chat with the analysis about any point and re-analyze after you revise. It tells you when the text has changed since it ran."
          ]
        ],
        "links": [
          [
            "Legal Analysis",
            "legal-analysis"
          ]
        ]
      },
      {
        "title": "Tables built for you, always up to date.",
        "text": "Change the paper, and the table of contents and the table of authorities follow.",
        "pics": [
          {
            "src": "s-pd-toc.jpg",
            "w": 670,
            "h": 420,
            "alt": "A table of contents generated for a sample memorandum of law"
          },
          {
            "src": "s-pd-toa.jpg",
            "w": 670,
            "h": 475,
            "alt": "A table of authorities generated for a sample memorandum of law, with cases and statutes and their pages"
          }
        ]
      }
    ],
    "details": [
      [
        "One section at a time.",
        "Work on the part that matters now without losing sight of the whole paper."
      ],
      [
        "Court-ready from the start.",
        "The firm’s templates carry the caption, the format and the signature block, so the document is ready to file when the writing is done."
      ],
      [
        "Styles in a click.",
        "Headings, emphasis and paragraph styles change across the paper with the toolbar, in your firm’s format."
      ],
      [
        "Table of authorities, built for you.",
        "Every case, statute and rule the paper cites is gathered into the table of authorities with its pages, and it updates as the paper changes."
      ],
      [
        "Short-form citations handled.",
        "After the first full cite, later references to the same authority can use the short form, including Id., the way the courts expect."
      ],
      [
        "Legal accuracy checked.",
        "Each rule and case is compared with what the paper says it holds, and anything stated too strongly is called out."
      ]
    ]
  },
  {
    "slug": "legal-research",
    "menu": "Legal Research and Citation Validation",
    "blurb": "Every citation checked against the law itself.",
    "title": "Every citation checked against the law itself.",
    "lead": "Published opinions from all 50 states, the District of Columbia and the federal courts, with statutes and court rules, in one library.",
    "description": "Legal research and citation validation in Opus Juris: opinions, statutes and court rules in one library, and every authority in a brief checked before filing.",
    "stage": "CHECK",
    "points": [
      [
        "Validation in one click.",
        "Every case, statute and rule in the document is checked: that it exists, that the citation is in the court's style, and that the authority supports the point it is cited for."
      ],
      [
        "Negative treatment identified.",
        "See which later decisions followed, distinguished, questioned, criticized or overruled a case, so bad law never slips into a brief."
      ],
      [
        "Read the decision itself.",
        "The full opinion with its page numbers, and an assistant that answers questions about it with pinpoint pages."
      ]
    ],
    "window": {
      "src": "s-research-pdf2.jpg",
      "w": 1920,
      "h": 1080,
      "alt": "A decision as a PDF, two pages across, with the assistant and the list of citing decisions open beside it"
    },
    "sections": [
      {
        "title": "Know if it is still good law.",
        "text": "Each citing decision is read to see how it treated the opinion.",
        "pics": [
          {
            "src": "s-citing-decisions2.png",
            "w": 371,
            "h": 673,
            "alt": "The Citing Decisions panel for an opinion: the treatment bar with caution, positive, analysis and cited counts, and a positive decision with the reason for its treatment opened"
          }
        ],
        "notes": [
          [
            "Negative treatment, flagged.",
            "When a later decision overruled, reversed, questioned, criticized or limited the opinion, it is marked Caution and the system warns you, before the case goes into a brief."
          ],
          [
            "Positive treatment, explained.",
            "Decisions that followed or relied on the opinion are marked Positive, and Why tells you in plain words what the later court took from it and how."
          ],
          [
            "The whole picture in one bar.",
            "A bar at the top counts the citing decisions by treatment: caution, positive, analysis and cited only, so you see at a glance whether the case is still good law."
          ]
        ]
      },
      {
        "title": "Ask a legal research question.",
        "text": "Ask in plain words. Get the standard, the leading cases and the rules, each linked to the opinion itself.",
        "pics": [
          {
            "src": "s-research-chat.jpg",
            "w": 716,
            "h": 733,
            "alt": "Research chat answering a question about a New York estate administrator: surcharge, a restraining order and removal, with the statutes and the cases cited and linked"
          }
        ]
      },
      {
        "title": "Statutes and court rules, a click away.",
        "text": "Open a case, and read the statute or court rule it relies on in the same viewer.",
        "pics": [
          {
            "src": "s-rule-viewer.jpg",
            "w": 1212,
            "h": 877,
            "alt": "The Court Rule viewer: the rules in their outline on the left and a rule open on the right, with its citation ready to copy"
          }
        ]
      },
      {
        "title": "Research inside your drafts.",
        "text": "Citations are checked as the papers are written, and any decision opens at its cited page without leaving the paper.",
        "links": [
          [
            "Smart Drafting",
            "smart-drafting"
          ],
          [
            "Precision Drafting",
            "precision-drafting"
          ]
        ]
      }
    ],
    "details": [
      [
        "All of U.S. case law, built in.",
        "The complete body of published opinions from all 50 states, the District of Columbia and every level of the federal courts, searchable in full and ready to cite."
      ],
      [
        "Statutes and rules included.",
        "Federal and state codes and court rules, searchable and one click away from the brief that cites them."
      ],
      [
        "Authorities at a glance.",
        "Each draft keeps the list of cases and statutes it relies on, with a check mark for those verified and a flag for anything still to read."
      ],
      [
        "Every citing decision in one list.",
        "Each entry shows its court, year, whether it was published and how often it has been cited itself. Filter by name, sort by date, and open any decision in full."
      ],
      [
        "Ask in natural language.",
        "Describe the point you need the way you would say it, and find the cases that decide it, with no search syntax to learn."
      ],
      [
        "From the case to the rule.",
        "Open a decision and go straight to the statute or Court Rule it cites, then back to the case."
      ],
      [
        "Every rule in its place.",
        "Codes and Court Rules follow their own outline, part by part, so each section is read with the ones around it."
      ],
      [
        "Federal and state.",
        "Narrow by type, federal or state, and court or circuit."
      ],
      [
        "Cite it as you read.",
        "Copy citation puts the section in citation form, ready for the brief, and statutes cited inside a rule are links too."
      ]
    ]
  },
  {
    "slug": "legal-analysis",
    "menu": "Legal Analysis",
    "blurb": "Analyze issues and draft stronger arguments.",
    "title": "Analyze issues and draft stronger arguments.",
    "lead": "A second reader for every memorandum of law, looking for what the other side will find.",
    "description": "Legal analysis in Opus Juris: a full review of the memorandum of law for legal accuracy, record support and the other side's likely arguments.",
    "stage": "ANALYSIS",
    "points": [
      [
        "The bottom line first.",
        "A short verdict on where the motion stands and the issues that will decide it."
      ],
      [
        "Weak spots flagged before filing.",
        "Gaps in the record, risky characterizations and unverified authorities are flagged for you to resolve, not discovered in the opposition papers."
      ],
      [
        "Apply suggestions in one click.",
        "Click Apply and the paper is changed in place; undo puts it back. Skip any suggestion you do not want."
      ]
    ],
    "sections": [
      {
        "title": "Not just findings. Fixes.",
        "text": "Every weak passage comes with a proposed rewrite, marked up against your text.",
        "pics": [
          {
            "src": "s-analysis-apply.jpg",
            "w": 660,
            "h": 645,
            "alt": "Suggestions from a review of a sample memorandum, each change marked up with an Apply button"
          }
        ]
      },
      {
        "title": "Every argument, laid out point by point.",
        "text": "See whether the whole memorandum holds together before you polish a sentence.",
        "pics": [
          {
            "src": "s-analysis-args.jpg",
            "w": 616,
            "h": 930,
            "alt": "The arguments of a sample memorandum of law, point by point, with sub-arguments and the conclusion"
          }
        ],
        "notes": [
          [
            "Sub-arguments in order.",
            "Every step of the reasoning set out in sequence, from the admitted facts to the rule that applies, so a missing step or a leap in the logic shows at once."
          ],
          [
            "Facts and authorities behind each step.",
            "The record and the law each step relies on, named where they are used: the affidavit paragraph, the exhibit, the deposition page, the statute or the decision."
          ],
          [
            "Ready for the opposition.",
            "Read alongside the flags and the analysis, the outline shows where the other side will push and which points need the most support before filing."
          ]
        ]
      },
      {
        "title": "Analysis inside your drafts.",
        "text": "The same review works where the papers are written, in Smart Drafting and Precision Drafting.",
        "links": [
          [
            "Smart Drafting",
            "smart-drafting"
          ],
          [
            "Precision Drafting",
            "precision-drafting"
          ]
        ]
      }
    ],
    "details": [
      [
        "Specific and checkable.",
        "Each point names the passage it concerns and the authority behind it, so the fix is quick to make."
      ],
      [
        "Suggestions, not just findings.",
        "Every weak passage comes with a proposed rewrite, shown marked up against your text so you see exactly what would change."
      ],
      [
        "New cases suggested.",
        "Where a point needs more support, the review suggests decisions that back it, ready to read and cite."
      ],
      [
        "Each point with its heading.",
        "Every point of the memorandum as the court will read it, together with the causes of action it rests on and whether it is pressed outright or only in the alternative."
      ],
      [
        "The conclusion it reaches.",
        "What the court should do on that point, stated plainly at the end, so you can check that the relief requested follows from the argument made."
      ],
      [
        "How the drafting choices were made.",
        "Where a point is written as paragraphs rather than lettered headings, or an argument is held back, the review says why, so the structure is a choice and not an accident."
      ]
    ]
  },
  {
    "slug": "collaborative-drafting",
    "menu": "Collaborative Drafting",
    "blurb": "The whole team on the same court paper.",
    "title": "The whole team on the same court paper.",
    "lead": "Highlight a passage, leave a note, and the team answers right beside the words.",
    "description": "Collaborative Drafting in Opus Juris: highlight a passage and leave a note for the team, reply in place, user roles for attorneys and paralegals, signatures applied only by permission, and each office address applied for its state and court.",
    "stage": {
      "src": "s-collab-page.jpg",
      "w": 1800,
      "h": 1200,
      "alt": "A sample memorandum of law with highlighted passages and the notes the team left on them"
    },
    "points": [
      [
        "Highlight and note.",
        "Mark any passage on the page and leave a note on it in a color, so the next reader sees what needs attention."
      ],
      [
        "Reply as a team.",
        "A note opens when you point at it, and colleagues answer in the same thread until the passage is settled."
      ],
      [
        "Roles for every user.",
        "Attorneys, paralegals and staff each have a role, and the role decides what they can see and do."
      ]
    ],
    "sections": [
      {
        "title": "Every note in one place.",
        "text": "Each note shows who wrote it and when, with the team's replies under it.",
        "pics": [
          {
            "src": "s-collab-notes.jpg",
            "w": 784,
            "h": 960,
            "alt": "The notes on a sample memorandum of law, with their replies"
          }
        ]
      }
    ],
    "details": [
      [
        "Shown or hidden in a click.",
        "Turn the notes off to read the paper clean, and back on to keep working."
      ],
      [
        "Signatures by permission.",
        "Another user can apply an attorney's signature only when that attorney's permissions allow it."
      ],
      [
        "The right office address, applied for you.",
        "Office addresses in different states and jurisdictions go on each paper as they should, without anyone choosing them by hand."
      ],
      [
        "More than one office per lawyer.",
        "A lawyer who practices from several offices has each address on file, and each paper carries the right one."
      ],
      [
        "Ready for firms of any size.",
        "Built for large law firms as well as small ones, from a single office to many teams across states."
      ]
    ]
  },
  {
    "slug": "transcript-analyzer",
    "menu": "Transcript Analyzer",
    "blurb": "Extract testimony insights with speed and clarity.",
    "title": "Extract testimony insights with speed and clarity.",
    "lead": "Ask a question, and get the answer with its page and line.",
    "description": "Transcript Analyzer in Opus Juris: ask what a witness said and get answers with page and line cites into the deposition or hearing transcript.",
    "stage": "TRANSCRIPT",
    "points": [
      [
        "Hours of reading, in minutes.",
        "Find the testimony that matters without paging through the whole transcript."
      ],
      [
        "Every answer can be checked.",
        "Page and line cites lead straight to the testimony."
      ],
      [
        "Ready for the brief.",
        "Testimony you can quote in an affirmation or a memorandum of law."
      ]
    ],
    "window": {
      "src": "s-transcript-full.jpg",
      "w": 1910,
      "h": 1050,
      "alt": "Transcript Analyzer on a sample deposition: a question, the answer with page and line cites, and the transcript beside it"
    }
  },
  {
    "slug": "exhibit-creator",
    "menu": "Exhibit Creator",
    "blurb": "Compile files into a polished labeled PDF.",
    "title": "Compile files into a polished labeled PDF.",
    "lead": "One clean, labeled binder, ready to file or serve.",
    "description": "Exhibit Creator in Opus Juris: compile the case documents into one labeled PDF with tab pages, Bates numbers and a list of exhibits.",
    "stage": "EXHIBITS",
    "points": [
      [
        "Labeled the way courts expect.",
        "Exhibit tabs, Bates numbers and a list of exhibits."
      ],
      [
        "No more last-minute assembly.",
        "When an exhibit changes, the binder is rebuilt in moments."
      ],
      [
        "Kept with the case.",
        "The finished binder is saved with the matter, where the team can find it."
      ]
    ],
    "window": {
      "src": "s-exhibit-full.jpg",
      "w": 1920,
      "h": 1050,
      "alt": "Exhibit Creator on a sample matter: lettered exhibits on the left, the list of exhibits in the preview on the right"
    }
  },
  {
    "slug": "discovery",
    "menu": "Discovery Exchange",
    "blurb": "Serve discovery and answer it, from one place.",
    "title": "Serve discovery and answer it, from one place.",
    "lead": "Opus Juris drafts the demands you serve and helps you answer the ones you receive.",
    "description": "Discovery in Opus Juris: interrogatories, notices to produce and requests for admission drafted from the pleadings, and responses with objections in the court's format.",
    "stage": "INTERROG",
    "points": [
      [
        "Requests aimed at the issues.",
        "Discovery that targets the facts actually in dispute."
      ],
      [
        "Responses on time.",
        "Objections and answers handled request by request, without losing the thread."
      ],
      [
        "Court-ready format.",
        "Sets that are ready to serve, every time."
      ]
    ],
    "window": {
      "src": "s-discovery-response.jpg",
      "w": 1892,
      "h": 1008,
      "alt": "Answering interrogatories in a sample matter: objections on the left, the response under each interrogatory"
    },
    "sections": [
      {
        "title": "Served and answered, from your input.",
        "text": "Pick the case and the sets, and Opus Juris writes the demands you serve and the responses you owe, ready to sign.",
        "pics": [
          {
            "src": "s-discovery-steps.jpg",
            "w": 1920,
            "h": 680,
            "alt": "Discovery for a sample matter: the steps across the top, the case summary and the sets to serve"
          }
        ]
      }
    ]
  },
  {
    "slug": "case-explorer",
    "menu": "Case Explorer",
    "blurb": "Every file in the case, one question away.",
    "title": "Every file in the case, one question away.",
    "lead": "Move between case files, filed emails and calendar events. Ask about a document and see where the answer comes from.",
    "description": "Case Explorer in Opus Juris: every document of the matter in one place, and answers about the case drawn from its files.",
    "stage": "FILES",
    "points": [
      [
        "Ask AI about the case.",
        "Type a question in the chat box and get facts, dates, deadlines and arguments answered from the case documents themselves."
      ],
      [
        "Scanned papers count too.",
        "Even scanned documents can be searched and asked about."
      ],
      [
        "Sorted into motions.",
        "AI reads each document and files it under its motion, application or appeal, with a numbered, color-coded badge beside the file name."
      ]
    ],
    "window": {
      "src": "s-explorer-chat.jpg",
      "w": 1920,
      "h": 1050,
      "alt": "The Case Explorer on a sample matter: its files, each named by case and date, with a chat box below to ask about the case"
    },
    "sections": [
      {
        "title": "Which papers belong to which motion.",
        "text": "AI reads every document and files it under its motion, application or appeal.",
        "pics": [
          {
            "src": "s-explorer-badges.jpg",
            "w": 652,
            "h": 469,
            "alt": "A close-up of the Case Explorer file list of a sample matter, each file with its colored motion or category badge"
          }
        ],
        "notes": [
          [
            "A number for each motion.",
            "Motions and applications are numbered in the order they were made. An m after the number marks a motion we made, an n one made against us."
          ],
          [
            "The papers that go with it.",
            "The notice of motion or order to show cause opens a motion. The affirmations in support, the opposition and the reply filed after it carry the same number, even when they come in weeks apart."
          ],
          [
            "Filter and correct.",
            "Pick a motion in the filter to see only its papers. Anything the AI is unsure of is ringed for a lawyer to check, and a double-click changes it."
          ]
        ]
      }
    ],
    "details": [
      [
        "One home for the matter.",
        "Pleadings, correspondence, discovery and exhibits, organized and shared with the team."
      ],
      [
        "Nothing gets lost.",
        "Everyone on the matter works from the same files."
      ],
      [
        "Case number and date on every file.",
        "Each file name starts with the firm's case reference number and the date, so the files read in order and none strays into another matter."
      ],
      [
        "A letter for everything else.",
        "C complaint, A answer, S service, D discovery, L letters, N court notices, R transcripts, T trial, J judgment or order, P appeal, $ collection."
      ],
      [
        "Colors you can scan.",
        "Each category has its own color, and motions run from pink to purple, so the papers of one motion stand out in a long list."
      ],
      [
        "Named by case and date.",
        "Every file name starts with the case reference number and the date, as in 00998 - 2025-06-09 Verified Complaint. Uploads are prefixed the same way, so the papers of a case sort by date and each document shows the matter it belongs to."
      ]
    ]
  },
  {
    "slug": "brief-validator",
    "menu": "Brief Validator",
    "blurb": "Dissect any filing, yours or the other side's.",
    "title": "Dissect any filing, whoever wrote it.",
    "lead": "Drop in a motion or a brief. Opus Juris checks every citation and analyzes the filing.",
    "description": "Brief Validator in Opus Juris: check every citation and analyze any filing, including the opposing side's papers, whether or not it was drafted in Opus Juris.",
    "stage": "BRIEF",
    "points": [
      [
        "Any filing, any source.",
        "PDF or Word, drafted in Opus Juris or anywhere else: the other side's papers, a co-counsel draft or an old brief from the file."
      ],
      [
        "Every citation checked.",
        "Each case, statute and rule is found in the library, confirmed to exist and checked for style, with the decision one click away."
      ],
      [
        "Weak spots in the other side's papers.",
        "Legal errors, missing elements, conclusory defenses and the gaps you can press in your reply, set out point by point."
      ]
    ],
    "sections": [
      {
        "title": "See what holds up, and what does not.",
        "text": "Every citation checked on one side, the filing taken apart on the other.",
        "pics": [
          {
            "src": "s-bv-grid.jpg",
            "w": 1060,
            "h": 819,
            "alt": "Every citation in a sample memorandum of law checked: each case found, valid, with its court and date"
          },
          {
            "src": "s-bv-analysis-half.jpg",
            "w": 705,
            "h": 890,
            "alt": "The analysis of the opposing side's verified answer in a sample case: the bottom line, legal accuracy, and gaps and risks"
          }
        ]
      }
    ],
    "details": [
      [
        "The filing understood.",
        "A short summary of the case as the filing presents it: who the parties are, what is claimed and what is in dispute."
      ],
      [
        "Several files at once.",
        "Validate a whole set of papers together and download the results as one report."
      ]
    ]
  },
  {
    "slug": "word-add-in",
    "menu": "Word Add-in",
    "blurb": "Fine-tune your drafts in Word, with the same tools.",
    "title": "Prefer Word? Opus Juris works there too.",
    "lead": "Citation validation, legal analysis and the table of authorities, in the document you already have open.",
    "description": "The Opus Juris Word add-in: citation validation, legal analysis, table of authorities generation and update, and an assistant inside Word.",
    "stage": "WORD",
    "points": [
      [
        "Citation validation in Word.",
        "Check every case, statute and rule in the open document without leaving it, with flags for anything that needs a second look."
      ],
      [
        "Legal analysis in Word.",
        "The same review of the whole brief: the bottom line, legal accuracy, gaps and risks, with suggested rewrites you can apply."
      ],
      [
        "Table of authorities, built and updated.",
        "Generate the table of authorities with page numbers inside Word, and refresh it after every edit."
      ]
    ],
    "sections": [
      {
        "title": "Every tool, beside your document.",
        "text": "Analysis, citation review, short form citations and the table of authorities sit in one pane next to the page you are editing.",
        "pics": [
          {
            "src": "s-word-buttons.jpg",
            "w": 435,
            "h": 250,
            "alt": "The Opus Juris pane in Word: Legal Analysis, Citation Review, Short form citation, Table of Authorities, and a snippet search"
          },
          {
            "src": "s-word-citations.jpg",
            "w": 418,
            "h": 862,
            "alt": "The Opus Juris pane in Word checking every citation in a sample memorandum of law: cases verified or flagged for review, statutes listed"
          }
        ],
        "notes": [
          [
            "Seamless with your drafts.",
            "Papers drafted in Opus Juris open in Word ready to polish, and the add-in keeps working on them there."
          ],
          [
            "Short-form citations.",
            "Later references to the same authority switch to the short form the courts expect."
          ],
          [
            "An assistant on the selection.",
            "Highlight a passage and ask to tighten, formalize or strengthen it; the rewrite drops back into the document in one click."
          ]
        ]
      }
    ]
  },
  {
    "slug": "trial-toolkit",
    "menu": "Trial Toolkit",
    "blurb": "Walk into trial organized.",
    "title": "Walk into trial organized.",
    "lead": "The whole trial in one place, so nothing is missed when it counts.",
    "description": "Trial Toolkit in Opus Juris: the trial's dates, motions, memoranda, daily logs and exhibits kept in one place.",
    "stage": "TRIAL",
    "points": [
      [
        "Every date in view.",
        "Trial, conference and filing deadlines together with the case."
      ],
      [
        "Motions tracked.",
        "Pretrial motions and where each one stands, in one list."
      ],
      [
        "Exhibits ready.",
        "Exhibits followed from the binder to the courtroom."
      ]
    ],
    "window": {
      "src": "s-trial-full.jpg",
      "w": 1600,
      "h": 970,
      "alt": "The case overview of a sample trial: judge, courtroom, trial and conference dates, opposing counsel"
    },
    "details": [
      [
        "A record of each day.",
        "Daily logs that keep the trial's story straight."
      ]
    ]
  },
  {
    "slug": "more",
    "menu": "Letters, billing and more",
    "blurb": "Everything else Opus Juris does for the firm.",
    "title": "Built for the whole practice.",
    "lead": "Opus Juris takes care of the work around every matter, too.",
    "description": "More from Opus Juris: court word limits, contracts, letters to the court, team notes, permissions and client billing.",
    "cards": [
      [
        "Court word limits",
        "Word counts that follow the court's rules, before the clerk counts them."
      ],
      [
        "Letters to the court",
        "Correspondence to judges in the form each court expects."
      ],
      [
        "Contracts",
        "Agreements drafted from the firm's own forms."
      ],
      [
        "Family law",
        "Tools built for matrimonial and family practice."
      ],
      [
        "Reusable passages",
        "The firm's best language, kept in one library and ready to use."
      ],
      [
        "An AI assistant for everything",
        "A private AI assistant for questions outside a single matter."
      ],
      [
        "Bring your cases in",
        "Existing matters brought in with their files, ready to work."
      ],
      [
        "Notes and mentions",
        "Notes stay with the matter, and a mention reaches the right colleague."
      ],
      [
        "Roles and access",
        "Each person sees the matters and tools they should, and nothing else."
      ],
      [
        "Client billing",
        "Review time and expenses, finalize invoices and follow payments by case."
      ],
      [
        "Private by design",
        "Each firm's data kept in its own private environment."
      ]
    ]
  },
  {
    "slug": "case-management",
    "menu": "Case Management",
    "blurb": "One case. A day’s work.",
    "title": "One case. A day’s work.",
    "lead": "See the tasks due, record time on your timesheet and enter expenses against the same case.",
    "description": "Case Management in Opus Juris. See the tasks due, record time on your timesheet and enter expenses against the same case.",
    "stage": "CASELIVE",
    "points": [
      [
        "Give each case a reference.",
        "Add the client and the email addresses that belong to the case. Organize related cases into case groups."
      ],
      [
        "Follow the work.",
        "Give each task a priority and a due date. Assign one person or several, add a note and mention the colleague who needs to see it."
      ],
      [
        "Track service.",
        "Mark a shipment as a subpoena to follow delivery and the response separately. Filter the list to find the papers still outstanding."
      ]
    ],
    "sections": [
      {
        "title": "From the timesheet to the invoice.",
        "text": "Record the date, time and work done. Attach a receipt to an expense. The billing team can review both entries on the case before preparing an invoice.",
        "links": [
          [
            "Billing and payments",
            "billing"
          ],
          [
            "Reports",
            "reports"
          ]
        ]
      }
    ],
    "details": [
      [
        "Case access.",
        "The firm decides which cases each person can open. A task assignment does not change those permissions."
      ],
      [
        "Timesheet review.",
        "Each person can check their own entries. A Timesheet Admin can approve entries and adjust the hours to bill while keeping the time originally recorded."
      ]
    ]
  },
  {
    "slug": "collaboration",
    "menu": "Collaboration",
    "blurb": "Bring the case team together.",
    "title": "Bring the case team together.",
    "lead": "Message a colleague, ask the group or open a chat for everyone with access to the case.",
    "description": "Collaboration in Opus Juris. Message a colleague, ask the group or open a chat for everyone with access to the case.",
    "stage": "COLLABORATION",
    "points": [
      [
        "One to one.",
        "Send a direct message to the attorney handling a hearing. They can open the notification to reply from a floating chat window."
      ],
      [
        "Group chat.",
        "Ask the trial group who can cover a conference. Mention @Jordan to bring a specific colleague into the exchange."
      ],
      [
        "Case chat.",
        "Discuss the witness list with the people working on the case. Only members with access to that case can open its chat."
      ]
    ],
    "sections": [
      {
        "title": "Tag the file you mean.",
        "text": "In chat, type @01482 followed by a space. Enter “receipt” or the date, then choose the delivery receipt from the matching case files.",
        "links": [
          [
            "Case Explorer",
            "case-explorer"
          ]
        ]
      },
      {
        "title": "Who leads the trial group?",
        "text": "A firm administrator appoints the group leader. A person can belong to several groups and lead more than one. Leaders switch groups to review tasks, change assignments and adjust deadlines.",
        "links": [
          [
            "Workflows",
            "workflows"
          ],
          [
            "Case Management",
            "case-management"
          ]
        ]
      }
    ],
    "details": [
      [
        "Membership and case access.",
        "Assigning a task to a group does not give anyone access to the case. Check each member’s permissions before assigning the work."
      ],
      [
        "Time by group.",
        "With reporting access, filter timesheets by group or person and see the work behind the total hours."
      ]
    ]
  },
  {
    "slug": "case-communications",
    "menu": "Case email and calendar",
    "blurb": "Find the email that set the date.",
    "title": "Find the email that set the date.",
    "lead": "Search the correspondence and calendar events that belong to the case, right beside its documents.",
    "description": "Case email and calendar in Opus Juris. Search the correspondence and calendar events that belong to the case, right beside its documents.",
    "stage": "CASEMAIL",
    "points": [
      [
        "File the message.",
        "Opus checks the case reference and the parties’ email addresses. Review uncertain matches before filing."
      ],
      [
        "Find the reply.",
        "Search the case emails for a word from the conversation. Check the sender and date, then open the filed message."
      ],
      [
        "Link the hearing.",
        "Start the event title with the five-character case reference. Search the case calendar by title, location or notes."
      ]
    ],
    "sections": [
      {
        "title": "A conference on case 01482.",
        "text": "Title the event “01482 Pretrial conference” to see it on the Harbor Point case calendar. Open the case chat to ask who can attend.",
        "links": [
          [
            "Collaboration",
            "collaboration"
          ],
          [
            "Case Explorer",
            "case-explorer"
          ]
        ]
      }
    ],
    "details": [
      [
        "Calendar views.",
        "Choose a color for each calendar and switch calendars on or off. Use the day list or look across the week."
      ],
      [
        "Separate permissions.",
        "Filing an email does not open the mailbox to other people. Calendar access requires the firm’s calendar permission."
      ]
    ]
  },
  {
    "slug": "workflows",
    "menu": "Workflows",
    "blurb": "Give each step an owner.",
    "title": "Give each step an owner.",
    "lead": "Assign recurring work to a group and follow each task through review.",
    "description": "Workflows in Opus Juris. Assign recurring work to a group and follow each task through review.",
    "stage": "GROUPTASK",
    "points": [
      [
        "Set the routine.",
        "A Workflow Admin defines the steps and schedules recurring tasks for work the firm handles the same way each time."
      ],
      [
        "Assign the group.",
        "One shared task appears for the people assigned to it. Each new occurrence checks current group membership and case access."
      ],
      [
        "Review the work.",
        "Group leaders can filter by group and person, update priority and deadlines, and change assignments on the cases they can open."
      ]
    ],
    "sections": [
      {
        "title": "When a deadline changes.",
        "text": "The group leader can change the due date, leave instructions on the task and ask the group to review the revised papers.",
        "links": [
          [
            "Case Management",
            "case-management"
          ],
          [
            "Collaboration",
            "collaboration"
          ]
        ]
      }
    ],
    "details": [
      [
        "Multiple groups.",
        "An attorney can lead the trial group and work on discovery with a different group. Firm administrators appoint the leaders."
      ],
      [
        "Access checks.",
        "Resolve missing case access before assigning the group. The assignment itself cannot open a case for a new person."
      ]
    ]
  },
  {
    "slug": "pdf-tools",
    "menu": "PDF Tools",
    "blurb": "Put the record in order.",
    "title": "Put the record in order.",
    "lead": "Rearrange a production, make scans searchable and stamp the pages before sharing a copy.",
    "description": "PDF Tools in Opus Juris. Rearrange a production, make scans searchable and stamp the pages before sharing a copy.",
    "stage": "PAGEORDER",
    "points": [
      [
        "See the whole document.",
        "Open Organize Pages and zoom out to see the order. Select several pages, drag them together, rotate a scan or extract a separate file."
      ],
      [
        "Prepare a copy.",
        "Run text recognition on a scan, mark redactions, remove metadata or compress the file. Check the result before you share it."
      ],
      [
        "Number the production.",
        "Choose a Bates prefix, starting page, first number and number of digits. Set the type and margins, then apply the stamp."
      ]
    ],
    "sections": [
      {
        "title": "Signing your own copy?",
        "text": "Place a saved signature image and date on the page. For a client signature, send a signing request and follow its progress.",
        "links": [
          [
            "E-Signature",
            "electronic-signatures"
          ],
          [
            "Case Explorer",
            "case-explorer"
          ]
        ]
      }
    ],
    "details": [
      [
        "From Case Explorer.",
        "Open a PDF directly in the viewer from the case file list or the floating search results."
      ],
      [
        "Save a copy.",
        "Save updates the open file. Save As gives the edited version its own name."
      ]
    ]
  },
  {
    "slug": "electronic-signatures",
    "menu": "E-Signature",
    "blurb": "Send one PDF for signature.",
    "title": "Send one PDF for signature.",
    "lead": "Set a place for each signature and signing date, then follow the request until everyone has signed.",
    "description": "E-Signature in Opus Juris. Set a place for each signature and signing date, then follow the request until everyone has signed.",
    "stage": "SIGNEDDOC",
    "points": [
      [
        "Place the fields.",
        "Enter each recipient’s name and email. Drag their signature and date fields into position, resize them on the page and review the request."
      ],
      [
        "Sign in a browser.",
        "Each recipient follows an email link to a signing page, draws a signature or adopts a typed one, fills the required fields and submits."
      ],
      [
        "Keep the signed copy.",
        "After everyone submits, Opus locks the final document and sends a completion notice. The sender can check the history of the request."
      ]
    ],
    "sections": [
      {
        "title": "Who has opened it?",
        "text": "Look up visits, signing times and the recorded IP addresses in the request history before following up with a signer.",
        "links": [
          [
            "PDF Tools",
            "pdf-tools"
          ],
          [
            "Case Management",
            "case-management"
          ]
        ]
      }
    ],
    "details": [
      [
        "One place per signer.",
        "Assign each field to its recipient, even when several people sign the same page."
      ],
      [
        "Final review.",
        "The recipient reviews the completed fields and selects Submit to finish signing."
      ]
    ]
  },
  {
    "slug": "billing",
    "menu": "Billing and payments",
    "blurb": "From time entry to paid invoice.",
    "title": "From time entry to paid invoice.",
    "lead": "Review time and expenses by case, finalize an invoice and see the balance after each payment.",
    "description": "Billing and payments in Opus Juris. Review time and expenses by case, finalize an invoice and see the balance after each payment.",
    "stage": "BILLING",
    "points": [
      [
        "Set the fee.",
        "Start with a rate for each timekeeper and set different rates by case. Choose hourly, flat or contingency fees to match the engagement."
      ],
      [
        "Check the draft.",
        "Review individual services and expenses. Add the firm name and logo, then finalize a PDF for the client."
      ],
      [
        "Follow the balance.",
        "Record a payment against the invoice. Open the client view to see the cases you can access, their invoices, payments and remaining balances."
      ]
    ],
    "sections": [
      {
        "title": "Coming soon to invoices.",
        "text": "Clients will be able to pay your firm directly from the invoice you send them."
      },
      {
        "title": "When is a flat fee earned?",
        "text": "Choose a date or wait for confirmation that the work is complete. Save standard arrangements as templates for the next engagement.",
        "links": [
          [
            "Trust Accounting",
            "trust-accounting"
          ],
          [
            "Reports",
            "reports"
          ]
        ]
      }
    ],
    "details": [
      [
        "Retainer agreements.",
        "Billing Admins can keep a retainer with the client or a particular case, separate from the case files."
      ],
      [
        "Billing access.",
        "Billing Viewers can read case billing. Billing Admins can also update clients, rates, invoices and payments."
      ]
    ]
  },
  {
    "slug": "trust-accounting",
    "menu": "Trust Accounting",
    "blurb": "A ledger for each client or case.",
    "title": "A ledger for each client or case.",
    "lead": "Record money received and paid out, follow each balance and reconcile the ledgers to the bank statement.",
    "description": "Trust Accounting in Opus Juris. Record money received and paid out, follow each balance and reconcile the ledgers to the bank statement.",
    "stage": "TRUSTLEDGER",
    "points": [
      [
        "Choose the ledger.",
        "Keep a client balance across cases or open a separate ledger for one case. Check the balance and transaction history before recording a payment."
      ],
      [
        "Record the method.",
        "Enter a check, wire or cash transaction. Record a disbursement back to the client or apply funds to an invoice with both trust and billing authority."
      ],
      [
        "Reconcile three ways.",
        "Compare the adjusted statement balance, the trust register and the total of the individual ledgers. Review differences before closing the period."
      ]
    ],
    "sections": [
      {
        "title": "Keep the books connected.",
        "text": "Link a ledger to an existing account or create a new one. You can also keep the ledger in Opus without an accounting connection.",
        "links": [
          [
            "Billing and payments",
            "billing"
          ],
          [
            "Integrations",
            "integrations"
          ]
        ]
      }
    ],
    "details": [
      [
        "Separate permissions.",
        "Billing Viewers and Billing Admins can read accessible balances. Recording transactions and reconciling require Trust Admin."
      ],
      [
        "Bank activity.",
        "A ledger entry records a transaction. The firm handles the movement of funds through its bank."
      ]
    ]
  },
  {
    "slug": "reports",
    "menu": "Reports",
    "blurb": "What is still outstanding?",
    "title": "What is still outstanding?",
    "lead": "Follow unbilled work, invoices and collections, then open the entries behind the totals.",
    "description": "Reports in Opus Juris. Follow unbilled work, invoices and collections, then open the entries behind the totals.",
    "stage": "AGECHART",
    "points": [
      [
        "Review time.",
        "Select a person, a group or the firm. Compare hours by day and filter the detail by client, case or billing status."
      ],
      [
        "Find overdue balances.",
        "Review receivables by age or split the balance into services and expenses. Switch from responsible attorney to client or invoice."
      ],
      [
        "Compare periods.",
        "See work in progress, amounts billed and payments received. Check how much work remains ready to bill at the end of the period."
      ]
    ],
    "sections": [
      {
        "title": "Who put in the hours?",
        "text": "Review the work by timekeeper and see which cases accounted for the time. Export the detail to discuss it with the group.",
        "links": [
          [
            "Billing and payments",
            "billing"
          ],
          [
            "Workflows",
            "workflows"
          ]
        ]
      }
    ],
    "details": [
      [
        "Access by permission.",
        "Billing Admins and members with Reporting access can open reports for the cases they can see. Trust information requires additional access."
      ],
      [
        "Partial payments.",
        "When a receipt has no line allocations, the reports apply it to expenses first and fees second."
      ]
    ]
  },
  {
    "slug": "integrations",
    "menu": "Integrations",
    "blurb": "Connect the systems you use.",
    "title": "Connect the systems you use.",
    "lead": "Connect QuickBooks Online to your firm, link client and case ledgers, and post finalized invoices.",
    "description": "Integrations in Opus Juris. Connect QuickBooks Online to your firm, link client and case ledgers, and post finalized invoices.",
    "stage": "CONNECTORS",
    "points": [
      [
        "Connect the company.",
        "A firm administrator opens Settings → Firm → Accounting Settings → QuickBooks to connect the company. Connecting it does not grant billing permissions."
      ],
      [
        "Post finalized invoices.",
        "Map the case to a customer and the firm’s services to a service item. With these links in place, finalized invoices post to QuickBooks automatically."
      ],
      [
        "Link trust ledgers.",
        "Choose an existing QuickBooks account or create a new one for a client or a single case. Trust Admins can also record deposits and disbursements without QuickBooks."
      ]
    ],
    "sections": [
      {
        "title": "One client, two cases.",
        "text": "Use a single client trust ledger for both cases, or link a separate account for one case. A ledger entry records the transaction. The firm moves the funds through its bank.",
        "links": [
          [
            "Trust Accounting",
            "trust-accounting"
          ],
          [
            "Billing and payments",
            "billing"
          ]
        ]
      },
      {
        "title": "Give the intranet its own access.",
        "text": "Create an API token in the portal, choose which records it can read or change, and update its permissions or revoke it when needed.",
        "links": [
          [
            "Case email and calendar",
            "case-communications"
          ]
        ]
      }
    ],
    "details": [
      [
        "Mailboxes.",
        "Check new inbox and sent messages for a case match. Review uncertain matches and search older messages to file by hand."
      ],
      [
        "Calendar options.",
        "Connect through a calendar API or CalDAV, or add an iCalendar feed for viewing only."
      ],
      [
        "API permissions.",
        "Choose access for cases, tasks, timesheets, expenses, shipping and subpoenas. A token stays within the permissions of its owner."
      ]
    ]
  }
];
