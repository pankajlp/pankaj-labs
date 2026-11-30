import type { Metadata } from "next";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "About — Pankaj Kumar",
  description:
    "Pankaj Kumar: data scientist working on freight and supply-chain AI, founder of NordNeuron. Background in freight analytics, analytics engineering and AI systems.",
};

const background = [
  { title: "MSc Data Science", detail: "Liverpool John Moores University" },
  { title: "Freight and logistics analytics", detail: "Freight pricing, RFQs, warehousing and procurement" },
  { title: "Current focus", detail: "AI systems for operations, analytics engineering, research" },
];

const journey = [
  {
    title: "Engineering foundation",
    description: "Started in mechanical engineering before moving into analytics and enterprise systems.",
  },
  {
    title: "Freight and logistics operations",
    description:
      "Worked close to warehouse operations, procurement and freight analytics, including RFQ and rate-comparison tools at BDP and DB Schenker.",
  },
  {
    title: "Analytics engineering",
    description:
      "Built Power BI reporting, workflow automation and the data layers underneath them for operations teams.",
  },
  {
    title: "AI systems",
    description:
      "Now building with local and hosted LLMs: text-to-SQL, operational copilots, agents, and the evaluation work that tells you whether any of it holds up.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <section className="wrap pt-16 pb-16 md:pt-24 md:pb-20 grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1>Hi, I&apos;m Pankaj.</h1>
            <div className="mt-8 space-y-5 text-ink-2 text-[length:var(--text-lead)] leading-[1.55] max-w-[60ch]">
              <p>
                I&apos;m a data scientist who has spent most of my career around freight and supply chains: rate
                sheets, RFQs, warehouse data and the reports people use to make decisions from them.
              </p>
              <p>
                Most operational decisions still depend on scattered information: spreadsheets, emails, carrier
                portals and dashboards that show what happened but not what to do. That is what pulled me from
                building dashboards toward building systems that can read that context and help with the decision
                itself.
              </p>
              <p>
                My company work lives at <a href="https://nordneuron.com" className="link">NordNeuron</a>, where
                I&apos;m building RFQ pricing tools for freight forwarders. This site is everything else: research,
                free tools and essays on AI agents and how they get used in practice.
              </p>
            </div>
          </div>

          <aside className="panel lg:col-span-4 lg:col-start-9 p-6 h-fit">
            <h2 className="text-lg font-semibold">Background</h2>
            <dl className="mt-4 m-0 rows">
              {background.map((item) => (
                <div key={item.title} className="py-4">
                  <dt className="font-semibold">{item.title}</dt>
                  <dd className="m-0 mt-1 meta">{item.detail}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-5">
              <a href="https://github.com/pankajlp" target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                <FaGithub size={14} aria-hidden="true" /> GitHub
              </a>
              <a href="https://www.linkedin.com/company/nordneuron/" target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                <FaLinkedin size={14} aria-hidden="true" /> LinkedIn
              </a>
            </div>
          </aside>
        </section>

        <section className="section band">
          <div className="wrap">
            <h2 className="mb-12">How I got here</h2>
            <ol className="m-0 p-0 list-none grid grid-cols-1 gap-[var(--gap-columns)] md:grid-cols-2 lg:grid-cols-4 [counter-reset:step]">
              {journey.map((item) => (
                <li key={item.title} className="border-t border-rule-2 pt-6 [counter-increment:step] before:content-[counter(step)] before:block before:font-display before:text-[length:var(--text-display-s)] before:leading-none before:text-accent before:mb-5">
                  <h3>{item.title}</h3>
                  <p className="text-ink-2 mt-3 m-0">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <p className="m-0 max-w-[40ch] font-display text-2xl md:text-3xl leading-snug text-ink">
              I&apos;m most interested in the point where AI stops being a demo and has to work inside real
              operations, with messy data and people who need to trust the answer.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/work" className="btn">See the work</Link>
              <Link href="/insights" className="btn btn-quiet">Read the writing</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
