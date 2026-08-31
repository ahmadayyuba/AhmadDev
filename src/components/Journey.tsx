import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../lib/motion";
import SectionHead from "./SectionHead";
import { JOURNEY } from "../data/portofolio";

export default function Journey() {
  return (
    <section id="journey" className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <SectionHead num="05" title="The Journey" note="Still early — on purpose" />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative ml-1 border-l-2 border-ink"
        >
          {JOURNEY.map((item) => (
            <motion.div
              key={item.year}
              variants={fadeUp}
              className="relative pb-10 pl-10 last:pb-0"
            >
              <span
                className={`absolute -left-[7px] top-1.5 h-3 w-3 border-2 border-ink ${
                  item.now ? "animate-pulse bg-accent" : "bg-paper"
                }`}
                aria-hidden="true"
              />

              <span
                className={`inline-block border-2 border-ink px-3 py-1 font-mono text-xs tracking-[0.14em] shadow-brutal-sm ${
                  item.now ? "bg-accent text-accent-ink" : "bg-paper"
                }`}
              >
                {item.year}
              </span>

              <div className="mt-4 max-w-2xl border-2 border-ink bg-paper p-5 shadow-brutal-sm transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal md:p-6">
                <h3 className="font-display text-lg font-extrabold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink/70 md:text-[0.94rem]">{item.desc}</p>
                {item.link && (
                  <a
                    href={item.link.href}
                    className="mt-2 inline-block font-semibold underline-offset-4 hover:underline"
                  >
                    {item.link.label}
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}