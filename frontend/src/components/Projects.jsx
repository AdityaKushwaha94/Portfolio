import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { moreWork, projects } from "../data";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

// Feeds the cursor position to the .spotlight gradient.
const trackCursor = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
};

// Card with a subtle 3D tilt that follows the cursor, plus the spotlight glow.
const Card = ({ p }) => {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    trackCursor(e);
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-900/5 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-emerald-400/30 dark:hover:shadow-emerald-400/5"
      >
        <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
            <div className="relative flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">{p.kind}</p>
              <span className="flex items-center gap-1 text-zinc-400 transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                <GitHubIcon width={16} height={16} />
                <ArrowUpRightIcon width={14} height={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
            <h3 className="relative mt-3 text-lg font-semibold">{p.name}</h3>
            <p className="relative mt-2 flex-1 leading-relaxed text-zinc-700 dark:text-zinc-300">{p.description}</p>
            <div className="relative mt-5 flex flex-wrap gap-1.5">
              {p.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300"
                >
                  {h}
                </span>
              ))}
            </div>
            <p className="relative mt-4 border-t border-zinc-200 pt-4 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              {p.stack.join(" · ")}
            </p>
      </motion.a>
    </div>
  );
};

const Projects = () => (
  <Section id="projects" label="Projects" title="Things I've built">
    <div className="grid gap-5 sm:grid-cols-2">
      {projects.map((p, i) => (
        <Reveal key={p.name} delay={(i % 2) * 100} className="h-full">
          <Card p={p} />
        </Reveal>
      ))}
    </div>

    <Reveal className="mt-12">
      <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">More work</h3>
      <ul className="mt-4 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {moreWork.map((w) => (
          <li key={w.name}>
            <a
              href={w.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-2 px-5 py-4 transition-colors hover:bg-zinc-50 sm:grid-cols-[200px_1fr_auto] sm:items-center sm:gap-6 dark:hover:bg-zinc-900/60"
            >
              <span className="flex items-center gap-2 font-medium">
                {w.name}
                <ArrowUpRightIcon width={14} height={14} className="text-zinc-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-600" />
              </span>
              <span className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{w.note}</span>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{w.stack.join(" · ")}</span>
            </a>
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);

export default Projects;
