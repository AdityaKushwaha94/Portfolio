import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks";

const H = 56;
const W = 760;
const VH = 266;
const kindStyle = {
  client: "stroke-zinc-400 dark:stroke-zinc-500",
  service: "stroke-emerald-600 dark:stroke-emerald-400",
  store: "stroke-sky-600 dark:stroke-sky-400",
  worker: "stroke-zinc-500 dark:stroke-zinc-400",
  external: "stroke-zinc-400 dark:stroke-zinc-500",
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

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const SystemDiagram = ({ system }) => {
  const reduce = useReducedMotion();
  const svgRef = useRef(null);
  const drag = useRef(null);
  const initial = Object.fromEntries(system.nodes.map((n) => [n.id, { x: n.x, y: n.y }]));
  const [pos, setPos] = useState(initial);
  const [hover, setHover] = useState(null);
  const [step, setStep] = useState(-1);

  const flow = system.flow || [];
  const tracing = step >= 0;
  const moved = system.nodes.some((n) => pos[n.id].x !== n.x || pos[n.id].y !== n.y);

  useEffect(() => {
    if (!tracing) return undefined;
    const t = setTimeout(() => setStep((s) => (s + 1 >= flow.length ? -1 : s + 1)), 3200);
    return () => clearTimeout(t);
  }, [step, tracing, flow.length]);

  const nodes = system.nodes.map((n) => ({ ...n, ...pos[n.id] }));
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const stepEdge = tracing ? system.edges[flow[step].edge] : null;
  const litNodes = new Set(stepEdge ? [stepEdge.from, stepEdge.to] : hover ? [hover] : []);
  const anyActive = litNodes.size > 0;

  const toSvg = (e) => {
    const svg = svgRef.current;
    const p = svg.createSVGPoint();
    p.x = e.clientX;
    p.y = e.clientY;
    return p.matrixTransform(svg.getScreenCTM().inverse());
  };
  const move = (id, x, y) => {
    const n = byId[id];
    setPos((p) => ({ ...p, [id]: { x: clamp(x, 0, W - n.w), y: clamp(y, 4, VH - H - 4) } }));
  };
  const onDown = (e, n) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = toSvg(e);
    drag.current = { id: n.id, dx: p.x - n.x, dy: p.y - n.y };
    setHover(n.id);
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const p = toSvg(e);
    move(drag.current.id, p.x - drag.current.dx, p.y - drag.current.dy);
  };
  const onKey = (e, n) => {
    const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key];
    if (!d) return;
    e.preventDefault();
    move(n.id, n.x + d[0], n.y + d[1]);
  };

  const caption = tracing ? (
    <>
      <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
        Step {step + 1} of {flow.length}
      </span>
      <br />
      {flow[step].text}
    </>
  ) : hover ? (
    <>
      <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{byId[hover].label}.</strong> {byId[hover].note}
    </>
  ) : (
    <span className="text-zinc-500 dark:text-zinc-400">Hover a component to see what it does. Drag any box to rearrange the system.</span>
  );

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {flow.length > 0 && (
          <button
            type="button"
            onClick={() => setStep(tracing ? -1 : 0)}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
          >
            <span aria-hidden="true">{tracing ? "■" : "▶"}</span>
            {tracing ? "Stop trace" : "Trace a request"}
          </button>
        )}
        {moved && (
          <button
            type="button"
            onClick={() => setPos(initial)}
            className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-300"
          >
            Reset layout
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${VH}`}
          role="group"
          aria-label={`${system.name} architecture diagram`}
          className="w-full min-w-[640px] select-none"
        >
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
            const lit = stepEdge ? e === stepEdge : anyActive && (litNodes.has(e.from) || litNodes.has(e.to));
            const path = `M${x1} ${y1}L${x2} ${y2}`;
            return (
              <g key={`${e.from}-${e.to}-${i}`} className={anyActive && !lit ? "opacity-25 transition-opacity" : "transition-opacity"}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  markerEnd="url(#arrow)"
                  strokeWidth={lit ? 2 : 1.25}
                  className={lit ? "stroke-emerald-500" : "stroke-zinc-300 dark:stroke-zinc-600"}
                />
                {!reduce && (
                  <circle r={lit ? 4 : 2.6} className={lit ? "fill-emerald-500" : "fill-emerald-600/70 dark:fill-emerald-400/70"}>
                    <animateMotion
                      dur={lit ? "1.1s" : `${2.6 + (i % 3) * 0.6}s`}
                      begin={`${-i * 0.7}s`}
                      repeatCount="indefinite"
                      path={path}
                    />
                  </circle>
                )}
                {e.label && (
                  <text
                    x={(x1 + x2) / 2}
                    y={(y1 + y2) / 2 - 8}
                    textAnchor="middle"
                    className="fill-zinc-600 font-mono text-[11px] dark:fill-zinc-400"
                  >
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}

          {nodes.map((n) => {
            const on = litNodes.has(n.id);
            return (
              <g
                key={n.id}
                tabIndex={0}
                role="button"
                aria-label={`${n.label}: ${n.note}`}
                onPointerDown={(e) => onDown(e, n)}
                onPointerMove={onMove}
                onPointerUp={() => {
                  drag.current = null;
                }}
                onMouseEnter={() => !drag.current && setHover(n.id)}
                onMouseLeave={() => !drag.current && setHover(null)}
                onFocus={() => setHover(n.id)}
                onBlur={() => setHover(null)}
                onKeyDown={(e) => onKey(e, n)}
                style={{ touchAction: "none", filter: on ? "drop-shadow(0 0 8px rgb(16 185 129 / 0.45))" : undefined }}
                className={`cursor-grab outline-none transition-opacity active:cursor-grabbing ${anyActive && !on ? "opacity-60" : ""}`}
              >
                <rect
                  x={n.x}
                  y={n.y}
                  width={n.w}
                  height={H}
                  rx="10"
                  strokeWidth={on ? 2.25 : 1.4}
                  strokeDasharray={n.type === "external" ? "4 3" : undefined}
                  className={`fill-white dark:fill-zinc-950 ${on ? "stroke-emerald-500" : kindStyle[n.type]}`}
                />
                <text
                  x={n.x + n.w / 2}
                  y={n.y + 24}
                  textAnchor="middle"
                  className="fill-zinc-900 text-[13px] font-semibold dark:fill-zinc-100"
                >
                  {n.label}
                </text>
                <text
                  x={n.x + n.w / 2}
                  y={n.y + 42}
                  textAnchor="middle"
                  className="fill-zinc-600 font-mono text-[10.5px] dark:fill-zinc-400"
                >
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mt-3 min-h-[4.5rem] max-w-3xl text-[0.95rem] leading-relaxed text-zinc-700 dark:text-zinc-300" aria-live="polite">
        {caption}
      </p>
    </div>
  );
};

export default SystemDiagram;
