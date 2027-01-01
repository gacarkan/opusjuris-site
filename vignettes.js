// The product close-ups: small, readable pictures of the app drawn in HTML, so the words stay sharp at any size.
// A page places one with __V_NAME__ (build.js). Each shows what the app itself shows on the made-up sample matter
// (Harbor Point Supply LLC v. Meridian Fabrication Corp.) or on public law; never a real client's case, and never a
// screen the app does not have. No real links inside: a close-up may stand in a tile that is itself a link. The label is what a screen reader hears; the drawing itself is one image to it.
const v = (cls, label, html) => `<div class="v ${cls}" role="img" aria-label="${label}">${html}</div>`;
const ok = '<i class="ok"></i>', no = '<i class="no"></i>';
const row = (mark, name, cite) => `<div class="row">${mark}<span><b>${name}</b><small>${cite}</small></span></div>`;
const CASES = [
  row(ok, "Alvarez v. Prospect Hosp.", "68 N.Y.2d 320, 324 [1986]"),
  row(ok, "Hooper Assocs., Ltd. v. AGS Computers, Inc.", "74 N.Y.2d 487, 491 [1989]"),
  row(ok, "Interman Indus. Prods., Ltd. v. R.S.M. Electron Power, Inc.", "37 N.Y.2d 151, 153-154 [1975]"),
  row(ok, "Morrison Cohen Singer &amp; Weinstein, LLP v. Waters", "13 A.D.3d 51, 52 [1st Dep't 2004]"),
  row(ok, "Zuckerman v. City of New York", "49 N.Y.2d 557, 562 [1980]"),
];
// Opus in Word (the Word pages only; what they need beyond the shared styles is word-closeups.css). The document is a
// made-up one (Sample Supply Co. v. Meridian Example LLC). The authorities are public and cited as they are; where the
// words of one are shown, they are its own words, checked, and nothing is added to them: Ashcroft v. Iqbal, 556 U.S.
// 662, 678 (2009) and Fed. R. Civ. P. 8(a). Smith v. Jones, 999 F.3d 1234, is made up on purpose, to show what is not
// found; "Celotex Corp. v. Carter" is a wrong name on purpose, to show a name that does not match its citation.
const BOOKMARK = '<svg class="bm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z"/></svg>';
const COIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5"/></svg>';
const IQBAL_1 = 'To survive a motion to dismiss, a complaint must contain sufficient factual matter, accepted as true, to "state a claim to relief that is plausible on its face."';
const IQBAL_2 = "A claim has facial plausibility when the plaintiff pleads factual content that allows the court to draw the reasonable inference that the defendant is liable for the misconduct alleged.";
const IQBAL_3 = "Threadbare recitals of the elements of a cause of action, supported by mere conclusory statements, do not suffice.";
const quote = (cls, mark, words, cited, detail) => `<div class="q"><span class="qm ${cls}">${mark}</span><p class="qw">${words}</p><small>${cited}</small>${detail}</div>`;
module.exports = {
  WDESK: v("desk wdesk", "A brief open in Word with the Opus Juris pane beside it: eight tools, the token balance and the assistant's box",
    `<div class="paper"><h6>ARGUMENT</h6><p class="pt"><span>I.</span><u>THE COMPLAINT STATES A CLAIM FOR BREACH OF CONTRACT.</u></p><p>"${IQBAL_1.replace(/"/g, "'")}" <mark>Ashcroft v. Iqbal, 556 U.S. 662, 678 (2009).</mark> Sample Supply Co. pleads the agreement, the delivery of the goods on March 3 and the unpaid invoice.</p><p>"${IQBAL_3}" <mark>Id.</mark> The complaint does more than recite elements: it gives the dates, the amounts and the receipt that Meridian Example LLC signed. <mark>Fed. R. Civ. P. 8(a)(2).</mark></p></div><div class="card"><div class="cap"><b>Opus Juris</b><span class="bal">${BOOKMARK}${COIN}7.98</span></div><div class="tools">${["Analysis", "Citations", "Short Form", "ToA", "Opinions", "Statutes", "Quotations", "Privacy"].map((t) => `<span>${t}</span>`).join("")}</div><div class="ask">Ask about the selection or describe an edit<i class="go"></i></div></div>`),
  WCITES: v("card check", "The citations of a brief, validated: four found, Smith v. Jones, 999 F.3d 1234, not found, and one citation written with the wrong case name",
    `<div class="cap"><b>Citations in this document</b><span>4 found, 2 to check</span></div>${row(ok, "Ashcroft v. Iqbal", "556 U.S. 662 (2009)")}<div class="row bad">${no}<span><b>Smith v. Jones</b><small>999 F.3d 1234 (3d Cir. 2021)</small></span><em>Not found</em></div>${row(ok, "Bell Atlantic Corp. v. Twombly", "550 U.S. 544 (2007)")}<div class="row bad">${no}<span><b>Celotex Corp. v. Carter</b><small>477 U.S. 317 (1986)</small><small class="why">Wrong case name: in the citation database this citation is Celotex Corp. v. Catrett.</small></span></div>${row(ok, "28 U.S.C. § 1332", "U.S. Code")}${row(ok, "Fed. R. Civ. P. 12(b)(6)", "Federal Rules of Civil Procedure")}`),
  WQUOTES: v("card wquotes", "A quotation check: one quotation confirmed, one found at another page, and one worded differently, shown with the decision's own words",
    `<div class="cap"><b>Quotation check</b><span>3 quotations</span></div>${quote("good", "Confirmed", `"${IQBAL_3}"`, "Cited to Ashcroft v. Iqbal, 556 U.S. 662 at 678", "")}${quote("warn", "Found at another page", `"${IQBAL_2}"`, "Cited to Ashcroft v. Iqbal, 556 U.S. 662 at 679. Found at page 678.", "")}${quote("warn", "Worded differently", `"To survive a motion to dismiss, a complaint must contain <mark class="dif">enough</mark> factual matter, accepted as true, to 'state a claim to relief that is plausible on its face.'"`, "Cited to Ashcroft v. Iqbal, 556 U.S. 662 at 678", `<p class="qr"><b>The decision reads:</b> ${IQBAL_1.replace("sufficient", "<mark class=\"add\">sufficient</mark>")}</p>`)}`),
  WASSIST: v("card chat wassist", "The assistant in the pane: a sentence selected in the brief, an instruction to tighten it, and the revised sentence with Apply",
    `<p class="selq"><small>Selected in the document</small><mark class="sel">Meridian Example LLC never paid the invoice even though it took the goods and kept them.</mark></p><div class="bubble">Tighten this, and say when the goods were accepted.</div><div class="src"><i class="dot"></i>Assistant</div><p>Meridian Example LLC accepted the goods on March 3 and has not paid the invoice.</p><div class="acts"><span class="btnlet">Apply</span><span class="btnlet quiet">Copy</span></div><div class="ask">Ask about the selection or describe an edit<i class="go"></i></div>`),
  WOPINION: v("card reader wopinion", "Ashcroft v. Iqbal open in the pane at page 678, bookmarked, with its citing decisions and Copy citation",
    `<div class="ttl"><h6>Ashcroft v. Iqbal, <span>556 U.S. 662 (2009)</span></h6>${BOOKMARK}</div><div class="lks"><span>Citing decisions</span><span>Copy citation</span></div><p><span class="pg">*678</span>${IQBAL_1}</p><p>${IQBAL_2}</p><p>${IQBAL_3}</p>`),
  WRULE: v("card wrule", "Rule 8 of the Federal Rules of Civil Procedure open in the pane, with the library tree beside it",
    `<div class="tree"><span>U.S. Code</span><span>Code of Federal Regulations</span><span class="open">Federal Rules of Civil Procedure</span><span class="leaf">Rule 7</span><span class="leaf on">Rule 8</span><span class="leaf">Rule 9</span><span class="leaf">Rule 10</span></div><div class="sec"><div class="ttl"><h6>Fed. R. Civ. P. 8</h6>${BOOKMARK}</div><p><b>(a) Claim for Relief.</b> A pleading that states a claim for relief must contain:</p><p class="lv">(1) a short and plain statement of the grounds for the court's jurisdiction, unless the court already has jurisdiction and the claim needs no new jurisdictional support;</p><p class="lv">(2) a short and plain statement of the claim showing that the pleader is entitled to relief; and</p><p class="lv">(3) a demand for the relief sought, which may include relief in the alternative or different types of relief.</p></div>`),
  DESK: v("desk", "A memorandum of law on the page, beside the citation check: five cases, five valid",
    `<div class="paper"><h6>ARGUMENT</h6><p class="pt"><span>I.</span><u>HARBOR POINT HAS ESTABLISHED AS A MATTER OF LAW THAT MERIDIAN OWES THE $99,600 PRICE OF THE BRACKETS IT ACCEPTED.</u></p><p>A buyer accepts goods when, after a reasonable opportunity to inspect them, it signifies to the seller that they are conforming, fails to make an effective rejection, or "does any act inconsistent with the seller's ownership." <mark>UCC 2-606(1)(a)-(c).</mark> Rejection "must be within a reasonable time after" delivery and "is ineffective unless the buyer seasonably notifies the seller." <mark>UCC 2-602(1).</mark></p><p>When the buyer fails to pay the price as it becomes due, the seller may recover "the price . . . of goods accepted." <mark>UCC 2-709(1)(a).</mark> Meridian took all 2,400 brackets and installed them.</p></div><div class="card"><div class="cap"><b>Citation check</b><span class="pill good">5 of 5 valid</span></div>${CASES.join("")}</div>`),
  CHECK: v("card check", "A citation check: four authorities found, and Smith v. Jones, 999 F.3d 1234, could not be found",
    `<div class="cap"><b>Validation</b><span>4 found, 1 not found</span></div>${row(ok, "Ashcroft v. Iqbal", "556 U.S. 662 (2009)")}${row(ok, "Bell Atlantic Corp. v. Twombly", "550 U.S. 544 (2007)")}${row(ok, "Phillips v. County of Allegheny", "515 F.3d 224 (3d Cir. 2008)")}<div class="row bad">${no}<span><b>Smith v. Jones</b><small>999 F.3d 1234 (3d Cir. 2021)</small></span><em>Could not be found</em></div>${row(ok, "Fed. R. Civ. P. 12(b)(6)", "Federal Rules of Civil Procedure")}`),
  CHAT: v("card chat", "A question of law asked in an AI assistant, and the Opus Juris answer with its citations linked and checked",
    `<div class="bubble">In D.N.J., what is the pleading standard on a 12(b)(6) motion?</div><div class="src"><i class="dot"></i>Opus Juris</div><p>To survive Rule 12(b)(6), a complaint must allege sufficient facts to state a facially plausible claim, not merely labels, conclusions, or a formulaic recital of elements. <span class="cl">Ashcroft v. Iqbal, 556 U.S. 662, 678 (2009)</span>.</p><p>The Court identifies the claim's elements, disregards conclusory allegations, and determines whether the remaining well-pleaded facts plausibly establish entitlement to relief. <span class="cl">Connelly v. Lane Constr. Corp., 809 F.3d 780, 787-89 (3d Cir. 2016)</span>.</p><div class="foot">${ok}<span>Every authority checked against the library</span></div>`),
  READER: v("card reader", "The opinion in Ashcroft v. Iqbal open in full, in its own tab beside the rule and the statute",
    `<div class="tabs"><span class="on">Ashcroft v. Iqbal</span><span>Fed. R. Civ. P. 12</span><span>42 U.S.C. § 1983</span></div><h6>Ashcroft v. Iqbal, <span>556 U.S. 662 (2009)</span></h6><p><span class="pg">*678</span>To survive a motion to dismiss, a complaint must contain sufficient factual matter, accepted as true, to "state a claim to relief that is plausible on its face."</p><p>A claim has facial plausibility when the plaintiff pleads factual content that allows the court to draw the reasonable inference that the defendant is liable for the misconduct alleged.</p>`),
  FACTS: v("card facts", "The facts of the case, sorted into supporting and critical points",
    `<div class="cap"><b>Facts</b><span>23 points</span></div><ul><li><b>Agreement signed</b> January 6, 2025: Harbor Point sells Meridian 2,400 marine-grade aluminum brackets, $99,600 in total.</li><li><b>Written notice required</b> of any nonconformity within ten business days after delivery.</li><li><b>Payment due</b> in full 30 days after delivery.</li><li class="crit"><b>Fee clause is mutual:</b> if the motion fails and Meridian prevails, Meridian may seek its fees.</li><li><b>All 2,400 delivered</b> March 3, 2025, "Received in good order."</li></ul>`),
  CAPTION: v("paper caption", "A federal court caption, filled in from the case",
    `<h6>United States District Court</h6><p class="mid">FOR THE SOUTHERN DISTRICT OF NEW YORK</p><div class="cp"><div><p>HARBOR POINT SUPPLY LLC,</p><small>Plaintiff</small><p>MERIDIAN FABRICATION CORP.</p><small>Defendant</small></div><p>Civil Action No.<br><mark>1:26-cv-00998</mark></p></div>`),
  EDIT: v("paper edit", "A sentence selected on the page, with an instruction to revise it typed below",
    `<p>When the buyer fails to pay the price as it becomes due, the seller may recover "the price . . . of goods accepted." UCC 2-709(1)(a). <mark class="sel">Meridian took all 2,400 brackets and installed them.</mark></p><div class="ask">Tie this to the acceptance point and cite the delivery receipt<i class="go"></i></div>`),
  NOTES: v("card notes", "A comment thread between three colleagues beside a paper",
    `<div class="note"><b>Marcus Chen</b><p>Exhibit C is the March statement Meridian signed. Should we quote its acknowledgment here?</p></div><div class="note"><b>Julia Rivera, Esq.</b><p>Yes. Quote the signed line and cite Exhibit C.</p></div><div class="note"><b>Ada Okafor, Esq.</b><p>Agreed. I will add it to the exhibit list.</p></div>`),
  WORD: v("card word", "The Opus Juris panel in Word: the citations in the document, each checked",
    `<div class="cap"><b>Citations in this document</b></div>${row(ok, "Alvarez v. Prospect Hosp.", "68 N.Y.2d 320 [1986]")}${row(ok, "Interman Indus. Prods., Ltd.", "37 N.Y.2d 151 [1975]")}${row(ok, "Zuckerman v. City of New York", "49 N.Y.2d 557 [1980]")}`),
  ANALYSIS: v("card analysis", "An analysis of the brief: a gap in the argument, with suggested words to apply",
    `<div class="cap"><b>Gaps and risks</b></div><h6>Answer the latent defect argument before Meridian makes it.</h6><p>The brief relies on the ten business day notice period but never argues it is reasonable.</p><div class="sug"><p>Meridian gave no notice within ten business days, <mark class="add">a reasonable period for a defect its own Answer describes as surface pitting, visible on inspection.</mark></p><span class="btnlet">Apply</span></div>`),
  BRIEF: v("card brief", "A memorandum checked: five citations, five valid, none missing",
    `<div class="cap"><b>Memorandum of Law.docx</b><span class="pill good">Done</span></div><div class="nums"><div><b>5</b><small>Citations</small></div><div><b class="g">5</b><small>Valid</small></div><div><b>0</b><small>Not found</small></div></div>`),
  FILES: v("card files", "The files of one case, each named by date",
    `<div class="cap"><b>Harbor Point v. Meridian</b></div>${["2025-01-06 Supply Agreement", "2025-03-03 Delivery Receipt and Invoice 1187", "2025-06-09 Verified Complaint", "2025-07-14 Verified Answer", "2026-01-22 Deposition of Thomas Reyes"].map((f) => `<div class="file"><i class="doc"></i>${f}</div>`).join("")}<div class="ask">What are the parties' main arguments?<i class="go"></i></div>`),
  INTERROG: v("paper interrog", "Interrogatories drafted in the court's format",
    `<h6>INTERROGATORIES</h6><p class="n"><u>INTERROGATORY NO. 1:</u></p><p class="in">IDENTIFY each PERSON who negotiated or approved the AGREEMENT dated January 6, 2025 on behalf of Defendant, and STATE the role of each such PERSON.</p><p class="n"><u>INTERROGATORY NO. 2:</u></p><p class="in">IDENTIFY the purchasing manager of Defendant who signed the delivery receipt for the brackets on March 3, 2025.</p>`),
  TRANSCRIPT: v("card transcript", "A question about a deposition, answered with the page and line of the testimony",
    `<div class="bubble">What did the witness say about notice of defects?</div><p>Reyes testified that Harbor Point never received written notice that the brackets were defective: "Never. Not a letter, not an email, nothing." <span class="cl">5:11-13</span></p>`),
  EXHIBITS: v("card exhibits", "Exhibits A to D of one binder, labeled in order",
    `${[["A", "Supply Agreement"], ["B", "Delivery Receipt and Invoice No. 1187"], ["C", "Karen Holt email to Thomas Reyes"], ["D", "Demand letter"]].map((e) => `<div class="ex"><b>Exhibit ${e[0]}</b><span>${e[1]}</span></div>`).join("")}`),
  TRIAL: v("card trial", "The Trial Toolkit: the trial date, the pretrial conference and the courtroom of one case",
    `<div class="cap"><b>Harbor Point Trial</b></div><dl><div><dt>Pretrial conference</dt><dd>02/22/2027</dd></div><div><dt>Final pretrial order due</dt><dd>03/01/2027</dd></div><div><dt>Trial start</dt><dd>03/16/2027</dd></div><div><dt>Courtroom</dt><dd>Part 41, Room 570</dd></div></dl>`),
};

