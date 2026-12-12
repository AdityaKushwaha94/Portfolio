import { skills } from "../data";
import Reveal from "./Reveal";
import Section from "./Section";

// Feeds the cursor position to the .spotlight gradient.
const trackCursor = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
};

const Skills = () => (
  <Section id="skills" label="Skills" title="What I work with">
    <div className="grid gap-5 md:grid-cols-2">
      {skills.map((s, i) => (
        <Reveal key={s.group} delay={(i % 2) * 100} className="h-full">
          <div
            onMouseMove={trackCursor}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 p-6 transition-colors duration-300 hover:border-emerald-500/40 dark:border-zinc-800 dark:hover:border-emerald-400/30"
          >
            <div
              className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />
            <div className="relative flex items-baseline justify-between gap-4">
              <h3 className="text-lg font-semibold">{s.group}</h3>
              <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">0{i + 1}</span>
            </div>
            <p className="relative mt-1.5 text-sm text-zinc-700 dark:text-zinc-300">{s.blurb}</p>
            <ul className="relative mt-5 flex flex-1 flex-wrap content-start gap-1.5">
              {s.items.map((item) => (
                <li
                  key={item}
                  className="chip cursor-default transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-700 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="relative mt-5 border-t border-zinc-200 pt-4 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              Used in <span className="text-zinc-700 dark:text-zinc-300">{s.usedIn}</span>
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Skills;
