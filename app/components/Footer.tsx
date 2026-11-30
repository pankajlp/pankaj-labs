import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { Mail } from "lucide-react";

const LINKS = [
  { label: "Work", href: "/work" },
  { label: "Tools", href: "/#tools" },
  { label: "Writing", href: "/insights" },
  { label: "About", href: "/about" },
];

// Same footer as nordneuron.com: a mast, the wordmark over the links.
export default function Footer() {
  return (
    <footer className="border-t border-rule bg-paper">
      <div className="wrap pt-20 pb-10">
        <p className="m-0 font-display font-semibold leading-none text-[clamp(3rem,10vw,8.5rem)] text-ink select-none" style={{ letterSpacing: "var(--tracking-display)" }}>
          Pankaj Kumar
        </p>
        <div className="mt-12 pt-6 border-t border-rule flex flex-col md:flex-row md:items-center justify-between gap-6">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-2 -ml-3">
            {LINKS.map((link) => (
              <Link key={link.label} href={link.href} className="nav-link">{link.label}</Link>
            ))}
            <a href="https://nordneuron.com" className="nav-link">NordNeuron</a>
          </nav>
          <div className="flex items-center gap-1 -ml-3 md:ml-0">
            <a href="https://github.com/pankajlp" target="_blank" rel="noopener noreferrer" aria-label="Pankaj Kumar on GitHub" className="nav-link"><FaGithub size={18} aria-hidden="true" /></a>
            <a href="mailto:contact@nordneuron.com" aria-label="Email" className="nav-link"><Mail size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <p className="meta mt-6 mb-0">© {new Date().getFullYear()} Pankaj Kumar. Freight AI work lives at <a href="https://nordneuron.com" className="link">nordneuron.com</a>.</p>
      </div>
    </footer>
  );
}
