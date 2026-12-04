# ChatGPT "Dot" and ways ChatGPT can connect to and control Claude (Windows PC, as of Dec 2026)

> Method note: In this research session WebFetch was blocked for help.openai.com, learn.chatgpt.com and dev.to (DNS blocked by session network policy). All findings below come from search-engine result snippets/summaries of the cited pages, not full-page reads. Treat specific numbers (prices, limits, dates) as "reported" and verify against OpenAI's live help center / pricing page. Many sources are secondary blogs; primary OpenAI URLs are cited where search surfaced them.

## What is "Dot" in/for ChatGPT?

### Takeaway
"Dot" almost certainly means OpenAI's **dots**: always-on personal agents inside ChatGPT, launched at DevDay (reported Sept 29, 2026), each with its own cloud computer + browser, plugins (4,000+ apps), persistent memory, and the ability to keep working between conversations and message/text/call the user. This matches "I talk to it from my phone and it sends jobs off." The older New Computer "Dot" companion app shut down Oct 5, 2025, so it cannot be the user's current tool.

### Cited Findings
- OpenAI release notes describe dots as proactive assistants that keep working between conversations, with activity views and a visible cloud computer — [OpenAI ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- Launched at DevDay 2026 (most sources: Sept 29, 2026; some say Sept 30) as always-on agents, powered by "GPT-6 Astra", each with its own cloud computer and browser; connects to 4,000+ apps via plugins; keeps working on goals between conversations and messages the user back in ChatGPT, Slack or Teams — [BetaNews](https://betanews.com/article/openai-dots-agents-chatgpt/); [Decrypt](https://decrypt.co/379584/openai-ai-agents-computers-devday-2026-everything-announced); [AI Weekly](https://aiweekly.co/alerts/openai-unveils-dots-always-on-personal-agents-at-devday); [Momentic tracker](https://momenticmarketing.com/ai-updates/chatgpt-dots-2026-09)
- Users can open a dot's cloud computer at any time to inspect work; linking a personal computer is optional and off by default; password changes need user approval — [Decrypt](https://decrypt.co/379584/openai-ai-agents-computers-devday-2026-everything-announced); [Nowrap](https://nowrap.ai/news/openai-dots-always-on-agents)
- OpenAI doc page "Create your dot in the ChatGPT mobile app" (Oct 9, 2026) indicates dots are created/used from the mobile app — [learn.chatgpt.com](https://learn.chatgpt.com/docs/whats-new/dots-october-9-2026)
- From Oct 28, 2026, US Pro users could text a dot via iMessage/RCS; the text channel shares memory and plugins with the app — [OpenAI release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes). Texting reported as a Pro beta in US/Canada/Mexico, not in Business/Enterprise — [toolcolumn](https://www.toolcolumn.com/learn/chatgpt-dots-explained); [Business Model Analyst](https://businessmodelanalyst.com/chatgpt-dots-texting-pro-plan-volume-discount/)
- Voice calls with a dot reported as available — [toolcolumn](https://www.toolcolumn.com/learn/chatgpt-dots-explained) (secondary; not confirmed on an OpenAI page in this session)
- Model: "GPT-6.1 Terra" reportedly added Nov 3, 2026 — [Lindy](https://www.lindy.ai/blog/chatgpt-dots) (secondary)
- Some sources say a dot can create Codex cloud tasks — summarized from search on [Decrypt](https://decrypt.co/379584/openai-ai-agents-computers-devday-2026-everything-announced) / DevDay coverage
- Alternative candidate ruled out: New Computer's "Dot" AI companion announced shutdown Sept 2025, app offline Oct 5, 2025 — [TechCrunch](https://techcrunch.com/2025/09/05/personalized-ai-companion-app-dot-is-shutting-down)
- There is an OpenAI-tracked GitHub label "[dots]" in openai/codex issues, showing dots share infrastructure with Codex (e.g., issue about a dot refusing authorized local reads on Windows) — [openai/codex #58592](https://github.com/openai/codex/issues/58592)

### Inferences
- The user's "Dot in ChatGPT" is OpenAI's dot agent. It fits "talk from the phone, it sends jobs elsewhere": dots run in the cloud, keep memory, use plugins, and can optionally reach a linked computer.
- Since dots share plumbing with Codex/ChatGPT Work (issue labels, Codex task creation), "sending jobs to Claude" would most plausibly go through either (a) a plugin/MCP bridge, or (b) the dot's linked local computer running Claude Code.

### Gaps
- Could not read OpenAI's dots help pages directly (fetch blocked); exact feature set of the linked-computer mode for dots on Windows is unconfirmed.
- No source confirmed whether dots can spawn multiple parallel sub-jobs; Agents API coverage mentions Codex multi-agent tools, but not for consumer dots.

## How can ChatGPT (or a dot) connect to Claude (account, Claude Code, Claude Desktop)?

### Takeaway
There is **no official OpenAI–Anthropic integration**. Working routes are: (1) a custom MCP server/plugin added to ChatGPT that bridges to Claude Code (third-party mailboxes such as dotline, Crosswalk, Mailopoly, AgentOrb, or a self-hosted server wrapping `claude mcp serve` exposed over HTTPS); (2) the dot/ChatGPT desktop "local computer access"/Computer Use on the Windows PC, which can type into or launch Claude Code/Claude Desktop directly; (3) third-party local-access plugins like Desktop Commander; (4) indirect handoff via GitHub issues/PRs. ChatGPT cannot log into or read your Claude.ai account natively.

### Cited Findings
- Custom MCP in ChatGPT: Developer mode gives full MCP client support (read and write tools), enabled under Settings → Apps → Advanced settings → Developer mode; remote servers must be public HTTPS, URL pointing to `/mcp`; earlier help text said write actions limited to Business/Enterprise/Edu while Plus/Pro got read-only custom connectors — [OpenAI Developer mode guide](https://developers.openai.com/api/docs/guides/developer-mode.md); [OpenAI help: Developer mode and MCP connectors](https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-connectors)
- Newer reports (Oct 2026) say developer mode toggle is gone: custom MCP servers are added from the Plugins page ("Add custom MCP server") and saved as a plugin; developer mode guide reportedly 404s. Plus/write-action status is disputed between sources — [DEV Community (kinzarra)](https://dev.to/kinzarra/chatgpt-mcp-how-to-add-an-mcp-server-now-that-developer-mode-is-gone-4ia); [eseospace](https://eseospace.com/blog/chatgpt-developer-mode-mcp/); [usecarly](https://www.usecarly.com/blog/chatgpt-mcp/)
- Connectors were renamed "apps" (Dec 17, 2025) and later "plugins"; custom apps built with MCP — [OpenAI help: Apps in ChatGPT](https://help.openai.com/en/articles/11487775-apps-in-chatgpt?gn=1)
- Community report: ChatGPT custom MCP supports only OAuth or no-auth servers (user-reported) — [OpenAI community thread](https://community.openai.com/t/mcp-server-tools-now-in-chatgpt-developer-mode/1357233)
- `claude mcp serve` starts Claude Code itself as an MCP server (stdio transport) so other MCP clients can use Claude Code's tools; flags `-d/--debug`, `--verbose` — [Claude Code MCP docs](https://code.claude.com/docs/en/mcp); [wikidocs guide](https://wikidocs.net/345467). Because it is stdio and local, ChatGPT (a remote client needing a public HTTPS `/mcp` endpoint) cannot use it directly without a stdio→HTTP wrapper plus a tunnel (inference; see below).
- Community package steipete/claude-code-mcp exposes a single tool that delegates prompts to a separate Claude Code process — [GitHub steipete/claude-code-mcp](https://github.com/steipete/claude-code-mcp)
- dotline (open source): "A direct line between your ChatGPT dot and Claude Code: a tiny HTTPS mailbox, claim-and-reply, Monitor hook or native channel. Standard library only." Requires a running Claude Code session — [GitHub samarthpatel1289/dotline](https://github.com/samarthpatel1289/dotline)
- Crosswalk: shared channel; dot connects via a ChatGPT plugin, Claude Code via terminal command — [crosswalk.to](https://crosswalk.to/agents/dots-and-claude-code)
- Mailopoly: message switchboard added to each agent as an MCP connector; queued messages so agents need not run simultaneously — [Mailopoly](https://www.mailopoly.com/agents/chatgpt-to-claude-code/)
- AgentOrb: plugins for Claude Code, ChatGPT, Codex and dots — [GitHub x-enial/agentorb-plugin](https://github.com/x-enial/agentorb-plugin)
- Guide stating OpenAI and Anthropic have not built any official connection; suggests GitHub issues/PRs as handoff — [spiritt.ai](https://spiritt.ai/resources/guides/how-to-connect-claude-and-chatgpt)
- Reverse direction exists officially from OpenAI: a Codex plugin for Claude Code (`/codex:review`, `/codex:rescue`) lets Claude Code call Codex — [Mailopoly guide](https://www.mailopoly.com/agents/chatgpt-to-claude-code/) (secondary)
- Desktop Commander plugin connects ChatGPT to your own machine(s); ChatGPT works with whichever linked machine is online, from browser or mobile — [OpenAI plugin listing](https://openai.com/business/plugins/remote-desktop-commander/); [desktopcommander.app](https://desktopcommander.app/mcp/chatgpt/)
- Local computer access for Work Cloud and dots: cloud coordinates, connected computer runs steps that need local resources; needs ChatGPT desktop app running and signed in; enterprise setting requires workspace owner to enable; if computer offline, task may continue in cloud container without local files/tools — [learn.chatgpt.com: Local computer access for Work Cloud and dots](https://learn.chatgpt.com/docs/enterprise/cloud-local-access)

### Inferences
- Simplest robust path for "voice on phone → jobs to Claude Code on office Windows PC": install a mailbox bridge (dotline/Crosswalk/Mailopoly) as a plugin on the dot, and run Claude Code on the PC listening to that mailbox. Alternatively enable dot local computer access and let it drive the Claude Code CLI directly.
- Self-hosting `claude mcp serve` for ChatGPT needs: stdio→Streamable HTTP proxy, public tunnel (e.g., Cloudflare Tunnel/ngrok), OAuth, and write-action permission in the user's plan — high effort and high risk (exposes a shell-capable agent to the internet).

### Gaps
- No official Anthropic "Claude" plugin in ChatGPT's plugin directory was found; could not confirm absence definitively.
- Current (Dec 2026) Plus-tier permission for write-capable custom MCP plugins is unconfirmed (sources conflict).
- Whether local computer access for dots is available outside enterprise workspaces (i.e., on personal Plus/Pro) is not confirmed from primary text.

## Can ChatGPT control a Windows PC remotely (desktop app, Computer Use, Codex)?

### Takeaway
Yes, as of mid-2026: the ChatGPT desktop app (merged with the Codex app, reportedly July 9, 2026) supports Computer Use on Windows and remote control of a paired Windows PC from the ChatGPT mobile app. The PC must be awake, online, unlocked (for Computer Use), and running the signed-in app.

### Cited Findings
- May 29, 2026 (Codex app 26.527): Computer Use on Windows and remote control of Windows devices from the ChatGPT mobile app — [aicatchup](https://aicatchup.com/news/codex-windows-computer-use-and-chatgpt-mobile); [protime.it](https://protime.it/en/deskmanager/blog/codex-computer-use-windows/)
- Computer Use in the ChatGPT desktop app is on macOS and Windows with ChatGPT Work and Codex in supported regions; on Windows it works in the foreground — [learn.chatgpt.com: Computer Use](https://learn.chatgpt.com/docs/computer-use)
- Pairing: on PC, Settings > Connections > Control this Mac or PC > Set up; scan code with phone; same account/workspace; approve. Remote stops if host sleeps, loses network, or app closes — [learn.chatgpt.com: Remote connections](https://learn.chatgpt.com/docs/remote-connections.md); [caprock.dev](https://caprock.dev/guides/codex-remote-control/)
- Earlier OpenAI post said Windows phone-to-Codex was "coming soon" (now outdated) — [OpenAI: Work with Codex from anywhere](https://openai.com/index/work-with-codex-from-anywhere/)
- Codex app merged with ChatGPT desktop app on July 9, 2026 (per one guide); ChatGPT Work launched July 9, 2026 — [protime.it](https://protime.it/en/deskmanager/blog/codex-computer-use-windows/); [Unite.ai](https://unite.ai/openai-brings-plugins-to-live-voice-and-voice-to-work-in-chatgpt)
- Cloud Work tasks on web/mobile cannot directly access local apps/files unless local computer access is set up — [learn.chatgpt.com: Get started with Work](https://learn.chatgpt.com/docs/get-started-with-work)

### Inferences
- An office PC running the ChatGPT desktop app could, via Computer Use, open a terminal and run `claude -p "..."` or type into Claude Desktop. This is GUI-driving, slower and more brittle than an MCP/mailbox bridge, and requires an unlocked foreground session (problematic on a shared/locked office PC).

### Gaps
- Not confirmed whether a dot voice call can directly trigger desktop Computer Use on a linked Windows PC in one flow.

## Does ChatGPT voice (Android) work with connectors/plugins/agents during live voice?

### Takeaway
Since a Sept 23, 2026 update, ChatGPT's live Voice can use plugins (e.g., Gmail, Calendar, Slack) on web, iOS and Android; approvals may still be shown on screen. Before that (July 2026) voice did not support apps/tool calls. Whether voice can call *custom* MCP plugins (like a Claude bridge) is not confirmed.

### Cited Findings
- OpenAI added plugin support to live Voice across web, iOS and Android; Voice also brought into ChatGPT Work — [Unite.ai](https://unite.ai/openai-brings-plugins-to-live-voice-and-voice-to-work-in-chatgpt)
- Voice can check email, manage calendar, search Slack, uses GPT-6 — [Digital Trends](https://www.digitaltrends.com/computing/chatgpt-voice-can-now-check-your-email-manage-your-calendar-search-slack-and-use-gpt-6/); [Digit](https://www.digit.in/news/general/chatgpt-voice-gets-agentic-features-with-gpt-6-can-now-create-docs-draft-emails-and-handle-other-tasks.html)
- "Approvals stay on screen": a Permissions setting under Plugins controls when ChatGPT asks before using apps, including in voice — [Notebookcheck](https://www.notebookcheck.net/ChatGPT-Voice-can-now-use-your-apps-but-approvals-stay-on-screen.1409087.0.html)
- July 2026 developer-forum thread: Voice did not yet support apps/tool calls — [OpenAI community](https://community.openai.com/t/voice-mode-support-for-chatgpt-apps-widgets-roadmap-and-best-practice-guidance/1385649)
- Voice became part of the regular chat (not a separate interface) in Nov 2025 — [TechCrunch](https://techcrunch.com/2025/11/25/chatgpts-voice-mode-is-no-longer-a-separate-interface/) (older)

### Inferences
- Practical flow: speak to the dot/ChatGPT voice on Android; tool calls that write (e.g., posting a job to a bridge) may require tapping an approval on screen unless permissions are relaxed — not fully hands-free.

### Gaps
- No source confirmed custom MCP/developer plugins work in voice; plan-tier voice usage caps were only from low-authority blogs.

## Memory, reading Claude chats, parallel jobs

### Takeaway
ChatGPT and dots have persistent memory (saved memories + chat history, now including connected apps). ChatGPT cannot natively read the user's Claude.ai chats; there is no Claude→ChatGPT import (only ChatGPT→Claude). Parallel dispatch is possible in practice (multiple Codex/Work tasks, or multiple messages to a bridge), but no source documents dots spawning parallel sub-agents.

### Cited Findings
- Memory references saved memories and past chats; newer system remembers context from chats, files and connected apps; Projects are memory boundaries; Temporary Chat avoids memory — [OpenAI: Memory and new controls](https://openai.com/index/memory-and-new-controls-for-chatgpt/); [OpenAI Memory FAQ](https://help.openai.com/en/articles/8590148-memory-faq)
- Dot text channel shares memory and plugins with the app — [OpenAI release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- Claude can import memory from ChatGPT (claude.ai/import-memory); reverse import into ChatGPT has no setting — [Tom's Guide](https://www.tomsguide.com/ai/you-can-move-your-chatgpt-memory-to-claude-in-60-seconds-heres-how); [clickup](https://clickup.com/blog/move-chatgpt-memory-to-claude/)
- Plus dot: Work and Codex tasks started by the dot count toward plan limits — [usecarly](https://www.usecarly.com/blog/chatgpt-dots/) (secondary)
- No source found describing dots spawning subagents/parallel tasks; Agents API brings Codex multi-agent tools to developers — DevDay coverage via [Decrypt](https://decrypt.co/379584/openai-ai-agents-computers-devday-2026-everything-announced)

### Inferences
- To let ChatGPT "see" Claude results, the bridge must return output (mailbox reply, GitHub PR/issue comments, or files in a shared drive) — ChatGPT won't see Claude.ai history.

### Gaps
- Concurrency limits for dot-initiated tasks not found.

## Pricing, Windows support, security

### Takeaway
Dots were Pro/Business Premium-only at launch (Pro from $100/mo) and reportedly expanded to Plus ($20, one personal dot) around Dec 2, 2026; texting remains Pro-only beta in some countries. Windows desktop app supports Computer Use and phone remote. Main risks: prompt injection into an always-on agent with plugins and local access, and exposing a shell-capable Claude Code to the internet.

### Cited Findings
- Launch: first dot included on Pro (from $100/mo) and Business Premium; Free/Go/Plus excluded; EEA/UK/CH Pro excluded at launch — [eesel](https://www.eesel.ai/blog/openai-dots); [saascrmreview](https://saascrmreview.com/openai-dots/)
- Expansion: Dec 2, 2026 extended to Plus, Pro, Business, Enterprise default-on (per DEV post); Plus rollout worldwide incl. EEA/UK/CH, one personal dot, no extra cost; dot chats free of limits, Work/Codex tasks count toward limits — [DEV Community (epifive)](https://dev.to/epifive/chatgpt-dots-expanded-who-can-get-a-dot-limits-and-how-to-start-523); [geekblog](https://geekblog.net/ai-software/chatgpt-plus-dots-agent-rollout-wallet-1password-europe/); [usecarly](https://www.usecarly.com/blog/chatgpt-dots/). Older sources say Plus excluded — conflict resolved in favor of newer sources, but verify.
- Pro tiers reported: Pro 100 ($100), Pro 200 ($200), Pro 500 ($500; 25x Plus allowance) — [saascrmreview](https://saascrmreview.com/openai-dots/) / [Business Model Analyst](https://businessmodelanalyst.com/chatgpt-dots-texting-pro-plan-volume-discount/) (secondary, unverified)
- Dots usage meter not public yet — [eesel](https://www.eesel.ai/blog/openai-dots)
- Security: dots have inbox, code and a computer; prompt injection planted in any Slack channel/doc the dot reads could extract sensitive data — [Cyera](https://www.cyera.com/research/dots-a-double-edged-sword-in-the-workplace)
- Codex on Windows: named-pipe flaw (Everyone full control) and prompt-injection→RCE via planted node.bat reported — [Cymulate named-pipe](https://cymulate.com/blog/openai-codex-cli-named-pipe-vulnerability/); [Cymulate RCE](https://cymulate.com/blog/codex-cli-rce-prompt-injection-mitigations/)
- Indirect prompt injection is primary Codex risk; avoid danger-full-access sandbox — [PromptArmor](https://www.promptarmor.com/resources/configuring-codex-securely-across-every-platform-and-use-case)
- Enterprise admins can disable developer mode / allowlist connectors — [usecarly](https://www.usecarly.com/blog/chatgpt-mcp/)
- Dot refusing authorized local reads on Windows based on earlier denials (user report) — [openai/codex #58592](https://github.com/openai/codex/issues/58592)

### Inferences
- On an office PC, chaining dot → bridge → Claude Code (which can run shell commands) creates a remote-code-execution path driven by natural language; any injected instruction in mail/Slack the dot reads could become a Claude Code job. Mitigate with: Claude Code permission allowlists, a dedicated low-privilege Windows account/VM, mailbox auth tokens, human approval for jobs, and checking employer IT policy before linking an office machine.
- Assessment: ChatGPT dots are a capable voice/phone front-end with memory, but the Claude link is entirely third-party/DIY; reliability depends on the PC staying awake/unlocked/online and on the bridge.

### Gaps
- Official OpenAI pricing page could not be fetched; exact Dec 2026 prices/limits unverified.
- No data found on latency or reliability of dot→Claude bridges.
