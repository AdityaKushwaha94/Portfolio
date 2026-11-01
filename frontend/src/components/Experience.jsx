import { experience } from "../data";
import Reveal from "./Reveal";
import Section from "./Section";

const Experience = () => (
  <Section id="experience" label="Experience" title="Where I've worked">
    <div className="space-y-14">
      {experience.map((job, jobIndex) => {
        const current = job.period.includes("Present");
        return (
          <article key={job.company} className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-10">
            <Reveal>
              <p className="font-mono text-sm text-zinc-500 dark:text-zinc-400">{job.period}</p>
              {job.location && <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{job.location}</p>}
            </Reveal>

            <div className="relative md:border-l md:border-zinc-200 md:pl-8 dark:md:border-zinc-800">
              <span className="absolute -left-[6px] top-1.5 hidden h-[11px] w-[11px] md:flex" aria-hidden="true">
                {current && <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-50 motion-safe:animate-ping" />}
                <span
                  className={`relative inline-flex h-[11px] w-[11px] rounded-full ring-4 ring-white dark:ring-zinc-950 ${
                    current ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-700"
                  }`}
                />
              </span>

              <Reveal delay={80}>
                <h3 className="text-lg font-semibold">
                  {job.role} <span className="text-zinc-400 dark:text-zinc-500">·</span> {job.company}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {job.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>

              <div className="mt-6 space-y-8">
                {job.products.map((p, i) => (
                  <div key={p.name || `${jobIndex}-${i}`}>
                    {p.name && (
                      <Reveal>
                        <p className="font-medium">
                          {p.name}
                          <span className="font-normal text-zinc-500 dark:text-zinc-400"> — {p.tagline}</span>
                        </p>
                      </Reveal>
                    )}
                    <ul className="mt-3 space-y-2.5">
                      {p.points.map(([lead, rest], k) => (
                        <Reveal
                          as="li"
                          key={lead}
                          delay={k * 70}
                          className="group relative pl-5 leading-relaxed text-zinc-600 dark:text-zinc-400"
                        >
                          <span
                            className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-emerald-600 transition-transform duration-200 group-hover:scale-150 dark:bg-emerald-400"
                            aria-hidden="true"
                          />
                          <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{lead}</strong>
                          {rest}
                        </Reveal>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </Section>
);

export default Experience;
