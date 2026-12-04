# Build your voice assistant on Claude

**The best setup you can have today is Claude's own apps, which your Ultra plan already pays for. If money is no object, the best setup is to hire a developer to build a custom voice "chief of staff" on top of those same Claude apps.** Today's Claude stack has four parts: voice mode on your Android phone for brainstorming, **Projects** for running many jobs at once, **Remote Control** to run those jobs on your office PC, and **computer use** to let Claude click and type on that PC. Together they cover five of your six needs. The one thing missing is *live voice that also runs jobs*. Claude talks with you beautifully in normal chats. But inside job sessions you can only dictate: you speak, it types, you read the reply. No product on the market closes that gap cleanly for an Android phone and a Windows PC. The ChatGPT dots, Gemini Spark, Grok Bot, Meta Muse, Perplexity, Manus, Copilot and Hermes all fail on the same point: none of them can see or start your Claude sessions. The third-party apps that try (Happy, HAPI) have real Windows problems or need technical skill. So the money-is-no-object answer is not a different product. It is a custom voice layer, built by a senior developer on top of Claude, that you talk to like a person and that hands work to your PC. It costs roughly **$15,000 to $150,000 to build**, takes **2 to 20 weeks**, and runs roughly **$300 to $1,500 a month** plus a support contract. Start with the Claude stack this week. Commission the custom layer only after you have used the stack for two to four weeks and know exactly what you miss.

## Your six needs, scored against every option

The table below gives each option a score from 1 (poor) to 5 (excellent) on each need. The scores are a judgment based on the cited evidence, not lab tests. "Ultra stack" means Claude voice mode, Projects, Remote Control, computer use and Duet together. "Duet" is Anthropic's new always-on assistant app, explained below.

