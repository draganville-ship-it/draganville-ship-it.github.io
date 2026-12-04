# Third-party / community voice bridges to Claude Code (as of 2026-12-04)

Research method note: the network allowlist for this research session blocked direct fetches of nimbalyst.com, happy.engineering, apps.apple.com, leonfurze.com, mintlify.com, makerstack.co and brianlovin.com, and the GitHub API was unavailable (so exact last-commit dates could not be pulled). Findings for those sources come from search-engine summaries/snippets and are flagged as such. GitHub repo pages (github.com) could be fetched directly. smartscope.blog and codewithclaude.net were not reached.

Six requirements used below: R1 live two-way voice from Android anywhere; R2 starts new Claude Code sessions and hands them jobs; R3 sees existing sessions; R4 persistent memory; R5 many jobs in parallel; R6 controls a Windows PC (files, apps, browser).

## Which tools exist, and how does each score against the six requirements?

### Takeaway
No single third-party tool cleanly meets all six requirements on Windows + Android. The closest fits are **Happy (Happy Coder)** (Android app, realtime ElevenLabs voice, multi-session, E2E encryption, but Windows is "experimental"), **Omnara** (two-way voice, iOS + Android, but its old open-source wrapper was superseded by a hosted platform and README lists macOS/Linux machines only), and **HAPI** (self-hosted Happy alternative with a hands-free web voice assistant and paid Android app). Voice-to-Claude-Code MCP bridges (voice-coding-mcp) are clever but prototype-grade and Mac/Linux-only.

### Cited Findings

