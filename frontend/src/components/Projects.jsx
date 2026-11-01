import { projects } from "../data";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

// Feeds the cursor position to the .spotlight gradient.
const trackCursor = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
};

const Projects = () => (
  <Section id="projects" label="Projects" title="Things I've built">
    <div className="grid gap-5 sm:grid-cols-2">
      {projects.map((p, i) => (
        <Reveal key={p.name} delay={(i % 2) * 100} className="h-full">
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={trackCursor}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-900/5 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-emerald-400/30 dark:hover:shadow-emerald-400/5"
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
            <p className="relative mt-2 flex-1 leading-relaxed text-zinc-600 dark:text-zinc-400">{p.description}</p>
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
          </a>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Projects;
