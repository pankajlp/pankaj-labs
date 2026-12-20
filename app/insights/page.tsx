import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { articles } from "../lib/insights";

export const metadata: Metadata = {
  title: "Writing — Pankaj Kumar",
  description: "Essays and field notes on AI agents, LLM engineering, AI governance and what AI means for work.",
};

// A compact, full-width index: category and date on the left, title and a
// two-line summary in the middle, and the essay's cover photo on the right.
export default function InsightsPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <div className="scene scene-writing">
          <section className="wrap pt-14 pb-8 md:pt-20 md:pb-10">
            <h1>Writing</h1>
            <p className="lead mt-5 text-ink-2">
              {articles.length} essays and field notes on AI agents, LLM engineering, AI governance and what AI means for
              work.
            </p>
          </section>
        </div>

        <section className="wrap pb-[var(--section-gap-s)]">
          <ol className="rows m-0 p-0 list-none">
            {articles.map((article) => {
              const [date, readTime] = article.meta.split(" · ");
              return (
                <li key={article.href}>
                  <Link
                    href={article.href}
                    className="group grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-2 py-5 md:grid-cols-12 transition-colors duration-200 hover:bg-paper-2"
                  >
                    <div className="md:col-span-3 flex flex-wrap gap-x-3 gap-y-0.5 md:block">
                      <p className="m-0 text-sm font-semibold text-ink">{article.category}</p>
                      <p className="meta m-0 md:mt-1">
                        {date}
                        {readTime ? `, ${readTime}` : ""}
                      </p>
                    </div>
                    <div className="md:col-span-7">
                      <h2 className="text-xl leading-snug max-w-none transition-colors duration-200 group-hover:text-accent-2">
                        {article.title}
                      </h2>
                      <p className="text-ink-2 mt-1.5 m-0 max-w-[90ch] line-clamp-2">{article.description}</p>
                    </div>
                    {article.image && (
                      <div className="hidden md:block md:col-span-2 self-start">
                        <Image src={article.image} alt="" width={1344} height={768} sizes="200px" className="w-full h-auto rounded-[var(--radius-card)] bg-paper-3" />
                      </div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
