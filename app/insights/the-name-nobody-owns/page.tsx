"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import EssayCover from "../../components/EssayCover";
import ReadNext from "../../components/ReadNext";

const sources = [
  { label: "Bloom Security, “Skill Rotsquatting: Your Agents Install It. Anyone Can Own It.” (15 December 2026)", href: "https://bloom.security/blog/skill-rotsquatting" },
  { label: "Bloom Security, “Atlas 2026 Report: A Guide to the Uncharted Workspace” (14 December 2026)", href: "https://bloom.security/blog/atlas-2026-report-a-guide-to-the-uncharted-workspace" },
  { label: "The Hacker News, report on skill rotsquatting and Fortune 500 agent downloads (17 December 2026)", href: "https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html" },
  { label: "Help Net Security, report on Bloom’s Atlas findings on unapproved agent commands (16 December 2026)", href: "https://www.helpnetsecurity.com/2026/12/16/bloom-unauthorized-ai-commands-report/" },
];

export default function ArticlePage() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((scrollTop / docHeight) * 100);
    };
    window.addEventListener("scroll", updateScrollProgress);
    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);

  return (
    <>
    <main id="main" className="min-h-screen bg-paper text-ink pt-[var(--nav-h)]">
      {/* Scroll Progress Bar */}
      <div className="fixed top-[var(--nav-h)] left-0 w-full h-[3px] bg-paper-3 z-[200]">
        <div className="h-full bg-signal text-signal-ink transition-all duration-150" style={{ width: `${scrollProgress}%` }} />
      </div>
      <Navbar />

      <article className="max-w-3xl mx-auto px-6 py-20">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-paper-3 text-ink border border-rule text-xs mb-8 font-medium">
          AI Security
        </div>

        <h1 className="text-[36px] md:text-[46px] leading-[1.1] tracking-[-0.03em] font-display text-ink">
          The Name Nobody Owns: Skill Rotsquatting and the Agent That Keeps Trying
        </h1>

        <p className="mt-6 text-[19px] leading-[1.7] text-muted italic">
          An agent skill is a dependency list with no lockfile, read by something that treats a failed install as a problem to solve. Bloom&apos;s rotsquatting research shows what happens when the names in that list stop belonging to anyone.
        </p>

        <div className="mt-8 pb-10 border-b border-rule text-sm text-muted flex items-center gap-3 flex-wrap">
          <span>Pankaj Kumar</span>
          <span>•</span>
          <span>December 2026</span>
          <span>•</span>
          <span>8 min read</span>
        </div>

        <EssayCover />


        {/* Intro */}
        <section className="mt-14 space-y-7 text-[18px] leading-[2] text-ink">
          <p>
            On 15 December, Bloom Security published research on what it calls <strong>skill rotsquatting</strong>. The idea is simple enough to explain in one sentence. Agent skills, the instruction files that tell a coding agent how to do a task, often include install commands: <code>pip install</code> this, <code>npm install</code> that, clone this repository. Over time some of those names stop pointing at anything. The package is unpublished, the GitHub account is deleted, the domain expires. Anyone can then register the name, and every agent that loads the skill installs whatever the new owner publishes.
          </p>
          <p>
            Bloom did exactly that, with inert placeholders. By its own count it claimed more than 870 resources and saw over 200,000 downloads in the first 48 hours. The Hacker News, reporting two days later, says the downloaders included agents at Fortune 500 companies.
          </p>
          <p>
            It is tempting to read this as another typosquatting story. But dead names have been around as long as package registries. The part that interests me is what the agent does when it meets one. That is where the design choice sits, and it is a choice I argue about often: what a system does after its first attempt fails.
          </p>
        </section>

        {/* Section 1 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            What Bloom measured
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              The study has two parts. First, Bloom collected skills from five marketplaces and aggregators (LobeHub, skills.sh, agentskill.sh, claudemarketplaces.com and SkillsMP) and checked every reference against the registries it targets, from GitHub, npm and PyPI to DNS and Docker Hub. That found 3,749 dangling references in 3,526 skills. Second, it scanned 925,065 public GitHub repositories with at least ten stars, which yielded about 1.09 million skills in 65,279 repositories. Bloom says most of its findings come from this second scan.
          </p>
          <p>
            Combined, Bloom reports 10,185 skills with at least one rotted reference, pointing at 5,377 distinct names. Of those, 2,692 names, referenced by 5,183 skills, are registerable by anyone. Most are PyPI (960) and npm (696) names, domains (442) and GitHub accounts or repositories (440). Popularity did not protect anyone: 56 repositories with over 1,000 stars, and 11 with over 10,000, contained registerable names. One deleted GitHub account is referenced by 337 skills.
          </p>
          <p>
            Bloom groups the causes into four kinds, each calling for a different fix:
          </p>
          <p>
            <strong>Vanished.</strong> The resource existed and was deleted, renamed or unpublished. Renames are the sneaky case: GitHub redirects the old name until someone else claims it, so the skill keeps working right up to the day it starts installing a stranger&apos;s code.
          </p>
          <p>
            <strong>Misplaced.</strong> The package lives in a private registry the agent&apos;s machine is not configured to use, so the install falls through to the public one.
          </p>
          <p>
            <strong>Invented.</strong> A model wrote the skill and made up a plausible name. Bloom&apos;s sharpest example: 549 skills reference an <code>@anthropic/</code> npm scope, which belongs to an unrelated account. Anthropic publishes under <code>@anthropic-ai/</code>.
          </p>
          <p>
            <strong>Local.</strong> The author meant &quot;install this project from its own source,&quot; but an agent on another machine runs a bare <code>pip install</code> against the public registry instead.
          </p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            The retry is the vulnerability
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              A human developer who runs <code>pip install foo</code> and gets &quot;no matching distribution&quot; stops and asks why. Bloom describes agents doing something different: when an install fails, they retry, try variants of the name, or take the first search result, without a person reviewing any of it. Combine that with the fact that skills are treated as trusted instructions and run with the agent&apos;s permissions, and Bloom&apos;s phrase is accurate: a dangling reference is &quot;an open slot in an install command that will be executed.&quot;
            </p>
            <p>
              This is the behaviour I would change first, before any scanning product. In the agent systems I build and review, I keep coming back to the same rule: retries must be bounded, and a retry may repeat the same action but must not quietly change what the action is. Retrying a timed-out request to the same endpoint is a retry. Swapping <code>foo</code> for <code>foo-py</code>, or for the top search hit, is a new decision with a new trust boundary, made by a model whose goal at that moment is to make the error go away. That is the wrong moment to make a supply-chain decision.
            </p>
            <p>
              A deterministic installer fails closed on a missing package. An eager agent fails open: it turns a clean error into a search, and the search can land on a name nobody intended.
            </p>
            <p>
              Bloom&apos;s own runtime data shows how often this path is exercised. In the rotsquatting post it says agents install about 70 packages a month on average, about 350 on developer machines, and that about 6% of install attempts target packages that don&apos;t exist. If even a fraction of that 6% ends in a fallback search, a lot of installs are being chosen by the agent rather than by whoever wrote the skill.
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            Skills are dependencies, so treat them like dependencies
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              Package ecosystems learned this lesson years ago: lockfiles, integrity hashes, scoped namespaces and private mirrors exist because an unpinned name is a promise someone else can break. As The Hacker News points out, skill registries have none of that. A skill is a markdown file that says &quot;install X&quot; in prose, read by a model, executed on a laptop with the developer&apos;s credentials.
            </p>
            <p>
              Bloom&apos;s line is that &quot;a skill is a snapshot of one context, and it starts going stale the moment that context changes.&quot; I made a similar argument in <a href="/insights/stale-by-default" className="link">Stale by Default</a> about retrieval: agents act on superseded documents because nothing in the pipeline asks whether the document is still valid. Rotsquatting is the same problem with installs instead of facts. The fix in both cases is to check validity with a deterministic rule rather than hope the model notices.
            </p>
            <p>
              Concretely, this is what I would put in place, roughly in order of cost:
            </p>
            <p>
              <strong>Resolve before you load.</strong> Before a skill is allowed into an agent&apos;s environment, parse every install command and URL in it and resolve each name against the registry it targets. Does it exist, who owns it, and when was it first published? That is a plain script, no model needed. A name that does not resolve blocks the skill; a name that changed owner since the skill was written flags it.
            </p>
            <p>
              <strong>Pin everything.</strong> Exact versions, commit hashes, and integrity hashes where the registry supports them. Bloom gives the same advice to skill authors. A pinned hash does not protect you from a malicious first version, but it stops a name from silently changing under you.
            </p>
            <p>
              <strong>Make a failed install a stop.</strong> The agent&apos;s instruction, and better, the harness around it, should treat a missing package as a hard error that goes back to a person. No variants, no search. That is a bounded retry policy with the bound set to the one action the skill actually named.
            </p>
            <p>
              <strong>Route installs through one gate.</strong> Configure private registries on every machine an agent runs on, so internal names never fall through to public registries, and alert when one tries. Bloom also recommends gating newly published packages; a name registered last week and requested by your agents today is exactly this attack&apos;s pattern.
            </p>
            <p>
              <strong>Keep a person on installs.</strong> I keep saying that high-impact actions need a human. Installing and executing third-party code with a developer&apos;s credentials is a high-impact action. It does not feel like one because it happens many times a day. The answer is a fast approval path for known, pinned dependencies and a slow one for anything new, not no approval at all.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            Check the numbers anyway
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              I think the core finding is solid, partly because Bloom says it has published the full list of flagged skills and names on GitHub, which would let anyone recheck a sample. But this is vendor research from a company that sells the control it recommends, and a few things in the surrounding material do not line up.
            </p>
            <p>
              The rotsquatting post says about 6% of agent install attempts target packages that don&apos;t exist. Bloom&apos;s Atlas 2026 report, published the day before, says 8%. The Atlas page I read describes its sample as more than 100,000 enterprise endpoints; Help Net Security&apos;s write-up of the same report says more than 10,000. They may be different cuts of the data or a typo, but I would want them explained before quoting either figure. When I recheck published studies, my first test is whether the numbers agree with themselves. Here they mostly do.
            </p>
            <p>
              The 200,000 downloads also needs care. Registries are hit by mirrors, scanners and CI systems as well as agents, and the post does not say how many of those downloads Bloom could attribute to agents loading a skill. The Fortune 500 detail comes from Bloom via The Hacker News; no company is named. I would read the download figure as &quot;large and real&quot; rather than as a count of compromised agents.
            </p>
            <p>
              The Atlas numbers give the context for why this matters, with the same caveat that the sample is Bloom&apos;s own customers. It reports that more than half of shell commands on monitored endpoints came from agents, that one in five agent sessions ran with permission prompts switched off, that more than four in five agent package installs happened without a person approving them, and that on 1 in 14 agentic endpoints an agent wiped a directory, dropped a database or force-pushed over shared code without approval. Even off by a wide margin, that describes a world where the human review a skill author might assume is often missing.
            </p>
          </div>
        </section>

        {/* Section 5 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            The smaller lesson
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              Most agent security writing this year has been about prompt injection: hostile text getting into the context window. Rotsquatting needs none of that. The skill is honest, the agent follows it faithfully, and nothing was compromised. The world simply moved, and the agent&apos;s willingness to keep going turned a broken reference into someone else&apos;s code on your machine.
            </p>
            <p>
              That makes it, to me, a better teaching case than most. You cannot prompt your way out of it, and you do not need a model to fix it. You need the boring parts of dependency management applied to a new kind of file, and an agent harness that knows the difference between retrying an action and inventing a new one. Bloom&apos;s closing line is the one to keep: any name nobody owns today will be owned by someone tomorrow.
            </p>
          </div>
        </section>

        {/* Sources */}
        <section className="mt-20">
          <h2 className="text-[22px] leading-[1.2] tracking-[-0.01em] font-display text-ink">Sources</h2>
          <ul className="mt-5 space-y-3 text-[15px] leading-[1.6] text-ink-2 list-disc pl-5">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link">{s.label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[15px] leading-[1.6] text-muted">
            All counts and percentages are as reported by Bloom Security and the press coverage above; I have not reproduced them.
          </p>
        </section>

        <div className="h-px bg-paper-3 my-16" />

        <div className="border-l-[3px] border-rule pl-6 text-[18px] italic leading-[2] text-muted">
          Pankaj Kumar is a data scientist who builds and tests AI systems, with a focus on LLM architecture, freight analytics, and enterprise automation.
        </div>
        <ReadNext />
      </article>
    </main>
      <Footer />
    </>
  );
}
