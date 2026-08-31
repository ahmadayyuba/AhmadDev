import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../lib/motion";
import SectionHead from "./SectionHead";

const INFO_CARDS = [
  { num: "a.", label: "Location", value: "Based in Indonesia" },
  { num: "b.", label: "Role", value: "Front-End Developer" },
  { num: "c.", label: "Currently Learning", value: "Node.js · REST APIs" },
];

const FACTS: Array<[string, string]> = [
  ["4+", "Projects built"],
  ["500+", "Hours of learning"],
  ["∞", "Curiosity"],
];

export default function About() {
  return (
    <section id="about" className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <SectionHead num="02" title="About Me" note="Editorial / 2026" />

        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* kiri — sticky */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="lg:sticky lg:top-24"
          >
            <motion.h3
              variants={fadeUp}
              className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl"
            >
              A developer with a{" "}
              <em className="bg-[linear-gradient(transparent_62%,var(--color-accent)_62%)] not-italic">
                designer&apos;s eye
              </em>{" "}
              and a learner&apos;s mindset.
            </motion.h3>

            <motion.p variants={fadeUp} className="mt-6 max-w-[52ch] text-ink/70">
              I&apos;m Ahmad — a junior front-end developer from Indonesia. I got
              into code because I wanted to build the interfaces I kept
              sketching, and I stayed because I fell in love with the
              problem-solving.
            </motion.p>

            <motion.p variants={fadeUp} className="mt-4 max-w-[52ch] text-ink/70">
              My approach is simple: understand the problem, respect the design,
              write code that&apos;s readable enough for the next person. I care
              about semantic markup, honest spacing, and interfaces that load
              fast and make sense.
            </motion.p>

            <motion.p variants={fadeUp} className="mt-4 max-w-[52ch] text-ink/70">
              Right now I&apos;m deepening my JavaScript fundamentals, building
              projects with React, and slowly working my way toward the backend.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-8 border-t-2 border-ink pt-5"
            >
              {FACTS.map(([n, label]) => (
                <div key={label}>
                  <b className="block font-display text-2xl font-black leading-none">{n}</b>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/60">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* kanan — foto + kartu info */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="flex flex-col gap-5"
          >
            <motion.figure variants={fadeUp} className="border-2 border-ink bg-paper shadow-brutal">
              <div className="overflow-hidden border-b-2 border-ink">
                <img
                  src="/public/project/test.jpg"
                  alt="Ahmad's workspace"
                  loading="lazy"
                  className="w-full transition-transform duration-[6000ms] ease-out hover:scale-[1.07] dark:brightness-90 object-cover"
                />
              </div>
              <figcaption className="flex justify-between px-4 py-2.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink/60">
                <span>fig. 02 — the desk</span>
                <span>IDN / GMT+7</span>
              </figcaption>
            </motion.figure>

            {INFO_CARDS.map((card) => (
              <motion.div
                key={card.num}
                variants={fadeUp}
                className="flex items-center gap-4 border-2 border-ink bg-paper p-4 shadow-brutal-sm transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal"
              >
                <span className="font-mono text-xs text-ink/40">{card.num}</span>
                <div>
                  <span className="block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/60">
                    {card.label}
                  </span>
                  <span className="font-display text-base font-extrabold tracking-tight">
                    {card.value}
                  </span>
                </div>
              </motion.div>
            ))}

            {/* kartu status — bg sage, teks selalu gelap */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-4 border-2 border-ink bg-accent p-4 text-accent-ink shadow-brutal-sm transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal"
            >
              <span className="font-mono text-xs opacity-50">d.</span>
              <div>
                <span className="block font-mono text-[0.62rem] uppercase tracking-[0.14em] opacity-70">
                  Status
                </span>
                <span className="font-display text-base font-extrabold tracking-tight">
                  Open to Opportunities
                </span>
              </div>
              <span className="ml-auto h-3 w-3 animate-pulse bg-accent-ink" aria-hidden="true" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}