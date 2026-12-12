import { useState } from "react";
import { flows, systems } from "../data";
import { ArrowUpRightIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";
import { GearTrain, NutBolt } from "./Mechanics";
import SystemDiagram from "./SystemDiagram";

const Systems = () => {
  const [id, setId] = useState(systems[0].id);
  const system = systems.find((s) => s.id === id);

  return (
    <Section id="systems" label="Architecture" title="Systems I've designed">
      <Reveal className="relative">
        <div className="pointer-events-none absolute -top-36 right-0 hidden items-end gap-4 md:flex" aria-hidden="true">
          <NutBolt className="h-24 w-auto" />
          <GearTrain className="h-24 w-auto" />
        </div>
        <div role="tablist" aria-label="Systems" className="flex flex-wrap gap-2">
          {systems.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={s.id === id}
              onClick={() => setId(s.id)}
              className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                s.id === id
                  ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                  : "border-zinc-200 text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="max-w-2xl leading-relaxed text-zinc-700 dark:text-zinc-300">{system.summary}</p>
          {system.url && (
          <a
            href={system.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-emerald-700 hover:underline dark:text-emerald-400"
          >
            {system.linkLabel || "Source"} <ArrowUpRightIcon width={12} height={12} />
          </a>
          )}
        </div>

        <div className="blueprint mt-6 rounded-2xl border border-zinc-200 p-4 sm:p-6 dark:border-zinc-800">
          <SystemDiagram key={system.id} system={{ ...system, flow: flows[system.id] }} />
        </div>

        <dl className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {system.decisions.map(([title, why]) => (
            <div key={title}>
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{why}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
};

export default Systems;
