import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS } from "../data/portofolio";
import ThemeToggle from "./ThemeToggle";

const SPY_IDS = ["about", "skills", "projects", "journey"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SPY_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkBase =
    "block border-2 border-transparent px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-ink";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-paper transition-shadow ${
        scrolled ? "shadow-nav" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 md:px-10">
        {/* brand */}
        <a href="#top" className="flex items-center gap-2.5" aria-label="Ahmad — home">
          <span className="grid h-9 w-9 place-items-center border-2 border-ink bg-accent font-display text-lg font-black text-accent-ink shadow-brutal-sm transition-transform hover:-rotate-6">
            A
          </span>
          <span className="font-display text-base font-extrabold tracking-tight">
            ahmad.dev
          </span>
        </a>

        {/* kanan: nav + toggle + burger */}
        <div className="flex items-center gap-2.5">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`${linkBase} ${
                      active === item.href.slice(1)
                        ? "border-ink bg-accent text-accent-ink shadow-brutal-xs"
                        : ""
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="ml-2 block border-2 border-ink bg-ink px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-paper shadow-brutal-sm transition-colors hover:bg-accent hover:text-accent-ink"
                >
                  Contact ↗
                </a>
              </li>
            </ul>
          </nav>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border-2 border-ink bg-paper shadow-brutal-sm md:hidden"
          >
            <span className={`h-0.5 w-[18px] bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-0.5 w-[18px] bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-[18px] bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-x-0 top-16 border-b-2 border-ink bg-paper px-5 pb-6 pt-2 md:hidden"
          >
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.href} className="border-b border-ink/15">
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block px-2 py-3.5 font-mono text-sm uppercase tracking-[0.14em]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-4 block border-2 border-ink bg-ink px-3 py-3 text-center font-mono text-sm uppercase tracking-[0.14em] text-paper shadow-brutal-sm"
                >
                  Contact ↗
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}