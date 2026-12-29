/* ══════════════════════════════════════════════════════════════
   영어(English) 문구 파일  ◀ EN 버튼을 눌렀을 때 보이는 글자는 전부 여기에 있습니다
   ──────────────────────────────────────────────────────────────
   · 따옴표(" ") 안의 글자만 고치세요. 바깥의 { } [ ] , : 는 그대로 둡니다.
   · 글 안에 큰따옴표를 쓰려면 \" 로 쓰거나 “ ” 를 쓰세요.
   · 항목 사이에는 쉼표(,). 마지막 항목 뒤에는 쉼표를 붙이지 않습니다.
   · 반대 언어 파일(ko.js)은 이 파일과 모양이 같습니다.
     활동·자격증을 새로 넣을 때는 common.js 에도 한 줄 넣어야 합니다.
   · {n}, {y} 는 숫자가 자동으로 들어가는 자리이니 지우지 마세요.

   목차
     name        첫 화면의 큰 이름
     page        메뉴 · 첫 화면 · SELECTED WORK · 소개 · 활동 기록 · 이력 · 연락처 · 푸터
     ui          버튼과 작은 라벨 글자
     categories  활동 구분 이름 4가지
     tiles       숫자 모음의 글자 (숫자 자체는 common.js)
     certGroups / certs   자격증
     awards      장학 · 수상 (금액은 common.js)
     activities  활동 제목 · 요약 · 상세 본문
                 card: 메인 '대표 활동' 카드의 두 줄 {role, result}
                 panel: 상세 페이지 맨 위 요약 패널 {role, team, scale, period, where, result, key, links} (프로젝트는 proj)
                 본문 블록 (전체 목록 · 쓰는 기준은 docs/CONTENT_GUIDELINES.md 6장):
                            {h:"소제목", k:"01 · 작은 제목", toc:"목차 이름"} {h3:"작은 소제목"}
                            {lead:"첫 문장"} {p:"문단"} {q:"강조 문장"} {note:"회색 참고 상자"}
                            {ul:[...]} {checks:[...]} {facts:[...]} {flow:[...]} {boxes:[...]}
                            {stat:[{k, v, hi}]} {cards:[{n, t, d}]} {cmp:[{n, t, d}, {n, t, d}]}
                            {people:[{role, n, me, note}], note} {roles:{tl, ml, team:[...], mine:[...]}}
                            {cert:{img, alt, cap}} {files:["파일이름"]}
                            {link:"링크 글자", href:"https://..."}
                 <b>굵게</b> 를 p · ul · lead · q · note · boxes · cards 의 d 안에서 쓸 수 있습니다.

   ※ 새 활동을 추가할 때는 docs/NEW_ACTIVITY_CHECKLIST.md 의 순서를 따르고,
     고친 뒤에는 node tools/check-content.mjs 로 확인합니다.
   ══════════════════════════════════════════════════════════════ */
