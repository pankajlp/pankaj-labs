"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { articles } from "../lib/insights";

// The cover photo for the essay at the current URL, from app/lib/insights.ts.
// Every essay page renders <EssayCover /> under its byline; essays without an
// image render nothing.
export default function EssayCover() {
  const pathname = usePathname();
  const article = articles.find((a) => a.href === pathname);
  if (!article?.image) return null;
  return (
    <figure className="mt-10 mb-0 mx-0">
      <Image
        src={article.image}
        alt=""
        width={1344}
        height={768}
        priority
        sizes="(min-width: 768px) 768px, 100vw"
        className="w-full h-auto rounded-[var(--radius-card)] bg-paper-3"
      />
    </figure>
  );
}
