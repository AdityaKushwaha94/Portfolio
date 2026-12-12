import { experience } from "../data";
import Reveal from "./Reveal";
import Section from "./Section";

const Job = ({ job, jobIndex }) => {
  return (
    <article className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-10">
      <Reveal>
        <p className="font-mono text-sm text-zinc-500 dark:text-zinc-400">{job.period}</p>
        {job.location && <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{job.location}</p>}
      </Reveal>
      <div>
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
};

const Experience = () => (
  <Section id="experience" label="Experience" title="Where I've worked">
    <div className="space-y-14">
      {experience.map((job, jobIndex) => (
        <Job key={job.company} job={job} jobIndex={jobIndex} />
      ))}
    </div>
  </Section>
);

export default Experience;