window.SITE = window.SITE || {};
SITE.en = {
  name: "JINSEOK OH",
  page: {
    // 상단 메뉴 (휴대폰에서는 상단 바 아래에 가로 한 줄로 나옵니다)
    nav: {work:"Work", side:"Projects", about:"About", activities:"Activities", credentials:"Credentials", contact:"Contact"},
    tabs: {label: "Choose a view", side: "Projects", acts: "Activities · Credentials"},   // tabs under the first screen (Projects first by default)
    hero: {
      school: "Computer Education, Sungkyunkwan University · Entered 2024",
      // 학교 줄 끝 배지. 학점은 여기와 '이력' EDUCATION 줄, 두 곳에만 나옵니다
      gpa: "GPA 4.33",
      gpaMax: "/ 4.5",
      headline: "Connecting Technology, People, and Industry.",
      intro: "I have built hands-on experience across technology, education, service planning and global projects. Beyond understanding technology itself, I focus on how planning and field execution bring it to the real needs of people and organizations.",
      buttonWork: "View projects",
      buttonCv: "Download CV",
      cvOther: "Korean CV"
    },
    work: {
      kicker: "SELECTED WORK",
      title: "Projects and Key Activities",
      desc: "Projects and activities where I defined the problem, made the call, and carried it through with a team. Each card shows my role and the outcome; each case page shows the reasoning behind it.",
      projects: "Projects",
      projectsSub: "Services I planned and led as PM, built with developer and designer teammates",
      featured: "Highlights",
      featuredSub: "Event organizing · Community · Overseas volunteering · Field exploration"
    },
    projects: {
      labels: {what:"WHAT", role:"MY ROLE", tools:"MY TOOLS", stackTeam:"TEAM STACK", team:"TEAM", scale:"SCALE", budget:"BUDGET", period:"PERIOD", where:"WHERE", result:"OUTCOME", stack:"STACK", links:"MORE", problem:"PROBLEM", goal:"GOAL", decision:"KEY DECISION"},
      jumpVideo: "Promo video", jumpDeck: "Slides",
      open: "View project", play: "Hover to play", tbd: "To confirm"
    },
    side: {
      kicker: "PROJECTS",
      title: "Projects",
      pinBtn: "Recruiter PIN",
      pinUnlocked: "Deep-dive unlocked",
      pinLock: "Lock",
      pinModal: {
        kicker: "RECRUITER ACCESS",
        title: "Recruiter deep-dive access",
        desc: "Enter your PIN to unlock private channel names, AS-IS → TO-BE optimization flows, raw JSONL forensic figures, and trade-off decision logs.",
        placeholder: "Enter PIN",
        submit: "Unlock",
        loading: "Verifying…",
        errInvalid: "Invalid PIN. Please check and try again.",
        errLimit: "Too many failed attempts. Please try again later.",
        errConfig: "The PIN verification server is not configured yet.",
        errNet: "Could not reach the verification server. Please try again later.",
        foot: "To protect operational details, PIN checks and private data run server-side only and are never stored in the public repository."
      },
      cardsHead: "Featured projects", cardsSub: "Core builds verified through shipping, live adoption, and cost optimization",
      labels: {decision: "KEY DECISION", result: "VERIFIED OUTCOME", go: "Read the full record", pinTag: "PIN deep-dive", pinCta: "Unlock live flows & forensics with PIN", asIs: "AS-IS Bottleneck", toBe: "TO-BE Optimization", tradeoff: "Trade-off Call"},
      kpis: {swirldVer: "App Store (1.1 Live · 1.2 Review)", swirldTests: "Automated Tests · Cross-Model Audit", swirldFigma: "Figma Components · Contrast Pass", bots: "Blog Fleet (SNS $0)", tests: "Shared CLI Tests Pass", audit: "Sessions Audited (8,054 Calls)"},
      cards: {
        swirld: {
          meta: "iOS Product · Data Visualization · Design System",
          what: "A multi-currency exchange-student budget app tracking actual exchange-batch costs, upgraded in v1.2.0 with a Travel Skyline visualization, hybrid route map, and Sky-layer Figma design system.",
          decision: "Locked integer batch-cost ledger + zero-prose Travel Skyline encoding (width=days, height=daily avg) + cross-model external audit (21→13 fixes) before v1.2.0 submission.",
          result: "App Store v1.0 (16 days) → v1.1.0 live · v1.2.0 submitted (28 Dec) · 2,090 automated tests · 347 Figma components & 27/27 WCAG contrast pass.",
          pinHint: "Founder decision ledger, cross-model audit details, and iOS 27 on-device shortcut architecture unlock via Recruiter PIN."
        },
        "orca-pipeline-opt": {
          meta: "AI Systems · Multi-Agent Ops · Visual Storytelling",
          what: "Audited 264 live sessions across 3 multi-agent content & blog pipelines, rolling back quality-degrading shortcuts while codifying visual metaphor & honest-chart standards.",
          decision: "Rolled back local LLM & full templating after empirical quality drops; kept shared CLIs, 5→3 bot merge, $0 OS cron, and conceptual-metaphor / axis-break chart rules.",
          result: "5→3 bots consolidated · $0 daily SNS cron · 105/105 CLI tests passing · 60fps capture & conceptual-metaphor storytelling specs.",
          pinHint: "Live channel names, 164-video archive, current bot policies (as of 22 Dec), and FigJam boards unlock via Recruiter PIN."
        },
        "cafe-menubook-redesign": {
          meta: "Web UI/UX · Live Adoption",
          what: "Audited and redesigned a local specialty cafe's QR menu in read-only isolation, delivering an AI-ready handoff pack adopted across 3 branches.",
          decision: "Restructured 17 flat tabs into 4 groups, replaced 11 EventSource streams with 1 Firebase SDK link, pivoted to an AI-ready pack.",
          result: "Verified in an isolated sandbox (87/87 tests pass) · proposed design tone adopted across all 3 live stores.",
          pinHint: "Live sandbox prototype link, 87-test checklist, and 4-part AI-ready handoff pack details unlock via Recruiter PIN (store identity stays anonymized)."
        }
      },
      listHead: "Other projects", listSub: "Live services, pre-launch work, and experiments with 1-line decision traces",
      list: {
        endofyear: {name: "Who Was I to You This Year", d: "An interactive year-end web service where friends' picks generate a 2027 sheep character.", trace: "Dropped sheep-first hook after Reels A/B/C drop-off analysis → question-led opener + GA4 UTM whitelist"},
        trendnow: {name: "trend.now", d: "An AI, tech & field-review blog/Instagram channel run via 3 consolidated bots, a single SSOT policy, and automated linters.", trace: "Unified 10 policy conflicts into 1 SSOT → 5→3 bots · 19:30 LaunchAgent ($0) · 22 Dec humanizer linter rule"},
        macmini: {name: "Mac mini 3D Concept Page", d: "An interactive Three.js scroll experience built from a 17-part Blender model with a 24-hour lighting curve.", trace: "Stripped lab/comparison chrome → single scroll narrative with 24h daylight curve & dark end card"},
        vault: {name: "Shared knowledge vault (Obsidian)", d: "A shared memory repository read first by multiple AI coding agents so hubs and decisions stay aligned.", trace: "Unified 997 sessions & 377 notes into one vault with a token-saving lookup order (hub → summary → body)"},
        fightshoot: {name: "FIGHTSHOOT", d: "A vertical card defense game inspired by military life, with a live web demo.", trace: "Pivoted shooter → vertical card defense · fixed rule loophole via auto-play bot + push-block approval guard"},
        editor: {name: "Local video editor", d: "A local Electron video editor driven by AI for timeline assembly while I handle fine tuning.", trace: "Audited 55 reference screens → locked large preview + slim timeline layout with zero UI cloning"}
      },
      tried: {label: "Also tried", items: [
        {name: "HELLCORD", d: "A workout log app built for fast entry"},
        {name: "Live A Life", d: "A pixel-art healing game set in Korean alleys"}
      ]},
      status: {live: "Live", prep: "Pre-launch", exp: "Experiment", paused: "Paused"},
      principlesHead: "How I build with AI", principlesSub: "Operating standards validated across live deployments rather than a tool list",
      principles: [
        {n: "01", t: "Specs & Isolation First", d: "Lock data schemas and operating specs before coding, and verify every external integration inside an isolated sandbox."},
        {n: "02", t: "Quality-First Selective FinOps", d: "Offload deterministic work to shared CLIs and OS schedulers, and roll back any local-model or template shortcut that degrades output quality."},
        {n: "03", t: "Explicit Approval & Automated Gates", d: "Keep progress nudges strictly separate from paid-spend approval; enforce automated tests and explicit human sign-off before release."}
      ],
      stackLabel: "CORE STACK"
    },
    about: {
      kicker: "ABOUT",
      title: "Through diverse experiences, I found my own direction.",
      steps: [
        {label:"EXPLORE", period:"2024", text:"After entering Computer Education at Sungkyunkwan University, I jumped into every field that drew my interest - AI and data, service planning, education and global activities."},
        {label:"DISCOVER", period:"2024 – 2025", text:"Through those projects, I discovered that what draws me most is not technology in isolation, but where it meets real problems for people and industry."},
        {label:"ADAPT", period:"2025 – 2026", text:"While serving in the Republic of Korea Army as a network management soldier and squad leader, I earned three certifications and two English test scores to prepare for the next step.", more:"See certifications", em:true},
        {label:"NEXT", period:"Next", text:"Next, I want to define real needs sharply and bring the right people and technologies together to ship things people genuinely use."}
      ]
    },
    activities: {kicker:"ACTIVITY ARCHIVE", title:"Activities", count:"{n}", description:"A record of experiences across service planning, community leadership, teaching, and continuous learning."},
    credentials: {
      kicker: "RECORDS",
      title: "Credentials",
      description: "",
      education: "EDUCATION",
      school: "Computer Education, Sungkyunkwan University · Entered 2024",
      lang: "LANGUAGE",
      cert: "CERTIFICATION",
      awards: "SCHOLARSHIP",
      vol: "VOLUNTEER",
      volTotal: "Certificates from 1365, Korea's national volunteer portal · issued {issued}",
      volOpen: "Full record",
      volCount: "{n} sessions",
    },
    contact: {
      title: "Moving beyond past experiences to build what comes next.",
      description: "",
      blogShort: "Blog",
    },
    footer: {name:"Jinseok Oh · Portfolio", updated:""}
  },
  ui: {
    back: "Back to activity log",
    backWork: "Back to selected work",
    backSide: "Back to projects",
    workRef: "Featured under Projects",
    prev: "Previous",
    next: "Next",
    files: "Attachments",
    detail: "Read the full record",
    notFound: "That activity could not be found.",
    photos: "Photos",
    swipe: "Scroll sideways",
    video: "Activity video",
    deckAll: "All {n} slides",
    deckPrev: "Prev",
    deckNext: "Next",
    vidFull: "Fullscreen",
    vidPlay: "Play",
    deckPm: "My part",
    foldOpen: "Show",
    foldClose: "Hide",
    toc: "Contents",
    close: "Close",
    showAll: "Show all {n} activities",
    showLess: "Show less",
    awardTerm: "2024 Fall term · On campus"
  },
  // 활동 구분 이름 (common.js 의 categories 와 같은 id)
  categories: {project:"Projects & Hackathons", community:"Community & Organizing", edu:"Teaching & Service", learn:"Learning & Exploring"},
  // 숫자 모음의 글자 (숫자 자체는 common.js 의 tiles)
  tiles: {
    gpa: {label:"GPA", unit:" / 4.5", note:"Sungkyunkwan University · Computer Education"},
    volunteer: {label:"Volunteer hours", unit:"h+", note:"1365 certificate · {n} sessions"},
    ielts: {label:"IELTS Overall", unit:"", note:"Listening 9.0 · Reading 8.5"},
    // more 는 지금 화면에 쓰지 않음 (예전 기록 요약 카드의 펼침 설명)
    dulwich: {label:"Dulwich College Suzhou", unit:" yrs", note:"International school in Suzhou, China", more:"Five years of learning alongside classmates from many cultural backgrounds taught me to adapt quickly to new environments and built my global perspective."},
    funding: {label:"Hackathon funding raised", value:"$5K+", unit:"", note:"From programs at <b>3</b> universities · total budget ~$5.5K"}
  },
  certGroups: {language:"Language", cert:"Certification"},
  certs: {
    adsp: {
      name: "ADsP (Advanced Data Semi-Professional)",
      result: "Pass",
      detail: "-",
      issuer: "Korea Data Agency",
      status: "Permanent"
    },
    sqld: {
      name: "SQLD (SQL Developer)",
      result: "Pass",
      detail: "-",
      issuer: "Korea Data Agency",
      status: "Permanent"
    },
    "computer-proficiency-2": {
      name: "Computer Specialist in Spreadsheet & Database, Level 2",
      result: "Pass",
      detail: "-",
      issuer: "Korea Chamber of Commerce & Industry",
      status: "Permanent"
    },
    "trade-english-1": {
      name: "Trade English, Level 1",
      result: "Pass",
      detail: "-",
      issuer: "Korea Chamber of Commerce & Industry",
      status: "Permanent"
    },
    ielts: {
      name: "IELTS",
      result: "8.0",
      detail: "L 9.0 · R 8.5 · W 6.5 · S 7.5",
      issuer: "IDP Education",
      status: "2 years"
    },
    toeic: {
      name: "TOEIC",
      result: "975",
      detail: "LC 495 · RC 480",
      issuer: "YBM / TOEIC Committee Korea",
      status: "2 years",
      prev: {detail:"LC 485 · RC 490", status:"Expired"}
    },
    "korean-history-1": {
      name: "Korean History Proficiency, Level 1",
      result: "Pass",
      detail: "-",
      issuer: "National Institute of Korean History",
      status: "Permanent"
    }
  },
  awards: {
    "academic-excellence": {
      name: "Academic Excellence Scholarship (Highest)",
      description: "Top 3% of students; 4 selected within the department"
    },
    "student-success": {
      name: "Student Success Creativity Scholarship",
      description: "4 selected across the College of Education"
    },
    "co-curricular": {
      name: "Co-curricular Challenge Scholarship",
      description: "Awarded for outstanding participation in co-curricular programs"
    }
  },
  activities: {
    "orca-pipeline-opt": {
      "title": "AI Multi-Agent Pipeline Operations & Optimization",
      "org": "Side project · AI Systems · Operations",
      "summary": "Audited 264 live sessions across 3 multi-agent content & blog pipelines, rolling back quality-degrading local shortcuts while keeping shared CLIs, 3-bot consolidation, and format-split flows.",
      "short": "Audited 3 multi-agent pipelines (264 sessions) and rebuilt production around quality-safe optimizations",
      "panel": {
        "role": "System architecture · token forensics · quality/cost rollback calls · bot policy SSOT (AI agents wrote the code)",
        "where": "Local Mac mini (Apple M6 · 32GB) · Orca multi-agent",
        "scale": "Orca · Python · Node.js · Aside CLI · LaunchAgent",
        "result": "5→3 blog bots · $0 daily SNS cron · 105/105 CLI tests passing · long-form (Opus v4.2) / standalone shorts (Gemini) split",
        "key": "5 → 3 bots"
      },
      "glance": {
        "problem": "Live multi-agent pipelines shipped outputs, but unreset long sessions (61.1%), cache overhead (81–89%), and 5-bot policy conflicts accumulated.",
        "decision": "Benchmarked local LLMs & templating, then <b>rolled back everything that hurt output quality</b> and kept only zero-regression structural wins.",
        "result": "Shipped 5→3 bot merge, $0 OS LaunchAgent cron, 105/105 CLI tests, and format-split workflows backed by live bot SSOT rules.",
        "resultLabel": "Live production state",
        "key": "5 → 3 bots",
        "note": "Grounded in 18 Dec forensic audits and live bot MEMORY/SSOT files as of 22 Dec 2026. Live channel names & FigJam boards unlock via Recruiter PIN."
      },
      "brief": {
        "proof": "orca-xray",
        "headline": "Audited 264 sessions (8,054 calls) across 3 live multi-agent pipelines, benchmarked local models, rolled back quality regressions, and kept only zero-regression structural optimizations.",
        "metrics": [
          {"k": "BOT FLEET", "v": "5 → 3 Bots (-40%)", "sub": "Daily SNS on OS LaunchAgent ($0 LLM) · 791MB reclaimed", "hi": true},
          {"k": "SHARED CLI QA", "v": "105 / 105 Pass", "sub": "Shorts (53) + blog (52) shared CLIs · 60fps capture"},
          {"k": "QUALITY FIRST", "v": "Local LLM · TTS Rolled Back", "sub": "Kept Opus v4.2 for long-form · split Gemini flow for solo shorts"}
        ],
        "ledgerLabel": "Decisions I made",
        "ledger": [
          {"d": "12.19", "fork": "New method cut the assembly step to $1.66", "call": "Back to the top model in a day", "why": "Visible quality drop in the first output"},
          {"d": "12.08", "fork": "AI took a nudge as spend approval", "call": "Paid work needs my explicit OK on cost", "why": "31 paid voice lines and 2 tracks made without approval"},
          {"d": "12.18", "fork": "5 blog bots with overlapping roles", "call": "Merged into 3, publishing on a schedule", "why": "$0 in AI calls for the daily publishing job"}
        ],
        "lessonLabel": "Core Principle",
        "lesson": "Chasing the cheapest local model is not optimization. Benchmarking, rolling back quality regressions, and keeping only zero-regression structural gains wins in production."
      },
      "body": [
        {"lead":"AI Multi-Agent Pipelines · From forensic log audits and quality rollbacks to a durable live system"},
        {"p":"I operate three Orca-based multi-agent pipelines for batch short-form video, tech long-form/shorts, and blog/SNS publishing. When quota burn and fragmented bot policies escalated in mid-December, I audited 264 live JSONL sessions (8,054 calls), prototyped aggressive v3/v4 optimizations including local models, then empirically rolled back anything that hurt visual or editorial quality to arrive at the current production architecture."},
        {"facts":["264 sessions · 8,054 calls audited","5 → 3 blog bots · $0 daily SNS cron","105/105 shared CLI tests passing","Local LLM & TTS benchmarked & excluded on quality"]},
        {"k":"01 · Log forensics","toc":"Log forensics","h":"Direct media spend was tiny, yet structural overhead exceeded 80%."},
        {"p":"Direct paid media for batch shorts stayed under 100 KRW per video. Aggregating all 264 local agent sessions (8,054 invocations) against official API list rates, however, showed actual output was only 11–18% while <b>81–89% went to prompt cache write/read overhead</b>."},
        {"boxes":["A single coordinator chat left unreset for 21 days accounted for 61.1% of one pipeline's API-equivalent cost.","In motion long-form runs, 76.1% of Opus 5.5 turns executed deterministic Bash commands (ffmpeg, python, ls).","Live inspection caught an upload flow still running Sonnet after being instructed to use Haiku.","Five fragmented blog bots carried 10 conflicting editorial rules and ran idle daily LLM crons."]},
        {"k":"02 · Optimizations kept","toc":"Kept optimizations","h":"I moved zero-regression deterministic work into shared CLIs and OS schedulers."},
        {"p":"To eliminate structural waste without compromising creative or editorial standards, I kept only the changes that held up under live production review."},
        {"cmp":[{"n":"AS-IS","t":"Monolithic sessions · copied scripts · 5 bots","d":"Up to 1,086K context accumulation, 190+ copied scripts, 10 conflicting bot rules, idle daily LLM crons"},{"n":"CURRENT","t":"Shared CLIs · 3 bots · OS cron · format split","d":"3 shared CLIs (105/105 tests), 1 SSOT across 3 bots, $0 19:30 LaunchAgent, Opus v4.2 long-form vs Gemini solo shorts"}]},
        {"cards":[{"n":"01","t":"Shared CLIs & 60fps Capture","d":"Consolidated ad-hoc scripts into shared CLIs (short-form CLI, long-form CLI, blog-tools) and automated Puppeteer+FFmpeg 60fps capture (rec_kit)."},{"n":"02","t":"5 → 3 Bot Merge & $0 Cron","d":"Consolidated 5 blog bots into 3 mode-based bots (-40%) and moved 19:30 Instagram publishing to macOS LaunchAgent ($0 LLM tokens)."},{"n":"03","t":"Format-Split Flows (20 Dec)","d":"Kept Opus v4.2 for quality-critical long-form while splitting standalone shorts into a fast Gemini-only flow sharing the same capture/assembly CLIs."},{"n":"04","t":"Visual Metaphors, Honest Charts & Linter","d":"Added spend-approval guards and an anti-AI-filler linter (lint_humanizer.py), plus conceptual-metaphor staging (water/tank/meter/vault) and explicit y-axis break rules (y=80) in tech long-form specs."}]},
        {"k":"03 · Rolled back after testing","toc":"Quality rollbacks","h":"I excluded local LLM, local TTS, and heavy templating after empirical quality failures."},
        {"p":"On 18 Dec I deployed a full local MLX stack on Apple M6 32GB and dry-ran only the assembly and QA steps (18 calls), with the script and voice already final. On <b>19 Dec, inspecting the actual output revealed clear quality drops</b>, so I rolled back those shortcuts rather than shipping degraded work."},
        {"checks":["Local LLM (Qwen3-30B-A3B, 63–69 tok/s): missed 2/12 subtle conditional fact-check errors and produced 9 scene-spec timing/key errors → excluded from production","Local TTS (Qwen3-TTS 1.7B, self-recorded): 3-min stress test surfaced 2/12 chunk tail-clipping & pitch drift → kept Gemini TTS primary, local isolated as overflow fallback","70% Scene-Kit templating: first v4 render looked flat compared to bespoke motion → restricted templates to TOC/outro chrome and restored Opus v4.2 for motion","Local BGM (Stable Audio 3): fast 0.65–2.7s loops but simpler texture → restored Codex for long-form, limited local BGM to shorts/tests"]},
        {"note":"<b>Provenance & access</b><br>· Every claim above is cross-checked against 18 Dec benchmark/forensic reports and live Orca bot `MEMORY.md` / `TRENDNOW_BLOG_POLICY.md` files as of 22 Dec 2026.<br>· Live channel names, the 164-video archive, and FigJam boards unlock via the <b>Recruiter PIN</b> button above."},
        {"k":"04 · How I worked with AI","toc":"AI split","h":"I owned the audit rubric, quality rollbacks and guardrails; AI implemented the CLIs and tests."},
        {"roles":{"tl":"AI agents","ml":"MY CONTRIBUTION","team":["JSONL forensic scripts, 3 shared CLIs, rec_kit and linter implementation (Claude Code · Antigravity)","Local MLX benchmarking and 105 unit/E2E tests (Claude Code)","AS-IS vs TO-BE FigJam diff board assembly (Claude Code)"],"mine":["Initiating the 264-session audit and authoring live bot SSOT & spend-approval guardrails","Reviewing v4 outputs firsthand and rolling back local LLM, heavy templating and local TTS (v4.2)","Designing the long-form (Opus v4.2) vs solo shorts (Gemini) split and 5→3 blog bot consolidation","Enforcing authentic official icons and humanizer linter rules across active bots"]}},
        {"k":"05 · Looking back","toc":"Looking back","h":"Real optimization meant empirically finding where quality breaks — not picking the cheapest model."},
        {"p":"At first, replacing cloud calls with local LLMs and templates looked like an obvious 90%+ win. Inspecting actual outputs proved that degraded automation cannot ship and only creates rework. Stripping out zero-regression structural waste (shared CLIs, OS crons, 3-bot consolidation) while protecting creative quality with top models proved far more durable in production."}
      ]
    },
    "cafe-menubook-redesign": {
      "title": "Specialty Cafe QR Menu Redesign",
      "org": "Side project · Web UI/UX",
      "summary": "Reverse-engineered and redesigned a local specialty cafe's QR menu in an isolated sandbox, delivering a security check and AI-ready handoff pack adopted in live stores.",
      "short": "Redesigned a specialty cafe's QR menu in a sandbox and delivered an AI-ready handoff pack adopted in live stores",
      "panel": {"role":"Problem definition · analysis guardrails · UI/UX decisions · final handoff (AI agents wrote the code)","where":"Local specialty cafe (anonymized)","scale":"Figma · React · Vite · Firebase","result":"Proposed tone applied to the live store menu · AI handoff pack delivered (2 Dec 2026)","key":"Live adoption"},
      "brief": {
        "proof": "cafe-split",
        "headline": "Audited and redesigned a local specialty cafe's QR menu in read-only isolation, then delivered an AI-ready handoff pack adopted across 3 live stores.",
        "metrics": [
          {"k": "RESULT", "v": "Adopted in 3 Stores", "sub": "Proposed tone applied live (2 Dec 2026)", "hi": true},
          {"k": "SANDBOX QA", "v": "87 / 87 Pass", "sub": "11 SSE streams → single Firebase SDK"},
          {"k": "IA REVISION", "v": "17 Tabs → 4 Groups", "sub": "Code-prefix grouping · 0 EN crashes"}
        ],
        "ledgerLabel": "Decisions I made",
        "ledger": [
          {"d": "12.02", "fork": "Shop added staff login after my proposal", "call": "Dropped the swap, sent a reference pack", "why": "A full swap risked breaking staff login"},
          {"d": "11.30", "fork": "Plaintext password in the public source", "call": "Its own section at the top of the proposal", "why": "Shop safety comes first, even if the proposal is declined"}
        ],
        "lessonLabel": "Core Principle",
        "lesson": "When owners actively evolve their own system, an AI-ready migration pack outperforms a drop-in code overwrite."
      },
      "body": [
        {"lead":"Specialty Cafe QR Menu · From a guest's friction to sandbox verification and live store adoption"},
        {"p":"After visiting a local specialty coffee shop, I noticed a sharp gap between its calm physical space and its QR menu web app, and built an unsolicited improvement proposal. Working strictly inside an <b>isolated sandbox separated from live operations</b>, I led the entire flow from read-only public analysis to an IA/UI redesign, a DB-compatible prototype, sandbox integration testing, and a one-page handoff brief with an AI-ready design reference pack. Brand names, branch names and identifying details have been anonymized."},
        {"facts":["Applied in live stores","IA & hierarchy revision","Isolated sandbox testing","AI-ready handoff pack · anonymized"]},
        {"k":"01 · Why","toc":"Why","h":"The digital first impression clashed with the space itself."},
        {"p":"At the flagship branch, guests seated upstairs used the QR menu to compose an order sheet before walking down to the counter, making the web app almost everyone's first digital touchpoint. Yet the screen looked like an emoji-heavy generic template - a guest at the next table even remarked it looked AI-generated. Walking through the ordering flow surfaced four concrete gaps."},
        {"boxes":["The cafe's signature identity - every drink brewed as hand drip - was invisible on the menu screen.","Acidity dots on bean cards (●○○○○) had no inline legend, leaving first-time guests guessing.","17 flat categories sat in one row, forcing non-coffee or dessert guests to swipe past every origin.","Beans used list cards while desserts and sets switched to 3D flip tiles, breaking interaction consistency."]},
        {"k":"02 · Public analysis","toc":"Public analysis","h":"I drew strict read-only guardrails before inspecting anything."},
        {"p":"Rather than stopping at static mockups, I wanted to verify whether <b>replacing only the guest UI could keep the existing database, staff admin and bean-inventory app intact</b>. Before touching a single file, I locked down a zero-impact rule and inspected only public screens and read-only data visible to any customer."},
        {"checks":["Stopped right before waitlist submission and final order creation to avoid writing to live tables","Never accessed staff admin views or ran write tests using plaintext PINs found in the page source","Never opened customer personal data such as waitlist names or phone numbers"]},
        {"p":"The analysis uncovered urgent operational risks separate from UI polish: two staff PINs sat in plaintext inside the public HTML, and the database could be queried without authentication. I also found a crash where switching to English and opening the taste quiz produced a blank white screen due to an undefined variable, alongside untranslated strings and missing option names in order logs."},
        {"note":"<b>Proposal principle · Separate security from the pitch</b><br>· Security findings and functional bugs were placed up front so the shop could protect operations regardless of whether it adopted the redesign.<br>· No actual PINs or exploit steps were printed - only root causes and recommended fixes."},
        {"k":"03 · Redesign & prototype","toc":"Redesign","h":"I translated the night atmosphere into a structured, testable UI."},
        {"p":"Drawing from the cafe's evening exterior and physical bean cards, I stripped out filled buttons and emojis in favor of 1px hairline buttons, frosted glass sheets and restrained serif/mono typography. After building the design system in Figma, I delegated a working React + Vite prototype backed by the same data schema."},
        {"cmp":[{"n":"BEFORE","t":"17 flat tabs · 3D flip tiles · manual quiz","d":"Emoji-heavy template, mixed card patterns, blank-screen crash in English quiz, stale manual bean lists"},{"n":"AFTER","t":"4 top groups · unified sheets · auto-scoring","d":"HAND DRIP, SET, DRINK, DESSERT + INDEX drawer, sticky hand-drip & acidity bar, cutout dessert tiles, live-menu taste scoring and a saveable glass order ticket"}]},
        {"cards":[{"n":"01","t":"Code-prefix grouping","d":"Grouped menus by item-code prefix instead of display category names so branch-specific menus (61, 52 and 56 items) never dropped out."},{"n":"02","t":"Automated taste scoring","d":"Replaced hardcoded bean IDs with live scoring based on acidity, tasting notes and processing so seasonal swaps and sold-out items update automatically."},{"n":"03","t":"Zero Korean leaks · glass ticket","d":"Fixed the English quiz crash with automated leak checks, and turned the final order screen into a high-contrast glass ticket highlighting the seat."}]},
        {"k":"04 · Blocker & sandbox test","toc":"Sandbox test","h":"An isolated sandbox exposed a real-time connection bottleneck."},
        {"p":"To prove compatibility without touching production, I built a dedicated <b>sandbox environment (a personal test Firebase database + a sanitized local mirror of the staff admin)</b> using dummy records. I verified waitlist entry, staff call-in alerts, order totals and sold-out sync end to end in local browsers."},
        {"boxes":["The first live adapter opened 11 separate EventSource streams, hitting the HTTP/1.1 browser cap (~6 connections) and stalling reads and writes.","Because guest and admin screens lived in one file, blindly replacing the site risked locking staff out of management tools."]},
        {"cmp":[{"n":"STUCK","t":"11 parallel EventSource streams","d":"Only 6 of 11 listeners received data in sandbox testing while remaining requests timed out"},{"n":"FIX","t":"Single Firebase SDK connection","d":"Swapped the data adapter internals to the Firebase SDK (1 connection per tab) and verified end-to-end sync compatibility"}]},
        {"k":"05 · Iteration & final handoff","toc":"Final handoff","h":"Instead of overwriting their site, I pivoted to an AI-ready handoff pack."},
        {"flow":["29 Nov Analysis & prototype","30 Nov 1st proposal & sandbox","1 Dec Owner auth upgrade","2 Dec 1-page brief & design pack","Applied in live stores"]},
        {"p":"After delivering the first proposal on 30 Nov, a follow-up check on 2 Dec showed that <b>the owner had already rolled out a hub-based individual staff login connecting six internal store apps</b>. Because the owner was actively improving the live codebase, replacing it with my standalone build would have broken their new login and admin workflows."},
        {"p":"After drafting a scope decision sheet, I pivoted to a <b>one-page handoff PDF</b> paired with an <b>AI-ready design reference pack</b> - structured so the owner could drop the folder into their own AI coding tool and migrate only the guest UI screen by screen without touching auth, admin views or database paths."},
        {"cards":[{"n":"CHECK","t":"Diff review & 2 security wrap-ups","d":"Reviewed the new hub login rollout and flagged two remaining wrap-ups: removing legacy plaintext PIN fallbacks and verifying Firebase DB Rules."},{"n":"PACK","t":"4-part design reference pack","d":"Bundled target Figma captures, CSS design tokens, cutout assets and HANDOFF notes, a sandbox-only reference app, and a safety guide written for AI tools (README-FOR-AI)."},{"n":"PROMPT","t":"Copy-paste safety prompt","d":"Included a ready-to-use prompt enforcing no full-file overwrites, preserving auth and DB paths, migrating one screen at a time and re-checking admin access."}]},
        {"q":"“We reworked the menu book across all three branches in the tone you proposed. I read through the proposal carefully and added store points to your account as a thank-you.” - Owner's reply after final handoff"},
        {"k":"06 · How I worked with AI","toc":"AI split","h":"I owned the safety boundaries, design calls and handoff strategy."},
        {"roles":{"tl":"AI agents","ml":"MY CONTRIBUTION","team":["Static analysis of public web code and DB paths (Aside)","Figma components, React + Vite prototype and automated verification scripts (Claude Code)","Dessert cutouts, sandbox flow captures and PDF layout builds (Claude Code · ChatGPT)"],"mine":["Spotting on-site friction and defining the 4-group layout, acidity legend and glass ticket","Enforcing isolated sandbox guardrails and read-only public analysis","Re-checking post-proposal updates and pivoting from replacement to an AI-ready handoff pack","Reviewing the one-page brief copy, diagrams and copy-paste safety prompt for the owner"]}},
        {"p":"I did not write the implementation code myself. Instead, I kept tight sandbox guardrails so agents never touched live store data, verified real bottlenecks in isolation, and reshaped the final deliverable once the owner's own workflow became clear."},
        {"k":"07 · Looking back","toc":"Looking back","h":"I learned to match prototype sharing and handoff to the goal of an external proposal."},
        {"p":"At first, I assumed shipping a drop-in replacement app was the best outcome. Seeing the owner build their own staff login hub right after the first proposal showed me that someone who knows their store and workflow best naturally prefers driving improvements themselves over handing them to an outsider."},
        {"p":"Pivoting from a full overwrite to an AI-ready reference folder and a one-page brief removed adoption friction and led to live store adoption. From this, I set a clear rule for future external proposals: <b>keep prototypes private when pitching paid freelance work</b>, and <b>pair an open prototype with practical files that feed straight into live work whenever building out of goodwill</b>."}
      ]
    },
    "swirld": {
      "title": "SWIRLD",
      "org": "Side project · iOS Product · Data Visualization",
      "summary": "Planned and shipped a multi-currency exchange-student budget app (v1.0 in 16 days → v1.1.0 live), then submitted v1.2.0 featuring a Travel Skyline visualization, hybrid route map, and a 347-component Figma system.",
      "short": "Exchange-student iOS budget app with locked batch-FX accounting, Travel Skyline visualization & Sky-layer design system",
      "panel": {"role":"Product spec · visual encoding · design-system governance · cross-model audit (AI agents wrote the code)","where":"iOS App Store","scale":"Figma · Expo · React Native · Supabase · MapLibre","result":"v1.0 (18 Nov) → v1.1.0 live · v1.2.0 submitted (28 Dec) · 2,090 tests · 347 Figma components & 27/27 contrast","key":"v1.2.0","links":[{"t":"View on App Store","href":"https://apps.apple.com/kr/app/id6835462190"}]},
      "brief": {
        "proof": "swirld-fx",
        "headline": "A multi-currency iOS budget app for exchange students locking actual exchange-batch costs, upgraded in v1.2.0 with a Travel Skyline visual metaphor, hybrid route playback, and a code-verified Figma design system.",
        "metrics": [
          {"k": "SHIPPED → v1.2.0", "v": "v1.1 Live · v1.2 Review", "sub": "Shipped v1.0 in 16 days (18 Nov) → submitted v1.2.0 (28 Dec)", "hi": true},
          {"k": "VISUAL & DESIGN SYSTEM", "v": "347 Figma · 27/27 Contrast", "sub": "Travel Skyline encoding · hybrid route map · 109 values code-verified"},
          {"k": "QUALITY & AUDIT", "v": "2,090 Tests · External Audit", "sub": "Independent cross-model audit found 21 issues → 13 fixed & re-verified"}
        ],
        "ledgerLabel": "Decisions I made",
        "ledger": [
          {"d": "11.04", "fork": "Recalculating past spending at today's rate", "call": "Locked KRW cost at the time of exchange", "why": "Past spending stays intact when rates move"},
          {"d": "12.27", "fork": "Prose summaries vs visual encoding in trip analytics", "call": "Removed prose, adopted Travel Skyline", "why": "Width (days), height (daily avg) & color (country) compare at a glance"},
          {"d": "12.28", "fork": "Shipping AI-written v1.2.0 directly to review", "call": "Ordered cross-model external audit first", "why": "Caught 13 issues incl. -1 KRW refund drift & iCloud route backup leak"},
          {"d": "12.29", "fork": "Figma components drifting from production code", "call": "Verified 109 values & 84 swatches against v1.2.0", "why": "Locked 347 components & 27/27 WCAG contrast pass as single source"}
        ],
        "lessonLabel": "Core Principle",
        "lesson": "Locking data rules, visual encodings, and design tokens first—then auditing with an independent model—turns AI coding speed into durable product quality."
      },
      "body": [
        {"lead":"SWIRLD · From locked exchange-batch accounting to Travel Skyline visualization, a 347-component Figma system, and cross-model audits"},
        {"p":"A multi-currency iOS budget app for exchange students that tracks living and travel expenses <b>at the actual rate exchanged</b> and turns a semester of spending and travel into visual recaps. After shipping v1.0 to the Korean App Store in 16 days (18 Nov 2026) and releasing v1.1.0, I submitted <b>v1.2.0 (build 8)</b> on 28 Dec with a <b>Travel Skyline visualization, Whole Route hybrid map, Sky-layer Gray design system, and iOS 27+ payment notification shortcuts</b>."},
        {"facts":["v1.1.0 live on App Store · v1.2.0 in review","Travel Skyline · Whole Route hybrid map","347 Figma components · 109 code-verified values · 27/27 contrast","2,090 automated tests · cross-model external audit"]},
        {"k":"01 · Problem & ledger rules","toc":"Problem & ledger","h":"I stopped exchange-rate swings from rewriting past spending."},
        {"p":"It started with one concrete question while preparing for my exchange in Czechia: <b>“If I exchange 3,000 koruna and spend 300 at the supermarket, how much was that 300 in won at the rate I actually got?”</b> On day one (2 Nov) I wrote a 24-page operating manual before any code, and two days later locked the first schema to integer minor units (no floats) and per-batch FIFO KRW cost."},
        {"cmp":[{"t":"Dropped · float amounts, recalculated at today's rate","d":"Rounding errors accumulate and past spending shifts whenever rates move"},{"t":"Kept · integer minor units, locked exchange-batch cost","d":"Separates confirmed cost, reference-rate estimates (≈) and pending items so uncertainty stays visible"}]},
        {"k":"02 · Data visualization & route map (v1.2.0)","toc":"Visualization & map","h":"I turned travel budgets and paths into a Skyline metaphor and hybrid map."},
        {"p":"For v1.2.0, instead of dense tables and explanatory paragraphs, I designed two visual representations so students can compare trips and replay a semester at a glance. I stripped explanatory prose from analytics so the visual encoding carries the meaning directly."},
        {"cards":[{"n":"SKYLINE","t":"Travel Skyline visual metaphor","d":"Each trip stands as a building: width encodes trip days, height encodes daily average spend, color encodes country, and a lighter base marks pre-departure bookings—showing the daily-vs-living ratio immediately."},{"n":"ROUTE","t":"Whole Route hybrid map playback","d":"Parses a user-exported Google Timeline JSON strictly on-device to replay semester travel. Uses a custom sky map at country scale, blends OpenFreeMap tiles at city scale, and falls back within 4 seconds offline."},{"n":"PRIVACY","t":"Home masking & backup exclusion","d":"Requests no location permission and never uploads timeline coordinates to servers. Masks around the home area and excludes route files from iCloud backup via a fail-closed Swift module."}]},
        {"k":"03 · Sky-layer design system & Figma governance","toc":"Design system","h":"I reconciled 347 Figma components 1:1 against production v1.2.0 code."},
        {"p":"Moving away from the initial dark theme, I redesigned the app around a bright <b>Sky-layer Gray</b> palette where sky gradients sit only at the top and selecting a card theme adapts the app's accent color (44 landscapes, 95 illustrations). On 29 Dec I consolidated 8 Figma pages into 4 canonical pages and built a dedicated Design Principles board."},
        {"checks":["Organized 132 top-level frames, 347 components, and 4,919 instances with 0 broken links","Cross-checked 109 design values and 84 color/radius/shadow swatches directly against v1.2.0 code (ec880fe)","Documented 7 principles, 16 component usage rules, and 8 Do/Don'ts; passed 27/27 WCAG contrast checks","Added iOS 27+ user-confirmed payment notification shortcuts and formula-injection-safe 10-column CSV export"]},
        {"k":"04 · Cross-model external audit","toc":"External audit","h":"Before submitting v1.2.0, I had a different AI model audit the codebase independently."},
        {"p":"Because a single coding agent can miss its own blind spots, right before submission (28 Dec) I spun up an isolated audit worktree and tasked <b>Antigravity (read-only, no edits)</b> to audit code written by Claude Code across accounting, auth, privacy, and UI—uncovering 21 findings."},
        {"boxes":["Reproduced and fixed a -1 KRW net-spend drift when canceling and re-issuing partial refunds (FC-06)","Hardened Apple/Kakao account deletion so OAuth tokens are always revoked before deletion (Guideline 5.1.1(v))","Blocked route files from leaking into iCloud backups via a native fail-closed Swift module","Fixed and re-verified 13 findings; passed 2,090 automated tests and 19/19 UI checks before submission"]},
        {"k":"05 · How I worked with AI","toc":"AI split","h":"I owned the problem, visual encoding, design governance, and audit gates; AI wrote the code."},
        {"roles":{"tl":"AI agents","ml":"MY CONTRIBUTION","team":["App UI, server ledger, MapLibre route playback, and Swift native module (Claude Code)","Independent read-only external audit and reproduction scripts (Antigravity)","Figma token reconciliation and 2,090 automated tests (Claude Code · Codex)"],"mine":["Defining the '300 of 3,000 koruna' ledger problem and locking integer batch-cost rules","Specifying the Travel Skyline visual encoding and removing explanatory clutter from analytics","Approving Sky-layer design principles, component rules, and on-device/simulator QA","Designing the cross-model audit, triaging all 21 findings (10 + 3 re-check fixed, 11 deferred), and approving store submission"]}},
        {"p":"I did not write the code myself. Instead, I controlled the financial rules, visual metaphors, privacy boundaries, and cross-model audit gates that turned rapid AI implementation into shippable software."},
        {"k":"06 · Looking back","toc":"Looking back","h":"Clear visual encodings and independent verification made the real leap from v1.0 to v1.2.0."},
        {"p":"Shipping v1.0 in 16 days proved speed, but evolving to v1.2.0 showed that <b>visual encodings that communicate without prose (Skyline, Whole Route)</b> and <b>independent verification across code, design, and privacy</b> are what make a product trustworthy. Once v1.2.0 clears review, I plan to run structured usability sessions with fellow exchange students."},
        {"link":"View on the App Store","href":"https://apps.apple.com/kr/app/id6835462190"}
      ]
    },
    "intl-publication": {
      title: "AI in Second-Language Education and International Publication",
      summary: "Attended both parts of a Department of English lecture on the same day, and wrote up how AI is used across the four language skills, the theories and research methods that explain why it works, and the path a paper takes to an international journal.",
      short: "Dept. of English lecture, parts 1 and 2: AI in L2 education research and a roadmap to international publication",
      panel: {
        role: "Attended parts 1 and 2 on the same day and wrote up the content",
        where: "Dept. of English, Sungkyunkwan University · lecture materials by Ali Derakhshan"
      },
      body: [
        {lead:"We were told to move past “does AI work?” and ask “how, for whom, and under what conditions?”"},
        {p:"I attended both parts of this lecture, hosted by the Department of English at Sungkyunkwan University, on the same day. Professor Ali Derakhshan of Golestan University had been invited, but flights could not operate because of the war in Iran, so he was unable to travel to Korea. Professor Park Yujeong and Professor Shawn D. Normandin gave both sessions in his place, working from his lecture materials."},
        {cmp:[
          {n:"Part 1", t:"Artificial Intelligence in Second and Foreign Language (L2) Education", d:"Skills, then theory, then research directions: “what should we study?”"},
          {n:"Part 2", t:"The Art and Science of International Publication", d:"Research development, manuscript, submission, review, impact: “how do we turn it into a paper?”"}
        ]},

        {k:"Part 1 · 01", toc:"Part 1 Skills", h:"Across all four language skills, AI offered clear gains alongside shared limits."},
        {p:"Reading, writing, speaking and listening were all walked through in the same frame: the difficulties learners face, how AI helps before, during and after an activity, and where it falls short."},
        {cards:[
          {n:"READING", t:"Support before, during, after", d:"Activating background knowledge, explaining vocabulary and grammar, generating quizzes. Limit: leaning on explanations can weaken deep reading and inference."},
          {n:"WRITING", t:"From ideas to reflection", d:"Brainstorming, outlining, revising, feedback. Limits: loss of authorial voice, bias, hallucination, academic integrity."},
          {n:"SPEAKING", t:"A partner that never tires", d:"Role-play, debate, presentation practice, pronunciation feedback. Limits: less human interaction, accent bias."},
          {n:"LISTENING", t:"Speed, captions, replays", d:"Adjustable speed, captions, comprehension questions, accent comparison. Limits: caption dependence, unnatural synthetic speech."}
        ]},
        {p:"The strengths were shared across all four skills: personalization, immediate feedback, unlimited practice and learner autonomy. So were the limits: <b>overreliance, hallucination and bias</b>. The prescription was the same too: use AI as a <b>scaffold</b>, not an answer machine. For writing, the gains were larger when AI was built into the whole process, from planning to revision and reflection, than when it was used only for proofreading or text generation."},
        {note:"<b>Remarks from the lecture</b><br>· For writing, hallucinated references were cited as a major limitation.<br>· A tendency to rely too heavily on summarization led to a cautious view of its educational suitability.<br>· Reduced Foreign Language Anxiety has been reported, but it was noted that whether less anxiety is always a positive outcome calls for examination.<br>· For speaking, its use in pronunciation practice was described as especially high."},

        {k:"Part 1 · 02", toc:"Part 1 Theory", h:"Six second-language acquisition theories explained why AI helps."},
        {p:"One question came at the end of the skills section: if AI helps with every skill, what explains the benefit? The answer was not the technology itself, but the way AI lines up with the learning principles of existing second language acquisition (SLA) theories."},
        {cards:[
          {n:"INPUT · KRASHEN", t:"i + 1", d:"Input that is understandable but slightly beyond the learner drives acquisition. AI simplifies texts to level and adds explanations to produce it."},
          {n:"OUTPUT · SWAIN", t:"Produce to learn", d:"Understanding is not enough; learners must speak and write. Tasks should have them draft first, then use AI."},
          {n:"NOTICING · SCHMIDT", t:"Attention becomes awareness", d:"Exposure alone does not produce learning. Ask AI to explain an error rather than fix it, so the learner notices."}
        ]},
        {cards:[
          {n:"SOCIOCULTURAL · VYGOTSKY", t:"A digital MKO", d:"With help from a More Knowledgeable Other such as a teacher or peer, learners do what they cannot yet do alone. AI gives hints and gradually withdraws."},
          {n:"SELF-REGULATED · ZIMMERMAN", t:"Plan, perform, reflect", d:"Learners know themselves best, so they should be proactive agents. AI is a temporary coach, not a permanent manager."},
          {n:"SELF-DETERMINATION · DECI & RYAN", t:"Autonomy, competence, relatedness", d:"Intrinsic motivation grows when these three needs are met. AI can offer choice and immediate feedback, but teacher and peer relationships must be kept."}
        ]},
        {q:"Aim for the learner's output rather than AI's, for noticing rather than error removal, and for gradual independence rather than dependence. All six theories pointed the same way."},

        {k:"Part 1 · 03", toc:"Part 1 Directions", h:"Research is moving past outcome comparisons toward process and context."},
        {p:"Research so far has mostly compared AI-assisted teaching with traditional teaching, and that good results appear is already established. What stuck with me is that analyzing the <b>process</b> behind those results is becoming the material for papers. Six research directions were proposed."},
        {ul:[
          "<b>Learning mechanisms</b>: how does AI help learning?",
          "<b>Teacher-AI collaboration</b>: how should teachers and AI work together?",
          "<b>Learner variability</b>: for whom does it work best?",
          "<b>Context</b>: under what conditions is it most effective?",
          "<b>Longitudinal development</b>: how does it change over time?",
          "<b>Ethics</b>: how can it be used responsibly?"
        ]},
        {h3:"Ten research methods"},
        {p:"It was easiest to group the methods by what they try to see."},
        {cards:[
          {n:"PROCESS", t:"Follow the process", d:"<strong>PTA</strong>: reconstruct the learning path from prompts and revisions.<br><strong>Idiodynamic</strong>: rate confidence and anxiety second by second while watching a recording."},
          {n:"TIME", t:"Follow time", d:"<strong>LGCM</strong>: estimate each learner's starting point and growth rate.<br><strong>TSA</strong>: analyze trends and swings in a long run of observations.<br><strong>EMA/ESM</strong>: record motivation and emotion in real time with short repeated surveys."},
          {n:"CONTEXT", t:"Explain paths and context", d:"<strong>RM</strong>: work backwards from outcomes to reconstruct different paths.<br><strong>ABM</strong>: simulate behavioral rules.<br><strong>NEM</strong>: look at individual, classroom, institution and society together."},
          {n:"PERSPECTIVE", t:"Cluster viewpoints", d:"<strong>Q Methodology</strong>: have people rank statements to find distinct types of viewpoint on AI."}
        ]},
        {p:"What they share is a wish to see what pre/post averages cannot: <b>process, individual differences and time</b>. A mean of 82 against 74 hides that some learners improved a lot while others declined."},

        {k:"Part 2 · 01", toc:"Part 2 Roadmap", h:"Publishing a paper is a cycle, not a single act of writing."},
        {p:"Part 2 described international publication as four stages and what comes after. The stages do not only run in order: a weak research question cannot be rescued by good writing, and reviewer comments can send you back to an earlier stage."},
        {flow:["Research development", "Manuscript", "Journal and submission", "Peer review", "Scholarly impact"]},
        {ul:[
          "<b>Research development (the most important)</b>: publishable research is novel, significant and relevant. Gaps come in five types: theoretical, methodological, contextual, population and temporal. Find them in recent reviews, limitations sections, contradictory findings, scholarly debates and bibliometric tools such as VOSviewer. A good question is clear, focused, original and researchable.",
          "<b>Manuscript</b>: titles, abstracts and keywords, the IMRaD structure, and Swales' CARS model (establish a territory, establish a niche, occupy the niche). Keep interpretation out of the results, and report unexpected findings too.",
          "<b>Journal and submission</b>: SSCI, AHCI, SCIE and ESCI; Impact Factor, CiteScore, SJR and SNIP; what Q1 to Q4 mean. Metrics inform judgment, they do not replace it. Promises of acceptance within days, excessive solicitation emails and fake metrics are warning signs of predatory journals. Check the journal's AI-use disclosure policy before submitting.",
          "<b>Peer review</b>: administrative screening, the editor's desk review (scope, novelty, significance, method, writing), reviewer selection, review, decision. Answer every reviewer comment, and say in the response letter what you changed, why, and where.",
          "<b>Scholarly impact</b>: publication is a beginning, not an end. Good titles and keywords, steady publishing and international collaboration make a paper more likely to be read and cited."
        ]},
        {note:"<b>Remarks from the lecture</b><br>· It was stressed that a study should fill a gap left by prior research rather than repeat what has already been said.<br>· Patience is essential, and working on several papers at once was advised.<br>· Rebutting existing research was described as a comparatively accessible way to choose a topic, compared with proposing a new solution."},

                {k:"Looking back", toc:"Looking back", h:"My first structured look at how a paper moves from question to journal."},
        {p:"Because it was hosted by the Department of English, I wondered if it would feel too far from my major - yet I signed up on my own and turned out to be the only undergraduate in the room."},
        {p:"It was my first lecture on academic publishing, and it gave me a clear map of the whole cycle - from finding a research gap to structuring a manuscript, selecting a journal and answering peer review."},
        {p:"Whenever I read academic papers or write one of my own, the framework I took away from that day will serve as a solid baseline."}
      ]
    },
    realthon: {
      title: "RE:ALThon",
      org: "GDG on Campus : SKKU · co-hosted by three universities",
      summary: "When a planned collaboration with Japanese universities fell through, changed course and organized a joint AI hackathon across SKKU, Korea University and Sogang University (50 participants, 9 teams).",
      short: "Pivoted from a failed global plan to a 3-university hackathon for 50",
      card: {what:"After a plan with Japanese universities fell through, turned it into an AI hackathon co-hosted by three Korean universities.", role:"Proposed the joint event · co-planned it · managed SKKU's budget", resultLabel:"EVENT OUTCOME", result:"Overnight hackathon for 50 students in 9 teams from 3 universities · 35 of 37 survey respondents rated it 91/100+"},
      panel: {
        role: "Proposed the joint event to Korean universities · co-planned it with three schools · managed the SKKU program's budget (as People Lead at GDG on Campus : SKKU)",
        scale: "3 universities · 50 participants · 9 teams",
        budget: "About KRW\u00a07M in sponsorship, over half from SKKU, whose program nearly doubled its ~KRW\u00a02M pledge after seeing my Japan outreach · about KRW\u00a07.5M incl. entry fees",
        period: "6–7 Dec 2024 · overnight",
        where: "Woojung Hall of Informatics, Korea University"
      },
      glance: {
        problem: "A global hackathon with three Japanese universities fell through just before it was confirmed. The university funding had to be spent by early December, and there was no guarantee it would carry over to next year.",
        decision: "I chose to <b>hold the event this year</b> rather than keep the \"global\" label, postponed the Japan partnership, and pitched Korean universities directly in the GDG on Campus leads' Slack. Korea University and Sogang signed on.",
        result: "35 of 37 survey respondents rated overall satisfaction 91/100 or higher. Co-hosted by three universities, the overnight hackathon ran again the next year.",
        resultLabel: "EVENT OUTCOME · PARTICIPANT FEEDBACK",
        key: "35 of 37",
        note: "Survey: 37 of the 50 participants responded."
      },
      body: [
        {k:"01 · Situation", h:"The global plan started to wobble."},
        {
          p: "A global hackathon was the thing I most wanted to do when I joined GDG on Campus : SKKU. Once SKKU's software program committed a budget, I reached out to GDG on Campus chapters in time zones close to Korea - Singapore, Manila, Sydney and Japan. From early September I was discussing the format in English, over LinkedIn and Discord, with Tokyo Metropolitan University, Tokyo City University and Waseda University."
        },
        {
          p: "Just as the line-up was about to be confirmed, the Japanese side said they could not take part: many members were not comfortable in English, the distance between Tokyo and Osaka was a burden, and realistically only 3–4 people per school would attend. Holding on to the original plan risked the event not happening at all."
        },
        {k:"02 · Decision", h:"I chose to run the event rather than keep the label."},
        {
          ul: [
            "<b>A. Keep working with Japan</b>: this would preserve the global angle, but mixing one Japanese participant into mostly Korean teams would tilt communication and put them at a disadvantage.",
            "<b>B. Postpone the joint event with Japan and run a strong domestic hackathon first</b>: less distinctive, but an overnight event needs smooth communication, and Google-specific strengths such as the Gemini API could still set it apart."
          ]
        },
        {
          p: "I chose B, mainly because of the budget: there was no guarantee this year's funding would carry over if we postponed. Delivering a real event with the time and resources we had mattered more than keeping the original shape of the plan."
        },
        {k:"03 · Action", h:"I re-planned and reconnected."},
        {
          ul: [
            "Contacted Yonsei, Korea University and Sogang directly through the GDG on Campus leads' Slack, and confirmed an offline event with Korea University and Sogang.",
            "Named the event: RE:ALThon stands for 'REply via AI machine Learning'.",
            "Shaped the concept and operations with the other schools' leads, and gave input on promotion and recruitment to the design task force.",
            "Managed SKKU's share of the budget and submitted receipts to the program office.",
            "On the day, briefed participants through Notion and explained the rules for using the Gemini API."
          ]
        },
        {p:"Korea University arranged the venue and the faculty judges; each school took on its own part."},
        {k:"04 · Budget and resources", h:"Sponsorship and in-kind support funded the event.", fold:"How SKKU's support nearly doubled, where the sponsorship came from and how it was spent, Korea University's free rooms, and next year's cost split"},
        {
          ul: [
            "<b>Sponsorship</b>: roughly KRW 7 million from four programs at three universities, with SKKU covering more than half.",
            "<b>Total budget</b>: around KRW 7.5 million including entry fees, spent on prizes, meals and snacks, promotion, AI API costs and operations.",
            "<b>In-kind support</b>: Korea University's College of Informatics provided four lecture rooms (about 300 seats) free of charge - worth about KRW 6 million in rental fees.",
            "SKKU first promised about KRW 2 million; after seeing me drive the collaboration with Japan, the program nearly doubled its support.",
            "SKKU carried the larger share this time, and we agreed that Korea University would carry more the following year."
          ]
        },
        {k:"05 · Results", h:"50 students from three universities joined in 9 teams."},
        {
          ul: [
            "<b>Three universities</b>: 50 students from SKKU, Korea University and Sogang competed in 9 teams.",
            "<b>AI services</b>: teams built services on marine conservation, job and legal support for migrant workers, pronunciation practice for people with hearing loss, personal safety and sustainable healthcare. AquaLens, for example, used the user's location and a photo of a fish to tell whether fishing is allowed there and whether the species may be caught, with image recognition via the Gemini API.",
            "<b>Satisfaction</b>: 35 of the 37 survey respondents rated the event 91/100 or higher; operations and venue averaged 4.68/5, and willingness to recommend or return 4.62/5.",
            "<b>Continued</b>: thanks to the cost-sharing agreement, RE:ALThon ran again in 2025."
          ]
        },
        {k:"06 · What I would change", h:"Exam season made recruiting hard."},
        {
          p: "We wanted a year-end date, but the program budget had to be spent by early December. Landing right before exams made recruiting tough, and the survey echoed it ('too close to exams', 'not enough dev time'). Next time I would start from the budget deadline and plan backwards around the exam calendar."
        },
        {k:"07 · What I learned", h:"I re-chose based on the resources and limits in front of me."},
        {
          p: "I used to think the quality of the event depended on keeping its global shape. But with several organizations involved, many variables were outside my control. What mattered was rebuilding the options from the resources and constraints we actually had, and connecting directly with the people who could help."
        },
        {
          p: "I also felt how delaying one key decision pushes back sponsorship, venue, promotion and recruitment all at once."
        },
        {k:"08 · What changed afterwards", h:"When a path is blocked, I look for another person, channel or method first."},
        {
          p: "When something gets stuck, I now look for alternative people, channels and methods first, rather than holding on to a blocked route. I used this experience as my example of decisiveness when applying to the KT&G overseas volunteer corps. Using Slack, LinkedIn, Discord, Notion, Figma, and Google Forms/Sheets intensively also made coordinating and sharing information with outside organizations feel natural."
        },
        {k:"09 · Looking back", h:"Meetings until 4 a.m. to build one event together."},
        {
          p: "I poured a huge amount of my own time into this, from the summer break into the semester. The exams hit me too - the morning after the overnight event, I sat a university online exam on the Korea University campus. Had I known how much work it would be, I might have hesitated; not knowing let me throw myself into it. What stays with me most is planning with senior leads from other schools until 4 a.m. and building one event together."
        }
      ]
    },
    line4: {
      title: "2GATHER",
      org: "LIKELION Line-4 Hackathon",
      summary: "As PM, planned an AI promotion-planning service for students and early-stage founders with little promotion experience or budget. A team of six built and deployed it in about six weeks.",
      short: "As PM, planned an AI promotion-planning service a team of six deployed in about 6 weeks",
      proj: {
        name: "2GATHER",
        type: "AI · Web service",
        what: "An AI promotion-planning service that helps students and early-stage founders with little experience or budget decide where, when and how much to promote",
        role: ["PM", "Problem definition", "PRD", "User flow · wireframes"],
        tools: ["Figma"],
        team: "Team of 6 (planning/PM 1 · UI design 1 · FE/BE 4)",
        period: "6 Oct – 16 Nov 2024 · 6 weeks (final 16 Nov)",
        date: "Final 16 Nov 2024",
        result: "Built and deployed by a team of six in about 6 weeks; demoed at the final",
        resultLabel: "TEAM OUTPUT",
        stack: ["React", "Spring Boot", "OpenAI API", "MySQL"],
        links: [{t:"GitHub · Front-end", href:"https://github.com/Line4thon-Gather/gather_Front_End"}, {t:"GitHub · Back-end", href:"https://github.com/Line4thon-Gather/gather_back_end"}]
      },
      glance: {
        problem: "Recruiting for my campus club, I aimed for 30 members and got 9. From that I formed a hypothesis: students and early-stage founders struggle to decide <b>where, when and how much</b> to promote.",
        decision: "Instead of making users pick channels they don't know, I designed the flow so they <b>rank only the promotion formats</b> they want and the system maps channels and timing. Under KRW 100,000, users see unit prices and choose freely.",
        result: "Connected the core flow (sign-in, strategy generation, timeline and creator search) into one deployed service, demoed at the hackathon final.",
        resultLabel: "TEAM OUTPUT",
        note: "Covers the build and demo only. There is no verified usage data (users, promotion impact), so none is reported."
      },
      vid: {
        k: "PROMO VIDEO",
        t: "2GATHER official promo video",
        d: "A 75-second video that tells the service as a single line: scattered ideas and people gather, connect, act, and loop back. It walks through the real Figma screens, from entering a promotion brief to the channel timeline, the budget, and matching with creators."
      },
      body: [
        {lead:"2GATHER · An AI promotion-planning service connecting students and early-stage founders with early-career creators"},
        {p:"An AI promotion-planning service built so that students and early-stage founders can <b>plan their promotion and connect with the people they need - even with a small budget and a limited network</b>."},
        {p:"At the LIKELION Line-4 Hackathon, a team of six took the service from planning through development to deployment in about six weeks."},

        {k:"01 · Problem", h:"A good idea is not enough if you can't get the word out."},
        {p:"As people lead at GDG on Campus : SKKU, I set a goal of <b>30 new members - but only 9 joined</b>."},
        {stat:[{k:"Goal", v:"30"}, {k:"Recruited", v:"9", hi:true}]},
        {p:"The only channels we could use were Everytime and department group chats, and we had neither the budget nor the network to reach further."},
        {p:"That experience surfaced these problems:"},
        {boxes:[
          "It's hard to know which channel to promote on.",
          "Every channel has different posting rules and timing.",
          "A small budget can't pay for professional promotion.",
          "It's hard even to find someone who can make the materials."
        ]},
        {q:"What if students and early-stage founders with little money could build a promotion strategy on their own?"},

        {k:"02 · 2GATHER", h:"Plan the promotion, connect the people."},
        {p:"2GATHER is a service that <b>builds a promotion strategy from just a few inputs</b>, so users don't have to study marketing first."},
        {p:"Users enter <b>the recruiting period · target headcount · budget · preferred promotion formats in order</b>. From that, 2GATHER returns three things."},
        {cards:[
          {n:"01", t:"Promotion timeline", d:"Considering each channel - Instagram, Everytime, CampusPick, Yozm, TikTok, YouTube - it shows <b>what to prepare and post, and when</b>, as a schedule."},
          {n:"02", t:"Budget plan", d:"Based on the available budget, it splits costs across materials and channels and suggests <b>how to spend a limited budget</b>."},
          {n:"03", t:"Creator matching", d:"Users can find <b>early-career creators who can make designs, videos and more</b>, matched to their budget and the materials they need."}
        ]},

        {k:"03 · How it works", h:"We cut down what the user has to decide."},
        {p:"At first, we planned for users to pick the platforms themselves."},
        {p:"But the problem 2GATHER set out to solve was exactly that people <b>“don't know where to promote.”</b>"},
        {p:"So instead of choosing platforms, users only rank the formats they want - <b>print · video · social</b>."},
        {p:"The system then maps suitable channels based on the material type and recruiting period."},
        {flow:["Input", "AI Analysis", "Marketing Timeline"]},
        {p:"This three-step flow reduces the choices users have to think about."},

        {k:"04 · Core design", h:"We turned each channel's quirks into rules."},
        {p:"I researched how each platform handles promotion and turned it into rules that could shape a real schedule. For example:"},
        {cards:[
          {t:"CampusPick", d:"Allow for an approval period of up to 48 hours"},
          {t:"Everytime", d:"Adjust the schedule to posting and recruiting periods"},
          {t:"Yozm", d:"Account for poster/thumbnail specs and production time"},
          {t:"Linkareer", d:"Limit to startups where business verification is required"}
        ]},
        {p:"The aim was not to stop at “AI recommends a promotion plan,” but to <b>build real platform constraints into the service logic</b>."},
        {p:"On top of these rules, the team implemented the OpenAI API (gpt-4o-mini) to generate the promotion timeline and budget results as JSON from a system prompt and example exchanges. The build details are in 08 Build below."},

        {k:"05 · A different take on budget", toc:"05 Budget", h:"Not everyone gets the same ratio."},
        {p:"At first we planned to apply a <b>70/20/10 budget split</b> to every user."},
        {p:"But for very small budgets, like KRW 10,000–20,000, applying the ratio as-is was unrealistic. So we split budgets into tiers."},
        {cmp:[
          {t:"Under KRW 100,000", d:"Show recommended costs and creator rates, and let the user decide"},
          {t:"KRW 100,000 and up", d:"Suggest 70/20/10 as the default, and let the user adjust"}
        ]},
        {p:"For small budgets, we decided it was better to <b>offer choices than to force an answer</b>."},

        {k:"06 · Connecting people and opportunities", toc:"06 Connection", h:"2GATHER doesn't stop at promotion.", fold:"Student and business verification, creator matching, and the 3-year / 5-year membership rule"},
        {p:"2GATHER connects people who need promotion with people who can make the materials."},
        {p:"Users are separated through student email verification and business verification, and can find creators by field - design, video and more - and by budget."},
        {p:"To keep users and creators - mostly students and early-stage founders - rotating, we set <b>an active period of 3 years after graduation and 5 years after founding</b>."},
        {q:"For one person it's the chance to start promoting; for another, the first job that shows what they can do."},

        {k:"07 · My part", h:"I turned the idea into the structure of a service."},
        {p:"As PM, I led the planning process <b>from pitching the idea through planning, wireframes, working with developers and presenting</b>."},
        {people:[{"role": "Planning · PM", "n": 1, "me": true, "note": "Me"}, {"role": "UI design", "n": 1, "note": "One teammate"}, {"role": "Front-end · Back-end", "n": 4, "note": "Four teammates"}]},
        {roles:{tl:"TEAM", ml:"MY CONTRIBUTION", team:["Final UI design: one teammate", "Front-end and back-end: four teammates"], mine:[
          "Defined the problem from a real recruiting experience and pitched the project",
          "Planned the core features and user flow",
          "Researched six promotion channels and turned them into service rules",
          "Designed the budget split and operating rules",
          "Built low-fi wireframes in Figma",
          "Worked through detailed logic and requirements with FE and BE",
          "Prepared and delivered the first pitch and the final presentation",
          "Wrote the PRD and detailed planning documents",
          "Built the overall storyline for the presentation and service explanation",
          "Put together the mock data handed to the developers"
        ]}},
        {p:"I did not write any of the code. Instead I focused on preparing the <b>PRD, detailed planning documents, wireframes and mock data</b> the developers needed, and on working through the logic with them."},

        {k:"08 · Build", h:"The structure the team built is open in the repositories.", fold:"Built by the developer teammates: React front end, Spring Boot back end, OpenAI API (gpt-4o-mini) and university email verification, with GitHub links"},
        {p:"Front-end and back-end teammates did the development. Below is what the public repositories show. I did not write code; I worked out the logic and requirements for this service and aligned them with the developers."},
        {cards:[{"n": "BACK-END", "t": "Java 21 · Spring Boot 3.3", "d": "JPA · MySQL, Spring Security · OAuth2 · JWT, springdoc (Swagger) API docs"}, {"n": "AI", "t": "OpenAI API · gpt-4o-mini", "d": "Generates the promotion timeline and budget results as JSON from a system prompt and example exchanges"}, {"n": "FRONT-END", "t": "React 18 · Vite", "d": "styled-components, TanStack Query, Zustand, visx for charts"}, {"n": "ETC", "t": "University verification · file storage", "d": "UnivCert-based university email verification, Oracle Cloud Object Storage SDK"}]},
        {link:"GitHub · Front-end", href:"https://github.com/Line4thon-Gather/gather_Front_End"},
        {link:"GitHub · Back-end", href:"https://github.com/Line4thon-Gather/gather_back_end"},

        {k:"09 · Result", h:"We turned an idea into a deployed service."},
        {p:"After about six weeks of planning and development, we built <b>a service you can actually log in to and demo</b>."},
        {p:"From Google login and user verification to generating a strategy, checking the timeline and browsing creators, the core user flow of 2GATHER came together as one service."},
        {q:"2GATHER - turning the ideas you only imagined into reality."},

        {k:"10 · Looking back", h:"I had to check whether the idea had solid ground to stand on."},
        {p:"I had to put together the <b>mock data</b> for the developers myself. I could not fill it with arbitrary values, so I looked further into the theory behind the idea."},
        {p:"Along the way I found less empirical data and backing theory behind the idea than I had expected."},
        {p:"I learned that an appealing concept is not enough - you have to check whether real evidence and usable data exist to support the logic."},
        {q:"In later projects I plan to check from the idea stage whether usable theory and reliable data are available."}
      ],
      deck: {
        title: "Pitch deck (slides in Korean)",
        chapters: [
          {
            name: "Intro",
            pm: "As PM, I led the planning process from pitching the idea through wireframes, working with developers and presenting.",
            slides: [
              {k:"INTRO", t:"2GATHER, a promotion-strategy platform", d:"An AI-powered, timeline-based marketing solution. Built by a team of six: one PM, one designer, two front-end and two back-end developers."}
            ]
          },
          {
            name: "Problem",
            pm: "I defined the problem from recruiting for GDG on Campus : SKKU and pitched the project.",
            slides: [
              {k:"GOAL / REALITY", t:"Aimed for 30, recruited 9", d:"Recruiting for GDG on Campus : SKKU as people lead, the goal was 30 new members - only 9 joined. The project started from that gap."},
              {k:"QUESTION", t:"Where can KRW 10,000 buy promotion?", d:"We asked whether a small budget could get a message onto a platform everyone already knows."},
              {k:"ANSWER", t:"In the end, only Instagram", d:"The only answer that came to mind was Instagram."},
              {k:"PAIN POINT", t:"Three limits", d:"With limited resources and networks, students and early-career people struggle to find teammates; existing channels like Everytime or department group chats reach only so far; and after graduation even those networks become hard to use."},
              {k:"OVERVIEW", t:"Why don't capable people connect?", d:"Capable people hit a ceiling when looking for opportunities and growing their networks. From that, we planned 2GATHER - a space that turns ideas into reality."}
            ]
          },
          {
            name: "Features",
            pm: "I planned the core features and user flow, and built low-fi wireframes in Figma.",
            slides: [
              {k:"FUNCTION 01", t:"An effective promotion timeline", d:"An AI trained on the AIDA model proposes a timeline for planning, producing and posting on each channel, with a tip for every stage."},
              {k:"FUNCTION 02", t:"Maximum impact on a tight budget", d:"Following the 70/20/10 rule, it suggests how to split the budget across items like print and video and shows the total spend at a glance."},
              {k:"FUNCTION 03", t:"Creators that fit the budget", d:"Browse creators by category (video, print, social) and price range, and pick who to work with within your budget."}
            ]
          },
          {
            name: "Strengths",
            pm: "I researched six promotion channels, turned them into service rules, and designed the budget split and operating rules.",
            slides: [
              {k:"STEP 1", t:"Enter your conditions", d:"Just enter the campaign title, recruiting period, target headcount, budget, and your preferred promotion formats in order."},
              {k:"STEP 2", t:"AI analysis", d:"The AI analyzes a promotion strategy based on those conditions."},
              {k:"STEP 3", t:"The optimal timeline", d:"The resulting timeline can be saved as an image, and channels with different promotion periods are managed on one screen."},
              {k:"STRENGTH", t:"A rotating structure that lowers the barrier", d:"Users join with student or business verification. Experts leave the platform 3 years after graduating or 5 years after founding, so new users and creators keep arriving and no one monopolizes it."}
            ]
          },
          {
            name: "Conclusion",
            pm: "I prepared and delivered the first pitch and the final presentation.",
            slides: [
              {k:"CONCLUSION", t:"A dependable ally", d:"The goal: practical help so ambitious students don't give up before they start, and backing for early-career people's projects and startups."},
              {k:"2GATHER", t:"Turning ideas into reality", d:"A space that turns the ideas you only imagined into reality - 2GATHER."}
            ]
          }
        ]
      }
    },
    "ktng-overseas": {
      title: "KT&G Sangsang Withus Overseas Volunteer Corps",
      summary: "Deployed for 10 days to an elementary school in Bogor, Indonesia with KT&G's university volunteer corps; planned and led the ddakji (a Korean paper-tile flipping game) and tooth-brushing lessons and managed Team 1's class-supply budget.",
      short: "Planned and led lessons and managed class supplies at an elementary school in Bogor, Indonesia",
      card: {what:"Taught for 10 days at an elementary school in Bogor, Indonesia, with KT&G's university overseas volunteer corps.", role:"Accounting & supplies · led the ddakji (Korean paper-tile game) and tooth-brushing lessons", resultLabel:"OUTCOME", result:"My team's class of 34 third-graders · ready-to-buy supply list · 177 volunteer hours incl. pre-departure prep"},
      panel: {
        role: "Accounting & supplies team (Team 1 class supplies) · planned and led the ddakji class and tooth-brushing lesson",
        team: "40 volunteers (4 teams of 10)",
        budget: "Team 1 class supplies · about KRW\u00a02.2M",
        period: "Oct 2024 – Feb 2025 · deployed 8–17 Jan 2025",
        where: "Babakan Madang Elementary School, Bogor, Indonesia"
      },
      glance: {
        goal: "Prepare lessons that third-graders who don't share our language can follow and join, and get my team's class supplies within a fixed budget.",
        decision: "When an item cost more than planned, I didn't just buy it: I found <b>a cheaper substitute that kept the lesson's purpose</b> and swapped it in once the class lead agreed. Lessons were hands-on (make it, then play), not lecture-only.",
        result: "My team taught one third-grade class (34 students), and I led two of its lessons. Purchases went to KT&G as a ready-to-buy Excel list with links.",
        resultLabel: "OUTCOME",
        note: "177 certified volunteer hours (1365, Korea's national volunteer portal): 58.5 h pre-departure prep + 115 h in Indonesia + 3.5 h closing ceremony."
      },
      body: [
        {lead:"Ten days with children in Indonesia"},
        {p:"A volunteering trip spent teaching, running around and laughing with the children of <b>Babakan Madang Elementary School</b> in Bogor, Indonesia."},
        {p:"I had once prepared an Indonesia volunteering trip myself with <a href=\"#a/freemed\">FreeMed</a> (a medical volunteer nonprofit), only for it to fall through. Before enlisting, I wanted one last chance to actually go - so I applied."},
        {p:"I didn't just volunteer on site. <b>I went through the whole process: designing and preparing classes, managing the supplies they needed, and working with the students in the classroom.</b>"},

        {k:"01 · Why Indonesia", h:"I wanted to finish a plan that had once fallen through."},
        {p:"I had been interested in overseas volunteering for a long time."},
        {p:"With FreeMed I prepared a deployment to Indonesia myself - running an Indonesian-language study group and planning programs tailored to the local context - but the project was canceled when the sponsor pulled out."},
        {p:"I regretted all the time I had put in."},
        {p:"So I saw this not as just another extracurricular, but as <b>a chance to finally experience the volunteering I couldn't finish back then</b>."},
        {p:"As a Computer Education major, I also wanted to find out first-hand what preparing and teaching real classes for children would mean to me."},

        {k:"02 · My role", h:"I prepared classes and was with the children on site."},
        {p:"Officially I was on the <b>accounting & supplies team</b>, managing class supplies for Team 1."},
        {p:"On site, though, I didn't stop at operational support - I also led classes and helped students directly."},
        {h3:"Before departure"},
        {ul:[
          "Listed every supply Team 1's classes needed",
          "Estimated the cost of each item",
          "Coordinated purchases to fit within the team budget",
          "Compiled class materials with purchase links",
          "Found alternatives for items that cost more than expected and agreed them with the class leads"
        ]},
        {h3:"In Indonesia"},
        {ul:[
          "<b>Planned and led the ddakji class and the tooth-brushing lesson</b>",
          "Took part in Korean culture, hygiene, art and cultural-exchange classes",
          "Helped students one-on-one when they struggled with an activity",
          "Served as an assistant facilitator, keeping students focused and safe",
          "Played the tree in a role-play and interacted with the students",
          "Joined shared programs such as music and culture activities and sports day"
        ]},
        {p:"Preparing to teach and what actually happens in a classroom turned out to be different things."},
        {p:"Rather than delivering the lesson exactly as planned, <b>watching the children's reactions and explaining or helping in the moment mattered far more.</b>"},

        {k:"03 · Accounting & supplies", h:"Good classes started with good preparation."},
        {p:"I handled Team 1's class supplies within a budget of roughly <b>KRW 2.2 million per team</b>."},
        {p:"The job was more than just buying things."},
        {p:"When class leads sent me what they needed, I organized the list, checked the estimated costs, and reviewed whether each purchase was feasible within the overall budget."},
        {p:"When an item came in pricier than expected, I neither bought it blindly nor dropped it on the spot."},
        {p:"I looked for products that did the same job, compared prices, asked the lead whether a substitute would work, and revised the purchase plan."},
        {p:"I proposed a substitute only when it kept the core classroom activity intact at a lower cost, and swapped it in only after the class lead agreed."},
        {p:"Through this I learned <b>how to find a workable path within a limited budget while keeping the educational goal intact</b>."},
        {p:"I organized every purchase in Excel, with links, so KT&G could buy the items directly - using the spreadsheet functions I had studied for my Computer Specialist in Spreadsheet & Database certificate."},

        {k:"04 · Teaching materials I made", toc:"04 Teaching materials", h:"Every class started with making the materials."},
        {p:"I brought the lesson-design experience from my Computer Education major into the field."},
        {p:"Of Team 1's programs, the ones I led were <b>ddakji and the tooth-brushing lesson</b> - the education plan lists me as lead facilitator for both."},
        {h3:"Ddakji"},
        {p:"Rather than just introducing a traditional Korean game, I designed the class so students folded their own ddakji and played against each other."},
        {p:"The materials walked through folding step by step, along with an introduction to hanji - traditional Korean paper - and its patterns."},
        {p:"After explaining what the cloud, flower and geometric patterns mean, students folded the paper themselves and played."},
        {flow:["Explain", "Make it", "Play together"]},
        {p:"Structuring the class around these three steps showed me that <b>culture comes across far more easily when students experience it hands-on than when it is only explained</b>."},
        {h3:"Tooth-brushing lesson"},
        {p:"For the hygiene lesson, I built materials to help students understand how to care for their teeth and actually do it in daily life."},
        {p:"I used everyday examples - cavities, gums, chocolate and milk - and prepared a worksheet so students could follow the brushing steps themselves."},
        {p:"The question I wrestled with most while making the materials was <b>\"How can I make the children understand this?\"</b>"},
        {p:"Writing lesson plans as a Computer Education student and teaching real students turned out to be different."},
        {p:"In the classroom there were many moments when a student's face and reactions mattered more than the materials I had prepared."},
        {p:"If a student didn't understand, I explained again; if they lost focus, I had to win their attention another way."},
        {p:"It left me thinking that <b>a good class doesn't end with polished materials - it keeps changing in response to the students</b>."},

        {k:"05 · I became a talking tree", toc:"05 The talking tree", h:"Teaching sometimes called for unexpected methods.", fold:"Playing a tree in the storytelling class and using it to win the children's attention"},
        {p:"One of the programs I remember most was <b>Dream Fairy Tale</b>."},
        {p:"In a storytelling performance for the children, I played a tree."},
        {p:"Rather than simply playing the part in the script, I used my height to create a fun twist: <b>a \"talking tree\"</b> that spoke to the children."},
        {p:"It might have felt a bit silly at first, but seeing the children laugh and react when I appeared showed me the role could actually draw them naturally into the lesson."},
        {p:"In a story featuring a giraffe, little giraffes and a tree, the tree was a minor part on paper - yet bringing it to life turned it into an interactive bridge with the children."},
        {p:"At first I thought I had just taken on a fun role."},
        {p:"But watching the children laugh, look up at me and follow the story changed my thinking a little."},
        {q:"In teaching, reaching students in a way that catches their interest mattered as much as explaining accurately."},
        {p:"I learned that the lesson design I studied in my major has to be applied far more flexibly in the field."},

        {k:"06 · Getting closer to the children", toc:"06 Getting closer", h:"Something connected before language did.", fold:"Getting past the language gap by showing, gesturing and having them copy"},
        {p:"Language was clearly a limit when talking with local students."},
        {p:"At first I worried about what to do if they didn't understand my explanations or couldn't focus."},
        {p:"But with help from local university volunteers, and by simply engaging with the children, I gradually learned how."},
        {p:"Instead of explaining in complicated words, I showed them,<br>used expressions and gestures,<br>and started with actions they could copy."},
        {p:"Above all, <b>creating moments where we could laugh together</b> mattered."},
        {p:"Good English alone wasn't enough to teach well."},
        {p:"I had to keep watching what each student was looking at, what they found hard, and what made them laugh."},

        {k:"07 · The day I remember most", toc:"07 A day to remember", h:"The moment a window becomes a frame", fold:"Re-planning sports day around the rain, and what I felt on the field that day (a reflective essay)"},
        {p:"The sports day near the end of the trip is what I remember most."},
        {p:"At the rehearsal the day before, it rained and we had to move into the indoor gym."},
        {p:"The space was cramped and the sound echoed."},
        {p:"Running the program as planned looked impossible, so we stayed up late rethinking it as a team."},
        {p:"Repeating \"what do we do?\", we eventually prepared a way to run as much as we could indoors."},
        {p:"Then, the next morning,<br>the sky cleared as if nothing had happened."},
        {p:"We got to use the playground with the children after all."},
        {p:"It was hot.<br>The children were sweating, and so were we.<br>Yet somehow everyone looked happy."},
        {p:"During the games I sat down in the shade for a moment.<br>From there I could see the whole playground."},
        {p:"The children were running around."},
        {p:"The soap bubbles we had prepared floated by, sparkling in the sunlight, and the children chased after them."},
        {p:"The heat that had felt exhausting a moment ago didn't matter much then.<br>I just watched the scene."},
        {p:"After the sports day, the 40 volunteers performed the K-pop routine we had prepared back in Korea."},
        {p:"The children danced along at the front, laughing and cheering."},
        {p:"Watching them, my heart felt strangely full.<br>Perhaps because I knew I wanted to remember that moment for a long time."},
        {p:"As we wrapped up, the sports-day team lead said something."},
        {q:"\"The moment a window becomes a frame.\""},
        {p:"At first I took it as just a poetic phrase."},
        {p:"But thinking back to the moment I sat watching the playground, I understood exactly what it meant."},
        {p:"A window exists to look outside, but sometimes <b>the view beyond it feels like a work of art in itself.</b>"},
        {p:"That's what the playground was that day."},
        {p:"The children running around,<br>the bubbles drifting away,<br>my friends smiling in the heat,<br>the children cheering at the performance we had prepared all the way from Korea."},
        {p:"At the time it was just the day unfolding in front of me, but once it passed, it was time I could never return to in the same way."},
        {p:"So since that day, when a moment feels truly precious, <b>I try not to stop at just taking a photo.</b>"},
        {p:"What it smelled like,<br>what the weather was like,<br>how people's voices sounded,<br>how I felt - I try to remember all of it."},
        {p:"A photo can keep the scene,<br><b>but what I want to remember is the feeling and atmosphere I was part of.</b>"},
        {p:"The playground that day was that kind of moment for me."},
        {p:"<b>The moment a window becomes a frame.</b>"},

        {k:"08 · What ten days taught me", toc:"08 What I learned", h:"Even when things didn't go as planned, we solved them together."},
        {p:"While preparing, I worried whether the classes would go well."},
        {p:"What if the students didn't take part,<br>what if they didn't understand what I prepared,<br>what if we couldn't understand each other?"},
        {p:"But once I was there, I didn't have to solve every problem alone."},
        {p:"I had dependable teammates and local university students, and we filled in each other's gaps."},
        {p:"While I explained to the students, another teammate helped a student who was struggling, and the local students settled the room."},
        {p:"At first I was fixated on <b>\"I have to prepare well.\"</b>"},
        {p:"But by the end, I had come to think"},
        {q:"\"Together, we can solve far more than we expect.\""},

        {k:"09 · Coming home", h:"I finally met the children who had only existed in my imagination.", fold:"What I expected before leaving, and how that changed on the way home"},
        {p:"Before leaving, my expectations were high."},
        {p:"We had prepared classes, and we had prepared dances."},
        {p:"After so long spent preparing with the students in mind, the thought of meeting the children I had only imagined was thrilling."},
        {p:"When we arrived, the humid weather and moving as a group of 40 made everything hectic."},
        {p:"But once we reached our lodging and unpacked, it finally sank in."},
        {p:"<b>\"This is really starting.\"</b>"},
        {p:"Ten days later, flying back to Korea, I was thinking something completely different."},
        {p:"At first I thought a lot about what I could do for them;<br>by the end I thought more about <b>what I had experienced together with the children</b>."},
        {p:"When I started, I thought I was going there to give something."},
        {p:"Coming back, I felt I had received far more from the children."},

        {k:"10 · Looking back", toc:"10 Looking back", h:"Preparing well and responding well turned out to be different skills."},
        {p:"Since then, when I teach or mentor, I no longer think only about delivering what I've prepared."},
        {p:"I watch how students react,<br>explain another way if they don't understand,<br>and look for new ways to win back their attention if they drift."},
        {p:"Above all, when preparing a lesson I now think about <b>not only \"what will I teach\" but also \"how will the student take it in.\"</b>"},
        {p:"In teamwork, too, I've come to accept more naturally that it's better to draw on what each person does best than to try to solve everything alone."},
        {p:"What I first learned from volunteering abroad was, surprisingly, nothing grand."},
        {q:"Preparing well and responding well are different skills."},
        {p:"And both are ultimately completed with other people."},
        {p:"Rather than remembering this simply as a volunteer trip, I want to remember it as <b>ten days that taught me how to work with people and hold on to a once-in-a-lifetime moment</b>."}
      ]
    },
    creverse: {
      title: "Creverse Campus Crew, 1st cohort",
      summary: "Looked at an education service from the user's point of view, compared the market and competitors, and proposed marketing ideas.",
      short: "Compared competitors through market research and proposed marketing ideas",
      panel: {
        role: "Mostly chose market research among the monthly missions (video · informational content · market research) · investigated the education market and competitors",
        result: "Proposed ideas to improve Creverse's services and content based on the research"
      },
      body: [
        {
          p: "As a member of the first Creverse Campus Crew cohort, I chose mainly market research from the monthly missions (video, informational content, or market research). I analyzed the education market and competitors myself, then proposed ideas to improve Creverse's services and content."
        },
        {h:"01. Finding answers in competitors"},
        {
          p: "I compared competing language academies' admissions strategies, curricula, and the way their websites convey information. Rather than just listing competitors' strengths, I looked at how intuitively the values Creverse emphasizes actually reach real users."
        },
        {
          p: "I noticed that although Creverse has strengths such as integrated thinking, skill assessment, and systematic management, the way they are shown can feel abstract. I proposed conveying the education process more clearly with quantitative information and visual content."
        },
        {h:"02. Turning unseen strengths into content"},
        {
          p: "Looking through Creverse's content, I noticed there was relatively little that showed the expertise and teaching methods of native-speaker teachers."
        },
        {
          p: "Rather than a plain promotional video, I wanted content that helps users understand real classes and teachers, so I proposed interview content introducing teaching philosophy and methods, and VLOG content showing actual classes, preparation, and daily life."
        },
        {
          p: "The proposal focused less on creating new strengths than on how to show the strengths already there."
        },
        {h:"03. Connecting THE OPEN to the learning experience"},
        {
          p: "In December, I studied THE OPEN program, the topic set by the staff, and proposed merchandise ideas for students in grades 6 to 8 and their parents."
        },
        {
          p: "Noticing the services and culture around recording and managing study time, I came up with the idea of linking a visual timer, which shows the passing of time intuitively, to the learning process of THE OPEN."
        },
        {
          p: "Instead of merchandise with just a logo, I approached it by connecting the product's user experience with the brand, so that the program's character comes through naturally as learners actually use it."
        },
        {h:"Looking back"},
        {
          p: "Through three proposals, I learned that marketing is not only about creating new messages, but about discovering the strengths an existing service already has and connecting them in a form users can understand."
        },
        {
          p: "In particular, by directly comparing competitors and content, I built a habit of thinking through observation → comparison → problem definition → proposal, instead of staying with vague impressions."
        },
        {
          note: "All deliverables were submitted for Creverse's internal review, and I was not informed whether any were adopted or applied afterward. So this record focuses not on execution results but on the process of finding problems myself and developing them into concrete proposals."
        }
      ]
    },
    "edutech-expo": {
      title: "2024/2026 EduTech Expo",
      summary: "Went beyond looking at the technology to observe which education problems it solves. Comparing two expos two years apart, I saw that data, user experience and policy shape edtech.",
      short: "Observed which education problems tech solves, and compared two expos two years apart",
      card: {what:"Visited in 2024 and 2026 to look past the technology at the education problems it targets.", roleLabel:"ACTIVITY", role:"Visited on my own · compared two years · attended an Adobe session", resultLabel:"KEY INSIGHTS", result:"Watched a policy change reshape the expo floor in two years · five insights noted"},
      panel: {
        roleLabel: "ACTIVITY",
        role: "Visited on my own and compared 2024 with 2026 · attended the 2026 Adobe session",
        where: "COEX, Seoul"
      },
      glance: {
        goal: "See which education problems edtech actually targets, and compare how the market changed over two years.",
        decision: "In 2026 the big textbook publishers' booths were gone. Looking into it, the cause was a <b>policy change</b> that turned AI digital textbooks (AIDT) from official textbooks into optional materials.",
        decisionLabel: "KEY OBSERVATION",
        result: "Five takeaways: problem before technology, learning data drives personalization, usability over raw performance, people who connect classrooms and companies, and the convergence of technologies.",
        resultLabel: "KEY INSIGHTS"
      },
      body: [
        {lead:"I went to look at technology, and ended up looking at the education problems it meets."},
        {p:"I attended the EduTech Expo twice, in 2024 and 2026. I started out looking at what technology was on show, but came to look at <b>which education problem each piece of technology is trying to solve</b>."},
        {p:"I could also compare how the market changed over those two years."},

        {k:"01 · Two years of change", h:"The biggest booths had changed hands."},
        {p:"In 2024, large textbook companies such as Chunjae Education and YBM held the big booths. In 2026, global company <b>Adobe</b> was the main sponsor, and the textbook giants were nowhere to be seen."},
        {p:"Adobe's participation read as a sign that the market is growing. I wondered why the textbook companies had disappeared, and found the cause: the <b>legal downgrade of AI Digital Textbooks (AIDT)</b>. (Source: <a href=\"https://edumorning.com/articles/1452\" target=\"_blank\" rel=\"noopener\">Edumorning article</a>)"},
        {cmp:[
          {n:"Before", t:"Textbook (must-have)", d:"Mandatory purchase with national funds · quality assured by review and approval · price controlled"},
          {n:"After", t:"Educational material (nice-to-have)", d:"Chosen at the principal's discretion · deprioritized when budgets are tight · excluded from textbook review"}
        ]},
        {p:"On 18 Nov 2025 the Ministry of Education approved an amendment to the Regulations on Textbooks that removed AIDT from the scope of textbooks. With a local education finance burden of up to KRW 6.6 trillion expected for 2025–2028, AIDT budgets that no longer carry legal force are likely to be the first cut. For companies, a stable barrier to entry and a guaranteed market vanished at the same time."},
        {q:"I realized that a field companies were investing in aggressively two years ago can turn on a single policy change."},

        {k:"02 · Problems before technology", h:"What matters is not the technology itself, but which problem it solves."},
        {p:"I saw AI tutors, in-house coding IDEs and digital textbooks, but the question that stayed with me was <b>\"which education problem does this technology solve?\"</b>"},
        {p:"The AIDT change looked like the same story: even with the technology, a market is hard to sustain unless the classroom needs it and policy backs it."},
        {p:"As a computer-education major who designs lessons, looking at technology as <b>\"what does it solve\" rather than \"what can it do\"</b> felt natural."},
        {p:"For example, Adobe said that, to spare textbook authors from filing a separate official request for every photo, it trained Firefly only on photos free of copyright disputes, so they can be used freely."},

        {k:"03 · Data-driven personalization", h:"What separates personalized education is learning data."},
        {p:"Most companies used similar AI: <b>CAT</b>, which picks the next question by student level; <b>STT</b>, which turns speech into text; and <b>OCR</b>, which reads text from images. With similar technology, I thought the differentiator would be <b>the quantity and quality of data</b>."},
        {p:"A good example was the AI feedback at Haebeop Reading & Essay. It recognizes even messy handwriting and analyzes typos, structure and grammar; according to the exhibitor, it draws on over 10 million student records that keep improving its accuracy in real time. Seeing personalized learning built on each student's level and wrong-answer data, I felt that data is the core of personalizing education."},

        {k:"04 · Experience over performance", h:"Even good technology doesn't last if teachers and students can't use it easily."},
        {p:"Even for the same coding IDE, my impression from the demos was that they differed. <b>Goorm IDE</b>, which Chunjae Education worked with, handled real-time teacher-student feedback more smoothly, while Elice School's in-house IDE felt limited in what it could do."},
        {p:"The Chunjae booth split the teacher and student screens to show how interaction happens in class. Showing <b>user experience inside a real lesson</b> rather than a feature list made it far easier to understand."},
        {p:"The 2026 Adobe session made the same point. Firefly's AI Assistant builds results from plain-language requests, so even people who find the tools hard can use it easily. It also automatically refuses inappropriate requests, so it was designed to suit classrooms."},
        {p:"Teacher workload, student accessibility and an intuitive UX seemed key to whether an edtech service lasts. So does parental acceptance. An Adobe representative told us that Korean parents are still quite resistant to AI in class. Since education involves social context that only people understand, I think <b>showing parents educational value and evidence they can accept</b> is part of the user experience too."},

        {k:"05 · The connector", h:"Between classrooms and tech companies, someone has to translate."},
        {p:"At the expo I saw groups of teachers saying, \"I'd love to see this technology at our school.\" Teachers know education problems best, and companies build the technology, but their languages and requirements differ."},
        {p:"In the AIDT case too, policy, companies and classrooms were moving by different standards."},
        {p:"That made me interested in <b>turning classroom problems into technical requirements, and bringing technology back into the classroom</b>."},

        {k:"06 · Converging technologies", h:"Edtech is where many technologies meet education."},
        {p:"At the 2026 Adobe session, I heard how generative AI is used to create content and apply it in education."},
        {ul:[
          "<b>Photoshop · Illustrator</b>: extend landscape photos to portrait, and convert 2D images to vector-based 3D naturally",
          "<b>Premiere Pro</b>: auto-captions in 30+ languages, and an object mask that tracks and masks moving objects",
          "<b>Firefly</b>: image, video and avatar generation with partner models such as GPT Image, Gemini and Veo; useful for visualizing math and academic concepts and making class-role icons",
          "<b>Copyright</b>: trained on stock images, so it is comparatively safe for educational and commercial use such as teaching materials"
        ]},
        {p:"AI, data, content creation and UX all gathered around one problem: education. I felt the importance of <b>convergent thinking</b> - applying technology from one field to another industry's problem."},

        {k:"07 · Looking back", h:"I learned to define the problem and connect the right technology."},
        {p:"At the EduTech Expo, I observed where technology meets real education problems rather than just learning about the technology."},
        {p:"I learned that learning data matters for personalizing education, and that designing an experience teachers and students can really use matters as much as technical performance."},
        {q:"Between classroom problems and technology, a connection is needed."},
        {p:"Going forward, I want to start from the realities of the classroom and connect data and technology in ways that actually solve them."}
      ]
    },
    "speech-mentors": {
      title: "KT&G Sangsang Univ Global Speech Mentoring",
      summary: "Led a team delivering speech mentoring to foreign residents in Korea. Through conversations with a Pakistani resident, prepared a speech on recognizing cultural difference and raising multicultural awareness.",
      short: "Team lead mentoring foreign residents in Korea on multicultural speeches",
      vid: {
        k: "SKETCH VIDEO",
        t: "On-site sketch video",
        d: "A sketch video from the 2024 KT&G Sangsang Global Speech event, showing the speeches that mentors and foreign residents in Korea prepared together."
      },
      panel: {
        role: "Team lead · speech mentoring for a Pakistani resident of Korea",
        team: "Mentor–mentee teams",
        period: "6 Sep – 9 Nov 2024 · event day 9 Nov",
        where: "KT&G Sangsang Univ · 2024 KT&G Sangsang Global Speech"
      },
      body: [
        {
          p: "As a team lead, I mentored a Pakistani resident of Korea in preparing for the global speech contest. Through ongoing conversations about the cultural differences they experienced in Korea, we shaped those stories into a speech on multicultural awareness."
        },
        {h:"Mentor program schedule"},
        {
          ul: [
            "<b>Kick-off</b>: Fri 6 Sep · Sangsang Univ",
            "<b>Mentoring round 1</b>: 9–26 Sep",
            "<b>Mentor meeting 1</b>: Fri 27 Sep",
            "<b>Mentoring round 2</b>: 28 Sep – 10 Oct",
            "<b>Mentor meeting 2</b>: Fri 11 Oct",
            "<b>Mentoring round 3</b>: 11–31 Oct",
            "<b>Mentor meeting 3</b>: Fri 1 Nov",
            "<b>Event day</b>: Sat 9 Nov"
          ]
        },
        {note:"Each mentor–mentee team ran its sessions on its own schedule."}
      ]
    },
    audivice: {
      title: "Audivice Undergraduate Mentor",
      summary: "Provided 1:1 live audio mentoring (5 sessions, 5 hours) to middle and high school students on study habits, admissions, and mental wellbeing.",
      short: "Led 1:1 audio mentoring for secondary students on study habits and admissions (5 sessions)",
      panel: {
        role: "Advising middle and high school students on study methods and managing their state of mind",
        scale: "5 one-on-one audio sessions · 5 hours"
      },
      body: [
        {h:"What I did"},
        {
          ul: [
            "<b>1:1 audio mentoring on academics and admissions</b>: Held live voice sessions with middle and high school students, advising on holistic admissions, school records, interview prep, and study stress from the perspective of someone who had recently gone through it.",
            "<b>Bridging the information gap</b>: Shared practical admissions guidance over voice calls with students outside Seoul or without access to expensive in-person consulting."
          ]
        },
        {h:"Looking back"},
        {
          p: "As a College of Education student, I study pedagogy every term, yet real chances to sit down with students are rare. Listening to these students' worries and working through them together deepened my interest in my own coursework - and confirmed how much I value putting classroom theory into practice."
        }
      ]
    },
    icists: {
      title: "KAIST ICISTS HACKAFAIR",
      summary: "Led a team over five days to plan \"Joyakdol\", a service for easing generational conflict, preparing all deliverables and working with overseas mentors in English.",
      short: "Led a 5-day team to plan \"Joyakdol\" and complete English deliverables and mentoring",
      panel: {role:"Team leader", where:"Hosted by KAIST ICISTS", result:"Planned \"Joyakdol\", a service for easing generational conflict, over five days, put it into a business model canvas, customer journey map and poster, and showcased it at the Tech-Fair"},
      body: [
        {
          p: "As team leader over five days, I guided the planning of \"Joyakdol\", a service aimed at easing generational conflict. We produced every deliverable - from the business model canvas and customer journey map to the Tech-Fair poster - in English, refining the concept through mentoring sessions with overseas mentors."
        },
        {h:"Program"},
        {
          ul: [
            "Keynote speech",
            "Culture night",
            "Discussion",
            "IDEAthon",
            "Talk concert",
            "Mentoring",
            "Actualizing",
            "Tech-Fair"
          ]
        },
        {link:"[HACKAFAIR 2024] Closing video", href:"https://youtube.com/watch?v=aaZnvdajMoU"}
      ]
    },
    goormthon: {
      title: "ESC: ESCape SKKU",
      org: "Goormthon Univ 3rd Cohort",
      summary: "As PM, planned a web escape-room game set on SKKU's Yuljeon (natural sciences) campus for Halloween and the College of Computing and Informatics night, and ran it at an on-campus booth.",
      short: "Planned a campus web escape-room game as PM and ran it at an on-campus booth",
      proj: {
        name: "ESC: ESCape SKKU",
        type: "Game · Escape room",
        what: "A web escape-room game set on SKKU's Yuljeon campus, built with the Goormthon Univ cohort for Halloween and the College of Computing and Informatics night: five quiz stages, a final game and a ranking.",
        role: ["Planning · PM", "Storyline", "PRD", "Stage & puzzle design"],
        team: "Team of 6 (planning 1 · front-end 3 · back-end 2)",
        period: "Jul – Oct 2024 · run on 31 Oct 2024",
        date: "Run on 31 Oct 2024",
        result: "Ran it in person at a campus booth (31 Oct 2024)",
        resultLabel: "OUTCOME",
        stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
        links: [{t:"GitHub · Front-end", href:"https://github.com/ESC-Organization/ESC-client"}]
      },
      glance: {
        goal: "Make a web escape-room game students could play together on SKKU's Yuljeon campus for Halloween and the College of Computing and Informatics night.",
        decision: "Pitched the original idea and designed the play flow (<b>character select → five quiz stages → final game → ranking</b>), then handed it to the developers as a storyline and PRD.",
        decisionLabel: "WHAT I PLANNED",
        result: "The team of six finished the game and ran it in person at a campus booth on 31 Oct 2024.",
        resultLabel: "OUTCOME",
        note: "No player count was recorded, so no numbers are reported."
      },
      vid: {
        k: "PROMO VIDEO",
        t: "Promo video for \"ESC: ESCape SKKU\"",
        d: "A video introducing the campus escape-room game we built with the Goormthon Univ cohort for Halloween and the College of Computing and Informatics night.",
        pm: "As PM, I shaped the storyline and wrote the PRD."
      },
      body: [
        {
          p: "For Halloween and SKKU's College of Computing and Informatics night on 31 Oct, our Goormthon Univ team created a campus web escape-room game called \"ESC: ESCape SKKU\" (Korean title: \"지금 우리 율전은\"). As a first-time PM, I led the storyline and PRD while developer teammates (one also handling design) built the game, and we ran it in person at a campus booth."
        },
        {k:"01 · Project", h:"An escape room about saving Yuljeon campus from bug monkeys."},
        {p:"Set on <b>SKKU's Yuljeon campus</b>, the game lets players pick a character, clear five quiz stages and a final game, and compare their scores on a live ranking."},

        {k:"02 · Team", h:"Planning 1 · Front-end 3 · Back-end 2"},
        {people:[{"role": "Planning · PM", "n": 1, "me": true, "note": "Me"}, {"role": "Front-end", "n": 3, "note": "One also did design", "dual": true}, {"role": "Back-end", "n": 2}], note:"The overall concept design was discussed by the whole team, and one teammate was solely in charge of character design."},

        {k:"03 · My part", h:"I planned everything from the idea to the structure of the game."},
        {p:"The whole team discussed the idea, but <b>the original idea was mine</b>. Once it was chosen, I led the storyline and took on the planning the game structure needed."},
        {flow:["Pitch the idea", "Build the storyline", "Write the PRD", "Design stages & puzzles", "Research game material", "Refine the plan during development"]},
        {roles:{tl:"TEAM", ml:"MY CONTRIBUTION", team:["Concept design: discussed by the team", "Character design: one teammate", "Development: 3 front-end (one also designed), 2 back-end"], mine:["Proposed the original game idea", "Led the storyline once the idea was chosen", "Wrote the PRD", "Designed the stages and puzzles", "Researched material for the game", "Over the summer break, refined the idea and basic design with the team before development", "Refined the plan during development"]}},
        {p:"I did not do any of the development. I focused on planning and on the content and structure of the game."},

        {k:"04 · Build", h:"The front-end build is open in the repository.", fold:"The front-end setup built by the developer teammates, with the GitHub link"},
        {p:"Front-end and back-end teammates did the development. Below is what the public front-end repository shows."},
        {cards:[{"n": "FRONT-END", "t": "React 18 · TypeScript · Vite", "d": "Step-by-step screens with react-router: prologue, character select, quizzes 1–5, final game, ranking"}, {"n": "STATE · DATA", "t": "Zustand · TanStack Query", "d": "User state and server data, API calls with Axios"}, {"n": "UI", "t": "Tailwind CSS · Framer Motion", "d": "Styling and animation libraries"}]},
        {link:"GitHub · Front-end", href:"https://github.com/ESC-Organization/ESC-client"},

        {k:"05 · Looking back", h:"My first PM role taught me how an idea becomes a live game."},
        {p:"As a first-time PM, I owned planning end to end - from pitching the concept to writing the storyline, PRD and puzzles. Even without writing code, aligning the early design over the summer and refining specs during implementation taught me how planning translates into software."},
        {p:"Seeing front-end screens and back-end APIs come together into one playable game gave me a real feel for how engineering teams ship."},
        {p:"Watching students solve the puzzles and check the live rankings at our campus booth was the most rewarding moment of the project."},
        {q:"I came to realize that I enjoy building something with technology and watching the effect it has on people."},
        {link:"See the Goormthon Univ campus activities", href:"#a/goormthon-univ"}
      ]
    },
    "goormthon-univ": {
      title: "Goormthon Univ 3rd Cohort: Campus Organizer",
      summary: "As a campus organizer of Goormthon Univ 3rd cohort, ran study sessions and a joint PM study group with Sejong and Soongsil students.",
      short: "Campus organizer; ran study sessions and a joint PM study group",
      panel: {
        role: "Campus organizer · ran a joint PM study group with Sejong and Soongsil students",
        where: "Goormthon Univ 3rd Cohort · Sungkyunkwan University",
        links: [{t:"See the ESC project", href:"#a/goormthon"}]
      },
      body: [
        {h:"On campus"},
        {
          p: "Selected as a campus organizer for Goormthon Univ's 3rd cohort at SKKU, I started the term at Goorm's Pangyo office orientation and ran on-campus study sessions leading into our team project."
        },
        {h:"Inter-university work"},
        {
          p: "Together with peers from Sejong and Soongsil universities, I ran a weekly joint PM study group for three months. Working through planning workflows, developer hand-offs and Figma gave me a practical grounding in how PMs collaborate with engineers as a first-year student."
        },
        {link:"See the ESC project", href:"#a/goormthon"}
      ]
    },
    ched: {
      title: "Campus briefing for the Philippine CHED delegation",
      photosTitle: "Campus news screenshot",
      summary: "Introduced officials from the Philippine Commission on Higher Education (CHED) to the interdisciplinary work of SKKU's College of Computing and Informatics in English.",
      short: "Presented SKKU computing's interdisciplinary work to CHED officials",
      panel: {
        role: "GDG on Campus : SKKU speaker representing the university's software program · English talk with live Q&A",
        where: "Sungkyunkwan University · for the Philippine CHED delegation",
        result: "Covered by the campus paper S-PRESS"
      },
      body: [
        {h:"Representing the university before an international delegation"},
        {
          p: "When the Philippine Commission on Higher Education (CHED) visited campus, I was chosen as the GDG on Campus : SKKU speaker representing the university's software program. I wore the yusaengbok - the traditional scholar's robe representing SKKU's identity - and presented on behalf of the university and our community."
        },
        {
          p: "Rather than reading from a memorized script, I read the room and led a flexible English talk centered on live Q&A. That helped me convey the IT initiatives and interdisciplinary work GDG on Campus : SKKU had been driving, drawing active interest and questions from the delegation."
        },
        {
          p: "The campus paper S-PRESS covered the visit, noting that alongside students from Software and Culture & Technology, I introduced CHED officials to the College of Computing and Informatics' interdisciplinary work as a first-year Computer Education student."
        },
        {
          link: "Press coverage - S-PRESS",
          href: "https://www.spressnews.com/news/articleView.html?idxno=119305"
        }
      ]
    },
    dreamon: {
      title: "Dream On School",
      summary: "Assisted art therapy, Korean traditional music, and vocal musical classes for adolescents with developmental disabilities (7 hours).",
      short: "Assisted classes and safety for adolescents with developmental disabilities (7 hours)",
      panel: {
        role: "Assisting classes for adolescents with developmental disabilities",
        result: "7 volunteer hours (1365 certificate)"
      },
      body: [
        {k:"01 · My role", h:"I supported the classes from the side."},
        {
          ul: [
            "I assisted across the whole class day. The center split the day into three periods - art therapy, Korean traditional music, and vocal musical - each with its own instructor.",
            "Following the guidance of resident assistant teachers, I stepped in firmly when a student was about to act out, saying \"No - please calm down\" to keep the room safe.",
            "When we walked to an outside janggu studio for the traditional-music class, one of us went ahead and one behind, keeping the group on route.",
            "In the vocal musical class I ran the computer at the front to display song lyrics, which let me observe both the teaching method and the students' reactions up close.",
            "During breaks I talked with the students. The center asked us not to initiate, so I didn't - but when a student started a conversation we'd trade ordinary things: where we lived, what we liked doing."
          ]
        },
        {k:"02 · One person at a time", h:"I felt first-hand that every person is singular."},
        {
          p: "Being close to it, I read up on borderline personality disorder, schizophrenia and the autism spectrum. There is no shortage of material organizing traits by diagnosis - but I could not find a classification that matched the students I actually met. People are singular, and spending time with these students made that far more concrete to me."
        },
        {k:"03 · Education and technology", toc:"03 Education & tech", h:"What matters most is teaching to each student's traits."},
        {
          p: "A teacher meeting a student with a disability will reach first for the per-diagnosis teaching guide. That matters - but what matters more is looking at the student with real attention and teaching to their individual traits. As information technology brings individualized education closer, I expect an integrated classroom to become possible before long."
        },
        {k:"04 · The bus ride home", h:"People I thought of as distant were right here."},
        {
          p: "After volunteering about an hour from home, I ended up taking the same bus back with the students from that day's class. It struck me differently than anything else had: people I had thought of as distant were right here, sharing the same daily commute. If we want an integrated society, integrated classrooms have to come first."
        }
      ]
    },
    "ba-dive": {
      title: "SKKU-BA-DIVE application",
      summary: "Submitted a China e-commerce field-trip plan as a five-person GDG on Campus : SKKU team, passed the document round and presented, but was not selected in the end.",
      short: "A five-person GDG on Campus : SKKU team's China e-commerce plan: passed round one and presented, not selected",
      panel: {
        role: "Team introduction · pre-trip planning (Chinese, visa, flights) · conference part",
        team: "GDG on Campus : SKKU · 5-person team",
        where: "SKKU-BA-DIVE Summer 2024 · 8-day plan for Shenzhen and Shanghai, China",
        result: "Passed documents → presented · not selected"
      },
      body: [
        {lead:"As a team, we planned an overseas trip to learn about Chinese e-commerce on site and explore how Korean platforms can survive."},
        {p:"We applied to Sungkyunkwan University's <b>SKKU-BA-DIVE 2024 Summer</b> global experience program as a five-person GDG on Campus : SKKU team. Our topic was <b>“Analyzing the rapid growth of Chinese e-commerce platforms and exploring survival strategies for Korean platforms in the global e-commerce market.”</b>"},
        {p:"We passed the first-round document review and gave a five-minute presentation on 4 Jun, but we were not selected in the end. This page records how we built the plan and presentation, and which parts I took on."},

        {k:"01 · Why China", h:"We wanted to see how Chinese platforms are reshaping the Korean market."},
        {p:"Our presentation began with the fast growth of <b>Chinese platforms (Temu, SHEIN, AliExpress)</b> in the global e-commerce market."},
        {p:"We cited figures showing that Korean overseas direct-purchase users <b>roughly doubled in five years, from 13.78 million in 2019 to 25.44 million</b>, and used the rise in domestic app users to show how quickly Chinese platforms were gaining a presence in Korea."},
        {p:"So we framed our question as <b>“How did Chinese platforms grow, and what should Korean platforms learn?”</b>"},

        {k:"02 · The Plan", h:"From Shenzhen to Shanghai, we linked exchanges, conferences and visits."},
        {flow:["GDG exchange", "E-commerce conferences", "Company visits", "Shopping search app", "Paper · E-commerce Fair"]},
        {h3:"GDG exchange · Sharing technology and know-how"},
        {p:"We planned to meet GDG Shenzhen and GDG Shanghai, learn tools used locally such as <b>Google Analytics, TensorFlow, and Android and Kotlin</b>, and share GDG on Campus : SKKU's Google Workspace and SEO know-how along with Sungkyunkwan culture."},
        {h3:"Conferences · Plan A and Plan B"},
        {p:"We shortlisted the <b>China (Shenzhen) International E-Commerce Industry Expo</b> and the <b>13th China Digital Marketing and Ecommerce Innovation Summit</b> in Shanghai, checked deadlines and eligibility, and lined up a substitute conference (Plan B) for each."},
        {h3:"Company visits · Tencent and Pinduoduo"},
        {p:"For <b>Tencent</b>, we focused on the WeChat ecosystem and its logistics service; for <b>Pinduoduo</b>, on its ultra-low-price pricing method and improvements to the mobile shopping experience. We prepared questions for each company in advance."},
        {h3:"After the trip · Plans that lead to outputs"},
        {ul:[
          "<b>Shopping search app</b>: define requirements from local market research and build an app that compares prices across platforms",
          "<b>Paper on the Korean e-commerce market</b>: analyze it from technical, business and international angles, publish it on the GDG on Campus : SKKU blog and aim for an academic submission",
          "<b>Korea E-Commerce Fair</b>: pitch the app we built to test its feasibility and business potential"
        ]},

        {k:"03 · My Role", h:"I tied my time in China to pre-trip planning and conference research."},
        {p:"Each teammate owned different slides. Drawing on the five years I lived in China and my Computer Education background, I focused on making concrete <b>what to prepare before going</b> and <b>what we could learn at each conference</b>."},
        {roles:{tl:"TEAM", ml:"MY CONTRIBUTION", team:["Choosing the topic and writing the application", "Project introduction and motivation", "GDG exchange, company visits, search app and paper plans", "Korea E-Commerce Fair and expected effects"], mine:["Wrote the team and member introduction slides", "Pre-plan: Chinese study, visa and flights", "Checked conference deadlines and eligibility, and researched backup conferences", "Outlined how to contact companies (drawing on GDG on Campus : SKKU's experience inviting video-lecture speakers)", "Prepared for and took part in the 4 Jun presentation"]}},
        {h3:"Pre-plan · So we would not get stuck on site"},
        {ul:[
          "<b>Chinese and the local environment</b>: listed social media that cannot be used in China and cultural differences, including signing up for a paid VPN in advance.",
          "<b>Visa</b>: compared how to apply (in person at a visa application center), the required documents, and the processing time and fee for regular, express and rush service.",
          "<b>Flights</b>: fitted the route from Incheon to Shenzhen, Shenzhen to Shanghai, and the return flight into the schedule."
        ]},
        {h3:"Conferences · Check feasibility first"},
        {p:"While choosing conferences, I checked application periods, eligibility and costs. Because it was hard to confirm the participating companies and program of the Shenzhen conference, I <b>also looked for substitute conferences</b> and summarized what we could learn at each event to make the plan more concrete."},

        {k:"04 · How We Built It", h:"Over six weeks, we shaped the topic into a final presentation."},
        {ul:[
          "<b>18 Apr</b>: Each member proposed a preferred country and topic, and we compared them - online platform development (US East Coast), mobility and daily-life support for vulnerable groups (Japan), e-commerce (China), and an AR virtual fitting system (Silicon Valley), which I proposed. Weighing them against the selection criteria (relevance, concreteness, novelty), the team settled on China e-commerce.",
          "<b>28 Apr</b>: We submitted the final application.",
          "<b>21 & 26 May</b>: We set the presentation outline and divided up the slides.",
          "<b>28 May</b>: We reviewed the presentation together in person.",
          "<b>4 Jun</b>: After passing the document round, we gave the five-minute presentation."
        ]},

        {k:"05 · Team Presentation", h:"A 20-slide presentation covering everything from the problem to the expected effects."},
        {p:"We structured it as <b>team → motivation → pre-plan → itinerary → next steps → expected effects</b>."},
        {cards:[
          {n:"01", t:"Team", d:"A five-person GDG on Campus : SKKU team from different majors and years"},
          {n:"02", t:"Motivation", d:"The growth of Chinese e-commerce platforms and changes in the Korean market"},
          {n:"03", t:"Pre-plan", d:"Contact points, and Chinese, visa and flight preparation"},
        ]},
        {cards:[
          {n:"04", t:"Itinerary", d:"GDG exchange, conferences, and Tencent and Pinduoduo visits"},
          {n:"05", t:"Next Steps", d:"Shopping search app, paper, Korea E-Commerce Fair"},
          {n:"06", t:"Effects", d:"Academic and international expected effects"}
        ]},
        {note:"For publication, I removed student ID numbers and company contact details from the slides, blurred every face except mine and hid the other members' names."},

        {k:"06 · Result", h:"We passed the document round and presented, though not selected."},
        {p:"The result was disappointing, but what remains is the process of working out in detail what we wanted to do in Shenzhen and Shanghai, down to schedule, cost and application requirements."},

        {k:"07 · Looking back", h:"I realized I am drawn to how technology adapts to different markets."},
        {p:"Researching the Chinese market with my teammates showed me how <b>the same e-commerce technology works very differently depending on local culture and market conditions</b>."},
        {p:"Even without making the final cut, the attempt clarified what interests me most: reading technology inside a real market rather than in isolation."}
      ],
      // Presentation: all 20 slides (student IDs and contact details removed, faces other than mine blurred)
      deck: {
        title: "Presentation",
        chapters: [
          {name: "Intro", pm: "I wrote the team and member introduction slides.", slides: [
            {k:"COVER", t:"Deep Dive into E-Commerce: Explore Like a Billionaire", d:"The cover of our SKKU-BA-DIVE 2024 Summer application presentation, from the GDG on Campus : SKKU team. Student IDs have been removed."},
            {k:"CONTENTS", t:"Contents", d:"Six parts: team, motivation, pre-plan, itinerary, next steps and expected effects."},
            {k:"TEAM 01", t:"GDG on Campus : SKKU", d:"A university-based community for students interested in Google technologies. We introduced our activities, from Google tech study workshops, the EAP national policy training, the GDG on Campus Korea joint hackathon and the Google Solution Challenge to the global IT video lectures, under the keywords “convergence” and “global.”"},
            {k:"TEAM 02", t:"Diversity of majors and years", d:"Introduces the five-person team from different majors and years. For myself, I included that I was a first-year Computer Education student who lived in China for five years. Photos and names of the other members are hidden."}
          ]},
          {name: "Motivation", slides: [
            {k:"MOTIVATION 01", t:"Rapid growth of global e-commerce", d:"App ranking data shows Chinese platforms such as Temu, SHEIN and AliExpress posting high growth in the global e-commerce market."},
            {k:"MOTIVATION 02", t:"A growing presence in Korea too", d:"Presents the rise in app users of Chinese platforms in the Korean e-commerce market."},
            {k:"MOTIVATION 03", t:"Why understanding the winning strategy matters", d:"From the question “Why are AliExpress and Temu investing so much in Korea?”, we framed the topic as exploring survival strategies for Korean platforms by analyzing the rapid growth of Chinese e-commerce platforms. People on screen are blurred."}
          ]},
          {name: "Pre-plan", pm: "I took the Chinese, visa and flight part and organized the preparation items using my experience of living in China.", slides: [
            {k:"PRE-PLAN 01", t:"Contact points and booking information", d:"Organized contact points in three groups: GDGs in China, e-commerce companies, and conferences. With the GDGs we would use a dedicated Slack channel; for companies and conferences we checked official channels and how to apply. Company contact details are removed."},
            {k:"PRE-PLAN 02", t:"Chinese study, visa and flights", d:"The Chinese study covered social media that cannot be used in China, cultural differences, and signing up for a paid VPN in advance. For the visa, how to apply in person and the time and fee for regular, express and rush service; for flights, the route from Incheon to Shenzhen, Shenzhen to Shanghai, and back home."}
          ]},
          {name: "Itinerary", pm: "I took the conference part: I checked deadlines and eligibility for candidate conferences and summarized what we could learn at each, plus backup options.", slides: [
            {k:"PLAN 01", t:"Overall schedule", d:"A calendar that places the GDG exchanges, conferences and company visits in a trip starting in Shenzhen and moving to Shanghai."},
            {k:"PLAN 02", t:"GDG Shenzhen exchange", d:"A technology and culture exchange: GDG Shenzhen shares Google Analytics and TensorFlow, while GDG on Campus : SKKU shares Google Workspace and SEO know-how and Sungkyunkwan culture. Event photos are blurred."},
            {k:"PLAN 03", t:"GDG Shanghai exchange", d:"GDG Shanghai shares Google Analytics and Android and Kotlin, and GDG on Campus : SKKU shares its know-how in the same way. Event photos are blurred."},
            {k:"PLAN 04", t:"Conferences", d:"The Shenzhen Expo and the Shanghai Summit as Plan A, with academic and technology conferences held around the same time as Plan B, and their application deadlines."},
            {k:"PLAN 05", t:"Company visits: Tencent and Pinduoduo", d:"We prepared questions for each company: for Tencent, the WeChat ecosystem and its logistics service; for Pinduoduo, the pricing method behind its ultra-low-price strategy and improvements to the mobile shopping experience."}
          ]},
          {name: "Next steps", slides: [
            {k:"FUTURE 01", t:"Building a shopping search app", d:"Define the features and user requirements for search through local market research, then build a price-comparison and search app using server-side crawling."},
            {k:"FUTURE 02", t:"Paper on the Korean e-commerce market", d:"Based on the Shanghai and Shenzhen trip, analyze the direction of Korean e-commerce from international, technical and business angles, publish it as a report and aim for an academic submission."},
            {k:"FUTURE 03", t:"Attending the Korea E-Commerce Fair", d:"At the fair from 31 Oct – 2 Nov 2024, visit companies from China's Yiwu Market Group and Korea's specialist e-commerce pavilion, and pitch the app we built to strengthen its business case."}
          ]},
          {name: "Expected effects", slides: [
            {k:"EFFECT 01", t:"Academic side", d:"Collaborate through role division, study the potential of the Chinese e-commerce market through the Tencent and Pinduoduo visits and conferences, and share the results through videos and blog content we produce ourselves."},
            {k:"EFFECT 02", t:"International side", d:"Understand the local business environment and build a global network through GDG exchanges, which could lead to later activities such as video lectures."},
            {k:"THANK YOU", t:"Thank you", d:"We close the presentation hoping GDG on Campus : SKKU can contribute to global e-commerce."}
          ]}
        ]
      }
    },
    "s-global": {
      title: "S-Global Challenger application",
      summary: "Led proposal writing in a four-person GDG on Campus : SKKU team for an overseas R&D competition on Google Trends-based AI demand forecasting.",
      short: "Led proposal writing for a Google Trends-based AI demand-forecasting plan in a 4-person team",
      panel: {
        role: "AI/TensorFlow team member · defined the research topic · designed the time-series modeling · planned overseas collaboration · led the proposal writing",
        team: "GDG on Campus : SKKU · team of 4",
        where: "2024 S-Global Challenger (SKKU overseas-dispatch competition) · overseas R&D visit and research proposal"
      },
      body: [
        {h:"Research topic and model design"},
        {
          ul: [
            "Designed an LSTM- and ARIMA-based time-series framework combining Google Trends search data with macroeconomic and demographic indicators to forecast business demand.",
            "Reviewed prior international studies to identify limits of existing time-series models and outlined a TensorFlow-based hyperparameter tuning plan."
          ]
        },
        {h:"Global R&D collaboration plan"},
        {
          ul: [
            "Planned developer workshops with the University of Toronto and TMU GDG on Campus chapters, along with lab visits and technical interviews at the Vector Institute, BlueDot, and Google Canada's AI Research Lab.",
            "Connected the plan to international business and data-science conferences (ICMABEBR, ICSDS) to ground its research direction."
          ]
        },
        {h:"Execution and sharing plan"},
        {
          ul: [
            "Outlined a phased plan to build the model into a web/app product, alongside sharing outputs through journal submissions, data posters, and technical explainer videos.",
            "Combined my Computer Education background with business and economics to turn an initial idea into a structured research proposal."
          ]
        },
        {h:"Looking back"},
        {
          p: "After setting the topic - AI-based market analysis and demand forecasting with Google Trends data - I led the proposal writing. Rather than stopping at a rough idea, I checked through papers and documentation whether an LSTM model combining the Google Trends API and economic indicators was technically feasible."
        },
        {
          p: "Pulling extensive technical docs and overseas papers into a single coherent proposal was challenging, and that is where I grew most. As a Computer Education student, I practiced connecting AI techniques to business problems and structuring an ambitious idea until it held together."
        }
      ]
    },
    freemed: {
      title: "FreeMed",
      summary: "Visited an elderly resident living alone in the Donui-dong jjokbang district every other week, and as part lead planned doctor-accompanied visits and tailored programs.",
      short: "Led home health-care visits in a jjokbang district and planned doctor-accompanied visits",
      panel: {
        role: "Home Health-Care Team member (cohort 30) → Donui-dong part lead · team study lead · planned doctor (MD) visits",
        team: "Home Health-Care Team of about 14 (3 programs) · 2–3 members on the Donui-dong visits",
        period: "Mar 2024 – Mar 2025",
        where: "FreeMed (non-profit) · Donui-dong jjokbang district, Jongno-gu, Seoul (partner: Saetteuljip)",
        result: "17 visits · 24 h 10 min (1365 certificate) · wrote 12 visit records and 9 meeting minutes",
        key: "17 visits",
        links: [{t:"See the overseas volunteering that followed", href:"#a/ktng-overseas"}]
      },
      body: [
        {lead:"Visiting the same person, every other week"},
        {p:"FreeMed is a medical volunteer non-profit founded by young people in 2008. I joined its <b>Home Health-Care Team as cohort 30</b> and, for almost a year, visited one elderly woman who lives alone in Seoul's Donui-dong jjokbang district (a neighborhood of tiny single-room dwellings) every other week."},
        {p:"We checked her blood pressure and blood sugar, talked for an hour or two, and wrote down what we heard. In the second half of the year I became the part lead for the Donui-dong visits, ran the planning meetings, and planned visits accompanied by a doctor."},
        {facts:["Mar 2024 – Mar 2025", "Twice a month · Saturday afternoons", "One resident · long-term 1:1 visits", "Blood pressure · blood sugar · conversation"]},
        {note:"Faces, addresses and other personal details in the photos are blurred."},

        {k:"01 · Starting out", h:"It was not the team I asked for."},
        {p:"I got in after two interviews: about an hour with the team, then 40 minutes with the president. My older sister had called FreeMed the most memorable activity of her university years, and I wanted to try it too."},
        {p:"I had applied for the IT team but was placed on the <b>Home Health-Care Team</b>. Since it had nothing to do with my career plans, I honestly doubted what I would get out of it."},
        {p:"That changed the day I first met her."},

        {k:"02 · Ms. Hangyeol", toc:"02 Ms. Hangyeol", h:"The person I visited every two weeks"},
        {note:"To protect the participant, her name is a pseudonym, and details that could identify her, such as age, medical history and address, are generalized."},
        {cards:[
          {n:"DAILY LIFE", t:"Living alone", d:"In her 70s. She worked from late at night until dawn, so many days she slept only three or four hours."},
          {n:"HEALTH", t:"A body she has long looked after", d:"She sees doctors regularly for several chronic conditions, but sometimes put off hospital visits for fear of hearing the word “surgery.”"}
        ]},
        {cards:[
          {n:"CHARACTER", t:"Always cheerful", d:"Though money was tight, she kept donating and passed on what she received to her neighbors."},
          {n:"RELATIONSHIPS", t:"Loves a good talk", d:"She lives apart from her family but enjoys chatting with neighbors who pass by."}
        ]},
        {p:"Over the visits I learned that what she needed was <b>not to be cast as someone who receives help</b>. At a feedback meeting the doctor also advised us not to over-intervene, since her work and her giving might be the pride she had built her life on."},
        {p:"So while I suggested she ease off on donations she could not afford, I left the decision to her, and instead of pushing her to see a doctor, I asked again at the next visit."},

        {k:"03 · One visit", toc:"03 One visit", h:"Each visit began with a meeting and ended with a record."},
        {flow:["Planning meeting the night before", "Meet at Saetteuljip", "Checks · talk, 1–2 hours", "Visit record", "Feedback meeting in week 3"]},
        {p:"A visit started the night before with an online planning meeting. We read the previous records, decided what to ask this time, and the next day met in front of Saetteuljip, the partner center, before heading to her place."},
        {p:"After each visit I wrote a <b>visit record</b> with five sections: vital signs, physical condition, emotional state, daily habits, and tasks for the next visit. A blood-sugar reading only means something next to the time of the last meal, so I always noted what she ate and when."},
        {p:"A nursing student on the team usually took the measurements while I kept the record. I studied the normal blood-pressure and blood-sugar ranges myself, and on days when that member was away, I took the measurements."},
        {cards:[
          {n:"1365 CERTIFICATE", t:"17 visits · 24 h 10 min", d:"Recognized FreeMed home-visit hours, May 2024 – Mar 2025"},
          {n:"VISIT RECORDS", t:"12", d:"I wrote all 12 surviving visit records for Ms. Hangyeol."},
          {n:"MEETING MINUTES", t:"9", d:"Planning, feedback, team and study meetings."}
        ]},
        {p:"The records became the next visit's questions. On a day when a man working nearby made threatening remarks, I wrote down a plan: when a female member visits alone, ask Ms. Hangyeol beforehand to have him step away."},

        {k:"04 · Part lead", toc:"04 Part lead", h:"In the second half, I ran the Donui-dong visits."},
        {p:"I took over as <b>part lead</b> for Donui-dong in September 2024. I ran the planning meetings, divided roles among members, and reported on the program at the monthly team meeting."},
        {p:"At the October orientation for cohort 31, I <b>presented the Donui-dong program</b>. I did not know everything, but I shared what I had learned from visiting one person for over six months and what to watch for on site."},
        {p:"The new members were shy at first, and I was a little worried. So I started conversations before and after visits and kept things light. After a few visits together, they turned out to be warm, fun teammates. I believed that keeping the visits enjoyable was how the program would last."},
        {p:"I had thought so from the first half. In my input for the recruitment plan I wrote that members need to know each other before they speak up in meetings, and in feedback on the training I suggested ice-breakers and a get-together afterward."},

        {k:"05 · Doctor visits", toc:"05 Doctor visits", h:"I proposed bringing a doctor along."},
        {p:"Most members were not medical professionals. One day in the second half, Ms. Hangyeol's blood pressure stayed high on three readings, and a month later we heard she had fallen several times in a day. We could take readings, but we could not judge what they meant or what to do next."},
        {p:"In the first-half review I had already written that tailored programs should get expert input. So after becoming part lead I wrote <b>a plan to turn irregular doctor (MD) accompaniment into a fixed schedule</b>, and FreeMed connected us with a doctor from within the organization."},
        {stat:[{k:"First plan (Nov)", v:"Dec · Feb, 2 visits"}, {k:"Rescheduled with the doctor (Dec)", v:"Jan · Feb"}, {k:"Actual doctor visit", v:"25 Jan 2025, once", hi:true}]},
        {roles:{tl:"TEAM · MD", ml:"MY CONTRIBUTION", team:["FreeMed: connected the doctor · approved the plan", "Doctor (MD): examination, medication review, medical opinion"], mine:["Wrote the plan for regular doctor visits (revised 7 Nov → 10 Nov → 27 Dec)", "Rescheduled the dates around the doctor's availability", "Wrote a health summary for the doctor drawing on four visit records", "Ran the accompanied visit and the feedback meeting"]}},
        {p:"On the January visit we went through her prescriptions one by one with the doctor and heard that her recent cold may have been pneumonia. By then she was sleeping on a newly bought sofa, had stopped falling, and was sleeping longer."},
        {p:"The February visit did not happen, so only one of the two planned visits took place. It never became a fixed schedule, but it was the first time our records were read through a doctor's eyes."},
        {q:"Part of caring for her was knowing which things we non-specialists could do and which needed a professional."},

        {k:"06 · Tailored programs", toc:"06 Tailored programs", h:"We started from what she would enjoy."},
        {cmp:[
          {n:"FIRST HALF", t:"Neck stretches", d:"Based on the doctor's feedback we chose stretches to ease her neck pain. In September she said they felt “a bit stiff, but not hard.”"},
          {n:"SECOND HALF", t:"Coloring book for dementia prevention", d:"I asked about her age-appropriate interests and preferences and chose a coloring book. I wrote the expense request myself and bought one with colored pencils for KRW 13,000."}
        ]},
        {p:"We started the coloring book in December. In February I played trot music while we colored together, and she said, <b>“Next time, let's start with the drawing right away.”</b>"},
        {p:"When I visited again on leave from military service, she had finished that book and was coloring the next one."},
        {p:"I also suggested writing poems, but she found it a burden, so we did not push it. I thought her enjoyment mattered more than the program."},

        {k:"07 · Study group", toc:"07 Study group", h:"We studied together to visit better."},
        {p:"My one-person role on the team was <b>study lead</b>. At the April planning meeting we built a curriculum running from understanding old age, to spotting warning signs and responding, to an attitude that does not treat people as objects of help. I ran the date poll, recruited participants and booked the venue."},
        {p:"The book was “The World That Care Looks After” (돌봄이 돌보는 세계). One passage stayed with me: deaf people born to deaf parents are called the “deaf elite.” With the right environment in place, the same person lives far more easily, so the problem can lie in the environment rather than the individual. That view was new to me."},
        {stat:[{k:"Session 1 (June)", v:"12 attended"}, {k:"Session 2 (July)", v:"4 attended", hi:true}]},
        {p:"With no attendance rules, only four came to the second session. So I shared the minutes, collected comments from members who could not attend, and added them to the minutes: five for the first session and three for the second."},

        {k:"08 · Indonesia", h:"A canceled plan became the next opportunity."},
        {p:"In summer 2024 I applied for and joined, as a regular member, the <b>Indonesia outreach project</b> FreeMed was preparing as a side project. Over about three months we met on Sundays in Sinchon (four sessions, one online) to study Indonesia's health situation and learn Indonesian."},
        {p:"As a group assignment we drafted a hand-washing and clean-water lesson for children, based on the stages-of-change model. In an assignment on program evaluation, I wrote that we should evaluate throughout the process, not just the results, and keep records for the next cohort."},
        {p:"Then the sponsor's investment fell through, and the trip was canceled. As a regular member I did not have much to do, but it was the first time I thought about how to deliver health education abroad."},
        {flow:["Summer 2024 · preparing the trip", "Canceled", "Jan 2025 · elementary school in Bogor"]},
        {p:"I did not want it to end as a regret. That fall I applied to the <b>KT&G Sangsang Withus Overseas Volunteer Corps</b>, and in January 2025 I planned and taught a tooth-brushing hygiene lesson at an elementary school in Bogor, Indonesia. The thinking behind the hand-washing lesson from the FreeMed assignment was where that class began."},
        {link:"See KT&G Sangsang Withus", href:"#a/ktng-overseas"},

        {k:"09 · Looking back", toc:"09 Looking back", h:"It became time I looked forward to."},
        {p:"Ms. Hangyeol had very little, yet she faced life with real brightness. Watching her give while short herself, I asked whether I could care that much for a neighbor when my own life was tight."},
        {p:"Even during exam periods I spent an hour or two chatting with her. It felt less like volunteering and more like visiting an older friend, and it stopped feeling like work and became simply a good time."},
        {q:"On my last leave before finishing military service, I visited her again with members I used to go with, bringing bread and drinks."},
        {p:"I was glad she was still healthy and enjoying life. I hope to keep visiting her now and then."}
      ]
    },
    likelion12: {
      title: "LIKELION SKKU 12th",
      summary: "Practiced React and REST API communication in a biweekly campus study group, and planned 2GATHER at the LIKELION Line-4 Hackathon.",
      short: "React and REST API practice in a campus study group; planned 2GATHER at the Line-4 Hackathon",
      panel: {
        role: "Biweekly campus study group (React · REST API practice) · planned 2GATHER at the LIKELION Line-4 Hackathon",
        links: [{t:"See the 2GATHER project", href:"#a/line4"}]
      },
      body: [
        {h:"Front-end basics and API practice"},
        {
          p: "In a biweekly campus study group, I learned React state management and core front-end concepts. Rather than stopping at theory, we used Postman to send requests to Hugging Face's GPT-2 API and handle JSON responses. That gave me hands-on practice with client-server data exchange, HTTP-based CRUD, and standard REST API design."
        }
      ]
    },
    gdsc: {
      title: "GDG on Campus : SKKU",
      org: "formerly GDSC Sungkyunkwan University",
      summary: "After GDSC became GDG on Campus and the old Google network was cut off, booked most second-half speakers for the monthly global IT seminar through several routes and documented the outreach process in Korean and English.",
      short: "Booked monthly IT seminar speakers without an existing network; documented the process",
      card: {what:"When GDSC became GDG on Campus and the speaker network dropped away, rebuilt it through several outreach routes.", role:"Core team · People Lead · monthly IT seminar speaker outreach", resultLabel:"OUTCOME · ARTIFACT", result:"Speakers from Computer Vision to a former TED speaker · 20–30 attendees per session · bilingual outreach templates"},
      panel: {
        role: "Core team People Lead · most second-half speaker outreach for the monthly IT seminar",
        team: "Administration team of 4",
        scale: "Monthly seminar · about 20–30 attendees per session (online and offline)"
      },
      glance: {
        problem: "When GDSC became GDG on Campus, the old internal Google network for speakers was gone. The October seminar was six weeks away, and the university program's speaker fees had to be put to use.",
        decision: "I stopped relying on a single route and used <b>cold emails, experts I had met in class and program referrals</b> at the same time. I also moved conversations to whatever channel the speaker actually answered (WhatsApp, for example).",
        result: "Booked speakers including a Computer Vision · Robotics expert, an NVIDIA-related expert and a former teen TED speaker turned adviser, and left Korean and English outreach templates that were reused later.",
        resultLabel: "OUTCOME · ARTIFACT"
      },
      body: [
        {k:"01 · Situation", h:"There was no network to draw on."},
        {
          p: "When I joined the Administration team in March 2024, the first-half speakers were already booked. Once I was selected as people lead and took over second-half outreach myself, I found that the internal Google network we used to rely on was no longer available. GDSC was <b>in the middle of becoming GDG on Campus</b>, and all my predecessor could hand over was the method: \"you'll have to book people by cold email.\""
        },
        {
          p: "The most urgent date was the October seminar, about six weeks away. A late booking would push back preparation and promotion too - and because the university program was paying speaker fees, I felt <b>responsible for turning that budget into real talks</b>."
        },
        {k:"02 · Decision", h:"I decided not to depend on a single route."},
        {
          p: "I started by contacting overseas IT experts directly over LinkedIn and email. Not everyone responded the same way, and some declined once they saw the terms. So rather than narrowing the target, I switched to <b>working several different points of contact at once</b>."
        },
        {
          ul: [
            "<b>Overseas IT experts</b> → cold messages on LinkedIn and email",
            "<b>Experts I had met in class</b> → direct contact building on that earlier meeting",
            "<b>The university program's network</b> → bookings through referrals",
            "<b>Korean professionals working abroad</b> → chosen for experience Korean students could learn from"
          ]
        },
        {
          p: "I didn't lock the contact channel either. Rather than insisting on the Google organization's official platform, I decided that <b>actually being able to talk with a speaker mattered more for getting the talk to happen</b>."
        },
        {k:"03 · Action", h:"I turned outreach into a repeatable process."},
        {
          ul: [
            "<b>Cold emails</b>: separate Korean and English invitations for Korean and international speakers. Each one covered why I had chosen them (after checking their interests on LinkedIn), the topic, length, format, audience, fee, equipment and post-talk feedback, so they could decide without having to ask anything first.",
            "<b>Adapting the channel</b>: with an India-born expert based in the US, messages on Google Chat were slow to be read. I asked which channel suited them, heard WhatsApp, confirmed the switch with our GDG on Campus : SKKU lead, and scheduling and preparation sped up.",
            "<b>Using existing connections</b>: I wrote to a computer-vision and robotics expert whose guest lecture I had attended in an AI convergence class, saying the talk had stayed with me and I wanted other students to hear it. Through the program director's network I was also introduced to an NVIDIA expert and booked that talk.",
            "<b>Documenting the process</b>: so the next person wouldn't repeat the trial and error, I wrote up the flow of <b>first contact → details → contact channel</b>, with Korean and English message templates and a talk-information sheet that we reused for later bookings."
          ]
        },
        {k:"04 · Speakers booked", h:"Experts from very different fields came to speak.", fold:"The speakers booked (Computer Vision · Robotics, NVIDIA-related, a former teen TED speaker) and how each was reached"},
        {
          ul: [
            "A computer-vision and robotics expert (met at a guest lecture in class)",
            "An NVIDIA expert (referred by the program director)",
            "A former teenage TED speaker who now advises Google",
            "Other IT professionals in Korea and abroad"
          ]
        },
        {
          p: "At the former TED speaker's seminar, what stood out was that the talk covered not only technology but the speaker's own path - careers and taking on challenges - for the students in the room. A Google Korea engineer who couldn't give a talk under company policy kept the conversation going with me and ended up offering a coffee chat."
        },
        {k:"05 · Running talks and paying speakers", toc:"05 Running talks", h:"I also handled fee paperwork and arranged thank-you gifts.", fold:"Speaker fees, the paperwork the program required, and gifts for speakers who declined a fee"},
        {
          p: "Seminars ran online and offline with about 20–30 attendees each. The speaker fee was KRW 300,000 per talk, and I walked speakers through the paperwork the program required, collected it and passed it on. Some speakers said sharing knowledge was reason enough and declined the fee; for them I worked out with the program office to offer a school gift - a mascot plush or a book - and handled the follow-up and shipping details."
        },
        {k:"06 · Results", h:"I supported a year of monthly seminars."},
        {
          ul: [
            "<b>Monthly IT seminar</b>: handled most second-half speaker outreach and supported a year of regular talks.",
            "<b>About 20–30 per session</b>: online and offline seminars for SKKU students.",
            "<b>A range of experts</b>: brought in speakers from computer vision and robotics, NVIDIA, Google and more.",
            "<b>A documented process</b>: Korean and English templates left in a form the next organizer can pick up."
          ]
        },
        {k:"07 · What changed afterwards", h:"I connect in the way that is easiest for the other person to answer."},
        {
          p: "Reaching out to people I don't know now feels natural. Contacting Japanese universities directly and proposing collaboration to other GDG on Campus leads while preparing RE:ALThon came from the confidence I built here. I also got into the habit of looking first at the other person's platform and situation - <b>connecting in the way that is easiest for them to answer, not the way that is easiest for me</b>."
        },
        {k:"08 · Looking back", h:"You don't need everything in place before you start."},
        {
          p: "When I sent my first cold email, I had no idea whether a stranger would ever write back. Once I actually reached out, far more people than I expected were keen to share their experience with students. It showed me how warm the developer community is, and that <b>you don't need to have everything in place before you can start</b>. If something is needed, you can look for it, reach out and build the way there."
        }
      ]
    },
    "warak-mentoring": {
      "title": "Warak Middle School Career Mentoring",
      "org": "Warak, Dongdaemun-gu Career and Vocational Experience Support Center",
      "summary": "Led two career guidance sessions introducing SKKU’s Department of Computer Education and university life to middle school students.",
      "panel": {
        "role": "Career mentor · Prepared and led lessons on the university and major",
        "where": "A middle school in Seoul",
        "result": "Two career guidance sessions · 30 students per session"
      },
      "body": [
        {
          "lead": "Sharing my major and university life with middle school students from a current student's perspective."
        },
        {
          "p": "Selected as a career mentor by <b>Warak</b> (Dongdaemun-gu Career and Vocational Experience Support Center), I taught two sessions on university life and my major at a middle school in Seoul, with 30 students filling the classroom each time."
        },
        {
          "k": "01 · Preparation",
          "h": "I gathered up-to-date admissions and teacher-exam data before class."
        },
        {
          "p": "To share accurate, up-to-date information, I reviewed <b>SKKU's 2027 admissions guidelines and Seoul's secondary-school teacher recruitment competition ratios</b>. In class, I walked through College of Education admissions and explained why keeping up with high school grades matters."
        },
        {
          "k": "02 · Teaching",
          "h": "I drew on my own university experience to make the major concrete."
        },
        {
          "p": "After opening with an icebreaker, I walked through SKKU, what Computer Education students study and the career paths the major opens up - sharing stories from my own campus life so it felt grounded."
        },
        {
          "p": "I also shared on- and off-campus programs so the students could picture what university life actually looks like and take away concrete motivation for their studies."
        }
      ],
      "deck": {
        "title": "Lesson Slides",
        "chapters": [
          {
            "name": "Lesson introduction",
            "slides": [
              {k:"INTRO", t:"Introduction to Computer Education at SKKU", d:""},
              {k:"INTRO", t:"Lesson outline", d:""}
            ]
          },
          {
            "name": "Icebreaker",
            "slides": [
              {k:"ICEBREAKER", t:"Opening icebreaker", d:""},
              {k:"ICEBREAKER", t:"A quiz about the mentor", d:""},
              {k:"ICEBREAKER", t:"First clue", d:""},
              {k:"ICEBREAKER", t:"Second clue", d:""},
              {k:"ICEBREAKER", t:"Third clue", d:""},
              {k:"ICEBREAKER", t:"Fourth clue", d:""},
              {k:"ICEBREAKER", t:"The answer revealed", d:""},
              {k:"ICEBREAKER", t:"The story behind the answer", d:""}
            ]
          },
          {
            "name": "University and campus life",
            "slides": [
              {k:"CAMPUS", t:"SKKU introduction video", d:"A still from a video used in class."},
              {k:"CAMPUS", t:"Introducing SKKU", d:""},
              {k:"CAMPUS", t:"University history", d:""},
              {k:"CAMPUS", t:"University history and campus", d:""},
              {k:"CAMPUS", t:"History and historical figures", d:""},
              {k:"CAMPUS", t:"Seoul and Suwon campuses", d:""},
              {k:"CAMPUS", t:"Which campus is Computer Education on?", d:""},
              {k:"CAMPUS", t:"Natural Sciences Campus video", d:"A still from a video used in class."},
              {k:"CAMPUS", t:"Opportunities for students", d:""},
              {k:"CAMPUS", t:"Exchange and short-term study abroad", d:""},
              {k:"CAMPUS", t:"An exchange student experience", d:""},
              {k:"CAMPUS", t:"Scholarships and career programs", d:""},
              {k:"CAMPUS", t:"Notable SKKU alumni", d:""},
              {k:"CAMPUS", t:"ESKARA campus festival", d:""}
            ]
          },
          {
            "name": "Computer Education and careers",
            "slides": [
              {k:"MAJOR", t:"Comparing three computing majors", d:""},
              {k:"MAJOR", t:"Computing and education", d:""},
              {k:"MAJOR", t:"What Computer Education students study", d:""},
              {k:"MAJOR", t:"What distinguishes the major", d:""},
              {k:"MAJOR", t:"Career paths after graduation", d:""},
              {k:"MAJOR", t:"Early admission to Computer Education", d:""},
              {k:"MAJOR", t:"2027 regular admission to Computer Education", d:""},
              {k:"MAJOR", t:"Managing grades in high school", d:"I explained why it matters to keep up with grades after entering high school."},
              {k:"MAJOR", t:"Teacher certification after graduation", d:""},
              {k:"MAJOR", t:"Competition for secondary teaching posts in Seoul", d:""},
              {k:"MAJOR", t:"Challenges from a current student’s perspective", d:""}
            ]
          },
          {
            "name": "Student activities and wrap-up",
            "slides": [
              {k:"ACTIVITIES", t:"On-campus clubs", d:""},
              {k:"ACTIVITIES", t:"Off-campus clubs", d:""},
              {k:"ACTIVITIES", t:"Invitation to ask questions", d:""},
              {k:"ACTIVITIES", t:"Closing slide", d:""}
            ]
          }
        ]
      }
    },
    "trade-ai": {
      title: "2024 Undergraduate Trade & AI Camp",
      summary: "Planned a company-matching service that responds to supply-chain instability by combining trade and AI.",
      short: "Planned CSBBMS, a company-matching service for supply-chain instability, in a 5-person team",
      panel: {
        role: "Shaped the service from a software and data perspective · discussed the matching flow · turned ideas into the presentation",
        team: "Team 11 · 5 members",
        where: "Industry-Academic Cooperation Foundation × KITA Trade Academy",
        result: "Completed · planned CSBBMS, a company-matching service"
      },
      body: [
        {lead:"CSBBMS · An AI company-matching concept for supply-chain resilience"},
        {p:"I took part in the <b>Undergraduate Trade & AI Camp</b>, jointly run by the Industry-Academic Cooperation Foundation and the Korea International Trade Association (KITA) Trade Academy. In a team of five, I planned <b>CSBBMS</b>, a company-matching service for supply-chain instability, and developed it into a presentation."},
        {p:"Together with teammates who majored in trade, we looked at problems that arise in real trade environments and designed a service for finding and comparing trading partners that fit a company's requirements. Drawing on my interest in software and data from studying Computer Education, I took part in <b>turning a trade problem into a technology-based service</b>."},

        {k:"01 · Problem", h:"Exporters needed a way to find partners beyond a single source."},
        {p:"Based on a KITA survey, our presentation focused on the finding that <b>85.5% of exporters had experienced supply-chain problems</b>."},
        {p:"It also presented <b>33.5%</b> as the share of companies that said they were sufficiently prepared to respond to a crisis."},
        {p:"From this, the team concluded that as supply-chain instability continues, companies need <b>a way to search for and compare new partners that fit their own conditions</b> rather than depending only on existing ones."},

        {k:"02 · CSBBMS", h:"Enter company criteria to narrow down matching trade partners."},
        {p:"<b>CSBBMS</b> is a service concept that searches for trading candidates based on a company's requirements and trade-related information, and lets users narrow the range on a map and compare."},
        {flow:["Enter company info", "Set requirements", "Find similar companies", "Compare on the map", "Quote · contract"]},
        {h3:"INPUT · The company's requirements"},
        {p:"We designed it so that a company looking for a partner enters 10 conditions, including <b>preferred region, purchase quantity, preferred unit price, company track record, number of contracts, company size, preference for safety or low price, contract period, consultation method, and preferred language</b>."},
        {p:"Rather than finding companies by a single condition, it narrows down <b>partners that fit your situation</b> by weighing several conditions together."},
        {h3:"TRUST · Information that supports trading decisions"},
        {p:"Beyond finding companies that match the conditions, we conceived the service to <b>provide contract-related information and transaction history</b> so users can compare and judge a potential counterparty."},
        {p:"In particular, we discussed using the number and size of contracts, contract cancellation status, and the anonymous transaction history of similarly sized companies as elements that show trust information."},
        {h3:"FILTER · Automatically excluding risky companies"},
        {p:"Companies unsuitable for trading are automatically excluded according to internal criteria, and we conceived <b>a structure in which a misclassified company can file an objection with supporting documents</b>."},
        {h3:"MAP · Map-based search"},
        {p:"Matching companies are shown on a map, and the screen lets users narrow the region and range step by step while searching for partners."},
        {note:"The screens in the presentation are mockups to show the form of the service; the company names and figures on them are examples."},

        {k:"03 · My Role", h:"I connected perspectives across majors to shape the service."},
        {p:"Many of my teammates majored in trade. During the project I learned their <b>knowledge of the trade field and their view of the industry</b>, while, as a Computer Education major, I took part in turning it into a service from a software and data perspective."},
        {p:"In particular, I did not want the concept to stop at <b>“it would be nice to use AI.”</b>"},
        {p:"The real work was defining <b>what data goes in → which criteria compare candidates → how users inspect the results</b>."},
        {p:"Using those three questions as a spine, I turned the team's ideas into one coherent user flow."},
        {roles:{tl:"TEAM", ml:"MY CONTRIBUTION", team:["Research on supply-chain problems and the trade environment", "Service idea and feature design", "Discussion of how to match companies", "Producing the presentation"], mine:["Developing the service idea from a software and data perspective", "Discussing the matching flow using company information and requirements", "Reviewing service features and the user flow", "Turning the team's ideas into the presentation"]}},

        {k:"04 · Team Presentation", h:"We developed the project from problem to service in a 19-slide presentation."},
        {p:"We laid out the team's result in the presentation as a flow of <b>problem definition → service design → expected effects</b>."},
        {p:"Starting from the problem of supply-chain instability, we expressed the process of taking in a company's requirements and searching for and comparing matching partners as <b>mockups that let you imagine the actual service screens</b>."},
        {h3:"Key points covered in the presentation"},
        {cards:[
          {n:"01", t:"Problem", d:"Exporters' supply-chain problems and how prepared they are for a crisis"},
          {n:"02", t:"Service", d:"Entering company information and setting requirements"},
          {n:"03", t:"Matching", d:"A list of matching companies and trust information for trading"},
        ]},
        {cards:[
          {n:"04", t:"Filtering", d:"Automatic exclusion of blacklisted companies, and objections"},
          {n:"05", t:"Map", d:"Map-based partner search and narrowing the range"},
          {n:"06", t:"Expected Value", d:"A stable trade supply network and more diversified partners"}
        ]},

        {k:"05 · What I Learned", h:"I learned to understand the problem and data before the technology."},
        {p:"In the lectures held alongside the project, I learned how AI technology is applied in real industries, focusing on <b>data literacy, digital transformation (DX) in industry, and XAI and AI safety</b>."},
        {h3:"DATA LITERACY"},
        {p:"I learned the concepts of <b>Big Data and Thick Data</b> and went step by step through how data is collected, interpreted, and used."},
        {p:"In particular, I learned that what matters more than the amount of data is <b>what question you bring to the data and how you select the information needed to solve the problem</b>."},
        {p:"This view connected with the process of deciding which company information to use, and how to link it to the user's requirements, in the company-matching service."},
        {h3:"INDUSTRY DX"},
        {p:"I looked at DX cases from various industries, including manufacturing, logistics, finance, and platforms."},
        {ul:[
          "<b>Manufacturing</b>: LS Group's smart factory - AI-based process prediction and energy and cost optimization",
          "<b>Logistics</b>: robot automation and smart logistics processes across loading, storage, picking, packing and delivery",
          "<b>Finance and platforms</b>: blockchain-based letter of credit (L/C) procedures and KITA's AI semantic search service"
        ]},
        {p:"From these I saw that AI is not used as a standalone technology, but <b>can create new value when combined with how each industry works</b>."},
        {h3:"XAI & AI SAFETY"},
        {p:"I studied how <b>LRP (Layer-wise Relevance Propagation)</b> visualizes the basis of an AI's decisions, and <b>a research case on modifying neurons in a GAN generative model</b>."},
        {p:"I also looked at AI safety principles such as <b>fairness, transparency, and reliability</b>, which are needed to apply AI in real industries."},
        {p:"I came to see that beyond the accuracy of results, we must also consider <b>whether we can explain why a result came out as it did and use it in a trustworthy way</b>."},

        {k:"06 · Looking back", h:"Domain knowledge and a technical lens made the use case concrete."},
        {p:"What struck me most at this camp was that <b>learning a technology and understanding the problem it is applied to are not separate things</b>."},
        {p:"I learned perspectives on the industry and its problems from my teammates who majored in trade, and from my background in software and data I looked at those problems in the form of a service."},
        {p:"Through this I experienced that solving a problem takes <b>connecting domain knowledge with a technical perspective, and making concrete what information real users need</b>."},
        {p:"After this camp, I started asking what information practitioners actually need before thinking about technical specs."},

        {k:"07 · After the Camp", h:"I kept up my interest in where trade and technology meet."},
        {p:"Even after the camp ended, I wanted a deeper grasp of trade workflows and terminology."},
        {p:"Continuing my studies in trade, I earned the <b>Trade English Level 1</b> certificate, and I keep expanding my interest in how technology can solve the problems of a specific industry."},
        {facts:["Trade English Level 1 · Korea Chamber of Commerce and Industry · Jun 2026"]}
      ],
      // Team presentation: all 19 slides of the reworked deck (UI shows the improved mockups; company names and figures on screen are examples)
      deck: {
        title: "Team presentation",
        chapters: [
          {name: "Intro", slides: [
            {k:"COVER", t:"A customized, situation-based company-matching service", d:"Customized Situation-Based Business Matching Service. The presentation of Team 11, 2024 Undergraduate Trade & AI Camp. The service screens that follow are improved UI mockups."},
            {k:"CONTENTS", t:"Contents", d:"Four parts: the problem, the solution, expected effects, and a wrap-up."}
          ]},
          {name: "Problem", slides: [
            {k:"PROBLEM 01", t:"85.5% of exporters had supply-chain problems", d:"Cites a KITA survey of 1,094 companies (reported by Newsis, May 2022). As the trade environment shifts from globalization to regionalization, Korean firms were not coping, so supply chains needed diversifying."},
            {k:"PROBLEM 02", t:"A sudden shift in the trade structure", d:"Geopolitical risk (friend-shoring, the US-China trade war) and environmental regulation (CBAM, ETS, the IRA, etc.) are reshaping trade. Only 33.5% of companies said they were somewhat prepared for a supply-chain crisis."},
            {k:"EVIDENCE 01", t:"War damage to domestic R&D companies", d:"In a survey of 333 companies by KOITA (Mar 2022), raw-material prices and supply issues (27.2%) and trade restrictions and production disruption (26.0%) were the leading damage types."},
            {k:"EVIDENCE 02", t:"Export impact of a carbon border tax", d:"A Bank of Korea estimate puts exports down 0.5% if the EU imposed the tax and 0.6% if the US did, about -1.1% in total goods annually."}
          ]},
          {name: "Service design", slides: [
            {k:"SOLUTION", t:"From sign-up to consultation in one flow", d:"Section divider for the solution."},
            {k:"FLOW", t:"Service flow", d:"Six steps: company registration, conditions, recommended companies, map search, company detail, and transaction references. Blacklisted companies are excluded automatically at every step."},
            {k:"STEP 01", t:"Company registration", d:"Enter basic info, size, and transaction details section by section. The old screen of blank fields became sections, chips, and a progress bar."},
            {k:"STEP 02", t:"Matching conditions", d:"Enter item, region, unit price, and contract period, and the result updates right away. Reworked with chips, a range slider, and selection controls."},
            {k:"STEP 03", t:"Recommended companies", d:"Shows fit score together with the reasons. The old list with explanatory text became a view built around fit and evidence checks."},
            {k:"STEP 04", t:"Map search", d:"Picking a company in the list opens it on the map, and picking a pin opens its card in the list: a two-way link."},
            {k:"STEP 05", t:"Company detail", d:"Check contract and trust indicators and request a quote right away, using indicator cards and a request panel."},
            {k:"TRUST", t:"Blacklist", d:"Companies are excluded automatically under internal rules, with the criteria and objection procedure made public. A misclassified company can object with supporting documents."},
            {k:"STEP 06", t:"Transaction references", d:"See anonymous transactions of similarly sized companies, built around indicators, trends, and anonymous cases."}
          ]},
          {name: "Expected effects", slides: [
            {k:"EFFECT 01", t:"A stable trade supply network", d:"Customization to a company's requirements (industry, value, size, etc.) plus AI processing that derives stable values from similar companies' precedents is expected to counter supply-chain crises."},
            {k:"EFFECT 02", t:"Keeping a competitive edge, cutting costs", d:"A stable supply chain helps secure market competitiveness and reduces the risk of inefficient production stoppages, avoiding unnecessary costs."},
            {k:"EFFECT 03", t:"Helping companies set trade strategy", d:"Saves time and cost while giving insight to understand situations that were hard to grasp before and to choose the best option."},
            {k:"THANK YOU", t:"Thank you", d:"The end of Team 11's presentation at the 2024 Undergraduate Trade & AI Camp."}
          ]}
        ]
      }
    },
    "future-tech": {
      title: "Future Technologies of the Fourth Industrial Revolution",
      summary: "Before starting university, completed 14 online lectures (14 hours) over two days by Microsoft, AWS, Google and NVIDIA experts on AI, cloud and digital twins.",
      panel: {
        role: "Lecture attendee",
        scale: "14 lectures · 14 hours (2 full days, 10:00–18:00)",
        period: "13–14 Feb 2024 · online",
        where: "SKKU AI Institute lecture series",
        result: "Completion certificate issued (23 Feb 2024)",
        key: "14 hrs"
      },
      body: [
        {lead:"Looking past what technology can do to how it connects with reality."},
        {p:"Through talks by experts from Microsoft, AWS, Google and NVIDIA, I looked at fast-moving technologies - generative AI, cloud, image-generation models, digital twins and the metaverse - and at how they are used in real industry."},
        {h3:"Certificate"},
        {cert:{img:"future_tech_cert", alt:"Completion certificate, Future Technologies of the Fourth Industrial Revolution", cap:"Run jointly by the Meta-Consortium A·I·B under the Ministry of Education's convergence-university program · issued 23 Feb 2024 (select to enlarge)"}},

        {k:"01 · Why I joined", h:"I explored the field I was about to study before starting university."},
        {p:"Just before entering university, I wanted a first look at the computing and AI fields I was about to study."},
        {p:"While browsing the university website myself, I found a lecture series hosted by the AI Institute. I was curious what I would be learning, so I signed up on my own."},
        {p:"Over two days and 14 hours I heard experts from Microsoft, AWS, Google and NVIDIA, and got a broad look at what was moving fast at the time: generative AI, cloud, Azure AI Studio, image-generation models and digital twins."},
        {p:"Rather than going deep on any one technology, I listened with a question: <b>\u201cHow far will technology go, and what role could I play in it?\u201d</b>"},

        {k:"02 · Ecosystems", toc:"02 No tech grows alone", h:"Technology needs an ecosystem."},
        {p:"The first thing that struck me was the story of the <b>driver's license</b>."},
        {p:"A car alone does not create a car society. Alongside the technology to build cars you need roads and traffic infrastructure, licensing rules and laws, and a society ready to accept it all."},
        {p:"Generative AI and the metaverse were the same."},
        {p:"A new model or platform appearing is not enough to change an industry. Real change needs people to use it, services built on it, infrastructure to handle the data, and a new culture around it."},
        {p:"Hearing that example shifted the question I ask when I look at new technology."},
        {q:"From “How good is this technology?”<br>to “What ecosystem does it need to create real value?”"},

        {k:"03 · Roles in AI", toc:"03 Building vs. using AI", h:"I started thinking about the role I wanted to play in the AI era."},
        {p:"The question that stayed with me longest was a simple one."},
        {q:"Between building AI and using AI, which kind of person will I become?"},
        {p:"The lectures covered how AI models are made, along with the path of using them:"},
        {flow:["Train", "Fine-tune", "Prompt Engineering", "Add your data"]},
        {p:"I also saw many examples of AI assisting existing work through Microsoft Copilot: summarizing documents, organizing PDFs and analyzing data."},
        {p:"It made me think the key skill in the AI era may not be building models alone, but being able to"},
        {flow:["Define the problem", "Choose the right technology", "Describe the result precisely", "Judge and improve it"]},
        {p:"As AI advances, people's role does not disappear. <b>The role of the person who defines what to solve and uses AI well may become even more important.</b>"},

        {k:"04 · Generative AI", toc:"04 Generative AI", h:"Generative AI was moving from making content to reading intent."},
        {p:"We traced generative AI from GANs through Diffusion Models, Transformers and CLIP, and looked at image-generation services such as DALL\u00b7E, Midjourney and Stable Diffusion."},
        {p:"Early generative models focused on producing natural-looking images. Later ones moved toward <b>linking the meaning of text and images and reflecting the user's intent more precisely</b>."},
        {p:"Watching the speakers use DALL\u00b7E and Midjourney, I noticed the same thing."},
        {p:"Simply giving AI a command was not enough. You had to define the result you wanted, express it in a form the AI could understand, then judge and revise what came back."},
        {p:"Tracing how generative AI evolved left me with one clear takeaway."},
        {q:"What matters is less what AI can make<br>than what people ask AI to make."},
        {p:"It sparked an interest in <b>using technology for a purpose and judging its results</b>, rather than simply consuming it."},

        {k:"05 · Digital twins", toc:"05 Reality, virtually", h:"Digital twins and synthetic data showed how virtual space informs reality."},
        {p:"What stood out most among the talks was NVIDIA's <b>digital twins and Omniverse</b>."},
        {p:"The idea is to rebuild a factory or a city in virtual space and run experiments that are hard to repeat in reality."},
        {p:"When developing a self-driving system, for example, instead of exposing it to every situation on real roads, you can create varied weather and road conditions in a virtual environment and train it there."},
        {p:"A factory's production can likewise be simulated under many conditions first, and the most efficient approach then applied in reality."},
        {p:"I also found it interesting that <b>synthetic data</b> is used to train AI."},
        {p:"I used to think of AI mainly as technology that learns from data and produces results. This lecture gave me a wider view: AI as <b>technology that recreates reality in virtual space, generates new data there, and helps real-world decisions in return</b>."},

        {k:"06 · What stayed", toc:"06 A different view", h:"What stayed with me was how I question new technology."},
        {p:"At the time, it was exciting just to see new technologies like DALL\u00b7E, Copilot, Midjourney and Omniverse appear."},
        {p:"Looking back with some distance, what stayed with me was not the name of any one technology."},
        {p:"What mattered more was building the habit of asking <b>where a technology fits and what role people play around it</b>."},
        {p:"When I meet a new technology, I no longer stop at <b>\u201cWhat can it do?\u201d</b> I also ask:"},
        {checks:["\u201cWhat problem could this be connected to?\u201d", "\u201cWhat role should people play in this?\u201d"]},

        {k:"07 · Looking ahead", toc:"07 My direction", h:"Exploring early confirmed my choice of major and direction."},
        {p:"The fast-changing technology ecosystem felt daunting at times. New models kept appearing, and I wondered whether anyone could keep up with that pace."},
        {p:"At the same time, seeing new technology put to real use, I found <b>the appeal and the joy of growth in exploring change itself</b>."},
        {p:"Above all, this was an experience from before university: finding a field I was curious about on my own, and meeting the technology and perspectives of working professionals first-hand."},
        {p:"It also gave me confidence that choosing computer education as my major fits my interests."},
        {p:"Back then, simply watching AI advance was exciting. Now I am one step further, interested in <b>which real problems of people and industry the technology can solve</b>."},
        {p:"For me, this lecture series was more than an early preview of new tools."},
        {q:"It was where I began looking past keeping up with technology - toward connecting it with people and real problems."},
        {facts:["Technology", "People", "Ideas"]},
        {p:"From that starting point, I have kept practicing how to understand technology and put it to work where it is needed."}
      ]
    },
    worldvision: {
      title: "World Vision",
      summary: "Translated 120 sponsorship letters between Korean sponsors and overseas children for World Vision (40 hours total).",
      short: "Translated 120 sponsorship letters between Korean and English for World Vision (40 hours)",
      panel: {
        role: "Translating letters between sponsored children overseas and sponsors in Korea, both directions",
        result: "120 letters · 40 hours (10 letters a week)",
        key: "120 letters"
      },
      body: [
        {h:"What I did"},
        {
          ul: [
            "Translated 10 letters a week on deadline, completing 120 letters in total (paused during exam periods).",
            "Built a steady routine around the provided template, improving both speed and accuracy.",
            "Focused on carrying over each child's tone and daily context - not just literal words - so exchanges with sponsors felt genuine."
          ]
        },
        {h:"Looking back"},
        {
          p: "I started before university. I was looking for volunteering that used the English I was confident in, and this one ran online - which meant I could keep it up alongside my studies."
        },
        {
          p: "I carried it through into my first year - six months, 120 letters and 40 hours in total. Turning around ten letters a week felt demanding at first, but building a routine around the template helped me work faster without losing accuracy."
        },
        {
          p: "Most of all, these were letters children were writing to their sponsors. Reading their unguarded accounts of their lives made the work feel worth doing, and kept me coming back each week gladly."
        }
      ]
    }
  },

  /* Text for the full volunteer-record window */
  volunteerLog: {
    open: "See every entry",
    title: "Full volunteer record",
    summary: "{dur} in {n} sessions",
    period: "{from} - {to}",
    source: "From official 1365 Volunteer Portal certificates (issued {issued})",
    more: "Show {n} more",
    less: "Show less",
    groupSummary: "{n} sessions · {dur}",
    duration: "{h}h {m}m",
    durationHours: "{h}h",
    columns: ["Date", "Activity", "Field", "Time"],
    close: "Close",
    orgs: {
      ktng: "KT&G Sangsang Withus Winter Overseas Volunteer Corps",
      freemed: "FreeMed",
      redcross: "Korean Red Cross",
      dreamon: "Dream On School",
      suwonGwonseon: "Suwon Gwonseon Community Child Center"
    },
    titles: {
      homeVisit: "Home health-care visit, jjokbang district",
      deployment: "Overseas deployment (Indonesia)",
      performance: "Group performance rehearsal",
      supplies: "Supplies preparation meeting",
      camp: "Preparation camp",
      closing: "Closing ceremony",
      accounting: "Accounting and supplies team",
      launch: "Launch ceremony",
      teachingRehearsal: "Teaching rehearsal",
      prepMeeting: "Preparation meeting",
      bloodDonation: "Blood donation",
      classAssist: "Class assistance, adolescents with developmental disabilities",
      afterSchoolTutoring: "After-school tutoring - Q3 (2)"
    },
    fields: {other: "Other", health: "Health", education: "Education"}
  }
};
