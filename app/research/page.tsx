import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getStudies, OUTCOMES, CONTACT, formatDate } from "../lib/research";

export const metadata: Metadata = {
  title: "Research log — Pankaj Kumar",
  description:
    "Independent reruns of published analyses from the authors' own data and code: what reproduced, what didn't, and where each one stands.",
};

export default function ResearchPage() {
  const studies = getStudies();
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <div className="scene scene-research">
          <section className="wrap pt-14 pb-8 md:pt-20 md:pb-10">
            <h1>Research log</h1>
            <p className="lead mt-5 text-ink-2 prose-measure">
              I take published studies and rerun them from the data and code their authors shared, to see whether the
              findings hold. Each one is written up in plain language, with a diagram of how the check worked, and the
              technical detail for specialists underneath. Finished reruns are public, so anyone can check my work too.
            </p>
          </section>
        </div>

        <section className="wrap pb-[var(--section-gap-s)]">
          <ol className="m-0 p-0 list-none border-t border-rule-2">
            {studies.map((s) => (
              <li key={s.slug} className="border-b border-rule">
                <Link href={`/research/${s.slug}`} className="group grid grid-cols-1 md:grid-cols-12 gap-x-[var(--gap-columns)] gap-y-3 py-8 md:py-10">
                  <div className="md:col-span-3">
                    <p className="meta m-0">{s.field}</p>
                    <p className="meta m-0 mt-1">Updated {formatDate(s.updated)}</p>
                  </div>
                  <div className="md:col-span-9 max-w-[62ch]">
                    <h2 className="text-2xl md:text-3xl transition-colors duration-200 group-hover:text-accent">{s.title}</h2>
                    <p className="text-ink-2 mt-3 m-0">{s.plain}</p>
                    <p className="mt-4 m-0 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                      <span className="verdict" data-o={s.outcome}>{OUTCOMES[s.outcome]}</span>
                      <span className="text-ink-2">{CONTACT[s.contact] !== "—" ? CONTACT[s.contact] : ""}</span>
                      <span className="meta">
                        {s.paper}
                        {s.year ? `, ${s.year}` : ""}
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
          <p className="meta mt-8 prose-measure">
            &ldquo;Holds up&rdquo; means the main claim survived the rerun and a stricter test. &ldquo;Partly
            holds&rdquo; means the analysis reproduces but some claims are overstated or don&apos;t follow from it.
            &ldquo;Does not hold&rdquo; means the result goes away once a data problem is fixed. Found a mistake?
            Open an issue on the study&apos;s repository.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
