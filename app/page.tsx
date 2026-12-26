import Link from "next/link";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { Mail } from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { articles } from "./lib/insights";
import { workGroups } from "./lib/work";
import { getStudies, OUTCOMES } from "./lib/research";

type Tool = {
  title: string;
  status: string;
  description: string;
  href: string;
  githubUrl?: string;
  image: string;
};

// Ranked by how useful each is to a visitor today: it opens in the browser,
// costs nothing to try, and solves a problem many people have. Job Radar and
// Qwen Chat are hosted on my own machine, so they can be offline. Everything else is on /work.
const tools: Tool[] = [
  {
    title: "Replication Desk",
    status: "Live",
    image: "/images/tools/replication-desk.webp",
    description:
      "Check a paper's numbers before you trust them. Give it a study's DOI or paste a passage, and it redoes the sums, marks what doesn't add up and explains why in plain words.",
    href: "https://replication-desk.pages.dev",
    githubUrl: "https://github.com/pankajlp/replication-desk",
  },
  {
    title: "Job Radar",
    status: "Demo, on my machine",
    image: "/images/tools/job-radar.webp",
    description:
      "Jobs from LinkedIn, Indeed, Naukri, Glassdoor and company career pages, ranked against your resume, with alerts for strong matches and cover notes checked against what your resume actually says.",
    href: "https://jobradar.tail341e11.ts.net",
  },
  {
    title: "Qwen Chat",
    status: "Demo, on my machine",
    image: "/images/tools/qwen-chat.webp",
    description:
      "A free chat assistant running on an open model on my own Mac, with web search, file uploads and voice. No account needed.",
    href: "https://qwenfree.tail341e11.ts.net",
    githubUrl: "https://github.com/pankajlp/qwen-chat",
  },
  {
    title: "YouLearnData",
    status: "Live",
    image: "/images/tools/youlearndata.webp",
    description: "Learn Excel and SQL one short lesson at a time, with 94 Excel exercises and 278 SQL ones. You find out straight away if you got it right.",
    href: "https://youlearndata.com",
  },
  {
    title: "Algo Arsenal",
    status: "Live",
    image: "/images/tools/algo-arsenal.webp",
    description:
      "Data structures and algorithms as a game: 20 patterns with animated visualisers, 33 guided problems and a pattern-recognition trainer.",
    href: "https://pankajlp.github.io/algo-arsenal/",
    githubUrl: "https://github.com/pankajlp/algo-arsenal",
  },
  {
    title: "Chai to Scale",
    status: "Live",
    image: "/images/tools/chai-to-scale.webp",
    description: "Learn system design with no coding, by growing a chai stall into a national chain.",
    href: "https://pankajlp.github.io/chai-to-scale/",
    githubUrl: "https://github.com/pankajlp/chai-to-scale",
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
  const recent = getStudies().filter((s) => s.outcome !== "in-progress").slice(0, 4);
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink">
        {/* Hero: who I am on the left; on the right, the newest rechecks from the
            research log, each with its result, so the first thing on the page is
            the work rather than a portrait. */}
        <section className="scene scene-home border-b border-rule pt-[var(--nav-h)]">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-12 py-14 md:py-20 lg:grid-cols-12 lg:items-center lg:min-h-[560px]">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4">
                <span className="block w-20 h-20 rounded-full overflow-hidden bg-[#f2c98a] ring-4 ring-paper shadow-[0_0_0_1px_var(--color-rule-2)] flex-none">
                  <Image
                    src="/images/pankaj.webp"
                    alt=""
                    width={480}
                    height={480}
                    priority
                    sizes="80px"
                    className="w-full h-full object-cover"
                  />
                </span>
                <p className="m-0 text-lg text-ink-2">Hi, I&apos;m</p>
              </div>
              <h1 className="mt-3 max-w-none text-[length:clamp(3rem,4.5vw+1rem,5.5rem)] leading-[0.98]">Pankaj Kumar</h1>
              <p className="lead mt-6 text-ink-2">
                A data scientist. I rerun published studies from their authors&apos; own data and code to see whether
                the findings hold. I also build AI that runs on my own machine, make free tools and courses, and write
                about AI agents.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/work" className="btn">See all {projectCount} projects</Link>
                <a href="#contact" className="btn btn-quiet">Get in touch</a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-rule-2">
                <h2 className="text-lg font-semibold tracking-normal">Latest rechecks</h2>
                <Link href="/research" className="link text-sm">Research log</Link>
              </div>
              <ul className="m-0 p-0 list-none">
                {recent.map((s) => (
                  <li key={s.slug} className="border-b border-rule">
                    <Link href={`/research/${s.slug}`} className="group block py-4">
                      <p className="m-0 font-semibold text-ink transition-colors duration-200 group-hover:text-accent">{s.title}</p>
                      <p className="m-0 mt-1 text-sm text-ink-2">
                        <span className="verdict" data-o={s.outcome}>{OUTCOMES[s.outcome]}</span>
                        <span className="text-muted">, {s.paper}{s.year ? ` ${s.year}` : ""}</span>
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Tools */}
        <section id="tools" className="section band scroll-mt-[var(--nav-h)]">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-12 grid grid-cols-1 gap-y-4 md:grid-cols-12 md:items-end gap-x-[var(--gap-columns)]">
              <h2 className="md:col-span-6">Tools to try</h2>
              <p className="lead text-ink-2 m-0 md:col-span-5 md:col-start-8">
                My six most useful, in order. Each opens in your browser and is free to try. The{" "}
                <Link href="/work" className="link">Work page</Link> has the rest.
              </p>
            </div>
            <ol className="rows lg:col-span-12 m-0 p-0 list-none">
              {tools.map((tool, i) => (
                <li key={tool.title} className="py-7 grid grid-cols-[2.5rem_1fr] md:grid-cols-[3rem_minmax(0,1fr)_20rem] gap-x-3 md:gap-x-6 gap-y-4">
                  <span aria-hidden="true" className="font-display text-2xl leading-none text-accent tabular-nums pt-0.5">{i + 1}</span>
                  <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3>{tool.title}</h3>
                    <p className="meta m-0">{tool.status}</p>
                  </div>
                  <p className="text-ink-2 mt-2 m-0 max-w-[60ch]">{tool.description}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                    <Link href={tool.href} {...external(tool.href)} className="link">Open</Link>
                    {tool.githubUrl && (
                      <a href={tool.githubUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                        <FaGithub size={13} aria-hidden="true" /> Code
                      </a>
                    )}
                  </div>
                  </div>
                  <Link href={tool.href} {...external(tool.href)} tabIndex={-1} aria-hidden="true" className="col-start-2 md:col-start-3 md:row-start-1 block">
                    <Image
                      src={tool.image}
                      alt=""
                      width={960}
                      height={600}
                      sizes="(min-width: 768px) 320px, 90vw"
                      className="w-full h-auto rounded-md border border-rule-2 bg-paper-3 shadow-[0_1px_0_var(--color-rule)] transition-transform duration-200 hover:-translate-y-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ol>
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

        {/* Latest writing: one lead essay, two more beside it */}
        <section className="section">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
              <h2>Latest writing</h2>
              <Link href="/insights" className="link">All {articles.length} essays</Link>
            </div>
            <div className="grid grid-cols-1 gap-[var(--gap-columns)] lg:grid-cols-12">
              <Link href={lead.href} className="group lg:col-span-7 block border-t border-rule-2 pt-6">
                {lead.image && (
                  <Image src={lead.image} alt="" width={1344} height={768} sizes="(min-width: 1024px) 760px, 100vw" className="w-full h-auto rounded-[var(--radius-card)] bg-paper-3 mb-6" />
                )}
                <h3 className="text-3xl md:text-4xl max-w-[22ch] transition-colors duration-200 group-hover:text-accent">{lead.title}</h3>
                <p className="text-ink-2 mt-5 m-0 max-w-[60ch]">{lead.description}</p>
                <p className="meta mt-5 m-0">{`${lead.category}, ${lead.meta}`}</p>
              </Link>
              <div className="lg:col-span-5 grid content-start">
                {rest.map((article) => (
                  <Link key={article.href} href={article.href} className="group grid grid-cols-[7rem_1fr] gap-x-5 border-t border-rule-2 pt-6 pb-8">
                    {article.image ? (
                      <Image src={article.image} alt="" width={1344} height={768} sizes="112px" className="w-full h-auto rounded-md bg-paper-3 mt-1" />
                    ) : <span />}
                    <div>
                    <h3 className="transition-colors duration-200 group-hover:text-accent">{article.title}</h3>
                    <p className="text-ink-2 text-sm mt-3 m-0 line-clamp-3">{article.description}</p>
                    <p className="meta mt-3 m-0">{`${article.category}, ${article.meta}`}</p>
                    </div>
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
                reaches me fastest.
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 grid gap-6 justify-items-start">
              <a href="mailto:contact@nordneuron.com" className="btn">
                <Mail size={16} aria-hidden="true" /> Email me
              </a>
              <ul className="m-0 p-0 list-none grid gap-1">
                <li><a href="mailto:contact@nordneuron.com" className="link">contact@nordneuron.com</a></li>
                <li><a href="https://github.com/pankajlp" target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2"><FaGithub size={14} aria-hidden="true" />GitHub</a></li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
