import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { articles } from "./lib/insights";
import { workGroups } from "./lib/work";

type Tool = {
  title: string;
  status: string;
  description: string;
  href: string;
  githubUrl: string;
};

const tools: Tool[] = [
  {
    title: "Job Application Tailor",
    status: "Live",
    description:
      "Paste a resume and job description for an ATS match score, a role-tailored resume, and a ready-to-send cover letter.",
    href: "/labs/job-tailor",
    githubUrl: "https://github.com/NordNeuron/job-cockpit",
  },
  {
    title: "Work-Visa Fit Report",
    status: "Live",
    description:
      "Paste a resume for a personalised non-EU work-visa guide across 27 countries, each rated with route, salary floor and path to PR.",
    href: "/labs/visa-report",
    githubUrl: "https://github.com/NordNeuron/job-cockpit",
  },
  {
    title: "Algo Arsenal",
    status: "Live",
    description:
      "Data structures and algorithms as a game: 20 patterns with animated visualisers, 33 guided problems and a pattern-recognition trainer.",
    href: "https://pankajlp.github.io/algo-arsenal/",
    githubUrl: "https://github.com/pankajlp/algo-arsenal",
  },
  {
    title: "LedgerBench",
    status: "Research",
    description:
      "A pre-registered benchmark for how AI coding agents remember requirements across sessions: five memory strategies, 24 tasks, 60 frozen runs.",
    href: "/insights/when-agents-cant-forget",
    githubUrl: "https://github.com/NordNeuron/ledgerbench",
  },
  {
    title: "NexConvert",
    status: "Utility",
    description: "Converts Clash proxy settings (.yaml) into Sing-box formats (.json) with a web dashboard.",
    href: "https://convert.nordneuron.com",
    githubUrl: "https://github.com/NordNeuron/nexconvert-tool",
  },
  {
    title: "Folder Flow",
    status: "Utility",
    description:
      "A client-side app for organising local folders, with a visual tree preview of the new hierarchy before anything moves.",
    href: "https://flow.nordneuron.com",
    githubUrl: "https://github.com/NordNeuron/folder-organizer",
  },
];

const isExternal = (href: string) => href.startsWith("http");
const external = (href: string) =>
  isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

// Four highlights from /work, one per kind of work.
const HIGHLIGHTS = [
  "Beck & Jackson (2022), Psychological Science",
  "Answer-checker bias in LLM leaderboards",
  "Yojana Sahayak",
  "Hey Buddy",
];
const highlights = workGroups
  .flatMap((group) => group.items.map((item) => ({ ...item, group: group.title })))
  .filter((item) => HIGHLIGHTS.includes(item.title))
  .sort((a, b) => HIGHLIGHTS.indexOf(a.title) - HIGHLIGHTS.indexOf(b.title));

const projectCount = workGroups.reduce((n, g) => n + g.items.length, 0);

