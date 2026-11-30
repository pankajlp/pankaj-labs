import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    <main className="min-h-screen bg-[#0c0b0a] text-[#efe9df] overflow-hidden">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 pt-40 pb-28">
        <section className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold font-syne tracking-tight text-[#f2ede3] leading-[1.02]">
            Work
          </h1>
          <p className="mt-8 text-[#a89f8f] text-base md:text-lg leading-relaxed font-light">
            Research that checks whether published results hold up, AI systems that run on my own machine, and
            products built for real people. Code and data are public wherever I can share them.
          </p>
          <nav aria-label="Sections" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-widest">
            {workGroups.map((group) => (
              <a key={group.id} href={`#${group.id}`} className="text-[#a89f8f] hover:text-[#c8a86b]">
                {group.title}
              </a>
            ))}
          </nav>
        </section>

        {workGroups.map((group) => (
          <section key={group.id} id={group.id} className="mt-24 scroll-mt-28">
            <div className="max-w-3xl">
              <h2 className="text-2xl md:text-3xl font-bold font-syne tracking-tight text-[#f2ede3]">{group.title}</h2>
              <p className="mt-3 text-[#8a8175] font-light leading-relaxed">{group.intro}</p>
            </div>

            <ul className="mt-8 m-0 p-0 list-none divide-y divide-white/10 border-y border-white/10">
              {group.items.map((item) => (
                <li key={item.title} className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-10 gap-y-3 py-7">
                  <div>
                    <h3 className="text-lg md:text-xl font-syne font-bold tracking-tight text-[#f2ede3]">{item.title}</h3>
                    <p className="mt-2 text-[#c8a86b] font-syne text-[10px] uppercase tracking-widest">{item.status}</p>
                  </div>
                  <div>
                    <p className="text-[#a89f8f] text-sm md:text-base font-light leading-relaxed m-0">{item.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-widest">
                      {item.links.map((link) =>
                        isExternal(link.href) ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[#f2ede3] hover:text-[#c8a86b]"
                          >
                            {link.label} <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link key={link.href} href={link.href} className="inline-flex items-center gap-1.5 text-[#f2ede3] hover:text-[#c8a86b]">
                            {link.label} <ArrowUpRight size={13} aria-hidden="true" />
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Footer />
    </main>
  );
}
