import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/motion";
import Scramble from "./Scramble";
import Marquee from "./Marquee";
import ButtonLink from "./ButtonLink";

export default function Hero() {
  return (
    <section id="top" className="pt-[calc(4rem+clamp(3rem,7vw,5.5rem))]">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* ===== kiri: headline ===== */}
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p
              variants={fadeUp}
              className="mb-7 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]"
            >
              <span className="h-0.5 w-9 bg-ink" aria-hidden="true" />
              (01) — Hello, World
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-display text-[clamp(2.9rem,8vw,5.9rem)] font-black uppercase leading-[0.96] tracking-[-0.03em]"
            >
              Hi, I&apos;m
              <br />
              <span className="inline-block -rotate-1 border-2 border-ink bg-accent px-2 text-accent-ink shadow-brutal">
                <Scramble text="Ahmad." />
              </span>
              <span
                className="ml-1 inline-block h-[0.75em] w-[0.12em] animate-blink bg-ink"
                aria-hidden="true"
              />
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-[34ch] font-display text-lg font-bold leading-snug md:text-xl"
            >
              Junior Front-End Developer building clean, functional, and
              thoughtful digital experiences.
            </motion.p>

            <motion.p variants={fadeUp} className="mt-5 max-w-[52ch] text-ink/70">
              I focus on web development and pixel-honest UI implementation —
              turning designs into interfaces that feel fast, readable, and
              intentional. Every day is a commit toward becoming a better
              software engineer.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="#projects" variant="ink">
                View My Work <span aria-hidden="true">↓</span>
              </ButtonLink>
              <ButtonLink href="#contact" variant="accent">
                Let&apos;s Connect <span aria-hidden="true">→</span>
              </ButtonLink>
            </motion.div>

            <motion.ul
              variants={fadeUp}
              className="mt-11 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.14em] text-ink/70"
            >
              {["Based in Indonesia", "GMT+7", "Open to opportunities"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 border-2 border-ink bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* ===== kanan: papan komposisi ===== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
            className="relative mx-auto mt-6 w-full max-w-[420px] lg:mt-2 lg:justify-self-end"
            aria-hidden="true"
          >
            {/* stamp berputar — warna via CSS variables */}
            <svg
              className="absolute -right-3 -top-11 z-20 h-24 w-24 animate-spin-slow md:h-28 md:w-28"
              viewBox="0 0 120 120"
            >
              <defs>
                <path
                  id="stamp-circle"
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <circle
                cx="60" cy="60" r="58" strokeWidth="2"
                style={{ fill: "var(--color-paper)", stroke: "var(--color-ink)" }}
              />
              <circle
                cx="60" cy="60" r="30" strokeWidth="2"
                style={{ fill: "var(--color-accent)", stroke: "var(--color-ink)" }}
              />
              <text
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="10.5"
                letterSpacing="2.5"
                style={{ fill: "var(--color-accent-ink)" }}
              >
                <textPath href="#stamp-circle">
                  OPEN TO WORK • FRONT-END DEV • OPEN TO WORK •
                </textPath>
              </text>
              <rect x="54" y="54" width="12" height="12" style={{ fill: "var(--color-accent-ink)" }} />
            </svg>

            {/* code card */}
            <div className="relative z-10 -rotate-[1.5deg] border-2 border-ink bg-paper shadow-brutal transition-transform duration-300 hover:-translate-y-1 hover:rotate-0">
              <div className="flex items-center gap-2 border-b-2 border-ink px-4 py-2.5">
                <span className="h-3 w-3 rounded-full border-2 border-ink bg-accent" />
                <span className="h-3 w-3 rounded-full border-2 border-ink bg-paper" />
                <span className="h-3 w-3 rounded-full border-2 border-ink bg-paper" />
                <span className="ml-auto font-mono text-[0.68rem] tracking-[0.12em] text-ink/60">
                  hello.js
                </span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[0.8rem] leading-loose">
                <code>
                  <span className="text-ink/40">{"// currently building"}</span>
                  {"\n"}
                  {"const developer = {"}
                  {"\n  name: "}
                  <span className="border border-ink bg-accent px-1 text-accent-ink">{'"Ahmad"'}</span>
                  {",\n  role: "}
                  <span className="border border-ink bg-accent px-1 text-accent-ink">{'"Front-End Dev"'}</span>
                  {",\n  focus: "}
                  <span className="border border-ink bg-accent px-1 text-accent-ink">{'"clean & functional"'}</span>
                  {",\n  openToWork: "}
                  <b>true</b>
                  {"\n};"}
                </code>
              </pre>
            </div>

            {/* shape tiles */}
            <div className="relative z-0 -mt-6 ml-10 grid grid-cols-4 gap-3">
              <div className="grid aspect-square place-items-center border-2 border-ink bg-accent shadow-brutal-sm transition-transform duration-200 hover:-translate-y-1 hover:-rotate-3">
                <svg className="h-1/2 w-1/2" viewBox="0 0 24 24" style={{ fill: "var(--color-accent-ink)" }}>
                  <path d="M12 0l2.6 8.1L23 8.3l-6.7 5 2.5 8.2L12 16.6l-6.8 4.9 2.5-8.2L1 8.3l8.4-.2z" />
                </svg>
              </div>
              <div className="grid aspect-square place-items-center border-2 border-ink bg-paper shadow-brutal-sm transition-transform duration-200 hover:-translate-y-1 hover:rotate-3">
                <svg className="h-1/2 w-1/2 text-ink" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                </svg>
              </div>
              <div className="grid aspect-square place-items-center border-2 border-ink bg-paper shadow-brutal-sm transition-transform duration-200 hover:-translate-y-1 hover:-rotate-3">
                <svg className="h-1/2 w-1/2" viewBox="0 0 24 24" style={{ fill: "var(--color-ink)" }}>
                  <path d="M12 3L22 21H2z" />
                </svg>
              </div>
              <div className="grid aspect-square place-items-center border-2 border-ink bg-accent shadow-brutal-sm transition-transform duration-200 hover:-translate-y-1 hover:rotate-3">
                <svg className="h-1/2 w-1/2" viewBox="0 0 24 24" fill="none" style={{ stroke: "var(--color-accent-ink)" }} strokeWidth="2.5">
                  <path d="M6 18L18 6M9 6h9v9" />
                </svg>
              </div>
            </div>
            <p className="mt-5 text-right font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink/40">
              fig. 01 — build in progress
            </p>
          </motion.div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}