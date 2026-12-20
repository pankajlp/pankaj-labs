"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import EssayCover from "../../components/EssayCover";
import ReadNext from "../../components/ReadNext";

const sources = [
  { label: "C.H. Robinson, “Gartner® Analysis of C.H. Robinson’s Framework for Scaling Agentic AI” (press release, 7 December 2026)", href: "https://www.chrobinson.com/en-us/about-us/newsroom/press-releases/2026/gartner-analysis-of-ch-robinson-framework-for-scaling-agentic-ai/" },
  { label: "EY, “The agentic AI paradox: control isn’t a brake, it’s an accelerator” (3 December 2026)", href: "https://www.ey.com/en_nl/insights/ai/the-agentic-ai-paradox-control-isnt-a-brake-its-an-accelerator" },
  { label: "EY via PR Newswire, “EY survey: Organizations with connected AI agent controls more likely to report greater savings and to reinvest in growth” (3 December 2026)", href: "https://www.prnewswire.com/il/news-releases/ey-survey-organizations-with-connected-ai-agent-controls-more-likely-to-report-greater-savings-and-to-reinvest-in-growth-302957206.html" },
  { label: "Fortune, coverage of the EY survey on AI agent near misses and controls (11 December 2026)", href: "https://fortune.com/2026/12/11/ai-agents-ey-survey-near-misses-controls/" },
  { label: "Techzine, “Companies struggle to safely disable AI agents” on the RSA ID IQ Report (7 December 2026)", href: "https://www.techzine.eu/news/security/146285/companies-struggle-to-safely-disable-ai-agents/" },
  { label: "Let’s Data Science, “RSA report finds 78.6% of firms slow to stop compromised agents” (11 December 2026)", href: "https://letsdatascience.com/news/rsa-report-finds-786-of-firms-slow-to-stop-compromised-agent-bd9a5813" },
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
          Agentic AI
        </div>

        <h1 className="text-[36px] md:text-[46px] leading-[1.1] tracking-[-0.03em] font-display text-ink">
          Quoting in Minutes, Revoking in Hours: What Freight Agents Need Before Speed
        </h1>

        <p className="mt-6 text-[19px] leading-[1.7] text-muted italic">
          In the same week a large freight broker said its agents now answer every quote request in minutes, two surveys asked how fast companies can stop an agent that goes wrong. The answers did not agree with each other, and neither was reassuring.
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
            On 7 December, C.H. Robinson published a press release about a Gartner case study of its agentic AI programme. The headline numbers are the kind that get forwarded around freight sales teams: hundreds of specialised agents, a price quote response rate of 100%, ocean and air quotes in Global Forwarding that used to take one to three days now going out in two to three minutes, and incomplete orders flagged in under a minute instead of sitting in a queue for an average of 38 hours.
          </p>
          <p>
            The same day, RSA released its ID IQ Report. Its headline: 78.6% of the 2,551 organisations surveyed need an hour or more to revoke a compromised AI agent&apos;s access, or cannot do it at all. A few days earlier EY had published a survey of 1,754 senior leaders in which 99% of organisations using agents reported at least one agent issue or near miss in the past year, and only 6% could monitor, detect and recover across most or all of their agents.
          </p>
          <p>
            Put those side by side and you get the shape of the problem I care most about in freight AI. The speed of the agent is no longer the hard part. The hard part is how quickly you can notice it is wrong, stop it, and undo what it did. In quoting, that gap has a price on it.
          </p>
        </section>

        {/* Section 1 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            What C.H. Robinson actually claims
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              First, the labelling. Every operational number in the release is reported by C.H. Robinson about itself: the 100% quote response rate, the higher win rate (no figure given), the 38-hour queue, the 92% of 4PL shipments managed autonomously, productivity gains of more than 65% since the end of 2022. The only figures attributed to Gartner&apos;s own research are general ones: 42% of CIOs and technology executives say their enterprises are planning agentic deployments, and 17% already have agentic AI in production. The underlying Gartner note, &quot;What CIOs Can Learn from C.H. Robinson&apos;s Agentic AI Journey,&quot; is dated 13 October 2026; I have read only the company&apos;s summary of it.
            </p>
            <p>
              Second, the part of the release I found most interesting is not a number. The framework it describes has three elements, and the middle one is &quot;combining newer and classic AI technologies&quot;: machine learning, natural language processing, rule-based reasoning and knowledge graphs, assembled into composite workflows. That is not a language model reading emails and replying with prices. It is a pipeline where the model is one component among several and rules still carry real weight.
            </p>
            <p>
              I agree with that design, and it is the one I keep arguing for. Freight quoting is a good fit for agents precisely because most of it is not open-ended. A request comes in as an email, a spreadsheet or a portal form. Something has to extract the lanes, equipment, weights, Incoterms and dates. Then come contract rates, spot indices, surcharges and margin rules, and a price goes out. Only the first step genuinely needs a language model. The rest is lookups, arithmetic and policy, and those should be deterministic code that a person can read and test.
            </p>
            <p>
              What the release does not tell us is how the agents are stopped when they are wrong. It says they operate with &quot;clearly defined guardrails and boundaries to ensure accuracy&quot; and that a closed-loop orchestration system &quot;detects issues, takes action, and self-corrects.&quot; It does not say which agents can commit a price without a person, what happens when a quote is outside expected bounds, or how a bad batch is recalled. Press releases rarely carry that detail, but it decides whether 100% response is an asset or an exposure.
            </p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            A quote is a commitment, not a message
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              In most agent demos the output is text: a summary, a draft, a reply. If it is wrong, someone reads it and fixes it. A freight quote is different. Once it reaches a shipper it is an offer. If the agent misread a weight or applied last quarter&apos;s fuel surcharge, the error is in a customer&apos;s inbox with your name on it, and in a tender it may be the price that wins.
            </p>
            <p>
              That changes what &quot;fast&quot; means. Going from a two-day ocean quote to a three-minute one is a real gain; in my years doing freight analytics I saw plenty of business lost because the answer arrived after the shipper had booked elsewhere. But a systematic error, a bad rate table or a parsing bug on a new customer&apos;s template, can now produce dozens of wrong offers before anyone looks. A person making the same mistake makes it slowly. An agent makes it at the speed of the inbox.
            </p>
            <p>
              So the question I would ask of any quoting agent, including anything I build, is not &quot;how fast does it answer?&quot; It is &quot;how many wrong quotes can it send before something stops it, and what does it cost to take them back?&quot;
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            Two surveys, two answers to the same question
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              On the question that matters most here, the two surveys appear to disagree.
            </p>
            <p>
              EY&apos;s survey, run with Oxford Economics between 17 July and 19 August 2026, found that 65% of organisations say they can <em>immediately</em> halt an agent or revoke its access. RSA&apos;s survey, run between 17 September and 17 October 2026, found that 78.6% need an hour or more to revoke a compromised agent&apos;s access, or cannot do it at all.
            </p>
            <p>
              They cannot both describe the same reality. My reading is that they are measuring different people and different situations. EY surveyed senior leaders, almost all C-suite, at organisations with at least US$250 million in revenue or budget. RSA surveyed IT, security, AI, identity and compliance leaders at organisations with 2,500 or more employees, and asked about a <em>compromised</em> agent, which means tracking down every credential and token it holds, not pressing a pause button. Executives asked whether a stop control exists will answer differently from identity teams asked how long revocation takes. Techzine also notes that RSA did not define &quot;AI agent&quot; or &quot;security incident&quot; for respondents, and RSA sells an agent identity product. Both surveys are self-reported, and both sets of authors say their findings are correlations, not causes.
            </p>
            <p>
              I would not average them. I would treat the gap itself as the finding: the people who sign off on agents believe they can stop them faster than the people who would actually have to do it.
            </p>
            <p>
              The other numbers point the same way. In EY&apos;s data, 52% apply live monitoring to most or all agents, but only 26% pair that monitoring with an audit log of each agent&apos;s actions. 62% say capable human judgment covers most or all of their agents, but only 23% apply it consistently to every agent. Yet 41% let agents make or approve material business decisions. In RSA&apos;s data, only 33% have more than half of their agents tied to an identifiable human owner with lifecycle controls, and the top buyer priority, at 55.7%, is human approval for high-impact actions.
            </p>
            <p>
              Both surveys also report that the organisations with stronger controls get more out of agents, not less. EY found 64% of organisations with a full chain of control report time or cost savings, against 39% of the rest. RSA reports an incident rate of 22% for organisations that can revoke within the hour, against 70% for those that need more than a week. Correlation again, but it undercuts the idea that controls are what slow agent programmes down.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            What I would want in a quoting agent before turning up the speed
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              None of this is an argument against quoting agents. It is an argument for building the stop and the undo before the throughput. For RFQ work:
            </p>
            <p>
              <strong>Keep the language model at the edge.</strong> Use it to turn a messy request into a structured one, and validate that structure against a schema before anything else runs. Lane, mode, equipment, weight, dates and Incoterms either parse into valid fields or the request goes to a person. Pricing itself stays in deterministic code over versioned rate tables.
            </p>
            <p>
              <strong>Put sanity bounds on every price.</strong> Each quote should be checked against what that lane has cost recently, against the contract rate if one exists, and against a margin floor. A quote outside the band is held, not sent. It is cheap and catches the failure that matters most: a plausible number that is badly wrong.
            </p>
            <p>
              <strong>Tier by consequence, not by confidence.</strong> A standard lane for a contracted customer within bounds can go out automatically. New customers, large tenders, odd commodities and thin margins go to a person. The model saying it is confident is not a tier.
            </p>
            <p>
              <strong>Give the agent its own identity and a kill switch that someone has tested.</strong> Its own credentials and log entries, and a named owner. Stopping it should be one action that halts sending across every channel at once, and it should be rehearsed, not assumed. The gap between EY&apos;s 65% and RSA&apos;s 78.6% is what happens when nobody rehearses.
            </p>
            <p>
              <strong>Make recall a feature.</strong> Every outgoing quote should carry the rate table version, the parsed request and the rule path that produced it. If a rate table turns out to be wrong, you should be able to list every quote it touched in seconds and send corrections. That is an audit trail doing real work, not sitting in a compliance folder.
            </p>
            <p>
              <strong>Bound the blast radius.</strong> Cap how many quotes per hour, per customer and per lane can go out without a human glance. With the cap, a runaway agent is an alert; without it, an incident.
            </p>
          </div>
        </section>

        {/* Section 5 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            Speed is the easy part
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              The C.H. Robinson numbers, taken at face value, show that agentic quoting works at scale when it is built as a composite system rather than a chat model with a rate sheet attached. The wrong lesson is that the goal is a 100% response rate in three minutes. Any team can make an agent fast. The question that separates a production system from a demo is how quickly you can see that it has gone wrong, stop it, and take back what it sent.
            </p>
            <p>
              This week&apos;s surveys suggest most organisations cannot yet answer that question honestly, and that their executives and their security teams would answer it differently. In freight, where every wrong answer is a priced offer, I would start there.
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
            C.H. Robinson&apos;s operating figures are company-reported. Survey figures are self-reported by respondents, as published by EY and as reported from the RSA ID IQ Report by the coverage above; I have not read the full RSA report or the Gartner note.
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
