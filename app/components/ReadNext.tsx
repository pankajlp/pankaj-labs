"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { articles } from "../lib/insights";

// End of every essay: the next two essays, each with its cover and opening line,
// so a reader who finishes one has somewhere to go.
export default function ReadNext() {
  const pathname = usePathname();
  const i = articles.findIndex((a) => a.href === pathname);
  if (i < 0) return null;
  const next = [articles[(i + 1) % articles.length], articles[(i + 2) % articles.length]];
  return (
    <aside className="mt-20 border-t border-rule-2 pt-10" aria-labelledby="read-next">
      <h2 id="read-next" className="text-2xl md:text-3xl">Keep reading</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {next.map((a) => (
          <Link key={a.href} href={a.href} className="group block">
            {a.image && (
              <Image src={a.image} alt="" width={1344} height={768} sizes="(min-width: 768px) 380px, 100vw" className="w-full h-auto rounded-[var(--radius-card)] bg-paper-3" />
            )}
            <p className="meta mt-4 m-0">{a.category}</p>
            <h3 className="mt-1 transition-colors duration-200 group-hover:text-accent">{a.title}</h3>
            <p className="text-ink-2 text-sm mt-2 m-0 line-clamp-2">{a.description}</p>
          </Link>
        ))}
      </div>
    </aside>
  );
}