// The firm pages follow the same example case from filing to payment.
const heading = (title, status) => `<div class="cap"><b>${title}</b><span>${status}</span></div>`;
const entry = (name, note, status = "") => `<div class="row"><span><b>${name}</b><small>${note}</small></span>${status ? `<em>${status}</em>` : ""}</div>`;
const panel = (title, status, label, body) => v("card practice", label, heading(title, status) + body);
const ref = "01482";
const tokenRow = (name, scope) => `<div class="row">${ok}<span><b>${name}</b></span><em>${scope}</em></div>`;
const miniPage = (num, title) => `<div><div class="sheet"><b>${title}</b><div></div><div></div><small>HP00${num}</small></div>${num}</div>`;
const aging = [["Current", 650], ["1 to 30 days", 1250], ["31 to 60 days", 950], ["61 to 90 days", 250]];

Object.assign(module.exports, {
  CASELIVE: panel("Harbor Point v. Meridian", ref, "Case 01482 with an assigned task, a timesheet entry and a delivery expense",
    entry("File witness list", "Task · Morgan Lee · Due Feb 11", "In Review") +
    entry("Review witness testimony", "Timesheet · Morgan Lee · Feb 8", "1.5 hrs") +
    entry("Delivery", "Expense · Feb 8", "$50.00")),
  COLLABORATION: panel("Trial group", "3 members", "Trial group leader Morgan Lee asks Jordan to cover a hearing. Jordan confirms in the group chat.",
    entry("Morgan Lee", "Jordan Ellis and Taylor Bell", "Leader") +
    '<div class="message"><small>Morgan Lee · 9:30 am</small><strong>@Jordan</strong> Can you cover the pretrial conference?</div>' +
    '<div class="message"><small>Jordan Ellis · 9:32 am</small>Yes, I’ll be there.</div>'),
  CASEMAIL: panel("Harbor Point", ref, "Two filed emails about the pretrial conference and its case calendar entry",
    entry("Pretrial conference", "Email · Thomas Reyes · Feb 10", "9:30 am") +
    entry("Re: Pretrial conference", "Email · Morgan Lee · Feb 10", "10:05 am") +
    entry("01482 Pretrial conference", "Calendar · Feb 22 · Room 570", "11:00 am")),
  GROUPTASK: panel("Group tasks", "Trial group", "Trial group tasks assigned to individual members",
    entry("Review deposition", "Jordan Ellis · Feb 8", "Done") +
    entry("File witness list", "Morgan Lee · Feb 11", "In Review") +
    entry("Confirm witnesses", "Jordan Ellis · Feb 12", "Not Started")),
  PAGEORDER: panel("Organize pages", "3 pages", "Three numbered PDF pages with the delivery receipt selected",
    `<div class="sheets">${miniPage(1,"Agreement")}${miniPage(2,"Receipt")}${miniPage(3,"Invoice")}</div>`),
  SIGNEDDOC: panel("Signature request", "Complete", "Thomas Reyes signed the Harbor Point declaration on February 8",
    '<div class="sign-paper">Declaration of Thomas Reyes<div><i>Thomas Reyes</i><span>Feb 8, 2027</span></div></div>' +
    row(ok, "Thomas Reyes", "Signed on Feb 8 at 2:24 pm")),
  BILLING: panel("Invoice 1042", "Harbor Point", "Harbor Point invoice for 600 dollars in time and 50 dollars in expenses",
    entry("Review witness testimony", "1.5 hours at $400", "$600.00") +
    entry("Delivery", "Expense", "$50.00") + entry("Balance due", "Invoice 1042", "$650.00")),
  TRUSTLEDGER: panel("Harbor Point", "Client ledger", "Client ledger with a 5,000 dollar deposit and a 650 dollar payment",
    entry("Deposit", "Feb 1 · Wire", "+$5,000") + entry("Invoice 1042", "Feb 28 · Payment", "−$650") +
    entry("Balance", "Feb 28", "$4,350")),
  AGECHART: panel("Receivables", "$3,100", "Receivables by age in the sample firm, with 1,250 dollars overdue by up to 30 days",
    `<div class="age">${aging.map(([period, amount]) => `<span>${period}</span><div><i style="width:${amount/12.5}%"></i></div><b>$${amount.toLocaleString("en-US")}</b>`).join("")}</div>`),
  CONNECTORS: panel("QuickBooks Online", "Connected", "Harbor Point is linked to a customer and a trust account, and invoice 1042 has posted",
    tokenRow("Harbor Point Supply LLC", "Linked") + tokenRow("Trust account · 01482", "Linked") + tokenRow("Invoice 1042", "Posted")),
});
