# Standalone AI voice assistants that control a Windows PC from a phone, and how they work with Claude (as of Dec 2026)

Method note: collected 2026-12-04. Several vendor sites could not be fetched directly from the research sandbox: jarvis.institute, coralassistant.com, useviola.com, docs.openclaw.ai, perplexity.ai, guideflow.com and filect.io all failed DNS resolution under the session's network allowlist. For these, findings come from search-engine snippets of the vendor pages, not full-page reads. They are vendor claims unless marked otherwise. Claude/Anthropic pages (claude.com, code.claude.com) were fetched in full. No independent hands-on reviews were found for Jarvis (jarvis.institute), Coral or Viola.

Requirement key: R1 = live two-way voice from an Android phone anywhere (not just the same Wi-Fi); R2 = connects to Claude (account, app, Claude Code, API or MCP) and starts Claude jobs; R3 = can see existing Claude chats; R4 = persistent memory; R5 = many jobs in parallel; R6 = controls the Windows PC (files, apps, browser).

## Q1: Which products exist, and how does each score on the six requirements?

### Takeaway
No standalone product found meets all six requirements. Anthropic's own Claude Code Remote Control and Dispatch come closest on R2, R3, R5 and R6, through the official Android app over the internet. Live two-way voice into those sessions is unverified. Of the third-party "Jarvis-like" Windows apps, Jarvis (jarvis.institute) uses Claude only as an API "brain", reaches the PC from Android over Tailscale, and is documented only by its vendor. Coral and Braina have no Claude integration found, and Braina's phone link needs the same Wi-Fi. Viola has no Android app. OpenClaw can do most of this but is self-hosted and has a serious security record.

### Cited Findings

