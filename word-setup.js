// The Opus in Word setup guide (/word-setup): how a person adds Opus Juris to Microsoft Word on Windows and signs in.
// build.js renders it through word-setup-page.html, with the same step as the MCP setup guide (setup.js).
//
// A step: title and text (HTML). No pictures yet: the MCP guide's rule holds here too (real screenshots only, never a
// drawing of someone else's screen), and none of the Word pane has been taken. To add one, give the step `file`,
// `alt` and `need` as in setup.js and put the picture in img/.
//
// What the installer does is taken from the installer itself (opusjuris-billing/installer/opus-juris-word.nsi): it adds
// the Opus Juris group to Word's Home tab for one Windows account, needs no administrator rights, installs nothing
// else, and is listed in Windows as "Opus Juris Word". Installing again on the same computer keeps that computer's
// place among the person's two.
module.exports = {
  steps: [
    { title: "Get the installer.",
      text: "You receive the installer after you sign up. It is a small file." },
    { title: "Close Word and run the installer.",
      text: "Open the file and click <b>Install</b>. It adds the Opus Juris group to Word's Home tab, for your Windows account on this computer. It needs no administrator rights and installs nothing else." },
    { title: "Open Word and press Draft.",
      text: "On the <b>Home</b> tab, find the <b>Opus Juris</b> group and press <b>Draft</b>. The pane opens beside your document." },
    { title: "Sign in with your email.",
      text: "Enter your email address, then the code we send to it. There is no password." },
    { title: "See your balance.",
      text: "Your token balance shows at the top of the pane. You are ready to work." },
  ],
  // What is worth knowing once it runs.
  after: [
    ["Updates arrive by themselves.", "The pane is always current. There is nothing to reinstall."],
    ["Two computers for each person.", "Run the installer on your second computer and sign in with the same email. Your bookmarks and favorite jurisdictions follow your account."],
    ["Share your tokens.", "Press your balance at the top of the pane to open <b>Account</b>, then <b>Who shares my tokens</b>, and invite each person by email. Each one signs in with their own account. You see each person's use, and you can remove someone."],
    ["Remove it.", "In Windows, open <b>Settings</b>, then <b>Apps</b>, and uninstall <b>Opus Juris Word</b>. The Opus Juris group leaves the Home tab when Word is closed and opened again."],
  ],
  // What can go wrong, answered where the person is looking.
  troubles: [
    ["The Opus Juris group is not on the Home tab.", "Word reads its add-ins when it starts. Close every Word window and open Word again."],
    ["I do not have administrator rights on my computer.", "You do not need them. The installer adds Opus Juris to Word for your own Windows account only."],
    ["The code did not arrive.", "It goes to the email address you entered. Look in your spam folder."],
    ["Can I use it on a third computer?", "Each person may use Opus in Word on two computers. Installing again on a computer you already use does not count as a new one. To move to a new computer, open <b>Account</b> in the pane and remove one of your two."],
  ],
};
