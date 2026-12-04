# Anthropic's Official Features for Using Claude as a Remote Assistant (Android phone -> office Windows PC), as of December 2026

Scope: what Claude's own products can and cannot do against six requirements: (1) live two-way voice from phone; (2) start new Claude sessions on the PC and hand them jobs; (3) see/read existing Claude chats or sessions; (4) persistent memory; (5) many jobs in parallel; (6) control the Windows PC (files, apps, browser). Research date: 2026-12-04.

**Most important finding: Dispatch, the feature that best fit this use case, is being retired starting about December 7, 2026, and is closed to new users. Its official successor is "Projects" (public beta, gradual rollout on Pro/Max/Ultra, with a waitlist), and Projects can run a thread on your own PC through Remote Control.**

## Dispatch (Cowork): how it works, availability, child sessions, past chats, memory, voice

### Takeaway
Dispatch is one persistent phone-to-desktop conversation. It splits a job into child Cowork or Code sessions on your desktop (Windows supported), has memory, and supports computer use. It is being retired in stages and is not available to new users, and no official page mentions voice for it. A user who does not already have Dispatch cannot adopt it.

### Cited Findings
- **Retirement:** "Dispatch is being retired." It "turns off for accounts in stages." Users get a notice 7 days before it turns off for them, and export options stay at least 30 days after the notice. — [Claude Help Center 13947068](https://support.claude.com/en/articles/13947068)
- Claude Code docs: "Dispatch is being retired and isn't available to new users." — [Claude Code docs: Remote Control](https://code.claude.com/docs/en/remote-control); [Claude Code docs: Desktop](https://code.claude.com/docs/en/desktop)
- **Start date (secondary sources only):** press reports say the staged shutdown starts December 7, 2026, citing an Anthropic email of December 1, 2026. Anthropic's help page gives no universal date. — [Inside.com.tw](https://www.inside.com.tw/article/43058-anthropic-retiring-claude-dispatch-december-7-projects-beta-copy-download-data); [Lapaas Voice](https://lapaasvoice.com/anthropic-to-shut-down-claude-dispatch-from-december-7-users-told-to-save-chats/); [techpp](https://techpp.com/?p=259153)
- **After shutdown:** the mobile Dispatch tab becomes read-only. Scheduled tasks stored on the computer stop, and tasks already moved to the cloud keep running. Memory and chat history do not migrate automatically. "Copy to project" (Pro/Max/Ultra) creates a private "Claude Dispatch" project, and "Download files" saves a zip. — [Help Center 13947068](https://support.claude.com/en/articles/13947068)
- **Availability before retirement:** "Limited beta on some Pro, Max, Ultra, and Team plans", "not available to new users". Needs both Claude Desktop and the Claude mobile app. — [Help Center 13947068](https://support.claude.com/en/articles/13947068)
- **Launch:** Dispatch launched as a research preview for Pro and Max on March 23, 2026, and was extended to Claude Code at the same time. — [Claude blog: Dispatch and computer use](https://claude.com/blog/dispatch-and-computer-use)
- **Platforms:** desktop on macOS, Windows x64 and Linux. Computer use is not available on Linux. — [Help Center 13947068](https://support.claude.com/en/articles/13947068). The Cowork docs list "Pro, Max, or Ultra plan and the latest Claude Desktop app on macOS or Windows." — [Cowork docs: Dispatch](https://claude.com/docs/cowork/guide/dispatch)
- **How it works:** the computer must be awake and Claude Desktop open. It uses "one persistent thread that doesn't reset", so you can't start new threads or manage multiple threads. — [Help Center 13947068](https://support.claude.com/en/articles/13947068)
- **Child sessions:** "the Dispatch agent breaks it into tasks, runs each one as a separate Cowork or Code session". Coding work goes to Code in an existing workspace, and knowledge work goes to a Cowork project. "You converse with one Dispatch agent, but it can run many child tasks beneath that conversation. Child tasks don't spawn further children." — [Cowork docs: Dispatch](https://claude.com/docs/cowork/guide/dispatch)
- **Task states:** Running, Awaiting input, Awaiting answer, Completed, Error, Archived. Permission prompts are forwarded to the user and auto-denied after 10 minutes without a reply. — [Cowork docs: Dispatch](https://claude.com/docs/cowork/guide/dispatch)
- **Notifications:** push notifications go to the phone when a task finishes or needs approval. — [Help Center 13947068](https://support.claude.com/en/articles/13947068)
- **Memory:** Dispatch "retains context across tasks and learns your preferences". The user can view, edit and delete it. — [Help Center 13947068](https://support.claude.com/en/articles/13947068)
- **Computer use:** Dispatch can operate desktop apps such as Excel and dashboards. In Dispatch-spawned Code sessions, "App approvals in those sessions expire after 30 minutes and re-prompt." — [Help Center 13947068](https://support.claude.com/en/articles/13947068); [Claude Code docs: Desktop](https://code.claude.com/docs/en/desktop)
- **Voice:** none of the official Dispatch pages (help article, Cowork docs, launch blog) mention voice. — [Help Center 13947068](https://support.claude.com/en/articles/13947068); [Cowork docs](https://claude.com/docs/cowork/guide/dispatch); [Blog](https://claude.com/blog/dispatch-and-computer-use)

### Inferences
- Before the retirement, Dispatch met requirements 2, 4, 5 (as parallel child tasks) and 6 on Windows, but not 1 (voice). It is now effectively off the table for new setups.
- The successor docs and pages say nothing about Dispatch reading the user's ordinary claude.ai chat history.

### Gaps
- No official Anthropic page with the exact December 7 date was found. That date comes from press quoting an email.
- No official statement on whether Dispatch could search regular claude.ai past chats.

## Projects (Dispatch successor), Remote Control, the "Let your phone and claude.ai start sessions here" setting, and computer use on Windows

### Takeaway
The official way to dispatch jobs from a phone to an office PC in December 2026 is Projects plus Remote Control. A project conversation, usable from the Android app, starts parallel threads. Threads run in the cloud by default, or on your PC when you turn on Desktop's **Let your phone and claude.ai start sessions here** (or run `claude remote-control`). Projects is in public beta with a gradual rollout and waitlist on Pro/Max/Ultra. Computer use in the Code tab works on Windows for Pro/Max/Ultra, but not on Team/Enterprise.

### Cited Findings
- **Projects:** "Projects are in public beta on Pro, Max, Ultra, Team, and Enterprise plans." On Pro, Max and Ultra, "Projects are rolling out gradually. If you don't see the Projects item, join the waitlist." — [Claude Code docs: Projects](https://code.claude.com/docs/en/claude-projects)
- "A project is one ongoing conversation where Claude coordinates a stream of related work… it starts a thread for each task." "Threads run in parallel, and you can check on them and steer them from your phone. Each one is a cloud session unless you let Claude run it on your computer." — [Projects docs](https://code.claude.com/docs/en/claude-projects)
- Projects are usable at claude.ai/code, in the desktop app's Code tab, and in the Claude mobile app for iOS and Android. They are not available in the terminal CLI, VS Code or JetBrains. — [Projects docs](https://code.claude.com/docs/en/claude-projects)
- **Run a thread on your own computer:** in Desktop, open **Settings > Code** (or **Settings > Claude Code**), turn on **Let your phone and claude.ai start sessions here**, and add the folder to the list under that switch. "Threads can run on this computer while the app is open." Alternatively, run `claude remote-control` in the folder (`--spawn worktree` gives each thread its own worktree). This needs Claude Code v2.1.302+. — [Projects docs](https://code.claude.com/docs/en/claude-projects)
- A local thread uses the machine's files, tools, MCP servers, hooks and permission rules. It "Starts with the project's instructions, but not with its memory files loaded", and it "Runs only while that computer is awake with Remote Control turned on". Local threads run in auto mode where available. There is a **Keep this computer awake for Remote Control** setting. — [Projects docs](https://code.claude.com/docs/en/claude-projects)
- **Cost:** "You reach your usage limits sooner with a project than with a single session." Threads that hit limits auto-continue after the reset by default. — [Projects docs](https://code.claude.com/docs/en/claude-projects)
- **Remote Control:** connects claude.ai/code or the Claude iOS/Android app to a Claude Code session running on your machine, using your full local environment (files, MCP servers, tools). It is available on Pro, Max, Ultra, Team and Enterprise, not with API keys. On Team/Enterprise, an Owner must enable it. — [Remote Control docs](https://code.claude.com/docs/en/remote-control)
- **Multiple sessions:** server mode (`claude remote-control`) runs multiple concurrent sessions: "`--capacity <N>` Maximum number of concurrent sessions. Default is 32." Spawn modes are `same-dir`, `worktree` and `session`. Outside server mode, each process supports one remote session. — [Remote Control docs](https://code.claude.com/docs/en/remote-control)
- The Desktop toggle **Connect new sessions to Remote Control** (Settings > Code) makes local sessions appear in claude.ai/code and the mobile apps. — [Desktop docs](https://code.claude.com/docs/en/desktop); [Remote Control docs](https://code.claude.com/docs/en/remote-control)
- Remote Control sends mobile push notifications. The local process must keep running, and in server mode it exits after about 10 minutes of network outage. — [Remote Control docs](https://code.claude.com/docs/en/remote-control)
- Remote Control is unaffected by the Dispatch retirement (secondary sources). — [grandlinux](https://www.grandlinux.com/en/blogs/claude-dispatch-retirement.html); [techpp](https://techpp.com/?p=259153)
- **Computer use on Windows:** "Computer use in the Code tab is available on macOS and Windows and requires a Pro, Max, or Ultra plan. It is not available on Team or Enterprise plans." To enable it, turn on **Enable computer use** in Settings; on Windows "the toggle takes effect immediately." Access is tiered by app category: View only (browsers, trading platforms), Click only (terminals, IDEs), and Full access (most other apps). Claude prefers connectors, Bash and the Browser pane over screen control. — [Desktop docs](https://code.claude.com/docs/en/desktop)
- Anthropic calls computer use "early" and says it "may need retries" and is slower than direct integrations. Claude asks permission before using new apps. — [Claude blog, Mar 23 2026](https://claude.com/blog/dispatch-and-computer-use)
- Claude Desktop ships Windows x64 and ARM64 installers. On Windows, Desktop doesn't read PowerShell profiles. — [Desktop docs](https://code.claude.com/docs/en/desktop)

### Inferences
- For an office Windows PC, the official path is: Claude Desktop with **Let your phone and claude.ai start sessions here** on, the relevant folders added, computer use enabled, and the PC kept awake. The user then creates a Project from the Android app and asks for tasks to run "on my computer". This covers requirements 2, 5 and 6, subject to Projects beta access.
- Browser control on Windows is "View only" through computer use. Browser actions therefore depend on other tools (the Desktop Browser pane, or Claude in Chrome) rather than clicking. This is a meaningful limit for requirement 6.
- Computer use is excluded on Team/Enterprise. If the office PC is on a company Team/Enterprise seat, requirement 6 via screen control is blocked, and the Owner must also enable Remote Control.

### Gaps
- The Projects docs don't say explicitly whether computer use is available inside Projects threads run on the local PC. It is documented for Code-tab sessions, so it is likely but unconfirmed.
- No official mention of Projects working in voice mode.

## Claude mobile voice mode: tools, memory, past chats, reach to desktop or Dispatch; voice in Cowork/Code (GitHub issues)

### Takeaway
Real two-way voice mode exists on Android (beta upgrade July 23, 2026). It can use web search and connectors such as Gmail, Calendar and Slack. It is a chat-surface feature only: "In Claude Cowork and Claude Code, only dictation is available, not voice mode." No official feature lets voice mode drive Code sessions, Remote Control, Projects or Dispatch. User requests for this remain open or were closed without any Anthropic response.

### Cited Findings
- **Platforms and plans:** voice mode runs on iOS, Android, Desktop and the web, and is "built to work best from your phone." On Android, tap the sound-wave icon next to the mic. It is available on all plans (Free, Pro, Max, Ultra, Team, Enterprise). Hands-free mode is the default, with push-to-talk optional. — [Help Center: voice mode 11101966](https://support.claude.com/en/articles/11101966)
- **Tools:** "Voice mode can use web search and connected tools such as Gmail, Google Calendar, Google Docs, and Slack." Free users get 1 connected tool. — [Help Center 11101966](https://support.claude.com/en/articles/11101966)
- **Cowork and Code:** "In Claude Cowork and Claude Code, only dictation is available, not voice mode." The help page also says that in the "new Claude experience" voice mode works in any conversation, "including ones where Claude is working on a task". — [Help Center 11101966](https://support.claude.com/en/articles/11101966)
- **July 2026 upgrade:** dated July 23, 2026, voice mode runs on Opus, Sonnet and Haiku using "the fastest version" of the chosen model. It reaches Gmail, Slack, Google Calendar and Canva, and asks permission before using connected tools. It is in beta on mobile, desktop and web, and counts toward usage limits. — [Claude blog: Think through hard problems in voice mode](https://claude.com/blog/think-through-hard-problems-in-voice-mode); [TechCrunch Jul 23 2026](https://techcrunch.com/2026/07/23/anthropic-updates-claude-voice-mode-with-more-capable-models/)
- **Models:** "Claude Fable is not currently available in voice mode." Non-English languages are in beta. — [Help Center 11101966](https://support.claude.com/en/articles/11101966)
- **Memory in voice:** the memory article says that to start a voice chat *without* memory on mobile, you turn memory off before tapping voice. This implies memory applies in voice chats by default. — [Help Center 11817273](https://support.claude.com/en/articles/11817273)
- **Issue #76097**, "continuous voice conversation mode (like mobile app) in Desktop/Cowork" (opened Jul 9, 2026, platform:windows): closed "not planned" by the stale bot on Oct 19, 2026, with no Anthropic staff reply. The thread quotes the support doc: "while dictation is available in Claude Cowork and Code, voice mode is not." — [GitHub #76097](https://github.com/anthropics/claude-code/issues/76097)
- **Issue #108890**, "Desktop app: two-way voice chat with any session of a project" (opened Nov 10, 2026): OPEN, about 19 thumbs-up, no staff reply. It states Claude Code voice is dictation only (`/voice` in the CLI, the mic button in VS Code) with no spoken replies, and asks for voice via Remote Control on mobile. — [GitHub #108890](https://github.com/anthropics/claude-code/issues/108890)
- **Issue #25115**, "Claude Code Mobile Companion — Remote Session Control & Voice Input" (Feb 11, 2026): closed "not planned" as a duplicate and stale on Apr 21, 2026, then locked. No staff reply. Users pointed to third-party tools (claude-relay, C3Poh, pikiclaw). — [GitHub #25115](https://github.com/anthropics/claude-code/issues/25115)
- **Claude Code `/voice`:** push-to-talk dictation launched in March 2026 with a partial rollout (secondary source). — [dev.to](https://dev.to/raxxostudios/claudes-biggest-week-yet-computer-use-channels-and-voice-mode-1nli)

### Inferences
- Requirement 1 is met only in the regular Claude chat. That chat can use connectors and web search, but it cannot start or steer Code/Remote Control/Projects sessions on the PC by voice. In Code and Remote Control sessions from the phone, the user can at most dictate (speech-to-text) and read replies.
- The "new Claude experience" line suggests voice may work in some task-running conversations. Its scope is unclear, and it conflicts with the explicit "only dictation" statement for Cowork/Code. Treat it as unconfirmed for PC-control use.

### Gaps
- No official statement on whether voice mode can call "search past chats".
- No roadmap or announcement of two-way voice for Code, Cowork, Remote Control or Projects was found.
- "Claude Duet" (a proactive agent, reportedly October 2026) appeared only in a search-result teaser and was not verified. The memory article does mention a "Claude Duet" toggle tied to chat search. — [Help Center 11817273](https://support.claude.com/en/articles/11817273)

## Memory and "search past chats": can Dispatch, Code or Projects read old chats?

### Takeaway
Chat memory and past-chat search exist on paid plans, but they are separate from coding-agent memory. Local Cowork doesn't use account memory. Projects have their own file-based project memory (which local threads don't load). The one official bridge is "Move to project" (rolling out on Pro and Max), which copies a claude.ai chat or cloud session into a project thread. Projects can also read a Remote Control session's transcript via "Continue in project", unless Trusted Devices is on.

### Cited Findings
- **Search past chats:** available on Pro, Max, Ultra, Team and Enterprise on web, Desktop and mobile. Searches appear as tool calls and cover non-project chats plus each project's own chats. It is on by default and toggled with "Search and reference chats". — [Help Center 11817273](https://support.claude.com/en/articles/11817273)
- **Memory:** on by default for Free, Pro, Max and Ultra. Claude saves it as topics during chats, with background review on paid individual plans. Each project has separate memory. — [Help Center 11817273](https://support.claude.com/en/articles/11817273)
- **Cowork:** "Cowork sessions that run locally on your computer don't use memory". Memory is shared with Chat only when Cowork runs in the cloud. — [Help Center 11817273](https://support.claude.com/en/articles/11817273)
- **Projects:** project memory is files with a `MEMORY.md` index that every cloud thread reads. It is separate from Claude Code's local auto memory and CLAUDE.md. If memory is off in claude.ai settings, Claude can't use project memory. Local threads don't load the memory files. — [Projects docs](https://code.claude.com/docs/en/claude-projects)
- **Move to project:** "You can move a claude.ai chat or a cloud session into a project, where it continues as a thread… Move to project is rolling out gradually on Pro and Max plans." The thread starts from a copy, and the original is archived. — [Projects docs](https://code.claude.com/docs/en/claude-projects)
- **Continue in project:** for cloud sessions and for local sessions connected via Remote Control, Claude reads the session and picks up. "Claude can't read the transcript of a session that connected while the Require trusted devices setting was on." — [Projects docs](https://code.claude.com/docs/en/claude-projects)
- **Agent SDK:** the SDK loads memory from `.claude/` and `~/.claude/` like Claude Code. — [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)

### Inferences
- Requirement 3 is only partially met. No documented feature lets a Code, Remote Control or Projects thread freely search the user's whole claude.ai chat history. Chats must be moved or copied in one at a time, or read from the chat surface.
- Requirement 4 is met per surface: chat memory, project memory, and local CLAUDE.md/auto memory. These stores are not unified.

### Gaps
- Not documented: whether "search past chats" is available as a tool inside Code sessions, Projects conversations or voice mode.

## Claude Code as an MCP server (`claude mcp serve`) and the Agent SDK as hooks for external voice assistants

### Takeaway
`claude mcp serve` exposes Claude Code's *tools* (not its agent loop) over stdio MCP. The Agent SDK (Python/TypeScript) embeds the full Claude Code agent loop, but third-party products must use API keys, not claude.ai subscription login. Neither ships voice. Both are building blocks for a do-it-yourself voice front end, not finished features.

### Cited Findings
- **`claude mcp serve`:** "Start Claude as a stdio MCP server". It can be added to `claude_desktop_config.json`. "This MCP server only exposes Claude Code's tools to your MCP client, so your own client is responsible for implementing user confirmation for individual tool calls." Background Bash/PowerShell results include `backgroundOutputPath`. — [Claude Code docs: MCP](https://code.claude.com/docs/en/mcp)
- **Agent SDK:** "the same tools, agent loop, and context management that power Claude Code, programmable in Python and TypeScript". It includes built-in tools, hooks, subagents, MCP, permissions, sessions (resume/fork), skills and memory. For other languages, use `claude -p --output-format json`. — [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- "Unless previously approved, Anthropic does not allow third party developers to offer claude.ai login or rate limits for their products, including agents built on the Claude Agent SDK. Use the API key authentication methods." The SDK is governed by the Commercial Terms. — [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- Managed Agents (hosted harness via the API, including self-hosted sandboxes) is another option. — [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)

### Inferences
- An external voice assistant could call `claude -p` or the Agent SDK on the Windows PC to dispatch jobs. That usage is billed via API key (pay-as-you-go), not covered by the user's subscription, unless it is the user's own personal use of the CLI. The personal-use boundary is not spelled out on the page.

### Gaps
- No Anthropic-provided voice front end for the SDK or MCP server was found.

## Plan names and pricing: is there an "Ultra" plan at ~$300/month?

### Takeaway
"Ultra" is real: it is the renamed Max 20x tier. Official pricing is **$200/month** (web, monthly only; "mobile pricing may vary"). No official $300/month Claude plan was found. A ~$300 charge could reflect app-store pricing, taxes/VAT, currency or added usage credits, but this is unverified.

### Cited Findings
- "The Max 20x plan is now called the Ultra plan." $200/month for web subscriptions, mobile pricing may vary, monthly only. It offers 10x Pro usage every week, no 5-hour limit for verified accounts, separate weekly limits (including for Fable), Claude Code and Cowork, priority access, and monthly API credits. — [Help Center: What is the Ultra plan 17728952](https://support.claude.com/en/articles/17728952)
- The pricing page lists Free, Pro, Max and Ultra individual plans (per search summary). — [claude.com/pricing](https://claude.com/pricing)
- Third-party trackers date the rename to about November 2, 2026. — [usagepricing.com](https://www.usagepricing.com/blueprint/activity/anthropic-2026-11-02-max-20x-becomes-ultra); [apidog](https://apidog.com/blog/claude-ultra-plan/)
- Feature eligibility for Ultra: Remote Control, Projects (beta, gradual), computer use (Code tab, Windows/macOS), voice mode, memory and chat search are all documented as available on Ultra. — [Remote Control docs](https://code.claude.com/docs/en/remote-control); [Projects docs](https://code.claude.com/docs/en/claude-projects); [Desktop docs](https://code.claude.com/docs/en/desktop); [Help Center 11101966](https://support.claude.com/en/articles/11101966); [Help Center 11817273](https://support.claude.com/en/articles/11817273)

### Inferences
- If the user's bill shows about $300, the likely causes are mobile/app-store pricing, local tax or currency, or extra usage credits. The user should check the billing page.

### Gaps
- No source explains a ~$300 Ultra price. The Max plan's current price was not re-verified in this pass.

## Summary scorecard against the six requirements (official Anthropic features, Dec 2026)

### Takeaway
No single official Claude product meets all six requirements. Voice (1) lives only in chat. Dispatching jobs to the PC (2), parallelism (5) and PC control (6) are covered by Projects plus Remote Control plus Desktop computer use, with Projects still in gated beta. Reading old chats (3) is only possible by moving or copying them in. Memory (4) exists but is split across surfaces.

### Cited Findings
- (1) Two-way voice: yes in chat on Android with connectors, but "only dictation" in Cowork and Code. — [Help Center 11101966](https://support.claude.com/en/articles/11101966)
- (2) Start sessions on the PC from the phone: yes, via Projects with "Let your phone and claude.ai start sessions here" or `claude remote-control`. Dispatch is retiring. — [Projects docs](https://code.claude.com/docs/en/claude-projects); [Help Center 13947068](https://support.claude.com/en/articles/13947068)
- (3) Read existing chats/sessions: partial, via Move to project, Continue in project, or search past chats in chat only. — [Projects docs](https://code.claude.com/docs/en/claude-projects); [Help Center 11817273](https://support.claude.com/en/articles/11817273)
- (4) Memory: yes, but split. Local Cowork has none, and local Project threads don't load project memory. — [Help Center 11817273](https://support.claude.com/en/articles/11817273); [Projects docs](https://code.claude.com/docs/en/claude-projects)
- (5) Parallel jobs: yes. Projects threads run in parallel, and Remote Control server mode defaults to 32 concurrent sessions. — [Projects docs](https://code.claude.com/docs/en/claude-projects); [Remote Control docs](https://code.claude.com/docs/en/remote-control)
- (6) Windows PC control: yes for Pro/Max/Ultra, through computer use in the Code tab on Windows. Browsers are "View only" via screen control. Not available on Team/Enterprise. — [Desktop docs](https://code.claude.com/docs/en/desktop)

### Inferences
- The gap between (1) and (2)-(6) is the core problem. Closing it needs a third-party or custom voice layer, for example one built on `claude -p`, the Agent SDK or `claude mcp serve` with API-key billing, or plain dictation in the mobile app.

### Gaps
- No official roadmap for unifying voice with Projects or Remote Control was found.