export default function Home() {
  const [lead, ...rest] = articles.slice(0, 3);
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink">
        {/* Hero after the Figma portfolio: name on the left, photo in a black
            panel cut on a diagonal. On phones the panel sits under the text. */}
        <section className="relative overflow-hidden border-b border-rule pt-[var(--nav-h)]">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[var(--nav-h)] right-0 bottom-0 w-[44%] bg-ink [clip-path:polygon(24%_0,100%_0,100%_100%,0_100%)]"
          />
          {/* Wide screens: the portrait stands in the panel's bottom-right corner, so
              the photo's right-hand crop falls off the page edge. */}
          <div className="hidden lg:block absolute right-0 bottom-0 w-[min(40vw,520px)]">
            <Image
              src="/pankaj-cutout.png"
              alt="Pankaj Kumar"
              width={704}
              height={704}
              priority
              sizes="520px"
              className="hero-portrait-wide block w-full h-auto"
            />
          </div>
          <div className="wrap relative grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:min-h-[600px]">
            <div className="lg:col-span-6 self-center py-14 md:py-20">
              <p className="m-0 text-lg text-ink-2">Hi, I&apos;m</p>
              <h1 className="mt-1 max-w-none text-[length:clamp(3rem,4.5vw+1rem,5.5rem)] leading-[0.98]">Pankaj Kumar</h1>
              <p className="mt-4 m-0 text-lg font-semibold text-ink">Data scientist working on freight AI, research and local AI.</p>
              <p className="lead mt-5 text-ink-2">
                My company work lives at <a href="https://nordneuron.com" className="link">NordNeuron</a>. This is
                everything else: research that rechecks published studies, AI I run on my own machine, free tools and
                courses, and essays on AI agents.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/work" className="btn">See all {projectCount} projects</Link>
                <a href="#contact" className="btn btn-quiet">Get in touch</a>
              </div>
              <ul className="mt-8 m-0 p-0 list-none flex gap-2">
                <li><a href="https://github.com/pankajlp" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="btn btn-quiet btn-sm w-11 px-0"><FaGithub size={17} aria-hidden="true" /></a></li>
                <li><a href="https://www.linkedin.com/company/nordneuron/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="btn btn-quiet btn-sm w-11 px-0"><FaLinkedin size={17} aria-hidden="true" /></a></li>
                <li><a href="mailto:contact@nordneuron.com" aria-label="Email" className="btn btn-quiet btn-sm w-11 px-0"><Mail size={17} aria-hidden="true" /></a></li>
              </ul>
            </div>
            {/* Phones: the portrait stands in the bottom-right of a black block under the text. */}
            <div className="lg:hidden flex justify-end -mx-[var(--gutter)] bg-ink pt-10">
              <Image
                src="/pankaj-cutout.png"
                alt="Pankaj Kumar"
                width={704}
                height={704}
                priority
                sizes="(min-width: 480px) 420px, 92vw"
                className="hero-portrait-wide block w-[92vw] max-w-[420px] h-auto"
              />
            </div>
          </div>
        </section>

        {/* Selected work */}
        <section className="section">
          <div className="wrap">
            <div className="grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-4 md:grid-cols-12 md:items-end mb-12">
              <h2 className="md:col-span-6">Selected work</h2>
              <p className="lead text-ink-2 md:col-span-5 md:col-start-8">
                One from each kind of work. The <Link href="/work" className="link">Work page</Link> has the rest.
              </p>
            </div>
            <div className="rows">
              {highlights.map((item) => (
                <Link key={item.title} href={item.links[0].href} {...external(item.links[0].href)} className="row-link">
                  <div>
                    <h3 className="text-2xl md:text-3xl">{item.title}</h3>
                    <p className="meta mt-2 m-0">{item.group}</p>
                  </div>
                  <p className="text-ink-2 m-0 max-w-[60ch]">{item.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Tools */}
        <section id="tools" className="section band scroll-mt-[var(--nav-h)]">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2>Free tools</h2>
              <p className="lead text-ink-2 mt-5">Small things I built because I needed them. All free, all open source.</p>
            </div>
            <ul className="rows lg:col-span-8 m-0 p-0 list-none">
              {tools.map((tool) => (
                <li key={tool.title} className="py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3>{tool.title}</h3>
                    <p className="meta m-0">{tool.status}</p>
                  </div>
                  <p className="text-ink-2 mt-2 m-0 max-w-[60ch]">{tool.description}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                    <Link href={tool.href} {...external(tool.href)} className="link">Open</Link>
                    <a href={tool.githubUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                      <FaGithub size={13} aria-hidden="true" /> Code
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Latest writing, laid out like nordneuron.com's insights block */}
        <section className="section">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
              <h2>Latest writing</h2>
              <Link href="/insights" className="link">All {articles.length} essays</Link>
            </div>
            <div className="grid grid-cols-1 gap-[var(--gap-columns)] lg:grid-cols-12">
              <Link href={lead.href} className="group lg:col-span-7 block border-t border-rule-2 pt-6">
                <h3 className="text-3xl md:text-4xl max-w-[22ch] transition-colors duration-200 group-hover:text-accent">{lead.title}</h3>
                <p className="text-ink-2 mt-5 m-0 max-w-[60ch]">{lead.description}</p>
                <p className="meta mt-5 m-0">{`${lead.category}, ${lead.meta}`}</p>
              </Link>
              <div className="lg:col-span-5 grid content-start">
                {rest.map((article) => (
                  <Link key={article.href} href={article.href} className="group block border-t border-rule-2 pt-6 pb-8">
                    <h3 className="transition-colors duration-200 group-hover:text-accent">{article.title}</h3>
                    <p className="text-ink-2 text-sm mt-3 m-0 line-clamp-3">{article.description}</p>
                    <p className="meta mt-3 m-0">{`${article.category}, ${article.meta}`}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact, after the Figma portfolio's closing section */}
        <section id="contact" className="section-l steel scroll-mt-[var(--nav-h)]">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[length:var(--text-display)] leading-none max-w-[14ch]">Get in touch.</h2>
              <p className="lead text-ink-2 mt-6">
                A question about one of the studies, a tool you want to use, or something to build together. Email
                reaches me fastest. Pricing freight RFQs? Try the{" "}
                <a href="https://nordneuron.com/rfq" className="link">free NordNeuron pilot</a>.
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 grid gap-6 justify-items-start">
              <a href="mailto:contact@nordneuron.com" className="btn">
                <Mail size={16} aria-hidden="true" /> Email me
              </a>
              <ul className="m-0 p-0 list-none grid gap-1">
                <li><a href="mailto:contact@nordneuron.com" className="link">contact@nordneuron.com</a></li>
                <li><a href="https://github.com/pankajlp" target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2"><FaGithub size={14} aria-hidden="true" />GitHub</a></li>
                <li><a href="https://www.linkedin.com/company/nordneuron/" target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2"><FaLinkedin size={14} aria-hidden="true" />LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
