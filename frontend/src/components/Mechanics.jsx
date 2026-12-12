import { useEffect, useRef } from "react";

// Spur-gear outline: `teeth` trapezoid teeth around pitch radius r, plus an axle hole (evenodd).
const gearPath = (teeth, r, depth = 5, hole = 7) => {
  const step = (Math.PI * 2) / teeth;
  const ro = r + depth / 2;
  const ri = r - depth / 2;
  const pt = (a, rad) => `${(Math.cos(a) * rad).toFixed(2)} ${(Math.sin(a) * rad).toFixed(2)}`;
  let d = "";
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step;
    d += `${i ? "L" : "M"}${pt(a, ri)}L${pt(a + step * 0.12, ro)}L${pt(a + step * 0.38, ro)}L${pt(a + step * 0.5, ri)}`;
  }
  const h = (Math.PI * 2) / 6;
  let hex = "";
  for (let i = 0; i < 6; i += 1) hex += `${i ? "L" : "M"}${pt(i * h, hole)}`;
  return `${d}Z${hex}Z`;
};

const GEARS = [
  { teeth: 12, r: 30, cx: 38, turn: 1, phase: 0 },
  { teeth: 18, r: 45, cx: 111, turn: -1, phase: 10 },
  { teeth: 12, r: 30, cx: 184, turn: 1, phase: 0 },
];
const gearClass = "fill-zinc-100 stroke-emerald-600/70 dark:fill-zinc-900 dark:stroke-emerald-400/60";

// Three meshing gears that idle-spin; speed ratios follow the tooth counts.
export const GearTrain = ({ className = "" }) => (
  <svg viewBox="0 0 222 100" className={className} aria-hidden="true">
    {GEARS.map((g, i) => (
      <g key={i} transform={`translate(${g.cx} 50) rotate(${g.phase})`}>
        <g
          className={`[transform-box:fill-box] [transform-origin:center] motion-safe:[animation:spin_var(--d)_linear_infinite] ${
            g.turn < 0 ? "motion-safe:[animation-direction:reverse]" : ""
          }`}
          style={{ "--d": `${g.teeth * 1.1}s` }}
        >
          <path d={gearPath(g.teeth, g.r)} fillRule="evenodd" strokeWidth="1.4" className={gearClass} />
        </g>
      </g>
    ))}
  </svg>
);

// Side-on bolt with a nut that runs up and down the thread, beside a top-view nut that turns.
export const NutBolt = ({ className = "" }) => (
  <svg viewBox="0 0 150 110" className={className} aria-hidden="true">
    <defs>
      <pattern id="thread" width="8" height="6" patternUnits="userSpaceOnUse" patternTransform="skewY(-20)">
        <path d="M0 3H8" strokeWidth="1.2" className="stroke-zinc-400 dark:stroke-zinc-600" />
      </pattern>
    </defs>
    <g className="stroke-zinc-500 dark:stroke-zinc-400" strokeWidth="1.4">
      <rect x="22" y="4" width="36" height="14" rx="3" className="fill-zinc-100 dark:fill-zinc-900" />
      <rect x="33" y="18" width="14" height="86" className="fill-zinc-50 dark:fill-zinc-950" />
      <rect x="33" y="18" width="14" height="86" fill="url(#thread)" />
    </g>
    <g className="motion-safe:animate-[nut_5s_ease-in-out_infinite]">
      <rect x="27" y="40" width="26" height="12" rx="2" strokeWidth="1.4" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950 dark:stroke-emerald-400" />
      <line x1="33" y1="40" x2="33" y2="52" className="stroke-emerald-600/60 dark:stroke-emerald-400/60" />
      <line x1="47" y1="40" x2="47" y2="52" className="stroke-emerald-600/60 dark:stroke-emerald-400/60" />
    </g>
    <g transform="translate(112 56)">
      <g className="[transform-box:fill-box] [transform-origin:center] motion-safe:animate-[spin_14s_linear_infinite]">
        <path d="M0 -26L22.5 -13L22.5 13L0 26L-22.5 13L-22.5 -13Z M0 -9A9 9 0 1 0 0 9A9 9 0 1 0 0 -9Z" fillRule="evenodd" strokeWidth="1.4" className="fill-zinc-100 stroke-emerald-600/70 dark:fill-zinc-900 dark:stroke-emerald-400/60" />
      </g>
    </g>
  </svg>
);

// Large, faint gear pair fixed to the page corner; it turns as you scroll.
export const BackgroundGears = () => {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ref.current?.style.setProperty("--s", String(window.scrollY)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 222 100"
      aria-hidden="true"
      className="pointer-events-none fixed -bottom-16 -right-24 -z-10 hidden w-[640px] opacity-[0.07] lg:block dark:opacity-[0.09]"
    >
      {GEARS.map((g, i) => (
        <g key={i} transform={`translate(${g.cx} 50) rotate(${g.phase})`}>
          <g
            className="[transform-box:fill-box] [transform-origin:center]"
            style={{ transform: `rotate(calc(var(--s, 0) * ${((12 / g.teeth) * 0.12 * g.turn).toFixed(3)}deg))` }}
          >
            <path d={gearPath(g.teeth, g.r)} fillRule="evenodd" strokeWidth="1.2" className="fill-none stroke-zinc-900 dark:stroke-white" />
          </g>
        </g>
      ))}
    </svg>
  );
};
