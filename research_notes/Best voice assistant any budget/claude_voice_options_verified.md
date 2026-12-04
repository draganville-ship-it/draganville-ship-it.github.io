# Deep verification: Claude-connected voice options (Android phone + office Windows PC), as of 4 Dec 2026

Research note: happy.engineering, play.google.com, techcrunch.com and aimultiple.com could not be fetched from this research environment (blocked network). Claims sourced to those sites come from search-result snippets only and are marked "(snippet, not fetched)". GitHub pages and claude.com / support.claude.com / code.claude.com pages were fetched directly.

## 1. Happy (slopus/happy, "Happy Coder" Android app)

### Takeaway
Happy is very actively maintained and its realtime voice works from the Android app. But the voice is a relay into **one** session, the one you are looking at (no evidence that it launches or juggles several sessions). On top of that, Windows pairing has open, unresolved bug reports from Oct–Nov 2026. For a non-technical user on a Windows office PC, it is not a "works well" option today. Expect npm/Node troubleshooting, or WSL2 as an unconfirmed workaround.

### Cited Findings
**Product shape and maintenance**
- The slopus/happy repo holds the mobile app (iOS, Android, web), the original CLI (`npm install -g happy`, then `happy claude` / `happy codex`) and the relay server. It has about 25.0k stars, 2.2k forks and 5,320 commits, and the GitHub Releases section is empty. — [GitHub slopus/happy](https://github.com/slopus/happy)
- Maintenance is extremely active: 34 commits on 4 Dec 2026 alone (by ex3ndr and bra1nDump), including "native: version 2026.12.2". Several commits are Android-specific. — [slopus/happy commits](https://github.com/slopus/happy/commits/main)
- The product is pivoting. Commits from 4 Dec 2026 add a "Happy Cloud (Beta)" with a server waitlist and ban screens ("Self Hosted / Happy Cloud first screen", "Happy Cloud server waitlist and ban"). It also retires "Happy Agent's Read only and Workspace write permission modes." The UI and onboarding are churning right now. — [slopus/happy commits](https://github.com/slopus/happy/commits/main)
- A separate repo, **Happy Desktop** (slopus/happy-desktop), is described as an "open-source desktop app for Claude Code, Codex, and Grok, with an iOS and Android app to control your coding agents from anywhere." It lists macOS, Windows and Linux and says it is "Free and open source", using your existing Claude subscription. It has only about 123 stars and no releases listed, and the page does not mention voice. — [GitHub slopus/happy-desktop](https://github.com/slopus/happy-desktop)
- Happy's FAQ page is titled "Happy (formerly Happy Coder)", and search snippets say Happy "has been renamed and is now a desktop app". (snippet, not fetched) — [Happy FAQ](https://happy.engineering/docs/faq/)

**Windows support status (native vs WSL)**
- No official Windows-specific install steps were found. The README and the Happy Desktop page list Windows only as a desktop-app platform. — [slopus/happy](https://github.com/slopus/happy); [slopus/happy-desktop](https://github.com/slopus/happy-desktop)
- Issue #1888, "Error when I try to link an Android Phone to Windows 11 Pro", opened 11 Oct 2026, is still open. The user ran `npm install -g happy` on Windows 11 with Node 24 and npm 12. npm 12 blocked happy@1.2.5's postinstall script (`unpack-tools.cjs`). `npm install -g --allow-scripts=happy` then failed with ENOENT. After a reinstall, the Happy GUI said the CLI (1.2.5 / 1.2.6-beta.1) "does not support terminal connection management yet", and no QR code appeared for pairing. The user asked whether running everything in WSL2 would help. A maintainer-side comment on 29 Oct asked about versions and whether "a fully WSL2-based setup is acceptable", with no resolution shown. — [Issue #1888](https://github.com/slopus/happy/issues/1888)
- Other open Windows bugs: #2034 "Windows: doctor reports no Happy processes while daemon is running" (14 Nov 2026), #1950 "Windows sandbox setup re-applies deny-read ACLs on every poll, leaking lsass handles" (3 Nov 2026), and #1941 "daemon holds workspace folder locked on Windows after archiving the project (EBUSY until daemon stop)" (1 Nov 2026). PR #2084 "fix(cli): discover Windows daemon and session processes in doctor" (22 Nov 2026) appears to still be open. The search "windows" returns 164 items. — [slopus/happy issues: windows](https://github.com/slopus/happy/issues?q=windows)

**Voice: one session or many?**
- How the voice works: the phone app's mic button starts a voice agent (also named "Happy"). It "relays your requests to the coding agent in the session you're viewing" and runs on ElevenLabs' ElevenAgents. The app gets a conversation token from Happy's server. (snippet, not fetched) — [Talk to Your Agents: How Happy Uses ElevenLabs for Voice](https://happy.engineering/voice/)
- The voice docs describe opening a session in the app, tapping the mic and talking. (snippet, not fetched) — [Voice Coding with Claude Code from Your Phone](https://happy.engineering/docs/features/voice-coding-with-claude-code/)
- Self-hosted voice: issue #771 reports hardcoded ElevenLabs agent IDs, which stop self-hosted voice from working. Issue #472 asks for documentation on configuring the voice agent. — [Issue #771](https://github.com/slopus/happy/issues/771); [Issue #472](https://github.com/slopus/happy/issues/472)

**Voice price**
- The official docs (via a search snippet) say the free tier gives 20 minutes of voice every 30 days, and a subscription raises that to 5 hours. (snippet, not fetched) — [Happy FAQ](https://happy.engineering/docs/faq/)
- A third-party comparison lists the voice subscription at $19.99/month on the App Store. This is **unverified**, and I could not confirm it on Happy's site or the Play Store. — [aimultiple coding agent orchestrators](https://aimultiple.com/coding-agent-orchestrator) (snippet, not fetched)

**Security model**
- The README describes an "End-to-end encrypted mobile app". `happy-server` is the relay for encrypted sync, and push notifications go through a separate Cloudflare Worker. — [slopus/happy](https://github.com/slopus/happy)
- Voice audio and the requests passed to the voice agent go to ElevenLabs through Happy's server-minted tokens. This is a third party outside the end-to-end encryption claim for session sync. (snippet, not fetched) — [Happy voice page](https://happy.engineering/voice/)

### Inferences
- The realtime voice agent sits on top of a **single viewed session**. I found no evidence that it can launch new Claude Code sessions or route work across several sessions by voice. Treat "voice launches multiple jobs" as **not supported / unverified**.
- Windows pairing is currently fragile: an unresolved npm 12 postinstall and pairing issue, plus daemon bugs. A non-technical user would likely get stuck. WSL2 is a possible but unconfirmed workaround and would need technical help to set up.
- The Happy Cloud / Happy Desktop pivot on 4 Dec 2026 means the instructions and screens may change within weeks.
- Brainstorming quality: the voice front-end is an ElevenLabs agent relaying to Claude Code, not Claude talking directly. So spoken brainstorming is mediated by a different model layer (inference, from the ElevenAgents architecture).

### Gaps
- Exact current voice subscription price from Google Play: Play Store and happy.engineering were not reachable.
- Play Store rating and reviews for Nov–Dec 2026: not retrievable. No Reddit or HN reviews from Nov–Dec 2026 were found.
- Whether Happy Desktop on Windows fixes the CLI pairing problem: no evidence either way.

## 2. Claude's own options (voice mode, Projects, Duet)

### Takeaway
Claude's native two-way voice mode is excellent for live brainstorming from Android and is on all plans. But it **does not** work in Claude Code or Cowork (dictation only there). A user reported on 28 Nov 2026 that it is also unavailable in Code Projects (dictation only), and there is still no native way to *speak* a job into Claude Code sessions on the PC. Projects (on Ultra, with a gradual rollout and waitlist) can start several threads, including ones on the Windows PC via Remote Control, from the Android app by typing or dictating. Claude Duet (Oct 2026) can now monitor Claude Code sessions but reportedly cannot do the work in local sessions.

### Cited Findings
**Voice mode support article (11101966)**
- "Voice mode is available to all plans (Free, Pro, Max, Ultra, Team, and Enterprise)" on "Claude Mobile (iOS and Android), Claude Desktop, and the web, but is built to work best from your phone." — [Claude support: voice mode](https://support.claude.com/en/articles/11101966)
- "In the new Claude experience, voice mode works in any conversation, including ones where Claude is working on a task." — [same](https://support.claude.com/en/articles/11101966)
- "In Claude Cowork and Claude Code, dictation is available but voice mode isn't." — [same](https://support.claude.com/en/articles/11101966)
- Projects are not mentioned in the version fetched on 4 Dec 2026 (marked "Updated today"). Voice counts toward usage limits; "Claude Fable is not currently available in voice mode"; non-English is beta. — [same](https://support.claude.com/en/articles/11101966)
- Resolving the "conflict": the two lines are consistent. Voice mode works in chat conversations in the new Claude experience, including chat-side tasks, but not inside Claude Code or Cowork, and Code Projects are a Claude Code feature (next section).

**Voice inside Projects**
- Issue #108890 (opened 10 Nov 2026, open, labels `area:desktop` and `enhancement`, about 19 👍, no Anthropic staff reply) asks for two-way voice with any session of a project. It states that Claude Code voice is "dictation only". On 28 Nov 2026 user @jimpard noted that "voice mode works in normal Claude chats but not in Projects, where only dictation is available." Several users say they moved to the OpenAI Codex app because it has this feature. — [anthropics/claude-code #108890](https://github.com/anthropics/claude-code/issues/108890)

**Claude Projects (Code)**
- "Projects are in public beta on Pro, Max, Ultra, Team, and Enterprise plans… Pro, Max, and Ultra: Projects are rolling out gradually. If you don't see the Projects item, join the waitlist." — [Claude Code docs: Projects](https://code.claude.com/docs/en/claude-projects)
- "Threads run in parallel, and you can check on them and steer them from your phone." Projects can be used in the Claude mobile app for iOS and Android, but "not in the terminal CLI, the VS Code extension, or the JetBrains plugin." — [same](https://code.claude.com/docs/en/claude-projects)
- Running work on the PC: "ask Claude to run its thread on your computer… That thread is a Claude Code session in a folder on your computer, connected through Remote Control." Setup: in the desktop app, turn on **Settings > Code > "Let your phone and claude.ai start sessions here"** and add the folder (Claude Code v2.1.302+). Local threads run "only while that computer is awake with Remote Control turned on". Local threads also start "with the project's instructions, but not with its memory files loaded". An optional **"Keep this computer awake for Remote Control"** setting exists. — [same](https://code.claude.com/docs/en/claude-projects)
- Memory: project memory files (`MEMORY.md`) are read by every cloud thread, and project instructions allow up to 16,000 characters. — [same](https://code.claude.com/docs/en/claude-projects)
- The Projects docs do not mention voice at all (searched the full page). — [same](https://code.claude.com/docs/en/claude-projects)

**Claude Code dictation**
- `/voice` dictation is supported on native Windows, needs a Claude.ai login (not an API key), and is push-to-talk dictation, not two-way. It was launched in March 2026. — [Claude Code voice dictation docs](https://code.claude.com/docs/en/voice-dictation); [TechCrunch, 3 Mar 2026](https://techcrunch.com/2026/03/03/claude-code-rolls-out-a-voice-mode-capability/) (snippet)

**Claude Duet (always-on agent)**
- Announced 21 Oct 2026 as a research preview with a waitlist. — [CNBC](https://www.cnbc.com/2026/10/21/anthropic-preview-of-claude-duet-personal-ai-agent-take-on-muse-dots.html); [MacRumors](https://www.macrumors.com/2026/10/21/anthropic-claude-duet/) (snippets)
- Official page: a "standalone app for iOS and Android", web on computers, for "Pro, Max, and Ultra plans in the US, India, Indonesia, Brazil & Japan". "Team and Enterprise plans are not included yet." You message it "through text or voice". "Your memory, skills, and apps from the Claude app are there from the first message, all in one thread." It "keeps working while you're away" and "goes quiet until something needs you". — [claude.com/product/claude-duet](https://claude.com/product/claude-duet)
- A Nov 2026 update reportedly added Claude Code session management: "check what's running, approve changes and send updates, all from your phone. It works with Claude Code sessions on your computer or in the cloud." This is a secondary X post (7 Nov 2026), **not confirmed on an official Anthropic page**. — [AGTP on X](https://x.com/AGTPinsights/status/2118822408517775518)
- Tester reports: Duet "can't see the files on your computer" or local-only skills and connectors. In one case it flagged "A session on your computer needs you" but "couldn't answer the question or carry on the work." Reviewers disagree on its voice: one calls it conversational, another says it is "transcription only". — [roo.beehiiv: What Claude Duet Actually Does](https://roo.beehiiv.com/p/claude-duet-explained); [aimaker substack review](https://aimaker.substack.com/p/claude-duet-review-and-use-cases) (snippets)

### Inferences
- For **brainstorming by live voice from Android anywhere**, Claude's own voice mode in a normal chat is the strongest, most reliable option. It is first-party, on all plans, and talks to Claude directly.
- For **handing jobs to several Claude Code sessions on the Windows PC from the phone**, Claude Projects with Remote Control is the strongest first-party path: parallel threads, visible from the phone, with project memory. But input is typed or dictated, **not** live two-way voice. It also needs Ultra access to Projects (gradual rollout, possible waitlist), the desktop app left open, and the PC kept awake.
- Practical workflow: brainstorm in voice mode → ask Claude to summarise → paste or dictate the summary into the Project conversation. Not seamless, but every step is supported.
- Duet is not a voice controller for PC coding sessions. It is a cloud-side proactive assistant with limited, reportedly read-and-approve-only, visibility into Claude Code.

### Gaps
- The exact Claude Android app changelog for Oct–Dec 2026: not found. Anthropic news or release notes announcing voice in Code, Cowork or Projects: none found (search returned only the March 2026 dictation launch).
- Whether Duet's Android voice is two-way realtime: conflicting reviews; the official page is silent.
- Official confirmation of the Duet / Claude Code integration: only a secondary X post found.

## 3. Other apps giving realtime voice control of Claude Code from Android with Windows support

### Takeaway
No alternative cleanly meets "Android realtime voice + Windows PC + non-technical". Omnara's Android app appears to be dead. HAPI has realtime voice in its web app only (native Android gets dictation only), needs your own ElevenLabs, Gemini or Qwen API key, and has no Windows documentation. CloudCLI and Nimbalyst Android: no evidence found.

### Cited Findings
- **Omnara**: it stopped maintaining its Claude Code wrapper in Nov 2025 and relaunched on 5 Aug 2026 as an open-source agent-deployment platform. "As of November 17, 2026, its iOS and Android listings return 404." — [Runpane: Omnara alternatives](https://runpane.com/alternatives/omnara) (snippet). Older listings still advertise two-way voice: [APKPure v2.0.4, Mar 2026](https://apkpure.com/omnara-claude-code-codex/com.omnara.app); [Cosyra vs Omnara](https://cosyra.com/guides/cosyra-vs-omnara.html) (snippets). Treat it as discontinued.
- **HAPI (tiann/hapi)**: its voice assistant supports ElevenLabs, Gemini Live and Qwen Realtime backends. It can approve or deny permissions by voice ("Yes/Allow/Go ahead") and gives spoken updates. "The full assistant and realtime dictation are web features"; the native iOS and Android apps "support only standard dictation". It needs your own provider API key, billed per minute, with a default 1,800-second conversation cap. There is no voice command to switch sessions; the docs suggest keeping one active session. Windows is not mentioned. — [HAPI voice-assistant guide](https://github.com/tiann/hapi/blob/main/docs/guide/voice-assistant.md)
- **Maude**: a paid-only Claude Code mobile client with voice input; no Windows or voice-mode details verified. — [Maude vs Omnara](https://maude.pilotdev.fr/compare/maude-vs-omnara/) (snippet)
- **Windows-local voice add-ons** (PC only, not from a phone): Voice for Claude Code (hold F8, hear the answer) — [mntlscd/voice-for-claude-code](https://github.com/mntlscd/voice-for-claude-code); a TTS stop hook — [give-claude-code-voice-tts](https://github.com/MarioMagdy/give-claude-code-voice-tts); ConvoBox (alpha, local only, no mobile) — mentioned in [#108890](https://github.com/anthropics/claude-code/issues/108890).

### Inferences
- The only third-party option with a native Android realtime voice agent is Happy, and its Windows story is the weak link.
- A HAPI web app in Android Chrome might give realtime voice, but it needs API keys and self-hosting, so it is unsuitable for a non-technical user.

### Gaps
- CloudCLI and Nimbalyst Android: no sources found on voice or Windows support.
- I could not find any app verified to deliver realtime two-way voice that **launches multiple** Claude Code sessions on a Windows PC from Android as of Dec 2026.
