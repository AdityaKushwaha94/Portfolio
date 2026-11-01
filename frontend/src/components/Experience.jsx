import { experience } from "../data";
import Section from "./Section";

const Experience = () => (
  <Section id="experience" label="Experience" title="Where I've worked">
    <div className="space-y-12">
      {experience.map((job) => (
        <article key={job.company} className="grid gap-6 md:grid-cols-[200px_1fr] md:gap-10">
          <div>
            <p className="font-mono text-sm text-zinc-500 dark:text-zinc-400">{job.period}</p>
            {job.location && <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{job.location}</p>}
          </div>
          <div>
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
            <div className="mt-6 space-y-8">
              {job.products.map((p, i) => (
                <div key={p.name || i}>
                  {p.name && (
                    <p className="font-medium">
                      {p.name}
                      <span className="font-normal text-zinc-500 dark:text-zinc-400"> — {p.tagline}</span>
                    </p>
                  )}
                  <ul className="mt-3 space-y-2.5">
                    {p.points.map(([lead, rest]) => (
                      <li key={lead} className="relative pl-5 leading-relaxed text-zinc-600 dark:text-zinc-400">
                        <span className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
                        <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{lead}</strong>
                        {rest}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export default Experience;
