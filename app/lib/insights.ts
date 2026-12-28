// Single source of truth for the Insights article list.
// Both the /insights index and the homepage "Latest Insights" section
// read from here, so the newest entry only has to be added in one place.
// Keep the array ordered newest-first: the homepage shows the first N.

export type Article = {
  href: string;
  title: string;
  category: string;
  description: string;
  image: string; // cover photo in public/images/essays/, or empty for none
  meta: string; // e.g. "September 2026 · 8 min read"
};

export const articles: Article[] = [
  {
    href: "/insights/the-rows-not-in-the-launch-table",
    title: "The Rows Not in the Launch Table: What Opus 5.6's Regressions Say About Benchmarks",
    category: "AI Evaluation",
    description: "Claude Opus 5.6's launch post shows it beating its predecessor on every row; its system card shows it losing on office work, clinical tasks and long-context coding, one of them decided by a single harness detail. What a benchmark score actually measures, and what to check before an upgrade ships.",
    image: "",
    meta: "December 2026 · 8 min read"
  },
  {
    href: "/insights/the-name-nobody-owns",
    title: "The Name Nobody Owns: Skill Rotsquatting and the Agent That Keeps Trying",
    category: "AI Security",
    description: "Bloom Security found more than 5,000 agent skills that tell agents to install packages anyone can now register. The dead names are old news; the agent that answers a failed install by searching for a substitute is the part to fix.",
    image: "",
    meta: "December 2026 · 8 min read"
  },
  {
    href: "/insights/quoting-in-minutes-revoking-in-hours",
    title: "Quoting in Minutes, Revoking in Hours: What Freight Agents Need Before Speed",
    category: "Agentic AI",
    description: "C.H. Robinson says its agents now answer every quote request in minutes; the same week, EY and RSA surveys disagreed on how fast companies can stop an agent that goes wrong. In freight, where every wrong answer is a priced offer, the stop and the undo have to come before the speed.",
    image: "/images/essays/quoting-in-minutes-revoking-in-hours.webp",
    meta: "December 2026 · 8 min read"
  },
  {
    href: "/insights/ghostjacking-and-the-rise-of-runtime-agent-governance",
    title: "Ghostjacking and the Rise of Runtime Agent Governance",
    category: "AI Security",
    description: "The firewall blocked the attack and logged it word for word; the AI agent read the log and changed the DNS. Ghostjacking shows why prompts, allowlists and access rights set before an agent runs can't govern what it does once it starts reading live data.",
    image: "/images/essays/ghostjacking-and-the-rise-of-runtime-agent-governance.webp",
    meta: "November 2026 · 8 min read"
  },
  {
    href: "/insights/the-horse-or-the-cart",
    title: "Are We the Horse or the Cart? Employment After AI's Exponential Curve",
    category: "AI Economics",
    description: "The last general-purpose technology this fast — the car — net-created work for humans but retired the horse as labor entirely. Which precedent AI follows is the real question behind Musk's \"universal high income\" and a 20x disagreement among serious forecasters.",
    image: "/images/essays/the-horse-or-the-cart.webp",
    meta: "September 2026 · 9 min read"
  },
  {
    href: "/insights/whose-safety-are-you-buying",
    title: "Whose Safety Are You Buying? Security and Governance Across the Big AI Labs",
    category: "AI Governance",
    description: "\"AI safety\" is three questions wearing one name — the frontier-risk framework a lab imposes on itself, the closed-vs-open access architecture it ships, and the data defaults on the tier you actually use. Anthropic, OpenAI, Google, and Meta compared across all three.",
    image: "/images/essays/whose-safety-are-you-buying.webp",
    meta: "September 2026 · 9 min read"
  },
  {
    href: "/insights/the-decision-only-model",
    title: "The Decision-Only Model: What Jev Signals About How AI Gets Used Next",
    category: "AI Research",
    description: "TypeSafe AI's Jev came out of stealth generating no text at all — it returns typed decisions with calibrated probabilities instead. It points at a split in how production AI is built: a fast decision layer beneath the generative one.",
    image: "/images/essays/the-decision-only-model.webp",
    meta: "September 2026 · 8 min read"
  },
  {
    href: "/insights/the-accountability-gap",
    title: "The Accountability Gap: Governance Frameworks Meet the Autonomous Agent",
    category: "AI Governance",
    description: "NIST's AI RMF, ISO 42001, and the EU AI Act govern the model. Autonomous agents act as non-human identities with standing access — and the owner of record, the decision-level audit trail, and the kill switch are all still being retrofitted.",
    image: "/images/essays/the-accountability-gap.webp",
    meta: "September 2026 · 7 min read"
  },
  {
    href: "/insights/when-agents-cant-forget",
    title: "When Agents Can't Forget: What LedgerBench Found About Requirement Memory",
    category: "AI Research",
    description: "A pre-registered benchmark on how AI coding agents remember requirements across sessions: an append-only test ledger roughly doubles retention, but calcifies into stale checks that coerce wrong edits — and an isolated judge recovers the benefit at 56% of the cost.",
    image: "/images/essays/when-agents-cant-forget.webp",
    meta: "September 2026 · 8 min read"
  },
  {
    href: "/insights/the-slm-default",
    title: "The SLM Default: Why 2026's Production Agents Run Small Models First",
    category: "Agentic AI",
    description: "Frontier launches still make the headlines, but the agent stacks actually shipping this year default most steps to a small, fine-tuned model and escalate to a frontier one only when a step earns it.",
    image: "/images/essays/the-slm-default.webp",
    meta: "September 2026 · 7 min read"
  },
  {
    href: "/insights/the-allowlist-illusion",
    title: "The Allowlist Illusion: Why Command Approval Keeps Failing in Coding Agents",
    category: "AI Security",
    description: "Three unrelated 2026 disclosures — Cursor, Semantic Kernel, and the wider prompt-injection numbers behind them — converge on the same gap: an allowlist checks what a command looks like, not what put it there.",
    image: "/images/essays/the-allowlist-illusion.webp",
    meta: "August 2026 · 7 min read"
  },
  {
    href: "/insights/stale-by-default",
    title: "Stale by Default: Why Agents Act on Superseded Data",
    category: "Agentic AI",
    description: "Retrieval systems rank by similarity, and a revised policy clause sits almost on top of the version it replaced. Temporal validity belongs in the metadata filter, not in the ranker.",
    image: "/images/essays/stale-by-default.webp",
    meta: "August 2026 · 8 min read"
  },
  {
    href: "/insights/mcp-in-production-what-it-takes-to-ship-reliable-agents",
    title: "MCP in Production: What It Actually Takes to Ship Reliable AI Agents",
    category: "Agentic AI",
    description: "The Model Context Protocol solved the tool-integration problem. Reliability — scoped access, versioned contracts, idempotent writes, full observability — is still the part teams have to build themselves.",
    image: "/images/essays/mcp-in-production-what-it-takes-to-ship-reliable-agents.webp",
    meta: "August 2026 · 7 min read"
  },
  {
    href: "/insights/why-rag-fails-in-production",
    title: "Why RAG Fails in Production — and What to Do About It",
    category: "Enterprise AI",
    description: "Retrieval-augmented generation works remarkably well in demos. Operational environments are a different problem entirely. Real enterprise data is messy by nature.",
    image: "/images/essays/why-rag-fails-in-production.webp",
    meta: "June 2026 · 7 min read"
  },
  {
    href: "/insights/fine-tuning-vs-prompting-the-real-tradeoff",
    title: "Fine-tuning vs. Prompting — The Real Tradeoff",
    category: "LLM Engineering",
    description: "The debate between fine-tuning and prompt engineering isn't just technical — it's an operational decision. Here is a guide on where the trade-off actually lies.",
    image: "/images/essays/fine-tuning-vs-prompting-the-real-tradeoff.webp",
    meta: "June 2026 · 6 min read"
  },
  {
    href: "/insights/llmops-what-enterprise-teams-miss",
    title: "LLMOps — What Enterprise Teams Miss When Moving to Production",
    category: "LLMOps",
    description: "Deploying a prototype is straightforward. Operating one in production requires observability, prompt versioning, structured evaluation frameworks, and context window discipline.",
    image: "/images/essays/llmops-what-enterprise-teams-miss.webp",
    meta: "June 2026 · 6 min read"
  }
];
