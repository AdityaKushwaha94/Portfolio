import { projects } from "../data";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";
import Section from "./Section";

const Projects = () => (
  <Section id="projects" label="Projects" title="Things I've built">
    <div className="grid gap-5 sm:grid-cols-2">
      {projects.map((p) => (
        <a
          key={p.name}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col rounded-2xl border border-zinc-200 p-6 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-600 dark:hover:bg-zinc-900/60"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">{p.kind}</p>
            <span className="flex items-center gap-1 text-zinc-400 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-100">
              <GitHubIcon width={16} height={16} />
              <ArrowUpRightIcon width={14} height={14} />
            </span>
          </div>
          <h3 className="mt-3 text-lg font-semibold">{p.name}</h3>
          <p className="mt-2 flex-1 leading-relaxed text-zinc-600 dark:text-zinc-400">{p.description}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.highlights.map((h) => (
              <span
                key={h}
                className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300"
              >
                {h}
              </span>
            ))}
          </div>
          <p className="mt-4 border-t border-zinc-200 pt-4 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            {p.stack.join(" · ")}
          </p>
        </a>
      ))}
    </div>
  </Section>
);

export default Projects;
