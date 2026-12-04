# Custom-Built Personal AI Voice Assistant (Dec 2026): Building Blocks, Existing Projects, Costs, Done-for-You Options, Security

Scope: what it would take to have a developer or agency build a live two-way voice assistant (Android phone, anywhere) with a top-tier "brain", persistent memory, and the ability to dispatch, monitor, and read parallel Claude Code sessions on the owner's office Windows PC (Claude Desktop / Remote Control already enabled), plus control of that PC.

Research note: about 20 searches/fetches. Official Anthropic docs (pricing, Remote Control, headless) were fetched directly. Most voice-platform, memory, freelance-rate, and EA pricing figures come from search-result summaries of third-party blogs. Treat those as indicative, and verify on vendor pages before quoting.

## 1. Building blocks and their maturity

### Takeaway
Every piece exists and is production-grade by Dec 2026. Two parts are especially mature. Claude Code's Remote Control server mode can run up to 32 concurrent sessions on one PC, and `claude -p` / the Agent SDK give a scriptable headless interface. The open design choice is the voice layer. A native speech-to-speech model (OpenAI gpt-realtime, Gemini Live) gives the lowest latency, while an STT→Claude Opus→TTS pipeline (LiveKit, Pipecat, ElevenLabs Agents with a custom LLM) gives "Claude as the brain" but with more latency (around 2 s p50 is reported in practice). A common pattern is a fast realtime voice front-end that hands hard thinking and dispatch to Claude through tool calls.

### Cited Findings

