import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ResearchFlow from "../../components/ResearchFlow";
import { getStudies, getStudy, OUTCOMES, CONTACT, formatDate } from "../../lib/research";

export const dynamicParams = false;

export function generateStaticParams() {
  return getStudies().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getStudy(slug);
  return s ? { title: `${s.title} — Research log`, description: s.plain } : {};
}

export default async function StudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getStudy(slug);
  if (!s) notFound();

  // Two more rechecks to read next, teased by their opening sentence only.
  const all = getStudies();
  const at = all.findIndex((x) => x.slug === s.slug);
  const more = [all[(at + 1) % all.length], all[(at + 2) % all.length]].filter((x) => x.slug !== s.slug);
  const opening = (text: string) => text.split(/(?<=\.)\s/)[0];

  const facts: [string, React.ReactNode][] = [
    ["Paper", s.doi ? <a className="link" href={`https://doi.org/${s.doi}`}>{s.paper}{s.year ? `, ${s.year}` : ""}</a> : `${s.paper}${s.year ? `, ${s.year}` : ""}`],
    ["Result", <><span className="verdict" data-o={s.outcome}>{OUTCOMES[s.outcome]}</span><span className="block mt-1">{s.verdict}</span></>],
    ["Status", CONTACT[s.contact]],
    ["Code and data", s.repo ? <a className="link" href={s.repo}>{s.repo.replace("https://", "")}</a> : "Not public yet"],
    ["Dates", `Started ${formatDate(s.started)}, updated ${formatDate(s.updated)}`],
  ];

  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <article className="wrap pt-14 md:pt-20 pb-[var(--section-gap-s)]">
          <p className="meta m-0">
            <Link href="/research" className="link">Research log</Link> · {s.field}
          </p>
          <h1 className="mt-4 max-w-[24ch]">{s.title}</h1>
          <p className="lead mt-6 text-ink-2 prose-measure">{s.plain}</p>

          <div className="mt-12">
            <ResearchFlow steps={s.flow} outcome={s.outcome} />
          </div>

          <div className="research-body prose-measure mt-14" dangerouslySetInnerHTML={{ __html: s.html }} />

          {s.technical && (
            <details className="research-tech prose-measure mt-14">
              <summary>For specialists: the technical detail</summary>
              <div className="research-body" dangerouslySetInnerHTML={{ __html: s.technical }} />
            </details>
          )}

          <dl className="mt-14 grid grid-cols-1 md:grid-cols-[12rem_1fr] gap-x-[var(--gap-columns)] border-t border-rule">
            {facts.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="meta pt-4 md:pb-4 md:border-b border-rule">{k}</dt>
                <dd className="m-0 pb-4 pt-1 md:pt-4 border-b border-rule">{v}</dd>
              </div>
            ))}
          </dl>

          {s.log && (
            <section className="prose-measure mt-12">
              <h2 className="text-xl">Log</h2>
              <div className="research-body mt-3" dangerouslySetInnerHTML={{ __html: s.log }} />
            </section>
          )}
          {more.length > 0 && (
            <aside className="mt-20 border-t border-rule-2 pt-10" aria-labelledby="next-recheck">
              <h2 id="next-recheck" className="text-2xl md:text-3xl">Another recheck</h2>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-[var(--gap-columns)] gap-y-6">
                {more.map((m) => (
                  <Link key={m.slug} href={`/research/${m.slug}`} className="group block rounded-[var(--radius-card)] border border-rule-2 bg-paper-2 p-6 transition-colors duration-200 hover:border-accent">
                    <p className="meta m-0">{m.field}</p>
                    <h3 className="mt-2 transition-colors duration-200 group-hover:text-accent">{m.title}</h3>
                    <p className="text-ink-2 mt-3 m-0">{opening(m.plain)}</p>
                    <p className="mt-4 m-0 text-sm font-semibold text-accent">Does it hold up?</p>
                  </Link>
                ))}
              </div>
            </aside>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
