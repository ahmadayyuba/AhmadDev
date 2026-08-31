import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../lib/motion";
import SectionHead from "./SectionHead";
import { PROJECTS, GITHUB, GITHUB_DISPLAY} from "../data/portofolio";
import type { Project } from "../data/portofolio";

const SIZE: Record<NonNullable<Project["size"]>, string> = {
  a: "lg:col-span-7",
  b: "lg:col-span-5",
  c: "lg:col-span-5 lg:mt-10",
  d: "lg:col-span-7 lg:mt-10",
};

/* pola komposisi asimetris — berulang otomatis berapa pun jumlah project */
const PATTERN: Array<NonNullable<Project["size"]>> = ["a", "b", "c", "d"];

export default function Projects() {
  /* jumlah & rentang tahun dihitung otomatis dari data */
  const years = PROJECTS.map((p) => Number(p.year.slice(0, 4))).filter(
    (y) => !Number.isNaN(y)
  );
  const range = years.length
    ? `${Math.min(...years)} — ${Math.max(...years)}`
    : "";
  const note = `${String(PROJECTS.length).padStart(2, "0")} projects${range ? ` / ${range}` : ""}`;

  return (
    <section id="projects" className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <SectionHead num="04" title="Selected Work" note={note} />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid grid-cols-1 gap-6 md:gap-9 lg:grid-cols-12"
        >
          {PROJECTS.map((project, i) => {
            const sizeKey = project.size ?? PATTERN[i % PATTERN.length];
            const isExternal = project.link.startsWith("http");

            return (
              <motion.article
                key={project.num}
                variants={fadeUp}
                className={`group flex flex-col border-2 border-ink bg-paper shadow-brutal transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-xl ${SIZE[sizeKey]}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-ink bg-ink">
                  <span className="absolute left-0 top-0 z-10 border-b-2 border-r-2 border-ink bg-paper px-3 py-1.5 font-mono text-xs tracking-[0.12em]">
                    {project.num}
                  </span>
                  <img
                    src={project.img}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale-[20%] transition-transform duration-[1600ms] ease-out group-hover:scale-110 dark:brightness-90"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-extrabold tracking-tight md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm text-ink/70 md:text-[0.94rem]">{project.desc}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border-2 border-ink bg-paper px-3 py-1 font-mono text-[0.7rem] tracking-wide transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--color-ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t-2 border-ink pt-4">
                    <span className="font-mono text-[0.7rem] tracking-[0.14em] text-ink/60">
                      {project.year}
                    </span>
                    <a
                      href={project.link}
                      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] shadow-brutal-sm transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-ink hover:shadow-brutal"
                    >
                      {project.cta}
                      <span className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <p className="mt-12 flex flex-wrap gap-1 font-mono text-xs uppercase tracking-[0.14em] text-ink/60">
          More experiments live on GitHub —
            <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 font-semibold text-ink underline-offset-4 hover:underline"
            >
            @ahmaddev ↗
          </a>
        </p>
      </div>
    </section>
  );
}