"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import EssayCover from "../../components/EssayCover";
import ReadNext from "../../components/ReadNext";

const sources = [
  { label: "Anthropic, “Claude Opus 5.6 and Claude Sonnet 5.6” launch post (21 December 2026)", href: "https://www.anthropic.com/news/claude-opus-5-6" },
  { label: "Anthropic, System Card: Claude Opus 5.6 and Sonnet 5.6, Table 8.1.A and Sections 8.10.1, 8.14 and 8.15.3 (21 December 2026)", href: "https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card" },
  { label: "Artificial Analysis, independent evaluation of Claude Opus 5.6 and Sonnet 5.6 (21 December 2026)", href: "https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6" },
  { label: "Ghajari, Benito-Santos and Fresno, “The Ruler and the Judge: Benchmark-Conditional Evaluation of LLM-as-a-Judge”, arXiv 2612.34382 (21 December 2026)", href: "https://arxiv.org/abs/2612.34382" },
  { label: "Implicator.ai, “Is Claude Opus 5.6 Worse Than Opus 5.5? What Tests Show” (21 December 2026)", href: "https://www.implicator.ai/claude-opus-5-6-vs-opus-5-5/" },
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
          AI Evaluation
        </div>

        <h1 className="text-[36px] md:text-[46px] leading-[1.1] tracking-[-0.03em] font-display text-ink">
          The Rows Not in the Launch Table: What Opus 5.6&apos;s Regressions Say About Benchmarks
        </h1>

        <p className="mt-6 text-[19px] leading-[1.7] text-muted italic">
          The launch post shows a new model winning every row against its predecessor. The system card, published the same day, shows it losing on office work, clinical tasks and long-context coding. Both are honest. Only one of them is what most people read.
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
            On 21 December Anthropic released Claude Opus 5.6 and Sonnet 5.6, at the same prices as the models they replace. The launch post carries the usual benchmark table. Against Opus 5.5, Opus 5.6 is ahead on every row it lists: agentic coding, legal work, a business-workflow benchmark where it goes from 27% to 63%, visual reasoning, simulated robotics, cybersecurity.
          </p>
          <p>
            The system card, released the same day and linked from the post, has a longer table. It includes two rows the launch post does not: GDPval-AA, a test of professional work products such as documents, slides and spreadsheets, and AA-Briefcase, a test of long, multi-week knowledge projects. Both are run independently by Artificial Analysis. On both, Opus 5.6 scores below Opus 5.5. Further into the card are two more: a clinical benchmark where it drops 11 points, and a long-context coding benchmark where it drops from 91.2% to 78.6%.
          </p>
          <p>
            I want to be fair about this. Nothing was hidden. The card&apos;s executive summary says plainly that both models &quot;scored lower than their predecessors on some evaluations of professional work and clinical tasks,&quot; and the detail is all there for anyone who reads to page 250. My point is about what happens downstream: the launch table becomes the headline, the headline becomes the procurement slide, and the rows that matter for a specific job never reach the decision.
          </p>
        </section>

        {/* Section 1 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            Four regressions, four different stories
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              The regressions are not all the same kind. Each one says something different about what a benchmark score is.
            </p>
            <p>
              <strong>GDPval-AA: a trade-off with effort.</strong> At maximum effort, Opus 5.6 scored an Elo of 1766, against 1866 for Opus 5.5 and below Sonnet 5.5, Fable 5.2 and even Sonnet 5.6. At the next effort level down it scored 1717 while using about 68% fewer output tokens. So effort is a real lever: the cheaper setting cuts output sharply and costs another 49 points. The ratings come from blind pairwise comparisons of outputs, which matters for a reason I will come back to.
            </p>
            <p>
              <strong>AA-Briefcase: a smaller drop, outside the noise.</strong> Opus 5.6 scored 1758, against 1789 for Opus 5.5; Sonnet 5.6 fell 72 points below Sonnet 5.5. Artificial Analysis says the Opus drop is outside the test&apos;s confidence interval. Grading combines rubric scoring with pairwise judging by a panel of frontier models.
            </p>
            <p>
              <strong>ProgramBench: the harness decided the result.</strong> This is the one I find most useful. The task is to rebuild a program from its compiled binary and documentation, graded against behavioural tests. Opus 5.6 scored 78.6%, against 91.2% for Opus 5.5. But it ran out of its 1M-token context before submitting on 52% of tasks, against 39% for Opus 5.5. When the harness also told the model how many context tokens remained after each step, Opus 5.6 scored 95.4% and Opus 5.5 scored 91.1%. One line of information in the harness flipped the ranking. The score was never a property of the model alone. It was a property of the model inside a particular loop.
            </p>
            <p>
              <strong>PhysicianBench: a behaviour change scored as failure.</strong> On 100 physician tasks in an electronic health record, Opus 5.6 passed 57.8% of attempts, 11.0 points below Opus 5.5; Anthropic reports the difference as statistically significant. An attempt passes only if it meets every check. The new models met about 89% of individual checks, against 91 to 93% for earlier models. And the largest contributor Anthropic identified was this: the new models were more likely to recommend or defer an order, such as a test or a prescription, instead of placing it.
            </p>
            <p>
              Stop on that last one. I have argued for a long time that a production agent should keep a person on high-impact actions. A model that recommends a prescription instead of placing it is, in one reading, doing exactly that. In another reading it is failing the task it was given. The benchmark has to pick one, and it picks the second. That is not a flaw in the benchmark; it measures what it says it measures. But it shows that &quot;regression&quot; is a judgment about what the task should have been, and the judgment belongs to whoever deploys the model, not to the leaderboard.
            </p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            The same name, different numbers
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              There is a quieter problem in the same week&apos;s material. Anthropic&apos;s launch table reports Opus 5.5 at 69.2% on Terminal-Bench 4.1. Artificial Analysis, writing about the same release, reports Opus 5.5 at 59% on Terminal-Bench 4.1. Anthropic reports Opus 5.6 at 63% on AutomationBench 1.5, a pass-all-five-trials score from Zapier&apos;s private 100-task set. Artificial Analysis reports 92% on its own variant, AutomationBench-AA.
            </p>
            <p>
              Nobody is being dishonest. The card itself flags Artificial Analysis&apos;s runs as &quot;not directly comparable&quot; with Anthropic&apos;s in-house runs: different harnesses, effort settings, task subsets and pass criteria. But a reader comparing two vendor posts, each quoting a benchmark by the same name, has no way to know that unless they go to the footnotes. A benchmark name is not a measurement. The measurement is the name plus the harness plus the grader plus the effort setting plus the pass rule.
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            When the ruler cannot support a ranking
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              Two of the four regressions above are scored partly or wholly by comparing outputs and assigning ratings, and AA-Briefcase uses a panel of models as judges. A paper posted to arXiv on the same day as the launch, by Ghajari, Benito-Santos and Fresno and accepted to the NeurIPS 2026 Evaluations and Datasets Track, is about exactly this kind of measurement.
            </p>
            <p>
              Their argument is that the usual way of validating an LLM judge, correlating its scores with averaged human ratings, is too weak. A judge can track the human average closely while inventing confident differences where the humans could not tell systems apart. And a correlation workflow always produces a ranking, even when the human benchmark underneath cannot support one. They show a synthetic judge with a raw correlation of 0.912 against human ratings that confidently separates every pair of systems the human ruler could not separate: a false separation rate of 1.0.
            </p>
            <p>
              Their fix is to audit the human benchmark first, as a ruler, and only then calibrate judges against it. The framework can return four outcomes: select a judge, select with a warning, abstain, or refuse. Refuse means the benchmark cannot support a leaderboard at all. On one dimension of one dataset, fluency in HiTZ-BASSE, the human ruler supported only 48.6% of system pairs, and the framework refused. A plain correlation workflow would still have produced a ranking.
            </p>
            <p>
              I like this paper because it builds the possibility of &quot;no answer&quot; into the method. Almost every leaderboard I have looked at lacks that outcome. It always ranks. When I recheck published prediction studies, the most common problem is not a wrong number. It is a number reported with more resolution than the data behind it can support. An Elo gap of 31 points from a panel of model judges might be real; Artificial Analysis says this one is outside the interval. But the right first question about any judged benchmark is whether the ruler can resolve the gap at all, and the launch table never asks it.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            What I take from it for production work
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              None of this makes Opus 5.6 a worse model. On most rows it is clearly better. It says that &quot;better&quot; is a claim about a task, a harness and a grader, and that a model upgrade can move different tasks in different directions on the same day. For anyone running agents in production, a few things follow.
            </p>
            <p>
              <strong>Read the system card, not the launch post.</strong> The regressions were disclosed. They were just not in the table people share. If a vendor publishes a card, the decision-relevant rows are more likely to be there.
            </p>
            <p>
              <strong>Treat the harness as part of the model.</strong> ProgramBench moved by 17 points because of one piece of information in the loop. Your agent framework, your context management, your retry logic and your tool descriptions are a harness too. An upgrade evaluated in someone else&apos;s harness tells you little about yours.
            </p>
            <p>
              <strong>Keep a private eval that matches your data shape.</strong> In freight quoting, the work is structured: lanes, weights, surcharges, validity dates, a priced offer at the end. The benchmarks closest to that are the office-work ones, which are exactly the rows that went down here. A small, fixed set of your own past cases, graded by deterministic checks where possible, is worth more than any public leaderboard. Run it on every model change before the change ships.
            </p>
            <p>
              <strong>Decide what deferral is worth before the model decides for you.</strong> The PhysicianBench result is a preview of a broader pattern: newer models may become more cautious about consequential actions. If your system treats a deferred action as a failure, an upgrade will look like a regression. If your system expects deferral on high-impact steps and routes them to a person, the same change may be an improvement. Write that rule down explicitly, in code, rather than inheriting it from a benchmark&apos;s pass criteria.
            </p>
            <p>
              <strong>Track per-check scores, not only pass rates.</strong> On PhysicianBench, a gap of a few points on individual checks (about 89% against 91 to 93%) became an 11-point gap in full passes, because a pass needs every check. All-or-nothing scoring magnifies small changes. That is right for tasks where one wrong field means a wrong outcome, and a priced freight offer is one. But you only see where the failure is if you log every check.
            </p>
          </div>
        </section>

        {/* Section 5 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            The habit worth keeping
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              The best thing in this release is not the model. It is that the card printed the rows where the model lost, explained one of them down to a single harness detail, and identified the behaviour behind another. That is what a recheck looks like when the vendor does it themselves. The worst habit around it is ours: reading the table, skipping the card, and repeating the headline.
            </p>
            <p>
              Before ranking anything, ask whether the ruler can support a ranking. Before calling a change a regression, ask what the task should have been. And before trusting a number with a benchmark&apos;s name on it, find out which harness, grader and pass rule produced it.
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
            Benchmark scores for Claude models are as reported by Anthropic in its launch post and system card, or by Artificial Analysis and Zapier as cited there. I have not rerun any of these evaluations.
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
