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
