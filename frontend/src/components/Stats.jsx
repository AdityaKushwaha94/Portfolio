import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { stats } from "../data";
import Reveal from "./Reveal";

const Counter = ({ value, decimals = 0, prefix = "", suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const write = (v) => {
      el.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
    };
    if (!inView || reduce) {
      write(reduce ? value : 0);
      return undefined;
    }
    const controls = animate(0, value, { duration: 1.6, ease: [0.2, 0.7, 0.2, 1], onUpdate: write });
    return () => controls.stop();
  }, [inView, reduce, value, decimals, prefix, suffix]);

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
