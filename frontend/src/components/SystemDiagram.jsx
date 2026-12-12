import { useState } from "react";

const H = 56;
const kindStyle = {
  client: "stroke-zinc-400 dark:stroke-zinc-600",
  service: "stroke-emerald-600 dark:stroke-emerald-400",
  store: "stroke-sky-600 dark:stroke-sky-400",
  worker: "stroke-zinc-500 dark:stroke-zinc-400",
  external: "stroke-zinc-400 dark:stroke-zinc-600",
};

// Point where the line from a node's centre towards (tx, ty) leaves its rectangle.
const edgePoint = (n, tx, ty) => {
  const cx = n.x + n.w / 2;
  const cy = n.y + H / 2;
  const dx = tx - cx;
  const dy = ty - cy;
  const s = Math.min(dx !== 0 ? n.w / 2 / Math.abs(dx) : Infinity, dy !== 0 ? H / 2 / Math.abs(dy) : Infinity);
  return [cx + dx * s, cy + dy * s];
};

const SystemDiagram = ({ system }) => {
  const [active, setActive] = useState(null);
  const byId = Object.fromEntries(system.nodes.map((n) => [n.id, n]));
  const current = active ? byId[active] : null;

  return (
    <div>
      <div className="overflow-x-auto">
        <svg viewBox="0 0 760 266" role="img" aria-label={`${system.name} architecture diagram`} className="min-w-[640px] w-full">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 1 L9 5 L0 9 Z" className="fill-zinc-400 dark:fill-zinc-500" />
            </marker>
          </defs>

          {system.edges.map((e, i) => {
            const a = byId[e.from];
            const b = byId[e.to];
            const [x1, y1] = edgePoint(a, b.x + b.w / 2, b.y + H / 2);
            const [x2, y2] = edgePoint(b, a.x + a.w / 2, a.y + H / 2);
            const lit = active && (e.from === active || e.to === active);
            return (
              <g key={`${e.from}-${e.to}-${i}`} className={active && !lit ? "opacity-25 transition-opacity" : "transition-opacity"}>
                <line
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  markerEnd="url(#arrow)"
                  strokeWidth={lit ? 1.75 : 1.25}
                  strokeDasharray="5 5"
                  className={`${lit ? "stroke-emerald-500" : "stroke-zinc-300 dark:stroke-zinc-600"} motion-safe:animate-dash`}
                />
                {e.label && (
                  <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 7} textAnchor="middle" className="fill-zinc-500 font-mono text-[10px] dark:fill-zinc-400">
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}

          {system.nodes.map((n) => {
            const on = active === n.id;
            return (
              <g
                key={n.id}
                tabIndex={0}
                role="button"
                aria-label={`${n.label}: ${n.note}`}
                onMouseEnter={() => setActive(n.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(n.id)}
                onBlur={() => setActive(null)}
                className={`cursor-pointer outline-none transition-opacity ${active && !on ? "opacity-60" : ""}`}
              >
                <rect
                  x={n.x} y={n.y} width={n.w} height={H} rx="10"
                  strokeWidth={on ? 2 : 1.25}
                  strokeDasharray={n.type === "external" ? "4 3" : undefined}
                  className={`fill-white dark:fill-zinc-950 ${kindStyle[n.type]}`}
                />
                <text x={n.x + n.w / 2} y={n.y + 24} textAnchor="middle" className="fill-zinc-900 text-[13px] font-semibold dark:fill-zinc-100">
                  {n.label}
                </text>
                <text x={n.x + n.w / 2} y={n.y + 41} textAnchor="middle" className="fill-zinc-500 font-mono text-[10px] dark:fill-zinc-400">
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-zinc-600 dark:text-zinc-400" aria-live="polite">
        {current ? (
          <>
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{current.label}.</strong> {current.note}
          </>
        ) : (
          <span className="text-zinc-400 dark:text-zinc-500">Hover or focus a component to see what it does.</span>
        )}
      </p>
    </div>
  );
};

export default SystemDiagram;
