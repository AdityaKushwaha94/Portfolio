const Section = ({ id, label, title, children }) => (
  <section id={id} className="scroll-mt-16 border-t border-zinc-200 py-16 sm:py-20 dark:border-zinc-800">
    <div className="container-page">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">{label}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      <div className="mt-10">{children}</div>
    </div>
  </section>
);

export default Section;
