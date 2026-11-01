import { skills } from "../data";
import Section from "./Section";

const Skills = () => (
  <Section id="skills" label="Skills" title="What I work with">
    <dl className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {skills.map((s) => (
        <div key={s.group} className="grid gap-3 px-5 py-5 sm:grid-cols-[160px_1fr] sm:gap-6">
          <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{s.group}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {s.items.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default Skills;
