import Reveal from "./Reveal";

const Section = ({ id, label, title, children }) => (
  <section id={id} className="scroll-mt-16 border-t border-zinc-200 py-16 sm:py-24 dark:border-zinc-800">
    <div className="container-page">
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
          <span className="h-px w-8 bg-emerald-600/60 dark:bg-emerald-400/60" aria-hidden="true" />
          {label}
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      </Reveal>
      <div className="mt-10">{children}</div>
    </div>
  </section>
);

export default Section;