**Claude brain (models and pricing, official)**
- Claude Opus 5.5 costs $4 per million input tokens and $20 per million output tokens. Cache hits cost $0.20/MTok (0.05x), and batch is $2/$10. Fast mode for Opus 5.5 is $8/$40 and gives "up to 2.5x higher output tokens per second" — [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Claude Fable 5.2 is the top general model at $8/$40 per MTok, and Sonnet 5.5 is $2/$10. Claude 4.6+ models (except Haiku 5.5) include the 1M-token context at standard pricing — [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Claude Managed Agents bills tokens plus $0.08 per session-hour while running. Anthropic's worked example puts a 1-hour Opus 5.5 coding session at about $0.43–$0.58 — [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Claude Max, Ultra, and Team plans include monthly API credits — [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)

**Dispatch to Claude Code on the office PC**
- Remote Control connects claude.ai/code or the Claude iOS/Android app to a Claude Code session on your machine. "Claude keeps running locally the entire time, so your code execution and filesystem access stay on your machine." MCP servers and tools remain available — [Claude Code docs: Remote Control](https://code.claude.com/docs/en/remote-control)
- In server mode, `claude remote-control` runs many concurrent sessions. `--capacity <N>` sets the "Maximum number of concurrent sessions. Default is 32." `--spawn worktree` gives each session its own git worktree, and `same-dir` sessions "share one copy of your files, so their edits can conflict" — [Remote Control docs](https://code.claude.com/docs/en/remote-control)
- Remote Control requires a Pro, Max, Ultra, Team, or Enterprise subscription. "API keys are not supported," and Team/Enterprise owners must enable a toggle. If the network drops for long, server mode "gives up after roughly 10 minutes and the process exits" — [Remote Control docs](https://code.claude.com/docs/en/remote-control)
- Headless mode: `claude -p "<task>" --allowedTools ...` runs non-interactively. `--output-format json|stream-json` returns `session_id`, results, and `total_cost_usd`. `--resume <session_id>` (or the path to a session `.jsonl` transcript) continues a specific session. Permission modes include `auto` (a classifier reviews actions), `dontAsk`, and `acceptEdits`, and `--permission-prompts none` serves unattended runs — [Claude Code docs: headless / Agent SDK](https://code.claude.com/docs/en/headless)
- The Agent SDK exposes "the same tools, agent loop, and context management that power Claude Code" as Python/TypeScript packages with tool-approval callbacks — [Claude Code headless docs](https://code.claude.com/docs/en/headless)
- `--bare` mode needs `ANTHROPIC_API_KEY`, not subscription login, and skips hooks, MCP, and CLAUDE.md. Anthropic says it is recommended for scripted calls — [Claude Code headless docs](https://code.claude.com/docs/en/headless)

**Realtime voice stacks**
- OpenAI gpt-realtime / gpt-realtime-1.5 is billed per token at $4 input / $16 output per MTok for audio. gpt-realtime-mini is $0.60/$2.40. Costs accrue per Response, with no charge for connections — [OpenAI gpt-realtime model page](https://developers.openai.com/api/docs/models/gpt-realtime); [OpenAI realtime costs guide](https://developers.openai.com/api/docs/guides/realtime-costs)
- Gemini Live (native audio): Google's pricing page counts audio at 25 tokens per second, about $0.0368 per minute on an older model. A third-party October 2026 source reports a newer Gemini Live at $3 input / $12 output per MTok and says some older Live previews shut down on Nov 17, 2026. Not confirmed on Google's page — [Google Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing); [Cekura](https://www.cekura.ai/blogs/gemini-live-api-pricing)
- ElevenLabs Agents charges a platform rate of about $0.08/min on paid tiers (burst $0.16/min), and silence is billed at 5%. LLM costs pass through separately per ElevenLabs' docs, though the pricing page says LLM is included (a conflict). A custom LLM endpoint is supported, which is how Claude could be the brain — [ElevenLabs pricing guide](https://elevenlabs.io/blog/ai-voice-agent-pricing-guide); [ElevenLabs agents pricing](https://elevenlabs.io/pricing/agents); [ElevenLabs LLM cost docs](https://elevenlabs.io/docs/agents-platform/customization/llm/optimizing-costs)
- Vapi charges about $0.05/min platform fee plus pass-through model costs, roughly $0.08–$0.13/min all-in per one calculator. Retell is billed all-in at about $0.07–$0.31/min. These are third-party figures that conflict with one another — [Retell blog on Vapi pricing](https://www.retellai.com/blog/revealing-vapi-ai-pricing); [Dupple comparison](https://dupple.com/learn/vapi-vs-retell-ai)
- LiveKit Agents says the cascaded STT→LLM→TTS pipeline "is the right default for most production agents" and also supports realtime speech-to-speech models — [LiveKit docs: pipeline types](https://docs.livekit.io/agents/models/pipelines/)
- In a LiveKit community thread, a developer using Claude Sonnet 4.6 with ElevenLabs TTS reports being "stuck at 2.3s p50 after weeks of tuning." This is anecdotal evidence of the Claude-in-pipeline latency cost — [LiveKit community](https://community.livekit.io/t/stuck-at-2-3s-p50-after-weeks-of-tuning-is-the-livekit-io-homepage-demo-a-classic-chain-or-realtime-speech/851)
- A Pipecat 2026 latency guide targets sub-500 ms p95 and notes Claude is available through Bedrock/Vertex regional endpoints — [FutureAGI](https://futureagi.com/blog/how-to-optimize-pipecat-latency-2026/)

**Phone access**
- Twilio US local numbers cost $1.15/mo (toll-free $2.15/mo), and Media Streams is listed at $0.004/min. Inbound minute rates show around $0.0085/min in snippets, which conflict — [Twilio US voice pricing](https://www.twilio.com/en-us/voice/pricing/us)

**Memory layers**
- Mem0 hosted tiers run about $19–$249/mo. Letta self-hosting is free (Apache 2.0) and hosted plans run about $20–$200/mo. Zep is about $104–$125/mo, and one source says its Community Edition was discontinued in 2026 while Graphiti stays open source. All figures are third-party — [DevToolLab](https://devtoollab.com/blog/ai-agent-memory-platforms); [Developers Digest](https://www.developersdigest.tech/blog/best-ai-agent-memory-providers-2026); [Vectorize](https://vectorize.io/articles/mem0-vs-letta)

### Inferences
- The most robust architecture for this user has four parts:
  - Voice front end: an Android app, or a phone number via Twilio, running on LiveKit or Pipecat.
  - Orchestrator: a small always-on service on or near the office PC, built on the Claude Agent SDK, with Opus 5.5 (or Fable 5.2) as the planner.
  - Dispatch: tools that run `claude -p` jobs and/or talk to a `claude remote-control` server.
  - Status reports: built by parsing `stream-json` output and the session `.jsonl` transcripts.
- Remote Control's requirement for subscription auth, versus `--bare`'s requirement for API keys, is a design constraint. A builder must choose how each dispatched session authenticates, and should confirm usage terms for automated fan-out on a subscription.
- The Claude mobile app plus Remote Control already covers "dispatch and monitor from Android," but by text. The custom work is mainly the live voice layer, cross-session status summarization, and memory.

### Gaps
- I found no official per-minute figure for gpt-realtime, and could not confirm current Gemini Live pricing on Google's page.
- I did not verify whether the Claude mobile app's own voice mode can drive Remote Control sessions by voice in Dec 2026.
- Hume EVI pricing and maturity were not researched.
- I found no benchmark of Opus 5.5 time-to-first-token in voice pipelines.

## 2. Existing open-source projects a developer could adapt

### Takeaway
Several close matches exist, and Happy is the strongest starting point:
- Happy (slopus/happy) has realtime voice, an Android app, and E2E encryption.
- hitosea/happy ("Happy Next") offers a self-hostable LiveKit voice gateway with pluggable STT/LLM/TTS.
- HAPI is a local-first alternative to Happy with built-in voice.
- VoiceMode (mbailey) is an MCP voice-conversation server.
- Pipecat has an MCP server for talking to Claude Code over WebRTC or a phone call.
- Leon Furze's write-up is a hobbyist proof of concept.

A developer would likely fork Happy or HAPI and add an orchestrator plus memory, rather than build from scratch.

### Cited Findings
- **Happy (slopus/happy):** "mobile and web client for Codex and Claude Code, with realtime voice, encryption." It has about 23k stars and an MIT license. You run `happy` instead of `claude` and pair the phone by QR code — [GitHub slopus/happy](https://github.com/slopus/happy); [README](https://raw.githubusercontent.com/slopus/happy/main/README.md)
- Happy's voice control uses ElevenLabs and LiveKit and sends the voice assistant context about active sessions. Voice is experimental, enabled under Settings → Experiments — [Happy docs: voice control](https://www.mintlify.com/slopus/happy/features/voice-control)
- Happy's original Show HN described using ElevenLabs' realtime SDK so you can "talk to Claude Code through GPT-4.1 while walking around" — [HN](https://hn.svelte.dev/item/44904039)
- **hitosea/happy ("Happy Next"):** supports Claude Code, Codex, and Gemini, with a LiveKit voice gateway for swappable STT/LLM/TTS providers and self-hosted Docker Compose — [GitHub hitosea/happy](https://github.com/hitosea/happy)
- **HAPI (tiann/hapi):** runs official Claude Code sessions locally and controls them via web, PWA, or Telegram Mini App. It is a "local-first alternative to Happy" with a built-in hands-free voice assistant, launched with `npx @twsxtd/hapi` — [HAPI README](https://raw.githubusercontent.com/tiann/hapi/main/README.md)
- **VoiceMode (mbailey/voicemode):** "natural voice conversations with Claude Code," installed as an MCP server, with optional local Whisper.cpp. A noted issue is that Claude Code 2.1.105+ killed the MCP server on ESC (April 2026); check current status — [GitHub mbailey/voicemode](https://github.com/mbailey/voicemode); [PyPI](https://pypi.org/project/voice-mode/)
- **Pipecat:** an MCP server that lets you talk to Claude Code "from anywhere you can negotiate a WebRTC connection," including phone calls, built by Pipecat's Kwindla Kramer — [Product Hunt](https://www.producthunt.com/p/pipecat/talk-to-claude-code-with-your-voice-from-anywhere)
- **Leon Furze:** turned a $40 pocket computer into a hold-to-talk voice assistant whose Assistant mode runs a Claude Code agent on a Mac mini. He warns against leaving it running unattended — [Leon Furze blog, June 25, 2026](https://leonfurze.com/2026/06/25/building-a-voice-assistant-with-claude-code/)
- An open anthropics/claude-code GitHub issue requests built-in voice mode, noting there is "no voice layer at all" — [GitHub issue #50720](https://github.com/anthropics/claude-code/issues/50720)

### Inferences
- Happy or HAPI already solve phone-to-PC session relay and voice. A hired developer's main additions would be:
  - A "chief of staff" agent with Opus-level brainstorming and persistent memory.
  - A parallel job dispatcher with status rollups.
  - PC control beyond coding, such as computer-use or browser tools.
  - Hardening and Windows service setup.
- Happy's voice talks to a non-Claude realtime model that relays to Claude Code. That matches the latency-optimal hybrid pattern.

### Gaps
- I found no source for a project named "voice-coding-mcp."
- I did not verify Windows-specific support or Android app quality for Happy or HAPI.

## 3. Cost and timeline to hire, and monthly running costs

### Takeaway
Build cost estimates vary widely. Agency voice-agent builds are quoted at about $15k–$250k and 6–20 weeks. Freelance LLM/agent engineers run about $80–$235/hr. A senior freelancer adapting Happy or HAPI could plausibly deliver an MVP in weeks; a polished agency build with hardening and support lands in the tens of thousands to low six figures. Monthly running costs for one heavy user are modest relative to the budget: a Claude Max/Ultra subscription plus API tokens, voice minutes, a phone number, memory SaaS, and a support retainer.

### Cited Findings
- Third-party 2026 guides put voice agent builds at "$15,000–$150,000+" or "$50,000–$200,000+." A simple agent is quoted at $25k–$50k, an enterprise multi-channel build at $120k–$250k+, and build time at 6–20 weeks — [AssemblyAI](https://www.assemblyai.com/blog/ai-voice-agent-pricing); [Master of Code](https://masterofcode.com/blog/voice-ai-development-costs); [Softcery](https://softcery.com/lab/how-much-does-it-cost-to-build-an-ai-voice-agent); [RaftLabs](https://www.raftlabs.com/blog/voice-ai-development-cost)
- Freelance AI developer rates are about $95–$235/hr by seniority. Toptal starts at around $100/hr with a 30–100% markup — [Second Talent](https://www.secondtalent.com/cost-to-hire/ai-developer/)
- Toptal LLM/agent developers are estimated at $80–$150/hr, senior ML engineers at $120–$200+, plus a $79/mo membership — [Adsnipper](https://adsnipper.com/blog/toptal-ai-developer-hourly-rate/)
- Upwork rates range from $5–$15/hr placeholders up to $600/hr for top experts (older dataset) — [Greenice](https://greenice.net/ai-agent-development-cost/)
- Voice platform runtime is typically cents to tens of cents per minute. Advertised rates often exclude telephony, STT, LLM, and TTS — [KrispCall](https://krispcall.com/call-contact-center/ai-phone-agent-pricing/)
- Unit costs for running estimates:
  - ElevenLabs Agents about $0.08/min ([ElevenLabs](https://elevenlabs.io/blog/ai-voice-agent-pricing-guide))
  - Vapi about $0.05/min platform fee ([Retell blog](https://www.retellai.com/blog/revealing-vapi-ai-pricing))
  - Twilio number $1.15/mo plus Media Streams $0.004/min ([Twilio](https://www.twilio.com/en-us/voice/pricing/us))
  - Opus 5.5 at $4/$20 per MTok ([Anthropic](https://platform.claude.com/docs/en/about-claude/pricing))
  - Mem0 $19–$249/mo ([DevToolLab](https://devtoollab.com/blog/ai-agent-memory-platforms))

### Inferences
- Illustrative monthly running cost for one heavy user. This is my estimate, not sourced:
  - Voice: 1,000–3,000 min/mo at $0.08–$0.15/min, about $80–$450.
  - Telephony: under $20.
  - Claude subscription: Max/Ultra at a few hundred dollars per month, not verified here.
  - Orchestrator API tokens: tens to a few hundred dollars per month with caching.
  - Memory SaaS: $20–$250.
  - Total: roughly $300–$1,500/mo before any maintenance retainer.
  - Maintenance and support retainer (likely needed for a non-technical owner): plausibly $1k–$5k/mo at the hourly rates above.
- Timeline: a forked open-source MVP in about 2–6 weeks by one senior developer. A hardened, supported agency build is more like 6–20 weeks per the cited ranges.

### Gaps
- I found no named agency that publicly sells exactly this "voice chief-of-staff that drives Claude Code" package, and no AI-automation-agency monthly retainer data.
- I did not verify current Claude Max/Ultra subscription prices.

## 4. Done-for-you human + AI options

### Takeaway
Premium remote executive-assistant firms (Athena, Boldly, Belay) bundle human EAs with AI tools at about $2.5k–$3.6k/month. Cheaper AI-first hybrids exist. None sells this specific Claude-Code-voice system, but an EA could operate the AI stack and triage outputs.

### Cited Findings
- Athena costs $3,000/mo on a 12-month commitment (about $3,600/mo without), and each assistant gets an enterprise ChatGPT license and a playbook library — [Athena pricing](https://www.athena.com/pricing); [Carly review](https://www.usecarly.com/blog/athena-virtual-assistant-review/)
- Boldly starts at about $2,520–$2,600/mo for 40 hours, with W-2 assistants — [Wishup](https://www.wishup.co/blog/belay-vs-boldly/)
- Belay offers custom pricing after consultation, estimated at about $42–$50/hr (unconfirmed) — [Carly](https://www.usecarly.com/blog/belay-alternatives)
- Carly (AI-first hybrid) starts at $390/mo for 10 hours — [Carly](https://www.usecarly.com/blog/athena-alternatives/)

### Inferences
- The realistic "unlimited budget" combination has three parts: a builder (agency or freelancer) on retainer to maintain the system, an Athena/Boldly-style EA to use it and handle the human loop, and the owner talking to the voice assistant directly.

### Gaps
- I found no published "AI-operator EA" tier, meaning EAs specifically trained to run Claude Code agents.

## 5. Security best practices for an office-PC deployment

### Takeaway
Remote Control is designed defensively. It makes outbound HTTPS only, opens no inbound ports, uses short-lived scoped credentials, and offers optional Trusted Devices with biometric step-up. The main residual risks are:
- Prompt injection: agents reading web pages or email and then acting on the PC.
- Over-broad permissions in unattended runs.
- Unaudited third-party relays and MCP servers. Happy and HAPI relay servers are not Anthropic's.

Best practice is to sandbox, use least-privilege allowlists, separate worktrees or accounts, require trusted devices, and keep humans in the loop for destructive actions.

### Cited Findings
- Remote Control "makes outbound HTTPS requests only and never opens inbound ports." All traffic goes through the Anthropic API over TLS, using "multiple short-lived credentials, each scoped to a single purpose" — [Remote Control docs](https://code.claude.com/docs/en/remote-control)
- Trusted Devices (off by default on Pro/Max/Ultra, enabled by the user) requires a verified device and a sign-in no older than 18 hours. Users refresh with Face ID, Windows Hello, a passkey, or a hardware security key — [Remote Control docs](https://code.claude.com/docs/en/remote-control)
- On prompt injection, Anthropic says safeguards reduce risk but "no system is completely immune." The Bash tool can be sandboxed with filesystem and network isolation (`/sandbox`). An approved Bash command "can still write anywhere your user account can," and for more isolation users can run inside a sandbox runtime or dev container — [Claude Code security docs](https://code.claude.com/docs/en/security)
- Anthropic "does not security-audit or manage any MCP server." Users should audit `/permissions` and use project-specific permission settings — [Claude Code security docs](https://code.claude.com/docs/en/security)
- Without `--bare`, `claude -p` runs a project's hooks and `.mcp.json` servers "even in a folder you've never trusted," with no trust dialog. `--permission-mode dontAsk`, `auto`, and `--permission-prompts none` control unattended behavior — [Claude Code headless docs](https://code.claude.com/docs/en/headless)
- Server-mode `same-dir` sessions can conflict, and `worktree` isolates them — [Remote Control docs](https://code.claude.com/docs/en/remote-control)
- Leon Furze compares an unattended voice-driven Claude Code machine to leaving a computer "half-open in a cafe" — [Leon Furze](https://leonfurze.com/2026/06/25/building-a-voice-assistant-with-claude-code/)

### Inferences
Recommended controls:
- **Dedicated identity:** run agents under a dedicated, non-admin Windows user, or a VM or Windows Sandbox.
- **Trusted Devices and authentication:** enable Trusted Devices and use phone-number caller verification or PIN/voice auth for the Twilio path.
- **Permissions:** keep per-project allowlists and avoid blanket Bash access. Use `--bare` with explicit `--mcp-config` for dispatched jobs.
- **Isolation:** use git worktrees per job.
- **Spend and logging:** set budget caps (`--max-budget-usd`) and keep audit logs of transcripts.
- **Confirmation gate:** require spoken confirmation for payments, email sends, and deletes.
- **Secrets and backups:** keep secrets out of agent-readable folders and maintain backups.
- **Third-party relays:** self-host any third-party relay, such as Happy's server or HAPI, or vet its E2E encryption.

### Gaps
- I did not retrieve Anthropic's specific guidance on computer-use or browser control on Windows.
- I did not verify Happy's relay-server security model in detail.