**Anthropic: Claude Code Remote Control (official)**
- It connects claude.ai/code or the Claude iOS/Android app to a Claude Code session running on your own machine. The filesystem, MCP servers, tools and project config stay available, and the conversation syncs across terminal, browser and phone — [Claude Code docs: Remote Control](https://code.claude.com/docs/en/remote-control)
- It works over the internet, not just the local network. The local process "makes outbound HTTPS requests only and never opens inbound ports", and all traffic goes through the Anthropic API over TLS with short-lived, single-purpose credentials — [Claude Code docs](https://code.claude.com/docs/en/remote-control)
- Requirements: Pro, Max, Ultra, Team or Enterprise plan. API keys are not supported. The computer must stay on and the `claude` process must keep running — [Claude Code docs](https://code.claude.com/docs/en/remote-control)
- Parallel jobs: server mode (`claude remote-control`) runs concurrent sessions with `--capacity` (default 32). `--spawn worktree` gives each session its own git worktree — [Claude Code docs](https://code.claude.com/docs/en/remote-control)
- Seeing existing sessions: they appear in the session list at claude.ai/code and in the Claude mobile app under "Code", with a green dot when online. Sessions can be forked and resumed — [Claude Code docs](https://code.claude.com/docs/en/remote-control)
- Browser control: the `--chrome` flag lets sessions use Chrome on the machine while you work from another device — [Claude Code docs](https://code.claude.com/docs/en/remote-control)

**Anthropic: Dispatch and computer use (Cowork / Claude Code desktop)**
- Published 2026-03-23. Dispatch gives "one continuous conversation with Claude from your phone or your desktop". You assign a task from the phone, and Dispatch can start Cowork or Claude Code sessions. The desktop app must be paired with the mobile app, awake and running — [Claude blog](https://claude.com/blog/dispatch-and-computer-use)
- Computer use works on macOS and Windows and is enabled in the desktop app settings. Claude uses connectors first, then the browser, mouse, keyboard and screen to open files, browse and run dev tools. It is a research preview for Pro, Max and Ultra — [Claude blog](https://claude.com/blog/dispatch-and-computer-use)
- Safety: Claude asks permission before accessing new apps, scans for prompt injection, keeps some apps off-limits by default, and can be stopped at any time. Anthropic advises avoiding sensitive data and says complex tasks sometimes need a retry — [Claude blog](https://claude.com/blog/dispatch-and-computer-use)
- Third-party coverage: XDA describes Dispatch as turning the phone into "a remote control for my entire workflow" — [XDA](https://www.xda-developers.com/claudes-dispatch-feature-turned-my-phone-into-a-remote-control-for-my-entire-workflow/). One guide says Windows works but needs extra setup, and that Windows ARM64 is not supported for the desktop app. This was not confirmed in official docs — [Search summary of radar.firstaimovers.com](https://radar.firstaimovers.com/claude-code-remote-control-dispatch-multi-device-guide-2026)
- Voice: the Dispatch blog does not mention voice — [Claude blog](https://claude.com/blog/dispatch-and-computer-use). The Filect roundup lists Claude's voice mode as working across phone apps, desktop and web — [Search summary of filect.io](https://filect.io/blog/best-ai-voice-assistant/). A third-party guide says a `/voice` mode exists in Claude Code from 2026-03-03. This is unverified — [appmorphy](https://www.appmorphy.com/blog/claude-code-on-your-phone)

**Jarvis AI Assistant (jarvis.institute)** (vendor claims only)
- A Windows desktop app with an Android companion. The Android app reaches the desktop over a private Tailscale mesh with no router ports opened. Setup: install Tailscale on both devices, turn on phone access in the desktop app, and sign in to your Jarvis account on the phone — [Jarvis blog](https://jarvis.institute/blog/control-pc-from-phone-ai/); [Download page](https://jarvis.institute/download/)
- Tailscale implies the link works away from home Wi-Fi (R1 connectivity). Whether the phone gives live two-way voice or just a remote or text window is not confirmed. The blog mentions a live PowerShell session on the desktop and says the phone is "a convenient window into your assistant, not a bypass around its safety" — [Jarvis blog](https://jarvis.institute/blog/control-pc-from-phone-ai/)
- Claude: you can add API keys for Claude, GPT or Gemini in "AI Core", or run local models through llama.cpp or Ollama. This is the Claude API as the brain, not a Claude account or app link — [Download page](https://jarvis.institute/download/)
- Pricing, memory, parallel jobs, MCP and Claude Code support for jarvis.institute could not be found. A search for these returned only unrelated "Jarvis" products — [search results incl. exploreagentic.ai/jarvis](https://www.exploreagentic.ai/jarvis/)
- Name confusion: many unrelated "Jarvis" products exist, including jarvisrc.space (remote desktop), jarvisapp.in, jarvis.ceo (Mac, open source, exposes itself as an MCP server), and GitHub hobby projects built on Claude Code — [jarvisrc](https://app.jarvisrc.space/); [jarvis.ceo](https://jarvis.ceo/jarvis-vs-claude-code); [GitHub Itsme23476/jarvis-claude-code](https://github.com/Itsme23476/jarvis-claude-code); [GitHub prnvgaming-netizen/jarvis](https://github.com/prnvgaming-netizen/jarvis)

**Coral AI (coralassistant.com)** (vendor claims only)
- A "Jarvis-like voice assistant and PC automation" tool for Windows 10/11, with an Android companion called "Koko Voice Assistant" (v4.0.0, Android 8.0+). The vendor claims an "encrypted bridge to trigger actions on a Windows PC" and 150+ command tools (40+ on Basic) — [Coral site](https://coralassistant.com/); [Coral FAQ](https://coralassistant.com/docs/faq)
- Pricing (from page snippet): from ₹142/month for Android and ₹236/month for Windows in India, or from $13.99/month in Tier-1 markets. One snippet shows an Android quarterly plan at $34.99. Lifetime licenses bought before October 2026 are grandfathered — [Coral FAQ](https://coralassistant.com/docs/faq)
- No evidence found of Claude, MCP or memory features — [Coral site](https://coralassistant.com/)
- No independent reviews were found. The SourceForge listing has no substantive reviews, and site testimonials are self-published — [SourceForge](https://sourceforge.net/software/product/Coral-AI/)

**Braina (brainasoft.com)**
- A long-running Windows assistant with Wikipedia and TechRadar coverage — [Wikipedia](https://en.wikipedia.org/wiki/Braina); [TechRadar review](https://www.techradar.com/reviews/braina-pro)
- The Android app redirects audio to the PC app. The phone and PC must be on the same Wi-Fi network, and you enter the PC's IP address, so it fails R1 — [Braina FAQ](https://brainasoft.com/braina/faq.html); [Remote WiFi Mouse help](https://www.brainasoft.com/remote_wifi_mouse/help.html)
- It lists LLM features such as "Web search for LLM", but no confirmation was found that Claude is supported — [Braina product page](https://brainasoft.com/braina)
- Pricing conflicts: one source says $99/year for 1 PC, another says a one-time $99 for up to 3 PCs. The iOS app is $19.99 and the Android app is free — [Freedom251](https://freedom251.com/apps/braina/); [Braina download](https://www.brainasoft.com/braina/download.html); [TechRadar](https://www.techradar.com/reviews/braina-pro)

**Viola (useviola.com)** (vendor claims only)
- A free AI voice assistant for Windows 10/11 and Mac, with a wake word, real phone calls, browser tasks, calendar, multi-room music, and Home Assistant smart home. Pro and Max tiers only add usage allowances — [Viola home](https://useviola.com/); [Pricing](https://useviola.com/pricing)
- Claude: bring your own OpenAI, Anthropic, Google or compatible key, use Viola's managed AI, or run a local Ollama model (Windows only) — [Power users](https://useviola.com/power-users)
- "Not available on iPhone or Android yet", so it fails R1 — [Viola](https://useviola.com/)
- Local-first: voice transcription, memory, API keys and browser profiles stay on the device. Cloud sync is opt-in — [Viola](https://useviola.com/)

**Microsoft Copilot (Copilot Voice / Copilot Actions on Windows)**
- Copilot Actions lets an agent work across local files and apps. It is described as experimental, available to Windows Insiders through Copilot Labs, and must be enabled manually — [Digital Trends](https://www.digitaltrends.com/computing/microsoft-will-let-you-get-work-done-on-windows-11-pcs-by-simply-talking-to-copilot/); [Notebookcheck](https://www.notebookcheck.net/Microsoft-just-announced-new-Copilot-Actions-for-Windows-11-turning-PCs-into-hands-free-AI-platforms-that-can-complete-tasks-for-you.1140252.0.html); [remio.ai](https://www.remio.ai/post/microsoft-copilot-windows-actions-turn-file-access-into-a-trust-test)
- The existing "Phone Connection" feature works the other way: the PC's Copilot controls the Android phone. No source found shows the Copilot mobile app driving a Windows PC — [ITdaily](https://itdaily.com/howtos/software/phone-connection-windows-copilot/); [windowsnoticias](https://en.windowsnoticias.com/The-definitive-guide-to-connecting-your-Android-to-your-PC-and-controlling-it-with-Microsoft-Copilot/)
- Filect's roundup calls it the "best free assistant on Windows" — [Search summary of filect.io](https://filect.io/blog/best-ai-voice-assistant/)
- No Claude chat or Claude Code integration was found in consumer Copilot.

**Google Gemini (Gemini Live + computer use)**
- Gemini Live runs on Android. On a Windows PC it works through Gemini in Chrome — [madrobot.blog 2026-12-03](https://madrobot.blog/2026/12/03/gemini-live-how-to-use-not-working-fix/)
- A desktop "Tasks mode" with computer-use permissions and Gemini Live is in testing with trusted testers and has not launched publicly — [Android Authority](https://www.androidauthority.com/gemini-tasks-mode-desktop-leak-3715259/); [progressiverobot](https://www.progressiverobot.com/2026/09/24/gemini-task-mode-desktop-gemini-live-computer-use/)
- Computer use is native in Gemini 3.5 Flash through the API, aimed at developers — [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-computer-use-gemini-3-5-flash/)
- No source found confirms Android-to-Windows control through Gemini itself, and there is no Claude integration.

**Perplexity Personal Computer + Comet**
- On Windows, you can start a task in Computer from your phone and have it finish on the PC. It alerts you before sensitive actions such as sending email or deleting files — [Perplexity blog (via search)](https://www.perplexity.ai/hub/blog/personal-computer-on-windows); [sqmagazine](https://sqmagazine.co.uk/personal-computer-for-windows-rollout/)
- Control of installed apps is reportedly "not yet available on Windows" (Mac only). On Windows it works through files, connectors and the Comet browser. Sources partly conflict — [toolcolumn](https://www.toolcolumn.com/learn/perplexity-computer-vs-personal-computer); [aicatchup](https://aicatchup.com/tools/perplexity-personal-computer-guide)
- No Claude account or Claude Code integration was found.

**OpenClaw (formerly Clawdbot / Moltbot), self-hosted**
- An open-source agent you message through WhatsApp, Telegram and others. Guides say it integrates with ElevenLabs for voice. Release v2026.7.1 notes that TTS replies arrive in Telegram as native voice notes. That is asynchronous voice notes, not a live call — [jitendrazaa guide](https://www.jitendrazaa.com/blog/ai/clawdbot-complete-guide-open-source-ai-assistant-2026/); [OpenClaw v2026.7.1 notes (via search)](https://docs.openclaw.ai/releases/2026.7.1)
- An `openclaw attach` command can connect Claude Code to a Gateway session with temporary, revocable access. Claude can also be the model brain — [OpenClaw v2026.7.1 (via search)](https://docs.openclaw.ai/releases/2026.7.1); [madrobot.blog](https://madrobot.blog/2026/10/11/what-is-openclaw-free-install-safe-claude-ollama/)
- Windows needs WSL2 per DataCamp. A later blog says Microsoft's Windows agent sandbox supports it — [DataCamp](https://www.datacamp.com/tutorial/moltbot-clawdbot-tutorial)
- Composio's "secure-openclaw" fork advertises WhatsApp, Telegram, Signal and iMessage access to Claude with persistent memory and scheduled reminders — [GitHub ComposioHQ/secure-openclaw](https://github.com/ComposioHQ/secure-openclaw)
- Security record:
  - Koi Security flagged 341 of 2,857 ClawHub skills as malicious (the "ClawHavoc" campaign). Later scans reportedly found 824+ (Bitdefender) and 1,184+ (Snyk) — [clawtrust](https://clawtrust.ai/blog/openclaw-security-341-malicious-skills-and-what-we-do-about-it); [particula](https://particula.tech/blog/openclaw-security-crisis-malicious-ai-agents)
  - CVE-2026-25253 allowed one-click RCE. One count is nine CVEs in four days. Exposed instances are estimated at 42,665 to 135,000+. API keys are stored in plaintext — [newclawtimes](https://newclawtimes.com/articles/openclaw-security-crisis-nine-cves-135000-exposed-instances-skill-marketplace/); [barrack.ai](https://blog.barrack.ai/openclaw-security-vulnerabilities-2026/); [Immersive Labs](https://www.immersivelabs.com/resources/c7-blog/openclaw-what-you-need-to-know-before-it-claws-its-way-into-your-organization)
  - A writer reports that a WhatsApp message made the agent run code on the host — [Medium](https://medium.com/@chinmohannayak/i-sent-a-whatsapp-message-to-an-ai-agent-it-ran-my-code-on-the-host-adbbcbb0e0ad)

**Other options found**
- RibomX/pc-agent (GitHub): a free desktop app plus MCP server. Claude, including the free plan as a custom connector, can control the Windows PC through it — [GitHub](https://github.com/RibomX/pc-agent)
- Filect: a voice-first assistant for Windows and Mac with a screen-aware mode, a 10-day trial, then paid. This comes from its own roundup — [filect.io](https://filect.io/blog/best-ai-voice-assistant/)
- Pika Voice: a desktop voice and automation assistant. Its own pages are inconsistent, and one says it is no longer actively developed for personal use — [pikavoice](https://pikavoice.com/blog/desktop-assistant-voice/); [pikavoice real-life Jarvis](https://pikavoice.com/blog/real-life-jarvis/)
- Lovable-hosted "JARVIS Phone + PC Voice Assistant": an unvetted hobby page — [lovable.app](https://mobile-jarvis-ready.lovable.app/)

### Inferences
- Rough fit by requirement (✓ meets, ~ partial or unverified, ✗ no):
  - Claude Code Remote Control + Dispatch: R1 ~ (Android app over the internet works; live voice into Code sessions unverified), R2 ✓, R3 ✓ (Code sessions; regular claude.ai chats are in the same app), R4 ~ (CLAUDE.md, project memory and resume), R5 ✓ (up to 32 concurrent sessions), R6 ✓ (Windows computer use in research preview, plus Chrome).
  - Jarvis (jarvis.institute): R1 ~, R2 ~ (API key only), R3 ✗, R4 ?, R5 ?, R6 ✓ (claimed).
  - Coral: R1 ~, R2 ✗, R3 ✗, R4 ?, R5 ?, R6 ✓ (claimed).
  - Braina: R1 ✗ (same Wi-Fi only), R2 ✗, R3 ✗, R6 ✓.
  - Viola: R1 ✗ (no Android app), R2 ~ (Anthropic BYOK), R4 ✓ (local memory claimed), R6 ~.
  - Copilot, Gemini, Perplexity: no Claude link, and phone-to-Windows control is limited or in preview.
  - OpenClaw: R1 ~ (voice notes over Telegram/WhatsApp), R2 ✓, R3 ✗, R4 ✓, R5 ~, R6 ✓ (through WSL2), but with high security risk.
- A practical "Jarvis" for a Claude user is likely the Claude Android app (voice mode) plus Remote Control or Dispatch on an always-on Windows PC, rather than a third-party app. Third-party apps cannot read your claude.ai chat history (R3), because no public API for consumer chat history was found.
- Third-party apps that connect to Windows through a vendor bridge or Tailscale give a small, unaudited vendor remote-execution power over your PC. Jarvis and Coral have no independent security review.

### Gaps
- Could not verify whether the Claude Android app's live voice mode can drive a Remote Control or Dispatch Code session hands-free. Official docs fetched do not mention voice.
- Pricing, company identity, memory and parallelism for Jarvis (jarvis.institute) were not found, because the site was blocked in the sandbox and searches returned no independent reviews.
- Coral's company identity, Claude support and security architecture were not found.
- Guideflow's comparison article (guideflow.com/blog/best-ai-voice-assistants) could not be retrieved, so its picks are unknown.
- No Reddit, Play Store rating or forum evidence was gathered for Jarvis, Coral or Viola within the tool budget.
- Whether a direct Claude account login (as opposed to an API key) is possible in any third-party Windows assistant: none found.
