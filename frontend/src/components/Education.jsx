import { achievements, education } from "../data";
import Section from "./Section";

const Education = () => (
  <Section id="education" label="Education" title="Education and recognition">
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
        <p className="font-mono text-sm text-zinc-500 dark:text-zinc-400">{education.period}</p>
        <h3 className="mt-2 text-lg font-semibold">{education.degree}</h3>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">{education.school}</p>
        <p className="mt-4 inline-flex rounded-md bg-emerald-50 px-2 py-0.5 text-sm font-medium text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
          {education.grade}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">Coursework: </span>
          {education.coursework}
        </p>
      </div>
      <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
        <h3 className="text-lg font-semibold">Achievements</h3>
        <ul className="mt-4 space-y-3">
          {achievements.map((a) => (
            <li key={a} className="relative pl-5 leading-relaxed text-zinc-600 dark:text-zinc-400">
              <span className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

export default Education;
