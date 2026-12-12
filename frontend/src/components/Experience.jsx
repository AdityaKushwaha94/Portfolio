import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experience } from "../data";
import Reveal from "./Reveal";
import Section from "./Section";

// Vertical rail that fills as the entry scrolls through the viewport.
const Rail = ({ target }) => {
  const { scrollYProgress } = useScroll({ target, offset: ["start 65%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <div className="absolute -left-px bottom-0 top-0 hidden w-px bg-zinc-200 md:block dark:bg-zinc-800" aria-hidden="true">
      <motion.div style={{ scaleY }} className="h-full origin-top bg-gradient-to-b from-emerald-500 to-sky-500" />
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
            <span className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-emerald-600 transition-transform duration-200 group-hover:scale-150 dark:bg-emerald-400" aria-hidden="true" />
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
