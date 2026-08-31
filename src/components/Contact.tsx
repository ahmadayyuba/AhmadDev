import { motion } from "framer-motion";
import { viewport } from "../lib/motion";
import SectionHead from "./SectionHead";
import ButtonLink from "./ButtonLink";
import { CONTACT_ROWS, EMAIL } from "../data/portofolio";

export default function Contact() {
  return (
    <section id="contact" className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="-rotate-[0.4deg] border-2 border-ink bg-accent p-7 text-accent-ink shadow-brutal-lg md:p-14"
        >
          <SectionHead num="06" title="Contact" note="Replies within 24h" />

          <h3 className="font-display text-[clamp(2.4rem,6.5vw,5rem)] font-black uppercase leading-[0.98] tracking-[-0.03em]">
            Let&apos;s build
            <br />
            <span className="inline-block border-2 border-ink text-ink px-2 shadow-brutal-sm">
              something.
            </span>
          </h3>

          <p className="mt-6 max-w-[46ch] opacity-80">
            Open to internships, junior roles, freelance slices, or just a
            conversation about the web. If you&apos;re building something
            thoughtful, I&apos;d love to hear about it.
          </p>

          <div className="mt-10 border-t-2 border-ink">
            {CONTACT_ROWS.map((row) => (
              <a
                key={row.label}
                href={row.href}
                {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group/row relative grid grid-cols-1 gap-1 border-b-2 border-ink px-2 py-4 transition-colors duration-200 hover:bg-accent-soft md:grid-cols-[9rem_1fr_auto] md:items-center md:gap-4"
              >
                <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] opacity-70">
                  {row.label}
                </span>
                <span className="break-all font-display text-lg font-extrabold tracking-tight md:text-xl">
                  {row.value}
                </span>
                <span className="font-mono transition-transform duration-200 group-hover/row:-translate-y-1 group-hover/row:translate-x-1 md:justify-self-end">
                  ↗
                </span>
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <ButtonLink href={`mailto:${EMAIL}`} variant="ink">
              Say Hello <span aria-hidden="true">→</span>
            </ButtonLink>
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] opacity-70">
              No spam. No forms. Just email.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}