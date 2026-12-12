import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks";
import { stats } from "../data";
import Reveal from "./Reveal";

const Counter = ({ value, decimals = 0, prefix = "", suffix = "" }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const write = (v) => {
      el.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
    };
    if (reduce || !("IntersectionObserver" in window)) {
      write(value);
      return undefined;
    }
    write(0);
    let frame = 0;
    // Count up with an ease-out curve the first time the number scrolls into view.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const k = Math.min(1, (now - start) / 1600);
          write(value * (1 - (1 - k) ** 3));
          if (k < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduce, value, decimals, prefix, suffix]);

  return <span ref={ref} aria-label={`${prefix}${value}${suffix}`} />;
};

const Stats = () => (
  <section aria-label="Highlights" className="border-t border-zinc-200 dark:border-zinc-800">
    <div className="container-page">
      <dl className="grid grid-cols-2 divide-zinc-200 py-10 sm:grid-cols-4 sm:divide-x dark:divide-zinc-800">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="px-2 py-4 text-center sm:px-6">
            <dd className="font-mono text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
              <Counter {...s} />
            </dd>
            <dt className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{s.label}</dt>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
);

export default Stats;
