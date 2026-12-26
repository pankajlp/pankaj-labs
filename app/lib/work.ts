// Everything shown on /work, grouped. Each item says what it is and its main
// result in one or two sentences; links go to the code, paper or live demo.

export type WorkLink = { label: string; href: string };

export type WorkItem = {
  title: string;
  status: string;
  summary: string;
  links: WorkLink[];
};

export type WorkGroup = {
  id: string;
  title: string;
  intro: string;
  items: WorkItem[];
};

const gh = (repo: string) => `https://github.com/${repo}`;

export const workGroups: WorkGroup[] = [
  {
    id: "replications",
    title: "Rechecking published studies",
    intro:
      "I rerun published studies from the authors' own data and code, and contact the authors before anything goes public. Some hold up. Some don't.",
    items: [
      {
        title: "Beck & Jackson (2022), Psychological Science",
        status: "Correction",
        summary:
          "Personalised prediction of loneliness and procrastination. Three data-processing errors meant the models were predicting the previous survey, not the next. Once corrected, no method beats persistence or chance.",
        links: [{ label: "Code and write-up", href: gh("pankajlp/beck-replication") }],
      },
      {
        title: "Fisher & Soyster (2019), smoking prediction",
        status: "Correction",
        summary:
          "Below-chance AUCs were flipped before averaging, which lifted the mean from .69 to .75. Prediction is still above chance after the fix. Shared with the authors first.",
        links: [{ label: "Code and write-up", href: gh("pankajlp/fisher-replication") }],
      },
      {
        title: "Adler et al. (2022), PLOS ONE",
        status: "Reproduced",
        summary:
          "Does pooling mobile-sensing studies (CrossCheck, StudentLife) improve mental-health symptom prediction? The headline test reproduces to the digit, but tested across people it helps in 1 of 4 cells, and no setting beats a simple median baseline.",
        links: [{ label: "Code and findings", href: gh("pankajlp/adler-replication") }],
      },
      {
        title: "Stachl et al. (2020), PNAS",
        status: "Holds up",
        summary:
          "Smartphone behaviour predicts personality. No data-processing bug, the headline numbers reproduce, and the main results survive a stricter test the paper didn't run: train on two studies, predict the third.",
        links: [{ label: "Code and findings", href: gh("pankajlp/stachl-replication") }],
      },
      {
        title: "Hoppe et al. (2018), eye movements and personality",
        status: "Reproduced",
        summary:
          "The pipeline reproduces within .03. Under a person-level permutation test only extraversion clears chance, and no trait survives correction across the traits claimed. Two feature bugs found along the way.",
        links: [{ label: "Code and findings", href: gh("pankajlp/hoppe-replication") }],
      },
      {
        title: "How common is the AUC flip?",
        status: "Methods scan",
        summary:
          "A follow-up to the Fisher recheck: 3 of 8 person-specific studies with public code use the same flipping default, and two labs have since fixed it themselves.",
        links: [{ label: "Scan and results", href: gh("pankajlp/roc-direction-scan") }],
      },
      {
        title: "Anthrobots, Gumuskaya et al. (2025), Advanced Science",
        status: "Shared with authors",
        summary:
          "The lab's pipeline reproduces. The stated gene cutoff doesn't match, FOXA2 goes the other way, and most changes are shared with standard airway culture.",
        links: [{ label: "Code and findings", href: gh("pankajlp/anthrobot-reanalysis") }],
      },
      {
        title: "Xenobots, Pai et al. (2025), Communications Biology",
        status: "Shared with authors",
        summary:
          "Differential expression reproduces in scale. The variability result comes mostly from the method, and the \"unique\" genes are expressed in ordinary organoids.",
        links: [{ label: "Code and findings", href: gh("pankajlp/xenobot-reanalysis") }],
      },
      {
        title: "Frog embryo groups, Kuchling et al. (2024), Nature Communications",
        status: "Shared with authors",
        summary:
          "The RNA-seq pipeline reproduces, but \"distinct transcriptional signatures\" doesn't follow from two non-overlapping gene lists.",
        links: [{ label: "Code and findings", href: gh("pankajlp/embryo-groups-reanalysis") }],
      },
      {
        title: "SRSF1 and aging, Plesa et al. (2026), Nature Aging",
        status: "Shared with authors",
        summary:
          "The 14% longer lifespan in old mice reproduces and is robust, and SRSF1 stands out in the screen. But among people over 30, the model that estimates a cell's age does worse than guessing the group's average, and two other reported genes don't reproduce.",
        links: [
          { label: "Read the recheck", href: "/research/srsf1-2026" },
          { label: "Code and findings", href: gh("pankajlp/srsf1-reanalysis") },
        ],
      },
      {
        title: "Young ovary factors and the aging male brain (2026 preprint)",
        status: "Shared with authors",
        summary:
          "The preprint's gene statistics count cell nuclei, not mice. Counting mice, the young female plasma effect holds (294 genes) and the ovary transplant effect doesn't appear.",
        links: [
          { label: "Read the recheck", href: "/research/young-ovary-2026" },
          { label: "Code and findings", href: gh("pankajlp/ovary-cognition-reanalysis") },
        ],
      },
      {
        title: "Replication Desk",
        status: "Live",
        summary:
          "Give it a study's DOI or paste a passage, and it redoes the sums and marks what doesn't add up. Seven checks, including p-values, intervals, percentages, impossible means and flipped AUCs. The numbers come from code in your browser; the AI only picks and explains the check.",
        links: [
          { label: "Open", href: "https://replication-desk.pages.dev" },
          { label: "Code", href: gh("pankajlp/replication-desk") },
        ],
      },
    ],
  },
  {
    id: "ml-research",
    title: "Machine learning and biology research",
    intro: "Pre-registered experiments and honest benchmarks, with every run log published.",
    items: [
      {
        title: "Protein language model gains vs seed noise",
        status: "Paper",
        summary:
          "25 of 40 papers report one training run per arm. Measured directly on FLIP and TAPE: when the effect is under about twice the per-seed spread, 6 to 45% of single runs report the wrong sign.",
        links: [{ label: "Code and paper", href: gh("pankajlp/plm-gain-audit") }],
      },
      {
        title: "BindFormer: protein–ligand binding affinity",
        status: "Paper",
        summary:
          "A hierarchical residue-and-atom attention model on PDBbind and CASF-2016. Found and fixed a hydrogen-handling bug that inflated test scores, and reports the honest numbers.",
        links: [{ label: "Code and paper", href: gh("pankajlp/bindformer-hierarchical-residue-atom-co-attention") }],
      },
      {
        title: "Breast mass classification, done properly",
        status: "Benchmark",
        summary:
          "Nested cross-validation on the 569-case Wisconsin diagnostic dataset: logistic regression and an SVM reach 98.1% accuracy and AUC above .995. It also shows why an earlier 98.8% figure can't be trusted until its pipeline is recovered: resampling and feature selection may have leaked across folds.",
        links: [{ label: "Code and paper", href: gh("pankajlp/wdbc-benchmark") }],
      },
      {
        title: "Answer-checker bias in LLM leaderboards",
        status: "Paper",
        summary:
          "Re-grading 7,680 MathArena answers from 64 models: checker errors depend on which model wrote the answer, enough to move the #2 model to #11.",
        links: [
          { label: "Paper", href: gh("pankajlp/answer-checker-bias/blob/main/paper/main.pdf") },
          { label: "Code", href: gh("pankajlp/answer-checker-bias") },
        ],
      },
      {
        title: "LedgerBench",
        status: "Experiment",
        summary:
          "Does an executable requirement memory help an AI coding agent when requirements change, or does it calcify? 5 memory strategies, 24 tasks, 60 pre-registered runs.",
        links: [
          { label: "Code", href: gh("NordNeuron/ledgerbench") },
          { label: "Essay", href: "/insights/when-agents-cant-forget" },
        ],
      },
    ],
  },
  {
    id: "local-ai",
    title: "Local AI builds",
    intro: "Assistants and agents that run on my own Mac with open models: no cloud, no API keys.",
    items: [
      {
        title: "Hey Buddy",
        status: "Open source",
        summary:
          "A voice assistant for macOS. Say \"Hey Buddy\" to play music, arrange apps, change settings, work in Chrome or draft Gmail replies. Ollama and Whisper, all on device.",
        links: [{ label: "Code", href: gh("pankajlp/hey-buddy") }],
      },
      {
        title: "Freefall",
        status: "Runs locally",
        summary:
          "Tell your Mac what to do and it clicks and types for you while you keep talking. Correct it mid-task, pause it or stop it by voice; it asks before risky steps like sending or deleting. An open vision model and Whisper, all on device.",
        links: [],
      },
      {
        title: "Qwen Chat",
        status: "Live demo",
        summary:
          "A Claude-style chat app for local models. Its \"thinking rescue\" raised a 16k-token budget from 55% to 73% on AIME.",
        links: [
          { label: "Try it", href: "https://qwenfree.tail341e11.ts.net" },
          { label: "Code", href: gh("pankajlp/qwen-chat") },
        ],
      },
      {
        title: "Voice Twin",
        status: "Open source",
        summary:
          "Clone your own voice from a minute of audio and talk to an agent that answers in it, in English or Hindi. Whisper, a local LLM and Chatterbox.",
        links: [{ label: "Code", href: gh("pankajlp/voice-twin") }],
      },
      {
        title: "TextToSQL",
        status: "Open source",
        summary:
          "Ask a question in plain English; an LLM writes the SQL, and the app runs it read-only against SQLite and shows both the query and the answer.",
        links: [{ label: "Code", href: gh("pankajlp/texttosql-app") }],
      },
      {
        title: "AI Procurement Intelligence",
        status: "Open source",
        summary:
          "Ask questions about RFQs, prices and shipments in plain English: a local LLM writes schema-aware SQL and DuckDB answers it.",
        links: [{ label: "Code", href: gh("NordNeuron/ai-procurement-intelligence") }],
      },
      {
        title: "Probe: AI web security agent",
        status: "Open source",
        summary:
          "Tests your own web apps, and the AI assistants inside them, for common security flaws, within a scope you approve. Every finding comes with evidence, a fix and a retest.",
        links: [{ label: "Code", href: gh("pankajlp/ai-web-security-agent") }],
      },
    ],
  },
  {
    id: "products",
    title: "Products and live demos",
    intro: "Things built for real users. Demos marked \"on my machine\" are hosted on my own computer and may be offline.",
    items: [
      {
        title: "Yojana Sahayak",
        status: "Live, on my machine",
        summary:
          "Helps people in Jharkhand find and claim government welfare schemes: eligibility checks, documents, whom to meet and complaint letters. Hindi-first web app and WhatsApp bot.",
        links: [
          { label: "Open", href: "https://pankajs-mac-studio.tail341e11.ts.net/" },
          { label: "Code", href: gh("pankajlp/yojana-sahayak") },
        ],
      },
      {
        title: "LawDesk",
        status: "Demo, on my machine",
        summary:
          "Case register, daily High Court cause-list alerts, deadlines and a searchable judgment library for law firms. Built first for a public-sector legal department; the demo uses a fictional firm.",
        links: [{ label: "Demo (login on request)", href: "https://lawdesk.tail341e11.ts.net" }],
      },
      {
        title: "YouLearnData",
        status: "Live",
        summary: "Learn Excel and SQL in the browser, one short lesson at a time: 94 Excel exercises and a free 35-lesson SQL course with 278 more. It tells you straight away if you got it right.",
        links: [{ label: "Open", href: "https://youlearndata.com" }],
      },
      {
        title: "Stridr",
        status: "Mobile app",
        summary:
          "A Strava-style run, ride and hike tracker for iOS and Android: on-device GPS, background tracking, offline-first sync, segments with leaderboards, challenges, clubs and a social feed. Expo and React Native.",
        links: [{ label: "Code", href: gh("pankajlp/stridr-app") }],
      },
      {
        title: "Job Radar",
        status: "Demo, on my machine",
        summary:
          "Pulls listings from job boards and company career pages, ranks each new job against your resume and alerts you to strong matches. It drafts cover notes that are checked against what the resume actually says, and tracks applications through to offer.",
        links: [{ label: "Open", href: "https://jobradar.tail341e11.ts.net" }],
      },
      {
        title: "Commonplace",
        status: "Live",
        summary:
          "A local-first notes app: Markdown, instant local search, and an encrypted vault with sign-in and encrypted sync.",
        links: [
          { label: "Open", href: "https://notes.nordneuron.com" },
          { label: "Code", href: gh("pankajlp/commonplace") },
        ],
      },
      {
        title: "Job Application Tailor and Work-Visa Fit Report",
        status: "Live",
        summary:
          "Paste a resume and a job description for an ATS match score, a tailored resume and a cover letter; or get a work-visa fit report across 27 countries.",
        links: [
          { label: "Job Tailor", href: "/labs/job-tailor" },
          { label: "Visa report", href: "/labs/visa-report" },
          { label: "Code", href: gh("NordNeuron/job-cockpit") },
        ],
      },
      {
        title: "DCOE: chrono-optimization engine",
        status: "Concept",
        summary:
          "A closed-loop framework for keeping daily energy aligned with the body clock: a five-layer engine, a simulated day and a visual explainer.",
        links: [
          { label: "Open", href: "https://pankajlp.github.io/dcoe-chrono-optimization-engine/" },
          { label: "Code", href: gh("pankajlp/dcoe-chrono-optimization-engine") },
        ],
      },
      {
        title: "NexConvert",
        status: "Utility",
        summary: "Converts Clash proxy settings (.yaml) into Sing-box format (.json), with a web dashboard.",
        links: [
          { label: "Open", href: "https://convert.nordneuron.com" },
          { label: "Code", href: gh("NordNeuron/nexconvert-tool") },
        ],
      },
      {
        title: "Folder Flow",
        status: "Utility",
        summary: "Organise local folders in the browser, with a tree preview of the new layout before anything moves.",
        links: [
          { label: "Open", href: "https://flow.nordneuron.com" },
          { label: "Code", href: gh("NordNeuron/folder-organizer") },
        ],
      },
      {
        title: "PharmaCare Intelligence",
        status: "Demo",
        summary:
          "Patient access, claims, assistance programmes and drug-safety intelligence, built on synthetic data with audit trails, MFA and e-signatures.",
        links: [],
      },
    ],
  },
  {
    id: "learning",
    title: "Courses and learning tools",
    intro: "Free, interactive ways to learn technical things, made for people who would otherwise give up.",
    items: [
      {
        title: "AI Engineer Field Guide",
        status: "Live",
        summary: "44 plain-language lessons on LLMs, RAG, LangGraph, agents, MCP, fine-tuning, evals and production, with 23 Python exercises you run in the page.",
        links: [
          { label: "Open", href: "https://pankajlp.github.io/ai-engineer-field-guide/" },
          { label: "Code", href: gh("pankajlp/ai-engineer-field-guide") },
        ],
      },
      {
        title: "Chai to Scale",
        status: "Live",
        summary: "Learn system design with no coding, by growing a chai stall into a national chain.",
        links: [
          { label: "Open", href: "https://pankajlp.github.io/chai-to-scale/" },
          { label: "Code", href: gh("pankajlp/chai-to-scale") },
        ],
      },
      {
        title: "Byte's SQL Quest",
        status: "Live",
        summary: "A playful, animated SQL course for kids and beginners.",
        links: [
          { label: "Open", href: "https://pankajlp.github.io/sql-for-dummies/" },
          { label: "Code", href: gh("pankajlp/sql-for-dummies") },
        ],
      },
      {
        title: "Algo Arsenal",
        status: "Live",
        summary: "Data structures and algorithms as a game: 20 patterns with animated visualisers and 33 guided problems.",
        links: [
          { label: "Open", href: "https://pankajlp.github.io/algo-arsenal/" },
          { label: "Code", href: gh("pankajlp/algo-arsenal") },
        ],
      },
      {
        title: "Saral",
        status: "Experimental",
        summary:
          "A programming language in Hinglish, with Hindi keywords in Roman script, for new coders in India for whom English is the first hurdle. It has a built-in for writing numbers in lakhs and crores.",
        links: [{ label: "Code", href: gh("pankajlp/saral_programming") }],
      },
    ],
  },
];
