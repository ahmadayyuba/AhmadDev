import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../lib/motion";
import SectionHead from "./SectionHead";
import { SKILL_GROUPS } from "../data/portofolio";

const OFFSETS = ["", "md:mt-8", "md:mt-16"];

export default function Skills() {
  return (
    <section id="skills" className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <SectionHead num="03" title="Skill Set" note="The toolbox, honestly rated" />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              variants={fadeUp}
              className={`border-2 border-ink p-6 shadow-brutal transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg ${
                group.accent ? "bg-accent text-accent-ink" : "bg-paper"
              } ${OFFSETS[i] ?? ""}`}
            >
              <div className="mb-5 flex items-baseline justify-between border-b-2 border-ink pb-3">
                <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
                  {group.title}
                </h3>
                <span className={`font-mono text-xs ${group.accent ? "opacity-70" : "text-ink/60"}`}>
                  ({String(group.skills.length).padStart(2, "0")})
                </span>
              </div>
              <ul className="space-y-2.5">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-3">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 ${
                        group.accent ? "border-2 border-accent-ink bg-accent" : "bg-ink"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-medium">{skill.name}</span>
                    <span
                      className={`ml-auto font-mono text-[0.62rem] uppercase tracking-[0.1em] ${
                        group.accent ? "opacity-70" : "text-ink/60"
                      }`}
                    >
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-9 font-mono text-xs uppercase tracking-[0.14em] text-ink/40">
          — <b className="text-ink">No colorful badges here.</b> Just the tools I actually reach for.
        </p>
      </div>
    </section>
  );
}