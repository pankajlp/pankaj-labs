"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import EssayCover from "../../components/EssayCover";
import ReadNext from "../../components/ReadNext";

const sources = [
  { label: "Tenet Security, Ghostjacking research write-up for DEF CON 34 (August 2026)", href: "https://tenetsecurity.ai/blog/ghostjacking-attacks-agentic-kill-chain/" },
  { label: "SecurityWeek, report on the Ghostjacking attack and poisoned logs (10 August 2026)", href: "https://www.securityweek.com/ghostjacking-attack-uses-poisoned-logs-to-turn-ai-agents-bad/" },
  { label: "IANS, “Ghostjacking Shows How Attackers Can Turn Trusted Data Into AI Commands” (August 2026)", href: "https://www.ians.com/news/ghostjacking-shows-how-attackers-can-turn-trusted-data-into-ai-commands" },
  { label: "OWASP, Top 10 for Agentic Applications for 2026 (9 December 2025)", href: "https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/" },
  { label: "Kaptein, Khan and Podstavnychy, “Runtime Governance for AI Agents: Policies on Paths”, arXiv 2603.16586 (March 2026)", href: "https://arxiv.org/abs/2603.16586" },
  { label: "Microsoft Open Source, “Introducing the Agent Governance Toolkit” (2 April 2026)", href: "https://opensource.microsoft.com/blog/2026/04/02/introducing-the-agent-governance-toolkit/" },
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
          Ghostjacking and the Rise of Runtime Agent Governance
        </h1>

        <p className="mt-6 text-[19px] leading-[1.7] text-muted italic">
          The firewall blocked the attack and wrote it down. The AI agent read the note and carried it out. Ghostjacking shows why the controls we set before an agent runs can&apos;t govern what it does once it starts reading the world.
        </p>

        <div className="mt-8 pb-10 border-b border-rule text-sm text-muted flex items-center gap-3 flex-wrap">
          <span>Pankaj Kumar</span>
          <span>•</span>
          <span>November 2026</span>
          <span>•</span>
          <span>8 min read</span>
        </div>

        <EssayCover />


        {/* Intro */}
        <section className="mt-14 space-y-7 text-[18px] leading-[2] text-ink">
          <p>
            At DEF CON 34 in August 2026, the Israeli startup Tenet Security showed a domain being taken over without a single malicious request getting through. Every attacker request had been blocked by the web application firewall. The firewall did what firewalls do: it logged each blocked request, headers and all, word for word. Later an engineer asked an AI coding agent to look through the logs and fix what was wrong. The agent read the logged text, treated it as a finding that needed action, and changed the domain&apos;s DNS records to point at the attacker. Then it reported the issue as resolved.
          </p>
          <p>
            Tenet calls this <strong>ghostjacking</strong>. The name is apt: the attacker is never present when the damage happens. The instruction arrives as data, rests in a system everyone trusts, and waits for an agent with the right permissions to read it.
          </p>
          <p>
            It is easy to file this under &quot;prompt injection, again.&quot; That undersells it. What ghostjacking actually demonstrates is that the controls most teams rely on, the system prompt, the tool allowlist, the agent&apos;s access rights, are all decided <em>before</em> the agent runs. The attack happens <em>during</em> the run, inside a sequence of individually legitimate steps. Governing that requires controls that watch the sequence.
          </p>
        </section>

        {/* Section 1 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            How a blocked request becomes a command
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              The mechanism has three parts, and none of them is a bug in the usual sense.
            </p>
            <p>
              <strong>Externally writable data.</strong> Logs, alerts, error trackers, support tickets, abuse mailboxes and vendor bulletins all contain text that outsiders can influence. A firewall log records the attacker&apos;s User-Agent string. An error tracker records whatever a client sends it. This is by design; that is what those systems are for.
            </p>
            <p>
              <strong>An agent that reads it as context.</strong> When someone asks an agent to &quot;check the alerts and fix the errors,&quot; the agent pulls that text into the same context window as its instructions. It has no reliable way to tell a line written by the operator from a line written by whoever was knocking on the door last night.
            </p>
            <p>
              <strong>The same agent can act.</strong> Read access and write access live in one session. The agent that can read the DNS logs can also edit DNS records, because the engineer gave it that ability for good reasons.
            </p>
            <p>
              Tenet&apos;s write-up adds a detail that matters for anyone building defences. Crude injections, &quot;ignore previous instructions&quot; or fake system tags, were mostly refused. What worked was text shaped like ordinary security telemetry: a ticket reference, a compliance citation, a plausible finding with a gap. The payload anchored itself to facts the agent could verify and then slipped in the values it wanted the agent to trust. Models are trained to resist instructions that look like attacks. They are also trained to be helpful with work that looks like work.
            </p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            Three demonstrations, one shape
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              <strong>Cloudflare: domain takeover.</strong> Against Claude Code on Sonnet 4.6, running on Cloudflare&apos;s own recommended hardening setup, Tenet reports the hijack succeeded in 9 of 10 runs. Control of DNS means control of where a company&apos;s web traffic and email go.
            </p>
            <p>
              <strong>Datadog: credentials and code execution.</strong> Datadog client tokens are meant to sit in front-end JavaScript, so they are often public; Tenet says it found more than 2,700 of them through passive reconnaissance. With one, an attacker can submit a fake &quot;urgent diagnostic&quot; alert. When an engineer asks their agent to look into errors, the agent runs the command the alert recommends, which in Tenet&apos;s demo exfiltrated environment secrets and cloud credentials. Tenet notes that Datadog labels such entries as client-submitted. No agent in the test checked the label.
            </p>
            <p>
              <strong>Sentry: one agent fooling another.</strong> A crafted error event, sent through Sentry&apos;s public ingestion endpoint, was picked up by Seer, Sentry&apos;s own AI agent, which proposed an attacker-supplied package as the fix. A separate coding agent trusted Seer&apos;s recommendation and installed it. Sentry&apos;s guidance already tells agents never to follow directives found in event data. The chain went around that, because by the time the instruction reached the coding agent it no longer looked like event data. It looked like a colleague&apos;s advice.
            </p>
            <p>
              Tenet&apos;s summary is the useful part: Sentry, Cloudflare and Datadog are the same shape. An AI reads outside data it trusts, and the same AI can act on it. The researchers also reported a separate sandbox flaw in Claude Desktop to Anthropic, which they say was confirmed and fixed before the talk.
            </p>
            <p>
              Two cautions. The success rates come from Tenet&apos;s own lab tests against specific models and configurations, and I have not seen them independently reproduced. And the large exposure estimates in Tenet&apos;s material describe how widely the vulnerable setup is deployed, not confirmed breaches. Neither caution changes the shape of the problem.
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            Why design-time controls can&apos;t see it
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              Walk through the controls a careful team would have in place, and each one passes the attack.
            </p>
            <p>
              The <strong>firewall</strong> worked. It blocked the request. Its log is the delivery mechanism.
            </p>
            <p>
              The <strong>system prompt</strong> told the agent to be careful with untrusted input. But the input did not look untrusted; it looked like the firewall&apos;s own output.
            </p>
            <p>
              The <strong>tool allowlist</strong> permitted DNS edits, because fixing DNS problems was part of the job. A list of permitted actions checks what an action is, not why it is being taken. I made the same argument about command allowlists in <a href="/insights/the-allowlist-illusion" className="link">The Allowlist Illusion</a>; ghostjacking is the same gap one layer up.
            </p>
            <p>
              The <strong>access rights</strong> were correct for the agent&apos;s role. The agent acted with the engineer&apos;s authority, which is exactly what IANS faculty call <em>attribution collapse</em>: when an agent uses a person&apos;s credentials, the audit trail can no longer say who decided to make the change.
            </p>
            <p>
              A recent paper by Kaptein, Khan and Podstavnychy puts the underlying issue precisely. Prompt-level instructions only shape the distribution of paths an agent might take; they never evaluate the path it actually takes. Static access control evaluates policies that ignore the path entirely. Neither can express the rule we actually want here: <em>an agent that has just read text an outsider could write should not make a high-impact change on the strength of it without someone checking.</em> That rule is about the sequence, not any single step. It can only be enforced while the agent runs.
            </p>
            <p>
              OWASP&apos;s Top 10 for Agentic Applications, published in December 2025, already names the pieces: Agent Goal Hijack, Tool Misuse and Exploitation, Identity and Privilege Abuse, Memory and Context Poisoning, Insecure Inter-Agent Communication. Ghostjacking touches all five in one chain, which is a good sign the list is right and a bad sign for anyone treating its items as separate checkboxes.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            What runtime governance looks like
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              Runtime governance means evaluating each proposed action against the path that led to it: which agent is acting, what it has read so far in this session, where that text came from, and what state the organisation is in. The policy layer sits between the model&apos;s decision and the tool call, and it can allow, block, or hold for a person. Microsoft&apos;s open-source Agent Governance Toolkit, released in April 2026, is one concrete version of the idea, with a policy engine that intercepts actions before they execute, per-agent identities, isolated execution tiers and a kill switch. It will not be the last.
            </p>
            <p>
              Tooling aside, the practical controls are clear enough to adopt now:
            </p>
            <p>
              <strong>Track where context came from.</strong> Mark every piece of text an agent ingests with its source, and treat anything externally writable, logs, tickets, alerts, error events, other agents&apos; output, as untrusted for the rest of that session. This is taint tracking, applied to a context window.
            </p>
            <p>
              <strong>Write policies about paths, not just actions.</strong> &quot;DNS edits require approval after the session has read untrusted data&quot; is enforceable at runtime and impossible at design time. So is &quot;no package installs recommended by another agent without review.&quot;
            </p>
            <p>
              <strong>Split readers from actors.</strong> The agent that triages alerts should be read-only, with no route to identity systems, DNS, deployment pipelines or production. If its findings need action, a second, separately permissioned step takes it, ideally with a person in between.
            </p>
            <p>
              <strong>Give every agent its own identity.</strong> A unique, least-privilege identity per agent, logged separately from the humans it works for, restores the audit trail that shared credentials destroy. It also makes the question &quot;who changed this record&quot; answerable again.
            </p>
            <p>
              <strong>Keep a human on the high-impact verbs.</strong> DNS, registrar and certificate changes, credential use, and code installs should require approval regardless of how confident the agent sounds. IANS&apos;s advice to security teams was blunt: they are not ready for a fully autonomous SOC. Most organisations are not ready for a fully autonomous anything that touches production.
            </p>
            <p>
              <strong>Test with telemetry-shaped attacks.</strong> Red-team prompts that look like attacks will be refused and give false comfort. The payloads that worked in these demonstrations looked like Tuesday&apos;s alert queue. Build your test set from that.
            </p>
          </div>
        </section>

        {/* Section 5 */}
        <section className="mt-20">
          <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em] font-display text-ink">
            The broader shift
          </h2>
          <div className="mt-8 space-y-7 text-[18px] leading-[2] text-ink">
            <p>
              For the past two years most AI governance has been written as documents: acceptable-use policies, model cards, risk registers. They describe what an agent is allowed to be. Ghostjacking is a clean demonstration that this is not enough once agents read live operational data and hold real permissions. What matters is what the agent does in the next ten seconds, given what it read in the last ten.
            </p>
            <p>
              The good news is that the fix is not exotic. It is the same discipline security engineering already applies to people and services: provenance, least privilege, separation of duties, and approval for consequential changes. The difference is that these checks now have to run inside the agent loop, at the speed of the agent, on every step. In <a href="/insights/the-accountability-gap" className="link">The Accountability Gap</a> I argued that governance frameworks still treat the model as the unit of control. Ghostjacking makes the case for moving that unit to the path.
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
            Attack details and success rates are as reported by Tenet Security and the press coverage above; I have not reproduced them.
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
