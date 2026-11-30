import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    <main className="min-h-screen bg-[#0c0b0a] text-[#efe9df] overflow-hidden">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 pt-40 pb-28">
        <section className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-16">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold font-syne tracking-tight text-[#f2ede3] leading-[1.02]">
              Hi, I&apos;m Pankaj.
            </h1>
            <div className="mt-10 space-y-6 text-[#a89f8f] text-base md:text-lg leading-relaxed font-light max-w-2xl">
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
                My company work lives at{" "}
                <a href="https://nordneuron.com" className="text-[#c8a86b] hover:text-[#d8bd86]">NordNeuron</a>,
                where I&apos;m building RFQ pricing tools for freight forwarders. This site is everything else: free
                tools, research experiments, and essays on AI agents and how they get used in practice.
              </p>
            </div>
          </div>

          <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 h-fit">
            <h2 className="text-[11px] font-syne uppercase tracking-[0.3em] text-[#8a8175] mb-6">Background</h2>
            <dl className="space-y-6 m-0">
              {background.map((item) => (
                <div key={item.title}>
                  <dt className="text-[#f2ede3] font-medium">{item.title}</dt>
                  <dd className="m-0 mt-1 text-[#8a8175] text-sm">{item.detail}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-widest">
              <a href="https://github.com/pankajlp" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#a89f8f] hover:text-[#f2ede3]">
                <FaGithub size={13} aria-hidden="true" /> GitHub
              </a>
              <a href="https://www.linkedin.com/company/nordneuron/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#a89f8f] hover:text-[#f2ede3]">
                <FaLinkedin size={13} aria-hidden="true" /> LinkedIn
              </a>
            </div>
          </aside>
        </section>

        <section className="mt-28">
          <h2 className="text-[11px] font-syne uppercase tracking-[0.3em] text-[#8a8175] mb-10">How I got here</h2>
          <ol className="space-y-10 border-l border-white/15 pl-10 m-0 list-none">
            {journey.map((item) => (
              <li key={item.title} className="relative">
                <span aria-hidden="true" className="absolute -left-[46px] top-2 w-3 h-3 rounded-full bg-[#c8a86b]" />
                <h3 className="text-2xl font-bold font-syne tracking-tight text-[#f2ede3]">{item.title}</h3>
                <p className="mt-3 text-[#8a8175] text-base md:text-lg leading-relaxed font-light max-w-3xl">{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-28 border-t border-white/10 pt-14 max-w-3xl">
          <p className="text-2xl md:text-3xl font-syne leading-snug text-[#f2ede3]">
            I&apos;m most interested in the point where AI stops being a demo and has to work inside real
            operations, with messy data and people who need to trust the answer.
          </p>
          <div className="mt-10 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-widest">
            <Link href="/insights" className="inline-flex items-center gap-1.5 text-[#f2ede3] hover:text-[#c8a86b]">
              Read the writing <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/#tools" className="inline-flex items-center gap-1.5 text-[#a89f8f] hover:text-[#f2ede3]">
              Try the tools <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
