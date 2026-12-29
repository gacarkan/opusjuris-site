// The product feature pages: one entry per page. build.js renders each through
// feature-page.html to dist/<slug>.html (served at /<slug>) and each has a
// tile on the Full Suite page (suite-page.html) and a group (SUITE_GROUPS in build.js).
//
// Screenshots are tight crops of a made-up sample matter (Harbor Point Supply
// LLC v. Meridian Fabrication Corp.), faded at the edges so they give a feel
// without showing the workflow; never a real client's case. A shot marked full
// is a whole window. display caps the width it is shown at.
// The copy says what each tool solves, not how it works. Copy rules: no em or
// en dashes, no vendor names, no invented statistics. A page with cards (more)
// lists the rest of the app instead of showing screenshots.
module.exports = [
  {
    "slug": "data-privacy",
    "menu": "Data Privacy",
    "blurb": "Client data kept private and secure, never used to train AI.",
    "eyebrow": "Data Privacy",
    "title": "No training. No outside access. Your data stays yours.",
    "lead": "Client data is never used to train AI models, is kept in your firm’s own secure storage, and is never released to anyone not authorized to see it.",
    "description": "Data privacy in Opus Juris: client data is never used to train AI models, stays in the firm's own storage, is reached only by the users the firm allows, and travels over encrypted connections.",
    "notes": [
      [
        "Never used to train AI.",
        "When a draft or a document goes to an AI model, it is used to produce your result and for nothing else.",
        1
      ],
      [
        "Your firm’s own storage.",
        "Each firm’s documents live in storage set up for that firm alone. No other firm’s users can reach them, and no one at Opus Juris works inside your documents."
      ],
      [
        "Only the people you allow.",
        "Users join by invitation from the firm’s administrator, who decides each user’s role and which matters each user can open. Actions in the app are logged for the firm."
      ],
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
    ],
    "sections": [
      {
        "title": "The details.",
        "text": "How client files are kept, and what the website collects, in full.",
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
    ]
  },
  {
    "slug": "ai-assisted-drafting",
    "menu": "AI Assisted Drafting",
    "blurb": "The boilerplate filled in from the case itself.",
    "eyebrow": "AI Assisted Drafting",
    "title": "The boilerplate, filled in from the case itself.",
    "lead": "Every court paper repeats the same details: the court, the index number, the parties, the dates. Opus Juris reads the case documents, learns the case, and fills them in for you, so you start with the substance instead of the caption.",
    "description": "AI Assisted Drafting in Opus Juris: the AI learns the case from its documents and fills in the court name, index or docket number, parties and dates in every paper, and keeps learning as you draft.",
    "side": true,
    "notes": [
      [
        "Learns the case from its documents.",
        "Pleadings, orders and correspondence teach the AI who the parties are, which court hears the matter and where the case stands."
      ],
      [
        "Boilerplate filled in for you.",
        "Court name, index or docket number, parties, judge, court address and key dates go into every paper without retyping."
      ],
      [
        "Keeps learning as you draft.",
        "As the papers take shape, what you write and what you add to the file teaches it more, so each new document starts further along."
      ],
      [
        "Every value shown with its source.",
        "Each filled field says where it came from, the case file, a lookup or the assistant, so you can check it at a glance and change anything."
      ],
      [
        "Template driven, in your format.",
        "Court-ready templates are provided, and the firm can customize every one of them: captions, layout, signature blocks and wording, so every paper looks the way the firm wants."
      ],
      [
        "Flexible where it helps.",
        "Generative AI does the writing where judgment and language matter, inside the structure your templates set."
      ],
      [
        "Control over the drafting.",
        "This is not another chat box that hands back a block of text. You decide what goes where, review every value and every section, and nothing is final until you say so."
      ]
    ],
    "shots": [
      {
        "src": "s-ai-vars.jpg",
        "w": 625,
        "h": 705,
        "display": 560,
        "alt": "Details of a sample motion filled in from the case: index number, client, court address, return date and the relief requested, each with its source"
      }
    ],
    "sections": [
      {
        "title": "The caption, the signatures, the certificate of service and more.",
        "text": "State or federal, every part of a filing that is not the argument is filled in from the case: the caption with the court, the parties and the case number; the signature block of the signing attorney; the certificate of service; the word count certification; the court address and the return date. Below, a federal notice of motion caption and a signed word count certification.",
        "max": 1300,
        "shots": [
          {
            "src": "s-fed-caption.jpg",
            "w": 720,
            "h": 420,
            "display": 620,
            "full": true,
            "alt": "The caption of a federal notice of motion for a sample case in the Southern District of New York"
          },
          {
            "src": "s-signature.jpg",
            "w": 650,
            "h": 480,
            "display": 600,
            "full": true,
            "alt": "A word count certification with the signature block of the signing attorney, from a sample memorandum of law"
          }
        ]
      },
      {
        "title": "Styling errors, corrected.",
        "text": "Every citation is checked against the style of the court. A “v” without its period, a party name not abbreviated the way the rules require or a year in the wrong brackets is flagged with the corrected form beside it, and one click puts it in. Pick Bluebook, New York or New Jersey style and the whole paper follows: the year in brackets or in parentheses, case names in italics or underlined. Undo puts it all back.",
        "max": 900,
        "shots": [
          {
            "src": "s-style-flag.png",
            "w": 1520,
            "h": 880,
            "display": 760,
            "full": true,
            "alt": "Citations of a sample brief checked for style: a statute written CPLR 306-B is flagged, and its tooltip shows the change to C.P.L.R. § 306-B in Bluebook style"
          }
        ]
      },
      {
        "title": "Draft or dictate by voice.",
        "text": "Tap the microphone in the chat box and say what you need, the way you would dictate to an assistant: “Draft an affirmation in support of the motion to compel, and attach the deficiency letter as Exhibit A.” Stop, review the words, and send.",
        "max": 900,
        "shots": [
          {
            "src": "s-dictation.png",
            "w": 636,
            "h": 76,
            "display": 636,
            "bare": true,
            "alt": "The chat box while dictating: the recording wave, a stop button and a send button"
          }
        ]
      },
      {
        "title": "Connectors for Claude and ChatGPT.",
        "text": "Opus Juris also works inside Claude and ChatGPT. With the firm's connector, attorneys open their Smart Drafts, Precision Drafts, exhibit sets and case files right in the chat, read the papers and download them, with the same access the firm gives them in the app.",
        "max": 900,
        "shots": [
          {
            "src": "s-connector-claude.jpg",
            "w": 840,
            "h": 634,
            "display": 420,
            "full": true,
            "label": "In Claude",
            "alt": "The Smart Draft panel in a Claude chat, with the papers of a sample motion for summary judgment"
          },
          {
            "src": "s-connector-chatgpt.jpg",
            "w": 840,
            "h": 634,
            "display": 420,
            "full": true,
            "label": "In ChatGPT",
            "alt": "The exhibit sets panel in a ChatGPT chat, with the exhibits of a sample case"
          }
        ]
      }
    ]
  },
  {
    "slug": "smart-drafting",
    "menu": "Smart Drafting",
    "blurb": "Cut drafting time while staying in control.",
    "eyebrow": "Smart Drafting",
    "title": "Cut drafting time while staying in control.",
    "lead": "A motion means days of assembling papers that repeat the same facts in different places. Opus Juris gives you a complete first draft to review, so your time goes to judgment instead of assembly.",
    "description": "Smart Drafting in Opus Juris: a plan from the case file, then every paper of the motion drafted in the firm's own templates, with the attorney in control.",
    "notes": [
      [
        "Start from a draft, not a blank page.",
        "Every paper the motion needs, ready for your review."
      ],
      [
        "Consistent across the set.",
        "The notice, the memorandum, the affirmations and the order tell the same story."
      ],
      [
        "Grounded in your file.",
        "Drafts come from the record of the case, not from guesswork."
      ],
      [
        "Your call at every step.",
        "Nothing leaves the office until you are satisfied with it."
      ],
      [
        "Facts you can trust.",
        "Every fact traces back to a document in the case file, so nothing in the papers is unsupported."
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
    ],
    "shots": [
      {
        "src": "s-smart-draft.jpg",
        "soft": true,
        "w": 1897,
        "h": 1022,
        "full": true,
        "display": 1100,
        "alt": "Smart Drafting on a sample matter: the chat, the legal review of the memorandum point by point, and the paper beside it"
      }
    ],
    "sections": [
      {
        "title": "The facts and the arguments, laid out.",
        "text": "Before a word is drafted, the case is organized for you: every fact grouped by topic and marked supporting, critical or context, and every point of the memorandum with the reasons behind it.",
        "max": 1200,
        "shots": [
          {
            "src": "s-sd-facts2.jpg",
            "soft": true,
            "w": 616,
            "h": 810,
            "display": 560,
            "full": true,
            "alt": "Facts of a sample case, grouped by topic and marked supporting, critical or context"
          },
          {
            "src": "s-sd-args2.jpg",
            "soft": true,
            "w": 616,
            "h": 810,
            "display": 560,
            "full": true,
            "alt": "The arguments of a sample memorandum of law, point by point"
          }
        ]
      },
      {
        "title": "From first draft to Precision Drafting.",
        "text": "Once you confirm the first draft, Smart Drafting converts it into Precision Drafting. There you keep writing right on the page, section by section, with every citation checked before the papers are filed.",
        "links": [
          [
            "Precision Drafting",
            "precision-drafting"
          ]
        ]
      }
    ]
  },
  {
    "slug": "precision-drafting",
    "menu": "Precision Drafting",
    "blurb": "AI-assisted drafting, section by section.",
    "eyebrow": "Precision Drafting",
    "title": "AI-assisted drafting, section by section.",
    "lead": "Precision Drafting is a smart word processor for court papers. Type right on the page, just as you would in any word processing software, while AI assistance works at your side and every citation is checked before the paper is filed.",
    "description": "Precision Drafting in Opus Juris: AI-assisted drafting section by section in the firm’s court-ready templates, with every citation checked as you write.",
    "notes": [
      [
        "A smart word processor.",
        "Type, edit and format directly on the page, the way you already work in a word processor, with the paper laid out as it will be filed."
      ],
      [
        "AI assisted, attorney led.",
        "Suggestions and rewrites when you ask for them; the words that go out are yours."
      ],
      [
        "One section at a time.",
        "Work on the part that matters now without losing sight of the whole paper."
      ],
      [
        "Citations checked as you write.",
        "Every case and statute verified against the law itself before the papers leave the office."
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
      ]
    ],
    "shots": [
      {
        "src": "s-precision-argument.jpg",
        "soft": true,
        "w": 1902,
        "h": 1017,
        "full": true,
        "display": 1100,
        "alt": "Precision Drafting on a sample matter: the argument of the memorandum on the page, the toolbar, and every citation of the whole memo validated beside it"
      }
    ],
    "sections": [
      {
        "title": "Write right on the page.",
        "text": "Click into the paper and type, just as in any word processor. Select a passage, say what should change, and AI rewrites only that text for you to keep or discard.",
        "shots": [
          {
            "src": "s-pd-type.jpg",
            "soft": true,
            "w": 850,
            "h": 590,
            "display": 600,
            "full": true,
            "alt": "Typing into the argument of a sample memorandum of law, right on the page"
          },
          {
            "src": "s-pd-select.jpg",
            "soft": true,
            "w": 850,
            "h": 605,
            "display": 600,
            "full": true,
            "alt": "A sentence selected in a sample memorandum, with the box to ask AI to change it"
          }
        ]
      },
      {
        "side": true,
        "title": "Analysis beside the paper.",
        "text": "Open the analysis next to the paper as you write, and see how the memorandum holds up while there is still time to change it.",
        "notes": [
          [
            "The bottom line first.",
            "A short verdict on the memorandum and the issues that will decide the motion."
          ],
          [
            "Legal accuracy checked.",
            "Each rule and case is compared with what the paper says it holds, and anything stated too strongly is called out."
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
        ],
        "shots": [
          {
            "src": "s-precision-analysis.jpg",
            "soft": true,
            "w": 800,
            "h": 816,
            "display": 560,
            "full": true,
            "alt": "The analysis of a sample memorandum of law: the bottom line, then legal accuracy point by point"
          }
        ]
      },
      {
        "title": "Tables built for you, always up to date.",
        "text": "The table of contents and the table of authorities are generated from the paper itself: every heading and point with its page, every case, statute and rule with each page that cites it. Change the paper and both tables follow.",
        "max": 1100,
        "shots": [
          {
            "src": "s-pd-toc.jpg",
            "soft": true,
            "w": 670,
            "h": 420,
            "display": 520,
            "full": true,
            "alt": "A table of contents generated for a sample memorandum of law"
          },
          {
            "src": "s-pd-toa.jpg",
            "soft": true,
            "w": 670,
            "h": 475,
            "display": 520,
            "full": true,
            "alt": "A table of authorities generated for a sample memorandum of law, with cases and statutes and their pages"
          }
        ]
      }
    ]
  },
  {
    "slug": "legal-research",
    "side": true,
    "menu": "Legal Research and Citation Validation",
    "blurb": "Every citation checked against the law itself.",
    "eyebrow": "Deep legal research",
    "title": "Every citation checked against the law itself.",
    "lead": "Every U.S. court opinion in one library: all 50 states, the District of Columbia and the federal courts. Search the case law, statutes and court rules, ask questions about a decision, and validate every authority in a brief before it leaves the office.",
    "description": "Legal research and citation validation in Opus Juris: opinions, statutes and court rules in one library, and every authority in a brief checked before filing.",
    "notes": [
      [
        "All of U.S. case law, built in.",
        "The complete body of published opinions from all 50 states, the District of Columbia and every level of the federal courts, searchable in full and ready to cite.",
        1
      ],
      [
        "Read the decision itself.",
        "The full opinion with its page numbers, and an assistant that answers questions about it with pinpoint pages."
      ],
      [
        "Negative treatment identified.",
        "See which later decisions followed, distinguished, questioned, criticized or overruled a case, so bad law never slips into a brief."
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
    ],
    "shots": [
      {
        "src": "s-research-tall.jpg",
        "w": 1130,
        "h": 815,
        "display": 820,
        "full": true,
        "alt": "Every citation in a sample memorandum checked: cases and statutes, each valid, in style, with its opinion one click away"
      },
      {
        "src": "s-research-pdf2.jpg",
        "w": 1920,
        "h": 1080,
        "full": true,
        "display": 1100,
        "alt": "A decision as a PDF, two pages across, with the assistant and the list of citing decisions open beside it"
      }
    ],
    "sections": [
      {
        "side": true,
        "picLeft": true,
        "ink": true,
        "title": "Treatment analysis.",
        "text": "The decisions citing an opinion come from Opus Juris’s own case law database, and each one is read to see how it treated the opinion.",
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
          ],
          [
            "Every citing decision in one list.",
            "Each entry shows its court, year, whether it was published and how often it has been cited itself. Filter by name, sort by date, and open any decision in full."
          ]
        ],
        "shots": [
          {
            "src": "s-citing-decisions2.png",
            "w": 371,
            "h": 673,
            "display": 371,
            "full": true,
            "alt": "The Citing Decisions panel for an opinion: the treatment bar with caution, positive, analysis and cited counts, and a positive decision with the reason for its treatment opened"
          }
        ]
      },
      {
        "title": "Ask a legal research question.",
        "text": "In research chat, ask in plain words and get a state of the art AI answer, written the way a lawyer writes: the standard, the leading cases and the rules, each cited and linked to the opinion itself, so you can open any authority and read it. The right assistant is chosen for each question. And not only here: throughout the application, any case, statute or court rule you see opens with one click.",
        "max": 820,
        "shots": [
          {
            "src": "s-research-chat.jpg",
            "w": 716,
            "h": 733,
            "display": 716,
            "full": true,
            "alt": "Research chat answering a question about a New York estate administrator: surcharge, a restraining order and removal, with the statutes and the cases cited and linked"
          }
        ]
      },
      {
        "side": true,
        "ink": true,
        "title": "Statutes and Court Rules, a click away.",
        "text": "Search in plain words, open a case, and read the statute or Court Rule it relies on in the same viewer.",
        "notes": [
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
        ],
        "shots": [
          {
            "src": "s-rule-viewer.jpg",
            "w": 1212,
            "h": 877,
            "display": 760,
            "full": true,
            "alt": "The Court Rule viewer: the rules in their outline on the left and a rule open on the right, with its citation ready to copy"
          }
        ]
      },
      {
        "title": "Research inside your drafts.",
        "text": "The same library works inside Smart Drafting and Precision Drafting. The cases and statutes in a draft are checked against the law as the papers are written, citations are put in the court's style, and any decision opens at its cited page without leaving the paper.",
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
    ]
  },
  {
    "slug": "legal-analysis",
    "side": true,
    "menu": "Legal Analysis",
    "blurb": "Analyze issues and draft stronger arguments.",
    "eyebrow": "Legal analysis",
    "title": "Analyze issues and draft stronger arguments.",
    "lead": "A second reader for every memorandum of law. Opus Juris reviews the whole brief for legal accuracy, the record behind each point, and the arguments the other side is likely to raise.",
    "description": "Legal analysis in Opus Juris: a full review of the memorandum of law for legal accuracy, record support and the other side's likely arguments.",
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
        "Weak spots flagged before filing.",
        "Gaps in the record, risky characterizations and unverified authorities are flagged for you to resolve, not discovered in the opposition papers."
      ],
      [
        "Suggestions, not just findings.",
        "Every weak passage comes with a proposed rewrite, shown marked up against your text so you see exactly what would change."
      ],
      [
        "Apply suggestions in one click.",
        "Click Apply and the paper is changed in place; undo puts it back. Skip any suggestion you do not want."
      ],
      [
        "New cases suggested.",
        "Where a point needs more support, the review suggests decisions that back it, ready to read and cite."
      ]
    ],
    "shots": [
      {
        "src": "s-analysis-apply.jpg",
        "w": 1320,
        "h": 1290,
        "display": 620,
        "full": true,
        "alt": "Suggestions from a review of a sample memorandum, each change marked up with an Apply button"
      }
    ],
    "sections": [
      {
        "side": true,
        "title": "Every argument, laid out point by point.",
        "text": "See the structure of the whole memorandum before you polish a sentence. The review reads the brief the way a judge or a law clerk would, and lays out each point so you can see whether it holds together.",
        "notes": [
          [
            "Each point with its heading.",
            "Every point of the memorandum as the court will read it, together with the causes of action it rests on and whether it is pressed outright or only in the alternative."
          ],
          [
            "Sub-arguments in order.",
            "Every step of the reasoning set out in sequence, from the admitted facts to the rule that applies, so a missing step or a leap in the logic shows at once."
          ],
          [
            "Facts and authorities behind each step.",
            "The record and the law each step relies on, named where they are used: the affidavit paragraph, the exhibit, the deposition page, the statute or the decision."
          ],
          [
            "The conclusion it reaches.",
            "What the court should do on that point, stated plainly at the end, so you can check that the relief requested follows from the argument made."
          ],
          [
            "How the drafting choices were made.",
            "Where a point is written as paragraphs rather than lettered headings, or an argument is held back, the review says why, so the structure is a choice and not an accident."
          ],
          [
            "Ready for the opposition.",
            "Read alongside the flags and the analysis, the outline shows where the other side will push and which points need the most support before filing."
          ]
        ],
        "shots": [
          {
            "src": "s-analysis-args.jpg",
            "w": 616,
            "h": 930,
            "display": 560,
            "full": true,
            "alt": "The arguments of a sample memorandum of law, point by point, with sub-arguments and the conclusion"
          }
        ]
      },
      {
        "title": "Analysis inside your drafts.",
        "text": "The same review works where the papers are written. In Smart Drafting it is part of the legal review of the first draft, beside the facts, the arguments and the flags. In Precision Drafting it opens next to the page as you write, and its suggestions apply to the paper in one click.",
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
    ]
  },
  {
    "slug": "collaborative-drafting",
    "menu": "Collaborative Drafting",
    "blurb": "The whole team on the same court paper.",
    "eyebrow": "Collaborative Drafting",
    "title": "The whole team on the same court paper.",
    "lead": "Attorneys and paralegals draft the same paper together. Highlight a passage, leave a note on it, and the team answers right beside the words, while each person's role decides what they may do.",
    "description": "Collaborative Drafting in Opus Juris: highlight a passage and leave a note for the team, reply in place, user roles for attorneys and paralegals, signatures applied only by permission, and each office address applied for its state and court.",
    "notes": [
      [
        "Highlight and note.",
        "Mark any passage on the page and leave a note on it in a color, so the next reader sees what needs attention."
      ],
      [
        "Reply as a team.",
        "A note opens when you point at it, and colleagues answer in the same thread until the passage is settled."
      ],
      [
        "Shown or hidden in a click.",
        "Turn the notes off to read the paper clean, and back on to keep working."
      ],
      [
        "Roles for every user.",
        "Attorneys, paralegals and staff each have a role, and the role decides what they can see and do."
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
    ],
    "shots": [
      {
        "src": "s-collab-page.jpg",
        "w": 1800,
        "h": 1200,
        "display": 1000,
        "alt": "A sample memorandum of law with highlighted passages and the notes the team left on them"
      }
    ],
    "sections": [
      {
        "title": "Every note in one place.",
        "text": "Each note shows who wrote it and when, in the color of its highlight, with the team's replies under it.",
        "max": 700,
        "shots": [
          {
            "src": "s-collab-notes.jpg",
            "w": 784,
            "h": 960,
            "display": 420,
            "alt": "The notes on a sample memorandum of law, with their replies"
          }
        ]
      }
    ]
  },
  {
    "slug": "transcript-analyzer",
    "menu": "Transcript Analyzer",
    "blurb": "Extract testimony insights with speed and clarity.",
    "eyebrow": "Transcript Analyzer",
    "title": "Extract testimony insights with speed and clarity.",
    "lead": "Finding what a witness said can take hours of reading. Ask a question and get the answer with its page and line, so you can cite testimony with confidence.",
    "description": "Transcript Analyzer in Opus Juris: ask what a witness said and get answers with page and line cites into the deposition or hearing transcript.",
    "notes": [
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
    "shots": [
      {
        "src": "s-transcript-full.jpg",
        "w": 1910,
        "h": 1050,
        "full": true,
        "display": 1100,
        "alt": "Transcript Analyzer on a sample deposition: a question, the answer with page and line cites, and the transcript beside it"
      }
    ]
  },
  {
    "slug": "exhibit-creator",
    "menu": "Exhibit Creator",
    "blurb": "Compile files into a polished labeled PDF.",
    "eyebrow": "Exhibit Creator",
    "title": "Compile files into a polished labeled PDF.",
    "lead": "Assembling exhibits by hand is slow and easy to get wrong. Opus Juris produces one clean, labeled binder, ready to file or serve.",
    "description": "Exhibit Creator in Opus Juris: compile the case documents into one labeled PDF with tab pages, Bates numbers and a list of exhibits.",
    "notes": [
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
    "shots": [
      {
        "src": "s-exhibit-full.jpg",
        "w": 1920,
        "h": 1050,
        "full": true,
        "display": 1100,
        "alt": "Exhibit Creator on a sample matter: lettered exhibits on the left, the list of exhibits in the preview on the right"
      }
    ]
  },
  {
    "slug": "discovery",
    "menu": "Discovery Exchange",
    "blurb": "Serve discovery and answer it, from one place.",
    "eyebrow": "Discovery exchange",
    "title": "Serve discovery and answer it, from one place.",
    "lead": "Discovery is volume work that eats attorney time. Opus Juris drafts the demands you serve and helps you answer the ones you receive, in the court's format.",
    "description": "Discovery in Opus Juris: interrogatories, notices to produce and requests for admission drafted from the pleadings, and responses with objections in the court's format.",
    "notes": [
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
    "shots": [
      {
        "src": "s-discovery-response.jpg",
        "w": 1892,
        "h": 1008,
        "full": true,
        "display": 1100,
        "alt": "Answering interrogatories in a sample matter: objections on the left, the response under each interrogatory"
      },
      {
        "src": "s-discovery-steps.jpg",
        "w": 1920,
        "h": 680,
        "full": true,
        "display": 1100,
        "alt": "Discovery for a sample matter: the steps across the top, the case summary and the sets to serve"
      }
    ],
    "sections": [
      {
        "title": "Served and answered, generated from your input.",
        "text": "Pick the case and the sets, and Opus Juris writes the demands you serve and the responses you owe, ready to sign in the court's format.",
        "max": 340,
        "shots": [
          {
            "src": "s-discovery.jpg",
            "w": 816,
            "h": 640,
            "display": 320,
            "full": true,
            "alt": "A preview of interrogatories generated for a sample matter"
          }
        ]
      }
    ]
  },
  {
    "slug": "case-explorer",
    "menu": "Case Explorer",
    "blurb": "Every file in the case, one question away.",
    "eyebrow": "Case Explorer",
    "title": "Every file in the case, one question away.",
    "lead": "Case files grow faster than anyone can read them. Case Explorer keeps every document of the matter in one place and answers questions about them, naming the document each answer comes from.",
    "description": "Case Explorer in Opus Juris: every document of the matter in one place, and answers about the case drawn from its files.",
    "shots": [
      {
        "src": "s-explorer-preview.jpg",
        "w": 1912,
        "h": 1115,
        "full": true,
        "display": 1100,
        "alt": "Case Explorer on a sample matter: the file list with motion and category badges, the AI chat box below, and the selected document open in the preview panel"
      }
    ],
    "notes": [
      [
        "One home for the matter.",
        "Pleadings, correspondence, discovery and exhibits, organized and shared with the team."
      ],
      [
        "Ask AI about the case.",
        "Type a question in the chat box and get facts, dates, deadlines and arguments answered from the case documents themselves."
      ],
      [
        "Scanned papers count too.",
        "Even scanned documents can be searched and asked about."
      ],
      [
        "Nothing gets lost.",
        "Everyone on the matter works from the same files."
      ],
      [
        "Sorted into motions.",
        "AI reads each document and files it under its motion, application or appeal, with a numbered, color-coded badge beside the file name."
      ],
      [
        "Case number and date on every file.",
        "Each file name starts with the firm's case reference number and the date, so the files read in order and none strays into another matter."
      ]
    ],
    "sections": [
      {
        "side": true,
        "picLeft": true,
        "ink": true,
        "title": "Which papers belong to which motion.",
        "text": "AI reads every document of the case and decides which motion, application or appeal it belongs to, so the lawyers see at a glance which papers go together.",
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
            "A letter for everything else.",
            "C complaint, A answer, S service, D discovery, L letters, N court notices, R transcripts, T trial, J judgment or order, P appeal, $ collection."
          ],
          [
            "Colors you can scan.",
            "Each category has its own color, and motions run from pink to purple, so the papers of one motion stand out in a long list."
          ],
          [
            "Filter and correct.",
            "Pick a motion in the filter to see only its papers. Anything the AI is unsure of is ringed for a lawyer to check, and a double-click changes it."
          ]
        ],
        "shots": [
          {
            "src": "s-explorer-badges.jpg",
            "w": 652,
            "h": 469,
            "display": 560,
            "full": true,
            "alt": "A close-up of the Case Explorer file list of a sample matter, each file with its colored motion or category badge"
          }
        ]
      },
      {
        "title": "Named by case and date.",
        "text": "Every file name starts with the case reference number and the date, as in 00998 - 2025-06-09 Verified Complaint. Uploads are prefixed the same way, so the papers of a case sort by date and each document shows the matter it belongs to."
      }
    ]
  },
  {
    "slug": "brief-validator",
    "side": false,
    "menu": "Brief Validator",
    "blurb": "Dissect any filing, yours or the other side's.",
    "eyebrow": "Brief validator",
    "title": "Dissect any filing, whoever wrote it.",
    "lead": "Drop in the other side's motion, a brief from co-counsel or a paper drafted years ago. Opus Juris checks every citation and analyzes the filing, whether or not it was built with Opus Juris.",
    "description": "Brief Validator in Opus Juris: check every citation and analyze any filing, including the opposing side's papers, whether or not it was drafted in Opus Juris.",
    "notes": [
      [
        "Any filing, any source.",
        "PDF or Word, drafted in Opus Juris or anywhere else: the other side's papers, a co-counsel draft or an old brief from the file."
      ],
      [
        "Every citation checked.",
        "Each case, statute and rule is found in the library, confirmed to exist and checked for style, with the decision one click away."
      ],
      [
        "The filing understood.",
        "A short summary of the case as the filing presents it: who the parties are, what is claimed and what is in dispute."
      ],
      [
        "Weak spots in the other side's papers.",
        "Legal errors, missing elements, conclusory defenses and the gaps you can press in your reply, set out point by point."
      ],
      [
        "Several files at once.",
        "Validate a whole set of papers together and download the results as one report."
      ]
    ],
    "shots": [],
    "pair": [
      {
        "src": "s-bv-analysis-half.jpg",
        "w": 705,
        "h": 890,
        "full": true,
        "alt": "The analysis of the opposing side's verified answer in a sample case: the bottom line, legal accuracy, and gaps and risks"
      },
      {
        "src": "s-bv-grid.jpg",
        "w": 1060,
        "h": 819,
        "full": true,
        "alt": "Every citation in a sample memorandum of law checked: each case found, valid, with its court and date"
      }
    ],
    "pairMax": 1240
  },
  {
    "slug": "word-add-in",
    "menu": "Word Add-in",
    "blurb": "Fine-tune your drafts in Word, with the same tools.",
    "eyebrow": "Word add-in",
    "title": "Prefer Word? Opus Juris works there too.",
    "lead": "If you like to fine-tune a draft in Word, Opus Juris goes with you. A Word add-in brings citation validation, legal analysis and the table of authorities into the document you already have open.",
    "description": "The Opus Juris Word add-in: citation validation, legal analysis, table of authorities generation and update, and an assistant inside Word.",
    "notes": [
      [
        "Seamless with your drafts.",
        "Papers drafted in Opus Juris open in Word ready to polish, and the add-in keeps working on them there."
      ],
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
      ],
      [
        "Short-form citations.",
        "Later references to the same authority switch to the short form the courts expect."
      ],
      [
        "An assistant on the selection.",
        "Highlight a passage and ask to tighten, formalize or strengthen it; the rewrite drops back into the document in one click."
      ]
    ],
    "side": true,
    "shots": [
      {
        "src": "s-word-citations.jpg",
        "w": 418,
        "h": 862,
        "display": 380,
        "full": true,
        "alt": "The Opus Juris pane in Word checking every citation in a sample memorandum of law: cases verified or flagged for review, statutes listed"
      }
    ],
    "sections": [
      {
        "title": "Every tool one click away, beside your document.",
        "text": "Legal analysis, citation review, short form citations and the table of authorities sit in one pane next to the page you are editing, with your snippets a search away.",
        "max": 520,
        "shots": [
          {
            "src": "s-word-buttons.jpg",
            "w": 435,
            "h": 250,
            "display": 480,
            "full": true,
            "alt": "The Opus Juris pane in Word: Legal Analysis, Citation Review, Short form citation, Table of Authorities, and a snippet search"
          }
        ]
      }
    ]
  },
  {
    "slug": "trial-toolkit",
    "menu": "Trial Toolkit",
    "blurb": "Walk into trial organized.",
    "eyebrow": "Trial Toolkit",
    "title": "Walk into trial organized.",
    "lead": "Trial preparation is scattered across calendars, motions, memoranda and exhibit lists. The Trial Toolkit keeps the whole trial in one place, so nothing is missed when it counts.",
    "description": "Trial Toolkit in Opus Juris: the trial's dates, motions, memoranda, daily logs and exhibits kept in one place.",
    "shots": [
      {
        "src": "s-trial-full.jpg",
        "w": 1600,
        "h": 970,
        "full": true,
        "display": 1100,
        "alt": "The case overview of a sample trial: judge, courtroom, trial and conference dates, opposing counsel"
      }
    ],
    "notes": [
      [
        "Every date in view.",
        "Trial, conference and filing deadlines together with the case."
      ],
      [
        "Motions tracked.",
        "Pretrial motions and where each one stands, in one list."
      ],
      [
        "A record of each day.",
        "Daily logs that keep the trial's story straight."
      ],
      [
        "Exhibits ready.",
        "Exhibits followed from the binder to the courtroom."
      ]
    ]
  },
  {
    "slug": "more",
    "menu": "And more",
    "blurb": "Everything else Opus Juris does for the firm.",
    "eyebrow": "And more",
    "title": "Built for the whole practice.",
    "lead": "Beyond drafting and research, Opus Juris takes care of the work around every matter, so the firm runs on one system instead of a dozen.",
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
        "Usage recorded per client, ready for the invoice."
      ],
      [
        "Private by design",
        "Each firm's data kept in its own private environment."
      ]
    ]
  }
];
