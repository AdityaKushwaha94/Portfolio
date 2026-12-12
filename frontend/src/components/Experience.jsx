import { useRef, useState } from "react";
import { useScrollFrame } from "../hooks";
import { experience } from "../data";
import Reveal from "./Reveal";
import Section from "./Section";

// Vertical rail that fills as the entry scrolls through the viewport:
// empty when its top reaches 65% of the viewport, full when its bottom reaches 55%.
const Rail = ({ target }) => {
  const fill = useRef(null);
  useScrollFrame(() => {
    const el = target.current;
    if (!el || !fill.current) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (0.65 * vh - r.top) / (r.height + 0.1 * vh)));
    fill.current.style.transform = `scaleY(${p.toFixed(4)})`;
  });
  return (
    <div className="absolute -left-px bottom-0 top-0 hidden w-px bg-zinc-200 md:block dark:bg-zinc-800" aria-hidden="true">
      <div
        ref={fill}
        style={{ transform: "scaleY(0)" }}
        className="h-full origin-top bg-gradient-to-b from-emerald-500 to-sky-500 transition-transform duration-300 ease-out motion-reduce:transition-none"
      />
    </div>
  );
};

const SHOW = 4;

// First few bullets by default; the rest on demand, so each role scans quickly.
const Points = ({ points }) => {
  const [open, setOpen] = useState(false);
  const list = open ? points : points.slice(0, SHOW);
  const hidden = points.length - SHOW;
  return (
    <>
      <ul className="mt-3 space-y-3.5">
        {list.map(([lead, rest]) => (
          <li key={lead} className="group relative pl-5 leading-relaxed text-zinc-700 dark:text-zinc-300">
            <span
              className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-emerald-600 transition-transform duration-200 group-hover:scale-150 dark:bg-emerald-400"
              aria-hidden="true"
            />
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{lead}</strong>
            {rest}
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-4 font-mono text-xs text-emerald-700 hover:underline dark:text-emerald-400"
        >
          {open ? "Show fewer" : `Show ${hidden} more`}
        </button>
      )}
    </>
  );
};

const Job = ({ job, jobIndex }) => {
  const ref = useRef(null);
  const current = job.period.includes("Present");
  return (
    <article className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-10">
      <Reveal>
        <p className="font-mono text-sm text-zinc-500 dark:text-zinc-400">{job.period}</p>
        {job.location && <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{job.location}</p>}
      </Reveal>
      <div ref={ref} className="relative md:pl-8">
        <Rail target={ref} />
        <span className="absolute -left-[6px] top-1.5 hidden h-[11px] w-[11px] md:flex" aria-hidden="true">
          {current && (
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-50 motion-safe:animate-ping" />
          )}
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
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-emerald-500 dark:decoration-zinc-700"
                      >
                        {p.name}
                      </a>
                    ) : (
                      p.name
                    )}
                    <span className="font-normal text-zinc-500 dark:text-zinc-400"> — {p.tagline}</span>
                  </p>
                </Reveal>
              )}
              <Points points={p.points} />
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
