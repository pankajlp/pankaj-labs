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
        <section className="wrap pt-14 pb-8 md:pt-20 md:pb-10">
          <h1>Research log</h1>
          <p className="lead mt-5 text-ink-2 prose-measure">
            I rerun published analyses from the data and code their authors shared, then check whether the claims
            follow. Each entry says what reproduced, what didn&apos;t, and where it stands. Finished reruns are public, so
            anyone can check my work too.
          </p>
        </section>

        <section className="wrap pb-[var(--section-gap-s)]">
          <div className="overflow-x-auto">
            <table className="ledger">
              <thead>
                <tr>
                  <th scope="col">Study</th>
                  <th scope="col">Result</th>
                  <th scope="col" className="hidden md:table-cell">Status</th>
                  <th scope="col" className="hidden md:table-cell">Updated</th>
                </tr>
              </thead>
              <tbody>
                {studies.map((s) => (
                  <tr key={s.slug} className="align-top">
                    <td className="max-w-[28rem]">
                      <Link href={`/research/${s.slug}`} className="link text-base">
                        {s.title}
                      </Link>
                      <p className="meta m-0 mt-1">
                        {s.paper}
                        {s.year ? `, ${s.year}` : ""} · {s.field}
                      </p>
                    </td>
                    <td className="max-w-[22rem]">
                      <p className="m-0 verdict" data-o={s.outcome}>{OUTCOMES[s.outcome]}</p>
                      <p className="m-0 mt-1 text-ink-2">{s.verdict}</p>
                    </td>
                    <td className="hidden md:table-cell whitespace-nowrap text-ink-2">{CONTACT[s.contact]}</td>
                    <td className="hidden md:table-cell whitespace-nowrap text-ink-2">{formatDate(s.updated)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="meta mt-6 prose-measure">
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