| Option | 1. Live voice and brainstorming | 2. Many jobs at once | 3. Sees your Claude Code chats | 4. Memory | 5. Controls office Windows PC | 6. Reliable | Monthly cost |
|---|---|---|---|---|---|---|---|
| **Claude Ultra stack** (today's pick) | 4 (great in chat, dictation only in jobs) | 5 | 4 | 4 | 4 | 3 to 4 | Included in Ultra |
| **Custom build on Claude** (no-limit pick) | 5 (if built well) | 5 | 5 | 5 | 4 | 3 at first, then 4 | $300 to $1,500, plus support |
| Happy (third-party app) | 4 (but one session at a time) | 3 | 3 | 2 | 2 (Windows bugs) | 2 | Free, voice add-on paid |
| HAPI (third-party, do-it-yourself) | 2 (voice in web page only) | 3 | 3 | 2 | 2 | 2 | Your own voice-service fees |
| ChatGPT Pro + dots | 5 | 4 | 1 | 4 | 3 (its own cloud computer) | 2 to 3 | ChatGPT Pro |
| Google AI Ultra + Gemini Spark | 4 | 4 | 1 | 4 | 2 (desktop agent is Mac only) | 3 | $100 or $200, US only |
| Grok Bot | 3 | 4 | 1 | 3 | 3 (its own cloud computer) | 2 | Reports conflict |
| Meta Muse | 3 | 3 | 1 | 4 | 2 | 3 | $20 or $100, US first |
| Perplexity Personal Computer | 2 | 3 | 1 | 3 | 4 (files, not apps, on Windows) | 3 | Subscription plus credits |
| Manus My Computer | 2 | 3 | 2 | 3 | 4 (files and commands) | 3 | From $20 |
| Microsoft Copilot | 3 | 2 | 1 | 3 | 4 (experimental) | 2 to 3 | Varies |
| Hermes Agent (self-hosted) | 2 | 3 | 3 | 4 | 4 | 2 | Free, but technical |
| Human executive assistant (Athena) | Human, not AI | Human speed | Only if trained | Human | Only by remote login | 4 | About $3,000 |

Two facts decide the ranking. First, **only Claude's own tools can start and read your Claude sessions without a middleman.** Every outside agent either cannot reach Claude at all or reaches it through an unofficial side door. Second, **every big rival agent runs on its own cloud computer, not your office PC.** ChatGPT dots, for example, each get "their own cloud computer and browser" ([felloai](https://felloai.com/openai-dots/)). Gemini's desktop control is coming to the Mac app, with no Windows version found ([blog.google](https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app/)). Your complaint about ChatGPT is also not just you. A developer-forum thread reports a "significant quality regression across GPT-6 and GPT-6.2 since November 23" ([OpenAI Community](https://community.openai.com/t/significant-chatgpt-quality-regression-across-gpt-6-and-gpt-6-2-since-november-23/1422193)). Another user writes that the voice assistant "can talk about working" but cannot work while you talk ([OpenAI Community](https://community.openai.com/t/my-ai-assistant-can-talk-about-working-why-can-t-it-actually-work-while-i-talk-to-it/1424305)). Those are individual posts, not an admission by OpenAI, but they match your experience.

## Claude's own stack wins today, with one hole

### What each piece does

**Voice mode** is Claude's live, two-way spoken conversation. It runs on all plans and is "built to work best from your phone" ([Claude Help Center: voice mode](https://support.claude.com/en/articles/11101966)). It can use web search and connected apps such as Gmail, Google Calendar, Google Docs and Slack ([same](https://support.claude.com/en/articles/11101966)). It talks to Claude directly, so the brainstorming quality is Claude's own. That is the best brainstorming partner in this research. One small catch: Claude Fable, the top model, "is not currently available in voice mode" ([same](https://support.claude.com/en/articles/11101966)).

**Projects** is the tool for many jobs at once. "A project is one ongoing conversation where Claude coordinates a stream of related work… it starts a thread for each task." "Threads run in parallel, and you can check on them and steer them from your phone" ([Claude Code docs: Projects](https://code.claude.com/docs/en/claude-projects)). A thread can run in Anthropic's cloud or on your own computer.

**Remote Control** is the link that lets your phone run Claude Code on your office PC. "Claude keeps running locally the entire time, so your code execution and filesystem access stay on your machine" ([Remote Control docs](https://code.claude.com/docs/en/remote-control)). It runs **up to 32 sessions at once by default** ([same](https://code.claude.com/docs/en/remote-control)). You already turned on the key switch, **"Let your phone and claude.ai start sessions here."** That switch is exactly what lets a Project run its threads on your PC ([Projects docs](https://code.claude.com/docs/en/claude-projects)).

**Computer use** lets Claude see your screen and click and type in Windows apps. It "is available on macOS and Windows and requires a Pro, Max, or Ultra plan." It is not available on company Team or Enterprise plans ([Claude Desktop docs](https://code.claude.com/docs/en/desktop)). Some secondary blogs still say it is Mac only, but Anthropic's own docs say Windows. Web browsers are "view only" through screen control, so Claude cannot click around websites this way ([same](https://code.claude.com/docs/en/desktop)). Anthropic calls computer use "early" and says it "may need retries" ([Claude blog](https://claude.com/blog/dispatch-and-computer-use)).

**Seeing your old Claude Code chats** (need 3) partly works already. Claude Code keeps each session as a file on your PC, under `%USERPROFILE%\.claude`. For local sessions connected through Remote Control, "Continue in project" lets Claude read the session and pick up where it left off ([Projects docs](https://code.claude.com/docs/en/claude-projects)). One exception: Claude "can't read the transcript of a session that connected while the Require trusted devices setting was on" ([same](https://code.claude.com/docs/en/claude-projects)). Ordinary claude.ai chats can be moved into a project one at a time with "Move to project," which is still rolling out ([same](https://code.claude.com/docs/en/claude-projects)).

**Memory** (need 4) exists but lives in separate boxes. Normal chats have memory and can search your past chats ([Claude Help Center: memory](https://support.claude.com/en/articles/11817273)). Each project has its own memory file that cloud threads read. But threads that run on your PC "start with the project's instructions, but not with its memory files loaded" ([Projects docs](https://code.claude.com/docs/en/claude-projects)). The workaround is simple. Put your key facts (clients, style rules, folder names) into the project instructions, which allow up to 16,000 characters ([same](https://code.claude.com/docs/en/claude-projects)).

**Duet** is Anthropic's always-on personal assistant, launched October 21, 2026 as a waitlist preview ([CNBC](https://www.cnbc.com/2026/10/21/anthropic-preview-of-claude-duet-personal-ai-agent-take-on-muse-dots.html)). It is a separate Android and iOS app for Pro, Max and Ultra in the US, India, Indonesia, Brazil and Japan. Your memory, skills and apps from Claude "are there from the first message," and it "keeps working while you're away" ([claude.com: Claude Duet](https://claude.com/product/claude-duet)). It is included at no extra cost but uses your normal plan limits ([Claude Help Center: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)). A November post says Duet can now "check what's running, approve changes and send updates" for Claude Code sessions on your computer ([AGTP on X](https://x.com/AGTPinsights/status/2118822408517775518)). That is not confirmed on an official Anthropic page. Testers also report that Duet "can't see the files on your computer," and in one case it flagged a waiting session but "couldn't answer the question or carry on the work" ([roo.beehiiv](https://roo.beehiiv.com/p/claude-duet-explained)). Treat Duet as a helpful watcher and morning-briefing tool, not as your PC controller.

### The hole: you cannot talk *with* a job

Claude's help page says it plainly: **"In Claude Cowork and Claude Code, dictation is available but voice mode isn't"** ([Claude Help Center: voice mode](https://support.claude.com/en/articles/11101966)). A user confirmed on November 28, 2026 that voice mode "works in normal Claude chats but not in Projects, where only dictation is available." That public request has about 19 votes and no Anthropic reply. Some users say they moved to OpenAI's Codex app because it has this feature ([GitHub #108890](https://github.com/anthropics/claude-code/issues/108890)). Anthropic has announced no date for a fix. The practical routine is two steps. First, brainstorm out loud in voice mode. Then say "summarize this as a job list," and paste or dictate that list into your project.

### Today's stack has real limits

**Projects is a public beta rolling out gradually on Ultra; "if you don't see the Projects item, join the waitlist"** ([Projects docs](https://code.claude.com/docs/en/claude-projects)). Your PC must stay awake with the Claude app open. Projects also use up your plan limits faster than single chats ([same](https://code.claude.com/docs/en/claude-projects)). Older guides recommend **Dispatch**. Dispatch "is being retired and isn't available to new users" ([Remote Control docs](https://code.claude.com/docs/en/remote-control)), and it turns off in stages ([Claude Help Center: Dispatch](https://support.claude.com/en/articles/13947068)). Do not build on it.

## Off-the-shelf rivals talk well but cannot reach your Claude

**Happy** is the strongest third-party app. It is open source, has about 25,000 GitHub stars, and is updated almost daily ([GitHub slopus/happy](https://github.com/slopus/happy)). Its Android app has real-time voice. But three problems rule it out for you today. First, its voice agent "relays your requests to the coding agent in the session you're viewing." It talks to one job at a time and runs on ElevenLabs' voice service rather than on Claude itself ([Happy: voice](https://happy.engineering/voice/)). Second, Windows pairing is broken for some users. A report titled "Error when I try to link an Android Phone to Windows 11 Pro," opened October 11, 2026, is still unresolved. More Windows bugs were filed in November ([GitHub #1888](https://github.com/slopus/happy/issues/1888); [Happy Windows issues](https://github.com/slopus/happy/issues?q=windows)). Third, the product is changing shape right now, with a new "Happy Cloud (Beta)" added on December 4, 2026 ([Happy commits](https://github.com/slopus/happy/commits/main)). Expect screens and instructions to change within weeks.

**HAPI** has voice only in its web page. Its native Android app offers only standard dictation. It needs your own paid voice-service key and has no Windows instructions ([HAPI voice guide](https://github.com/tiann/hapi/blob/main/docs/guide/voice-assistant.md)). **Omnara**, once a voice option, looks discontinued: its Android listing reportedly returns "not found" since November 17, 2026 ([Runpane](https://runpane.com/alternatives/omnara)).

The big-lab agents are impressive but aim at a different job. **Gemini Spark** is US-only, costs $100 or $200 a month, and shines if your business runs on Google Workspace ([blog.google](https://blog.google/products-and-platforms/products/google-one/google-ai-subscriptions/)). **Grok Bot** gets 2.8 out of 5 for working unattended ([kompozy](https://kompozy.io/reviews/grok-bot)). Users also report a persistent "Bot failed to respond" error ([aliakbarfakhri](https://aliakbarfakhri.com/grok-bot-review/)). **Meta Muse** got this verdict from TechRadar: "incredibly useful, but handing it my digital life felt deeply uncomfortable" ([TechRadar](https://www.techradar.com/ai-platforms-assistants/i-tried-metas-new-muse-ai-agent-its-incredibly-useful-but-handing-it-my-digital-life-felt-deeply-uncomfortable)).

A few agents do run on Windows. **Perplexity Personal Computer** has a Windows app, but it cannot control installed apps there yet, and it charges metered credits on top of the subscription ([techtoheart](https://techtoheart.com/perplexitys-personal-computer-comes-to-windows-what-it-can-actually-do-and-who-its-for/)). **Manus My Computer** works on Windows with folders you approve, and asks before running commands ([The Next Web](https://thenextweb.com/news/meta-manus-my-computer-desktop-ai-agent)). **Microsoft Copilot's** PC actions remain experimental and switched off by default ([Digital Trends](https://www.digitaltrends.com/computing/microsoft-will-let-you-get-work-done-on-windows-11-pcs-by-simply-talking-to-copilot/)). **Hermes** keeps long-term memory but caps its main memory file at 2,200 characters, and reviewers call its voice "half-baked" ([eesel](https://www.eesel.ai/blog/hermes-agent-review); [fast.io](https://fast.io/resources/hermes-agent-review-2026/)). None of these is wired into Claude. In theory, Manus or Perplexity could read your `.claude` folder if you gave them access. No product advertises that, and it would put a second AI company inside your client files.

## A custom Claude "chief of staff" is the no-limit answer

### What would be built

Every building block already exists. A good developer would assemble it rather than invent it. The design has four parts.

**1. A voice front end.** This is an Android app, or simply a phone number you call. It uses a voice toolkit such as LiveKit or Pipecat. (A "voice toolkit" is ready-made software that turns speech into text and text back into speech, fast.)

**2. An orchestrator.** This is a small always-on program on or near your office PC. It acts as the "chief of staff": it listens, thinks with Claude Opus 5.5, keeps memory, and decides which jobs to send out. Anthropic's **Agent SDK** is the toolkit for this. It offers "the same tools, agent loop, and context management that power Claude Code" ([Claude Code headless docs](https://code.claude.com/docs/en/headless)).

**3. Dispatch.** These are tools that start Claude Code jobs on your PC and track them. Claude Code can run a job without a screen using a command called `claude -p`. It returns a session number and a cost figure, and `--resume` continues any earlier session, including one stored as a file in your `.claude` folder ([same](https://code.claude.com/docs/en/headless)). That is how the assistant would "see" your existing Claude Code chats. The Remote Control "server mode" can hold up to 32 jobs at once and give each job its own copy of the work folder. Same-folder jobs "share one copy of your files, so their edits can conflict" ([Remote Control docs](https://code.claude.com/docs/en/remote-control)).

**4. Memory.** This can be plain files the orchestrator reads before each conversation, or a memory service. Mem0 costs about $19 to $249 a month, and Letta is free to self-host ([DevToolLab](https://devtoollab.com/blog/ai-agent-memory-platforms); [Vectorize](https://vectorize.io/articles/mem0-vs-letta)).

The developer would not start from zero. **Happy and HAPI already solve phone-to-PC voice relay.** A fork called "Happy Next" adds a self-hostable voice gateway where the speech and AI parts can be swapped ([GitHub hitosea/happy](https://github.com/hitosea/happy)). A sensible developer would adapt one of these. They would then add the chief-of-staff brain, the many-jobs dispatcher, the memory, Windows hardening and status reports.

### The one design trade-off: speed versus brains

You want Claude-quality brainstorming. Sending every spoken sentence through Claude makes replies slow. One developer using Claude with ElevenLabs voice reports being "stuck at 2.3s p50 after weeks of tuning." In plain terms, half his replies took longer than 2.3 seconds to start ([LiveKit community](https://community.livekit.io/t/stuck-at-2-3s-p50-after-weeks-of-tuning-is-the-livekit-io-homepage-demo-a-classic-chain-or-realtime-speech/851)). Fast speech-to-speech models from OpenAI or Google answer quicker but are not Claude. The common fix is a hybrid. A fast voice model handles the back-and-forth and hands real thinking and job dispatch to Claude behind the scenes. That is how Happy works today. Ask your developer to let you test both modes before they commit to one. You can also buy Claude Opus 5.5 "fast mode," which Anthropic says gives "up to 2.5x higher output tokens per second" at double the price ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)).

### One rule your developer must respect

Anthropic's rules say: "Unless previously approved, Anthropic does not allow third party developers to offer claude.ai login or rate limits for their products, including agents built on the Claude Agent SDK. Use the API key authentication methods" ([Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)). An "API key" is a separate, pay-per-use account for software to call Claude. Remote Control, on the other hand, works only with your subscription login: "API keys are not supported" ([Remote Control docs](https://code.claude.com/docs/en/remote-control)). The clean design pays for the orchestrator's thinking through an API key. Jobs then run in *your own* logged-in Claude Code on your PC. Your developer should confirm this design with Anthropic before building. Ultra includes some monthly API credits, which will offset part of the cost ([Claude Help Center: Ultra plan](https://support.claude.com/en/articles/17728952)).

### Who builds it, what it costs, how long it takes

No agency publicly sells this exact product, so you are commissioning custom work. A **senior freelance AI engineer** costs about **$80 to $235 an hour** ([Second Talent](https://www.secondtalent.com/cost-to-hire/ai-developer/); [Adsnipper](https://adsnipper.com/blog/toptal-ai-developer-hourly-rate/)). Agencies quote voice-agent builds at **$15,000 to $150,000 or more**, taking **6 to 20 weeks** ([AssemblyAI](https://www.assemblyai.com/blog/ai-voice-agent-pricing); [Softcery](https://softcery.com/lab/how-much-does-it-cost-to-build-an-ai-voice-agent)). Our estimate, based on those rates: one senior developer adapting Happy or HAPI could deliver a working first version in about **2 to 6 weeks**. A polished, secured, supported agency build fits the 6 to 20 week range.

Running costs are small next to the build. Claude Opus 5.5 costs $4 per million "tokens" (small pieces of words) going in and $20 per million tokens coming out ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Voice platforms such as ElevenLabs charge about $0.08 a minute ([ElevenLabs](https://elevenlabs.io/blog/ai-voice-agent-pricing-guide)). A US phone number is $1.15 a month ([Twilio](https://www.twilio.com/en-us/voice/pricing/us)). Our rough total for heavy daily use is **$300 to $1,500 a month** on top of Ultra. A non-technical owner also needs a **support contract**. We estimate **$1,000 to $5,000 a month** at the hourly rates above, because these tools change monthly and something will break.

### Where a human assistant fits

Premium remote executive-assistant firms pair a human with AI tools. **Athena costs $3,000 a month** on a 12-month contract, about $3,600 without one ([Athena pricing](https://www.athena.com/pricing)). Boldly starts around $2,520 for 40 hours ([Wishup](https://www.wishup.co/blog/belay-vs-boldly/)). They are good at chasing clients, scheduling and checking AI output. None sells people trained to run Claude Code agents. A human assistant does not replace the voice system, and is not needed to get it working. Consider one later, as the person who reviews what your agents produce.

## Ranked recommendation and exact next steps

**Rank 1, best today: the Claude Ultra stack.** This means voice mode for brainstorming, Projects plus Remote Control for parallel jobs on your PC, computer use for PC control, and Duet as a watcher if you can get in. It costs nothing extra, uses the safest connection design, and is what any future Anthropic voice feature will plug into.

**Rank 2, best with unlimited money: a custom voice chief of staff built on Claude**, layered on top of rank 1, not instead of it. It is the only route to live, interruptible talk that also starts and reports on many jobs.

**Rank 3: add a human executive assistant** only if you also need human follow-up with clients.

**Not recommended:** ChatGPT dots as your main assistant. They have no Claude link, quality complaints since late November, and would split your memory across two companies. Also avoid Happy or HAPI on the office PC without technical help, and any self-hosted agent such as OpenClaw or Hermes.

| When | Step | Why |
|---|---|---|
| Today | On the PC, in Claude Desktop **Settings > Code**, confirm your work folders are added under "Let your phone and claude.ai start sessions here." Turn on **"Keep this computer awake for Remote Control."** Set Windows to never sleep. | Jobs only run while the PC is awake with the app open. |
| Today | In Desktop settings, turn on **Enable computer use**. | Lets Claude click and type in Windows apps. |
| Today | On your Android phone, open the Claude app and look for **Projects**. If it is missing, join the waitlist. | Projects is how you run many jobs at once. |
| Today | Join the **Duet** waitlist if you live in a listed country. | Free watcher and briefing assistant. |
| This week | Create one project per business line (web design, catalogs, media). Paste your key facts into each project's instructions. | PC jobs read instructions, not memory. |
| This week | Practice the routine: brainstorm in voice mode, say "summarize as a job list," then send the list to the project. | Works around the voice gap today. |
| Weeks 2 to 4 | Keep a simple note of every time you wished you could just *talk* to a running job. | This becomes your brief for the developer. |
| Month 2 | Interview two or three senior AI engineers (Toptal or a referral). Ask for a fixed-price first version built on Happy or HAPI plus the Agent SDK, with a monthly support plan. | Turns the wish list into a working system. |
| Every 3 months | Re-check the Claude voice-mode help page and [GitHub #108890](https://github.com/anthropics/claude-code/issues/108890). | If Anthropic adds voice to Projects, you may not need the custom build. |

## Security precautions for an office PC

Anything that lets a phone run jobs on a PC gives whoever controls the phone, or any service in between, your powers on that PC. Claude's Remote Control is the safest design in this research. It "makes outbound HTTPS requests only and never opens inbound ports," and uses short-lived credentials, each limited to one purpose ([Remote Control docs](https://code.claude.com/docs/en/remote-control)). In plain terms, nobody on the internet can knock on your PC's door; your PC only calls out.

Turn on **Trusted Devices**. It is off by default on Ultra. It requires a verified device and a recent sign-in, which you refresh with Windows Hello, a passkey or a security key ([same](https://code.claude.com/docs/en/remote-control)). The one trade-off: Claude cannot read transcripts of sessions connected while that setting was on ([Projects docs](https://code.claude.com/docs/en/claude-projects)).

The biggest remaining danger is **prompt injection**. This is a hidden instruction inside an email, web page or document that the AI obeys as if you had said it. Anthropic says its safeguards reduce this risk but "no system is completely immune." It also warns that an approved command "can still write anywhere your user account can" ([Claude Code security docs](https://code.claude.com/docs/en/security)).

So keep these habits:

**Use a separate account.** Run the agents under a separate, non-administrator Windows account.

**Limit folders.** Add only the client folders Claude needs.

**Keep permission prompts on.** Do not choose "always allow."

**Back up daily.** Keep backups of client work.

**Keep secrets out.** Keep passwords and bank files out of any folder Claude can read.

**Get your IT person's approval.** Do this before connecting a shared office PC.

For a custom build, also require these:

**A confirmation step.** You must confirm out loud before anything is sent, paid or deleted.

**Isolated jobs.** Each job works in its own copy of the folder.

**Spending caps.** Claude Code supports a budget limit per job ([Claude Code headless docs](https://code.claude.com/docs/en/headless)).

**Full logs.** Every conversation and action is written down.

**Self-hosting or a review.** Any Happy or HAPI relay server is either run by your developer or independently reviewed. Those relays are not Anthropic's. Happy's voice also passes through ElevenLabs, a third company ([Happy: voice](https://happy.engineering/voice/)).

## Honest gaps

**Unconfirmed features.** This research could not confirm that computer use works inside Projects threads running on your PC. It is documented for ordinary Code sessions, so it is likely but not proven. Duet's ability to manage Claude Code sessions rests on one secondary post. Reviewers disagree on whether its voice is a real conversation.

**Unverified prices.** Happy's voice subscription price could not be verified. The cost figures for the custom build come from third-party guides, and the monthly totals are our estimates.

**Unknown access.** We do not know which country you are in, which decides Duet access. We also do not know whether your Claude seat is personal or company-managed. A company Team or Enterprise seat blocks computer use. Projects may also sit behind a waitlist on your account.

**No hands-on tests.** No independent test compared brainstorming quality across these voice assistants.

## Conclusion

The market has split the problem in two. Every major company now sells a great talker or a capable worker, but none joins live voice to your own Claude jobs on your own Windows PC. Anthropic owns both halves and simply has not connected them. That makes your choice lower-risk than it looks. Everything you set up in the Claude stack now carries over to whichever path you take later. If Anthropic adds voice to Projects, you get the missing piece for free. If it does not, a developer bolts a voice layer onto the same foundation. The worst move would be to chase the best-sounding rival assistant. That would scatter your memory, files and security across companies that cannot see your Claude work at all. For a business that lives on client files, one trusted brain with a voice added later beats a smooth talker with no hands on your work.
