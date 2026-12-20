import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { workGroups } from "../lib/work";

export const metadata: Metadata = {
  title: "Work — Pankaj Kumar",
  description:
    "Research rechecking published studies, ML and biology papers, local AI builds, live products and free courses by Pankaj Kumar.",
};

const isExternal = (href: string) => href.startsWith("http");

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <div className="scene scene-work">
          <section className="wrap pt-16 pb-10 md:pt-24 md:pb-14">
            <h1>Work</h1>
            <p className="lead mt-6 text-ink-2">
              Research that checks whether published results hold up, AI systems that run on my own machine, and products
              built for real people. Code and data are public wherever I can share them.
            </p>
            <nav aria-label="Sections" className="mt-8 flex flex-wrap gap-x-1 -ml-2">
              {workGroups.map((group) => (
                <a key={group.id} href={`#${group.id}`} className="nav-link">
                  {group.title}
                </a>
              ))}
            </nav>
          </section>
        </div>

        {workGroups.map((group, i) => (
          <section key={group.id} id={group.id} className={`section scroll-mt-[var(--nav-h)] ${i % 2 === 0 ? "band" : ""}`}>
            <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2>{group.title}</h2>
                <p className="lead text-ink-2 mt-5">{group.intro}</p>
              </div>
              <ul className="rows lg:col-span-8 m-0 p-0 list-none">
                {group.items.map((item) => (
                  <li key={item.title} className="py-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3>{item.title}</h3>
                      <p className="meta m-0">{item.status}</p>
                    </div>
                    <p className="text-ink-2 mt-2 m-0 max-w-[62ch]">{item.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                      {item.links.map((link) =>
                        isExternal(link.href) ? (
                          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                            {link.label}
                          </a>
                        ) : (
                          <Link key={link.href} href={link.href} className="link">
                            {link.label}
                          </Link>
                        )
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
