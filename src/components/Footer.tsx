import { GITHUB, LINKEDIN } from "../data/portofolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="overflow-hidden border-t-2 border-ink pb-8 pt-9">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink/60">
            © {year} Ahmad — Designed &amp; built by hand, no template.
          </span>
          <nav className="flex gap-6" aria-label="Footer">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="border-b-2 border-transparent font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-ink">
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="border-b-2 border-transparent font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-ink">
              LinkedIn
            </a>
            <a href="#top" className="border-b-2 border-transparent font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-ink">
              Back to Top ↑
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}