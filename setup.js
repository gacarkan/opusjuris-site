// The setup guide (/mcp-setup): how a member adds Opus Juris to Claude or ChatGPT. build.js renders it through
// mcp-setup-page.html. Written to end the "how do I add it" emails (the owner, 2026-12-29).
//
// Each app has two ways in. `listed`: find Opus Juris in the app's own directory. `address`: add it by its address,
// which works whether or not it is listed. Which one leads is the LISTED setting in build.js; the other is offered
// under it. Then the same Opus Juris sign-in for both, and a first question.
//
// A step: title, text (HTML), and a picture. `file` names the picture: when img/<file>.png or .jpg exists, the step
// shows it; until then `need` says what the picture should show, and `node build.js --gaps` draws a marked box there
// (an ordinary build shows the step without a picture). `spot` rings one place on the picture, in percent from its
// left and top. `half` shows a picture taken at double size at half its width. `copy` puts the address under the
// text with a Copy button.
// Pictures of Claude and ChatGPT are real screenshots, cropped to the part that matters, with nothing personal in
// them. Never a drawing of their screens, and never a screen showing something that is not there yet.
const ADDRESS = "https://api.opusjuris.com/mcp";
const signIn = (app) => [
  { title: "Choose MCP member.", file: "setup-signin-1", half: true, spot: [50, 85, 1],
    alt: "The Opus Juris sign-in page, opened from " + app + ": the form for firms, with the link MCP member? Sign in with your email under the Sign in button",
    text: "The Opus Juris sign-in page opens on the form for law firms, which asks for a client code. You do not need one. Click <b>MCP member? Sign in with your email</b>, under the Sign in button." },
  { title: "Enter the email you joined with.", file: "setup-signin-2", half: true,
    alt: "The member sign-in: one box for the email, and the button Email me a code",
    text: "Then click <b>Email me a code</b>." },
  { title: "Type the six-digit code.", file: "setup-signin-3", half: true,
    alt: "Six boxes for the code, under the words Code sent to and the email address",
    text: "We email it to you at once. When the sixth digit is in, you are signed in and sent back to " + app + "." },
];
const ASK = "In D.N.J., what is the pleading standard on a 12(b)(6) motion, and what can the court look at beyond the complaint?";
module.exports = {
  ADDRESS,
  apps: [
    {
      id: "claude", name: "Claude", directory: "Claude's connector directory",
      plan: "On a Team or Enterprise plan, an Owner adds Opus Juris once under <b>Organization settings</b>, then <b>Connectors</b>. After that, each person clicks <b>Connect</b> in their own connectors.",
      listed: [
        { title: "Open your connectors.", file: "setup-claude-1", need: "Claude's Settings, with Connectors open.",
          text: "In Claude, open <b>Settings</b>, then <b>Connectors</b>." },
        { title: "Find Opus Juris.", file: "setup-claude-listed-2", need: "Claude's connector directory with Opus Juris found by search. Can only be taken once Opus Juris is listed.",
          text: "Choose <b>Browse connectors</b> and search for <b>Opus Juris</b>." },
        { title: "Click Connect.", file: "setup-claude-listed-3", need: "The Opus Juris entry in Claude's directory, with its Connect button. Once it is listed.",
          text: "Claude opens the Opus Juris sign-in page." },
      ],
      address: [
        { title: "Open your connectors.", file: "setup-claude-1", need: "Claude's Settings, with Connectors open.",
          text: "In Claude, open <b>Settings</b>, then <b>Connectors</b>." },
        { title: "Choose Add custom connector.", file: "setup-claude-2", need: "The Add menu open, showing Add custom connector.",
          text: "Select <b>Add</b>, then <b>Add custom connector</b>." },
        { title: "Enter the Opus Juris address.", file: "setup-claude-3", need: "The Add custom connector box with the Opus Juris address typed in, before Continue.", copy: true,
          text: "Paste this address. If Claude asks for a name, type <b>Opus Juris</b>. Then click <b>Continue</b>." },
        { title: "Keep the settings Claude finds, and click Add.", file: "setup-claude-4", need: "The same box after Continue: the name and the sign-in settings marked Detected, and the Add button.",
          text: "Claude reads the sign-in settings from Opus Juris and marks them <b>Detected</b>. Leave them as they are." },
        { title: "Click Connect.", file: "setup-claude-5", need: "Opus Juris in the list of connectors, with its Connect button.",
          text: "Opus Juris now shows in your connectors. Click <b>Connect</b>, and Claude opens the Opus Juris sign-in page." },
      ],
      signIn: signIn("Claude"),
      ask: { title: "Ask your first question.", file: "mcp-howto-research", wide: true,
        alt: "A research answer from Opus Juris in a Claude chat, with every citation linked",
        text: "Start a new chat and check that Opus Juris is turned on in the tools menu. Then ask, naming the jurisdiction and the court.", say: ASK },
    },
    {
      id: "chatgpt", name: "ChatGPT", directory: "ChatGPT's plugin directory",
      plan: "On a Business or Enterprise plan, an admin or owner adds Opus Juris for the workspace first.",
      listed: [
        { title: "Open Plugins.", file: "setup-chatgpt-1", need: "ChatGPT with Plugins open.",
          text: "In ChatGPT, open <b>Plugins</b>." },
        { title: "Find Opus Juris.", file: "setup-chatgpt-listed-2", need: "ChatGPT's plugin directory with Opus Juris found by search. Can only be taken once Opus Juris is listed.",
          text: "Search for <b>Opus Juris</b>." },
        { title: "Add it.", file: "setup-chatgpt-listed-3", need: "The Opus Juris entry in ChatGPT's directory, with the button that adds it. Once it is listed.",
          text: "ChatGPT opens the Opus Juris sign-in page." },
      ],
      address: [
        { title: "Open Plugins.", file: "setup-chatgpt-1", need: "ChatGPT with Plugins open.",
          text: "In ChatGPT, open <b>Plugins</b>." },
        { title: "Choose Add custom MCP server.", file: "setup-chatgpt-2", need: "The plus button's menu open, showing Add custom MCP server.",
          text: "Select the plus button, then <b>Add custom MCP server</b>." },
        { title: "Name it and enter the address.", file: "setup-chatgpt-3", need: "The form with the name Opus Juris and the address typed under Connection.", copy: true,
          text: "Type <b>Opus Juris</b> as the name. Under <b>Connection</b>, paste this address." },
        { title: "Confirm and create.", file: "setup-chatgpt-4", need: "The same form lower down: the sign-in method, the box I understand and want to continue ticked, and Create as a plugin.",
          text: "For the sign-in method, choose <b>OAuth</b>. Tick <b>I understand and want to continue</b>, then select <b>Create as a plugin</b>." },
        { title: "Install it.", file: "setup-chatgpt-5", need: "The new Opus Juris plugin with the button that installs it.",
          text: "Install the plugin ChatGPT has made. ChatGPT opens the Opus Juris sign-in page." },
      ],
      signIn: signIn("ChatGPT"),
      ask: { title: "Ask your first question.", file: "setup-chatgpt-ask", need: "A ChatGPT chat with Opus Juris chosen and a research answer showing.",
        text: "Start a new chat, type <b>@</b> and choose Opus Juris. Then ask, naming the jurisdiction and the court.", say: ASK },
    },
  ],
  // What people write to us about, answered where they are looking.
  troubles: [
    ["The sign-in page asks for a client code.", "That form is for law firms. Click <b>MCP member? Sign in with your email</b>, the link under the Sign in button."],
    ["It says no MCP membership uses that email.", "Sign in with the same email you joined with. If you have not joined yet, <a href=\"https://app.opusjuris.com/join/\">start your free trial</a> first."],
    ["The code did not arrive.", "It goes to the email you joined with. Look in your spam folder. For a new code, start the connection again from your app."],
    ["The sign-in page says it expired.", "It waits only a short time. Go back to your app and click Connect again."],
    ["I am on a team or company plan and cannot add it.", "On those plans an owner or admin adds Opus Juris for everyone first. Send them this page."],
    ["It connected, but my assistant does not use it.", "Check that Opus Juris is turned on for the chat, then say so in your question: start it with \"Using Opus Juris\"."],
    ["A third device is refused.", "A membership runs on two devices or connections at the same time. A third is refused until one of the others has gone unused for a short while."],
  ],
};