**Happy / Happy Coder (slopus/happy)**
- Open-source (MIT), ~25.0k stars, ~2.2k forks, 5,320 commits; runs Claude, Codex, Grok and other agents; encrypted sync of sessions to phone; "multiplayer" sessions; desktop app for macOS/Windows/Linux plus native iOS and Android apps; install `npm install -g happy` then `happy claude` — [GitHub slopus/happy](https://github.com/slopus/happy)
- Android app on Google Play; pairing by scanning a QR code; you run `happy` instead of `claude` — [README](https://raw.githubusercontent.com/slopus/happy/main/README.md) (via search summary)
- App Store listing describes a Voice Assistant with "1 hour free, then subscription required," plus a bring-your-own ElevenLabs agent option in Settings > Voice (search-snippet only; exact subscription price not found) — [App Store listing](https://apps.apple.com/app/id6748571505)
- Voice is powered by ElevenLabs and LiveKit for real-time voice (search snippet of docs) — [Happy docs: voice control](https://www.mintlify.com/slopus/happy/features/voice-control)
- Original Show HN: team chose 11Labs realtime SDK because it can be configured not to store audio or transcripts; HN thread also mentions Windows bugs where the CLI is not syncing correctly — [Show HN: Happy Coder](https://hn.svelte.dev/item/44904039)
- Issue #771 (opened 2026-02-26): voice broken for self-hosters because ElevenLabs agent IDs were hardcoded to the Happy team's account; ~20+ related voice issues; closed 2026-04-13 with note that users can now set their own agent ID in Settings > Voice; reporter switched to HAPI as a workaround — [GitHub issue #771](https://github.com/slopus/happy/issues/771)
- Happy CLI docs: macOS and Linux fully supported; "Windows support is experimental. Some features may require WSL2" (search snippet) — [Happy docs: CLI](https://www.mintlify.com/slopus/happy/components/cli)
- Many forks share the "happy" name (e.g., Happier at happier-dev), so install only the official `happy`/`happy-coder` packages and store apps — [Happier README](https://cdn.jsdelivr.net/gh/happier-dev/happier@main/README.md); Happier docs note its server mints short-lived ElevenLabs tokens and can enforce subscription/quota — [Happier docs: voice](https://docs.happier.dev/features/voice)

**Omnara**
- iOS listing: "natural 2-way voice interaction" for brainstorming/iterating with your agent; free with in-app purchases; sessions synced across terminal, web and phone, preserving context even if the laptop goes offline (search summaries) — [App Store](https://apps.apple.com/app/id6748426727); [Y Combinator profile](https://ycombinator.com/companies/omnara)
- Search summary states the original GitHub wrapper is no longer maintained and the team moved to a "voice-first coding agent platform" at omnara.com built on the Claude Agent SDK; README links a Google Play Android app — [GitHub omnara-ai/omnara](https://github.com/omnara-ai/omnara). CONFLICT: my direct fetch of the same README did not show the maintenance notice, voice or Android, and listed supported machines as "any macOS or Linux laptop, VM, or container" (a `deploy/windows` folder exists but is undocumented); self-hosting free, Omnara Cloud has "no platform fee," BYO model keys free or pay-as-you-go for Omnara models/sandboxes — [GitHub omnara-ai/omnara](https://github.com/omnara-ai/omnara)
- Product Hunt previously mentioned Android beta by email request — [Product Hunt](https://www.producthunt.com/products/omnara)
- Pricing conflicts: MakerStack 2026 review says Pro cut from $20 to $9/month; Everydev lists free 10 sessions/month + $20/month Pro; AICoolies lists $19/user/month (unverified); competitor Cosyra says free with unlimited sessions — [MakerStack](https://makerstack.co/reviews/omnara-review/); [Everydev](https://www.everydev.ai/tools/omnara); [AICoolies](https://aicoolies.com/pricing/omnara); [Cosyra](https://cosyra.com/guides/cosyra-vs-omnara.html) (all via search summary)

**Nimbalyst (desktop + mobile)**
- Official docs: mobile app currently iOS (iPhone) only; Android "planned for a future release"; mobile voice runs in iOS app and is "alpha"; mobile pairs with a desktop install and work executes on the desktop (search summary) — [Nimbalyst docs: Mobile App](https://nimbalyst.com/docs/mobile/mobile-app/); [Nimbalyst docs: Voice Mode](https://nimbalyst.com/docs/setup-nimbalyst/voice-mode/)
- A desktop pre-release (v0.66.6) mentions an Android launcher icon/Android build commit and mobile voice mode fixes, suggesting Android is in progress — [newreleases.io v0.66.6](https://newreleases.io/project/github/nimbalyst/nimbalyst/release/v0.66.6)
- Nimbalyst blog "best mobile apps for Claude Code 2026" could not be fetched (domain blocked) — [Nimbalyst blog](https://nimbalyst.com/blog/best-mobile-apps-for-claude-code-2026)

**HAPI (tiann/hapi)**
- "Local-first alternative to Happy"; controls Claude Code, Codex, OpenCode, Cursor Agent etc. remotely; hands-free web voice assistant plus dictation in native apps; free web app installable as PWA with push; native Android app is paid on Google Play; Telegram Mini App; self-host via Cloudflare Tunnel or Tailscale, or E2E-encrypted relay; AGPL-3.0; ~5.5k stars; setup `npx @twsxtd/hapi hub --relay` then `npx @twsxtd/hapi`; Windows not mentioned on README (a `build:single-exe` target exists) — [GitHub tiann/hapi](https://github.com/tiann/hapi)
- HAPI voice assistant docs exist — [HAPI docs: voice assistant](https://www.mintlify.com/tiann/hapi/features/voice-assistant)

**VoiceMode (mbailey/voicemode)**
- MIT; "Natural voice conversations with Claude Code"; local Whisper.cpp STT / Kokoro TTS or OpenAI cloud; Linux, macOS, Windows (native or WSL), NixOS; ~1.5k stars; install as Claude Code plugin (`claude plugin install voicemode@voicemode`) or `uvx voice-mode-install`; needs ffmpeg/PortAudio; README does not describe phone/remote use (only a "livekit" topic tag) — [GitHub mbailey/voicemode](https://github.com/mbailey/voicemode)
- Same team promotes "Session Kit" giving Claude Code sessions a voice, phone line and mail; macOS with preliminary Linux — [GitHub mbailey/voicemode](https://github.com/mbailey/voicemode)

**MCP bridges letting Claude app voice mode drive Claude Code**
- voice-coding-mcp (HonzaPavel): remote MCP server; Claude app voice mode runs headless `claude -p` tasks; long tasks return a task number for later `get_task_result`; `run_tasks_parallel` up to 3 per call, 2 concurrent by default; Mac mode can list live Claude Code sessions, query a read-only copy, and send messages into running sessions; `resume_task_in_remote_control`; 12-hour follow-up continuity; no memory feature; Mac (Tailscale Funnel) or Linux VPS; no Windows; OAuth 2.1 with 10-minute pairing window; tasks run with the user's rights; labeled "Prototype"; 0 stars — [GitHub voice-coding-mcp](https://github.com/HonzaPavel/voice-coding-mcp)
- Voice mode gives up on a tool call after ~30–40 s so the server returns after ~25 s and tasks continue in background; phone voice mode only sees remote (internet-reachable) connectors — [DEV write-up](https://dev.to/honzapavel/i-wanted-to-talk-to-claude-code-on-my-runs-so-i-built-a-voice-connector-2f73)
- Same/related repo under nilware-io "switchboard" — [GitHub switchboard](https://github.com/nilware-io/switchboard)
- claude-voice-bridge: headless Claude Code as remote MCP plus browser voice client on OpenAI Realtime API — [Glama](https://glama.ai/mcp/servers/shepard5/claude-voice-bridge); claude-voice-mcp (Claude app voice to Mac) — [Glama](https://glama.ai/mcp/servers/guillaume-gonano/claude-voice-mcp); mcp-voice-hooks (two-way voice inside Claude Code at the desk, not phone) — [Glama](https://glama.ai/mcp/servers/johnmatthewtennant/mcp-voice-hooks); claude-delegate (cross-machine Claude-to-Claude delegation via MCP) — [GitHub](https://github.com/lucasmcoleman/claude-delegate)
- No evidence found that ChatGPT voice mode can call a custom MCP server to drive Claude Code (search returned none).

**Telegram bots (voice notes, not live voice)**
- terranc/claude-telegram-bot-bridge: voice messages transcribed by Whisper then forwarded to Claude; WSL supported, native Windows PowerShell/CMD not supported — [GitHub](https://github.com/terranc/claude-telegram-bot-bridge)
- MaxMiksa/Tele-Bot: lists Windows + Claude Code, voice control, per-project `/bind` — [GitHub](https://github.com/MaxMiksa/Tele-Bot) (search summary)
- oscarsterling/claude-telegram-remote: archived 2026-07-03 (moved to Clelp Skills monorepo), last v3.5.0 2026-05-15; macOS prerequisite (launchd); single tmux session; message cache + `!save/!restore` briefs as pseudo-memory; only auth is a single allowlisted Telegram user ID; warns bypass-permission mode makes breach dangerous; 5 stars. Search summary claimed a Windows tray launcher and prebuilt exes, which the fetched page did not confirm — [GitHub](https://github.com/oscarsterling/claude-telegram-remote)
- Others: CCGram (tmux) — [GitHub](https://github.com/OmidS/ccgram); claude-code-telegram — [GitHub](https://github.com/OpTi9/claude-code-telegram); linuz90 claude-telegram-bot — [GitHub](https://github.com/linuz90/claude-telegram-bot); claudeclaw — [GitHub](https://github.com/benjtlv/claudeclaw)

**GUIs / orchestrators (no voice)**
- CloudCLI / Claude Code UI (siteboon): self-hosted web+mobile UI for Claude Code, Cursor CLI, Codex; Windows desktop build; auto-discovers all sessions from ~/.claude; mobile via browser on your network; native app for hosted cloud "coming"; no voice found — [GitHub siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)
- A Claude Code GitHub feature request notes the Claude mobile app voice mode "doesn't see my project files / git / codebase" — [anthropics/claude-code#50720](https://github.com/anthropics/claude-code/issues/50720)
- Vibe Kanban: parallel agents, each task in its own git worktree — [GitHub BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban); a fork README claims Vibe Kanban is "sunsetting" (unconfirmed) — [search result](https://github.com/MrEggs/vibe-kanban-fork); Kandev works on macOS/Linux/Windows (WSL or native) — [GitHub kdlbs/kandev](https://github.com/kdlbs/kandev)

**Other voice apps surfaced (not assessed in depth)**
- iOS-only voice Claude Code clients: Voice Code — [App Store](https://apps.apple.com/kz/app/voice-code/id6751903569); KoeCode — [App Store](https://apps.apple.com/us/app/koecode/id6758522991); Claudette Echo — [App Store](https://apps.apple.com/app/id6759467788)
- Android "Remote Coding | Claude & Codex" — [Google Play](https://play.google.com/store/apps/details?id=com.remotecoding)
- Osborn (LiveKit + Claude Code voice) — [GitHub](https://github.com/Erriccc/osborn); Pipecat "Talk to Claude Code with your voice from anywhere" — [Product Hunt](https://www.producthunt.com/p/pipecat/talk-to-claude-code-with-your-voice-from-anywhere); claude-code-voice "talk to Claude about your projects over the phone" — [PyPI](https://pypi.org/project/claude-code-voice/)
- Leon Furze (2026-06-25): turned a ~$40 pocket computer into a hands-free push-to-talk voice assistant; "assistant" mode runs a Claude Code agent on a Mac mini with access to all its tools; also translator mode (search snippet; full article blocked) — [leonfurze.com](https://leonfurze.com/2026/06/25/building-a-voice-assistant-with-claude-code/)

**Official baseline for comparison (Anthropic)**
- Claude Code Remote Control: run `claude remote-control` or `/remote-control`, then drive the session from the Claude app's Code tab (Android/iOS); execution and filesystem stay local; Dispatch notifies when spawned Code sessions finish/need approval — [Claude Code docs: mobile](https://code.claude.com/docs/en/mobile); launch coverage — [TechRadar](https://www.techradar.com/pro/anthropic-reveals-remote-control-a-mobile-version-of-claude-code-to-keep-you-productive-on-the-move)
- Claude Code has a native `/voice` toggle (local, at the desk) — [DEV Community](https://dev.to/alanwest/claude-code-now-has-voice-mode-i-tried-talking-to-my-terminal-for-a-week-1jab)

### Inferences
Scorecard (Y = yes, P = partial, N = no, ? = unknown):

| Tool | R1 live voice Android | R2 start sessions | R3 see existing | R4 memory | R5 parallel | R6 Windows PC | Android app | Windows | Price | Maturity | Non-tech setup |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Happy | Y (ElevenLabs realtime; 1h free then sub) | Y (via `happy` CLI / app) | P (only sessions started via `happy`) | N (relies on Claude Code's CLAUDE.md) | Y | P (experimental; WSL2 advised) | Y | P | Free app; voice subscription (price unverified) | High (25k stars), voice history buggy in early 2026 | Medium (npm + QR) |
| Omnara | Y (2-way voice) | Y | P | ? | Y | ? (README: macOS/Linux machines) | Y (Play link; earlier beta) | ? | Conflicting ($0–$20/mo) | Pivoted product; moderate | Easy-medium |
| HAPI | P (web voice assistant via browser/PWA) | Y | P | N | P | ? | Y (paid) | ? | Free web; paid Android | 5.5k stars | Medium-hard (self-host) |
| Nimbalyst | N on Android (iOS alpha only) | Y | Y | ? | Y | ? (desktop app OS not verified) | N (planned) | ? | ? | Active releases | Easy |
| VoiceMode | N (local mic only) | N | N | N | N | Y (native/WSL) | N | Y | Free + optional OpenAI | 1.5k stars | Medium |
| voice-coding-mcp | Y via Claude Android app voice mode (unverified on Android) | Y (headless `claude -p`) | Y (Mac mode) | P (12h follow-up) | Y (2 concurrent) | N | uses Claude app | N | Free (needs Claude plan) | Prototype, 0 stars | Hard (Tailscale Funnel/VPS) |
| Telegram bots | N (voice notes, async) | Y | P | P (some) | P | P (WSL or some native) | via Telegram | P | Free + Whisper API | Hobby-grade, some archived | Medium-hard |
| CloudCLI | N | Y | Y (auto-discovers ~/.claude) | N | Y | Y (Windows build) | browser only | Y | Free self-host | Popular | Medium |

- For a Windows + Android, non-technical user, Happy is the most practical third-party route today, but expect Windows rough edges; running inside WSL2 may be required, which weakens R6 (WSL Claude Code controls Linux-side files easily but Windows apps/browser less so).
- R6 (controlling Windows apps and browser) is not really provided by any of these bridges; they only relay to Claude Code, whose Windows-app/browser control depends on separate MCP servers or computer-use tooling.
- R4 memory is generally not a feature of the bridges; persistence comes from Claude Code's own CLAUDE.md/memory files.
- Security pattern common to all: whoever controls the phone/bot/connector gets the PC user's full rights, often with permission prompts disabled ("Always allow", bypass-permissions) so voice flows aren't interrupted; relay servers (Happy, HAPI relay, Omnara cloud) are additional trust points; Tailscale Funnel exposes the machine publicly.

### Gaps
- Exact Happy voice subscription price; Omnara's current official pricing (omnara.com blocked/unverified).
- Last-commit dates for all GitHub projects (GitHub API blocked; repo pages did not show dates). Only confirmed dates: Happy issue #771 timeline (Feb–Apr 2026), claude-telegram-remote archived 2026-07-03.
- Whether Happy's voice agent can itself spawn new sessions/switch sessions by voice (docs page blocked).
- Whether Omnara's new platform runs jobs on the user's own Windows PC vs cloud sandboxes.
- Nimbalyst desktop OS support (Windows?) and Android release date; nimbalyst blog ranking content.
- Whether voice-coding-mcp works with the Android Claude app's voice mode (README only says "the Claude app").
- Content of smartscope.blog and codewithclaude.net voice/remote articles — not reached.
- Full Leon Furze build details (hardware model, STT/TTS stack) — page blocked.
