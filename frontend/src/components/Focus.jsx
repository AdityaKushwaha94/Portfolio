import { focus } from "../data";
import Reveal from "./Reveal";
import Section from "./Section";

const Focus = () => (
  <Section id="focus" label="Approach" title="How I build">
    <div className="grid gap-5 md:grid-cols-3">
      {focus.map((f, i) => (
        <Reveal key={f.title} delay={i * 110} className="h-full">
          <div className="group h-full rounded-2xl border border-zinc-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-900/5 dark:border-zinc-800 dark:hover:border-emerald-400/30">
            <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">0{i + 1}</p>
            <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 leading-relaxed text-zinc-600 dark:text-zinc-400">{f.body}</p>
            <p className="mt-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">{f.proof}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Focus;
