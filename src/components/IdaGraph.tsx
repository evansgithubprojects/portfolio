import styles from "./IdaGraph.module.css";

// Illustrative event chain: each event points at the event that caused it.
// `step` is when it lights up during the looping replay.
const W = 150;
const H = 36;

const nodes = [
  { id: "a", label: "click #checkout", x: 110, y: 90, step: 0 },
  { id: "b", label: "cart:submit", x: 360, y: 90, step: 1 },
  { id: "c", label: "order:create", x: 610, y: 90, step: 2 },
  { id: "d", label: "inventory:reserve", x: 360, y: 200, step: 3 },
  { id: "e", label: "payment:charge", x: 610, y: 200, step: 3 },
  { id: "f", label: "order:confirmed", x: 610, y: 310, step: 4 },
  { id: "g", label: "email:send", x: 360, y: 310, step: 5 },
  { id: "h", label: "analytics:track", x: 110, y: 310, step: 5 },
] as const;

const edges: { d: string; step: number }[] = [
  { d: `M ${110 + W / 2} 90 H ${360 - W / 2}`, step: 1 },
  { d: `M ${360 + W / 2} 90 H ${610 - W / 2}`, step: 2 },
  { d: `M 580 ${90 + H / 2} C 580 150, 420 140, 420 ${200 - H / 2}`, step: 3 },
  { d: `M 610 ${90 + H / 2} V ${200 - H / 2}`, step: 3 },
  { d: `M 610 ${200 + H / 2} V ${310 - H / 2}`, step: 4 },
  { d: `M ${610 - W / 2} 310 H ${360 + W / 2}`, step: 5 },
  { d: `M 580 ${310 + H / 2} C 580 360, 140 360, 140 ${310 + H / 2}`, step: 5 },
];

const STEP_S = 1; // seconds between steps; the loop is 9s long
// Playhead sweeps the 640px rail in the first 70% of the loop.
const RAIL_X = 40;
const PX_PER_S = 640 / (9 * 0.7);

export default function IdaGraph() {
  const order = [...nodes].sort((p, q) => p.step - q.step);
  const tickX = order.map(
    (n, i) =>
      RAIL_X +
      n.step * STEP_S * PX_PER_S +
      // nudge events that fire in the same step apart
      order.slice(0, i).filter((m) => m.step === n.step).length * 14,
  );
  return (
    <svg
      viewBox="0 0 720 450"
      className={styles.svg}
      role="img"
      aria-label="Illustration of Ida replaying a chain of events: a checkout click causes a cart submit, an order, inventory and payment events, an order confirmation, then email and analytics events."
    >
      <text x="24" y="34" className={styles.chrome}>
        recording.json · replay
      </text>
      <circle cx="696" cy="30" r="4" className={styles.rec} />

      {edges.map((e, i) => (
        <g key={i}>
          <path d={e.d} className={styles.edge} />
          <path
            d={e.d}
            pathLength={1}
            className={styles.edgeLit}
            style={{ animationDelay: `${e.step * STEP_S}s` }}
          />
        </g>
      ))}

      {nodes.map((n) => (
        <g
          key={n.id}
          className={styles.node}
          style={{ "--d": `${n.step * STEP_S}s` } as React.CSSProperties}
        >
          <rect x={n.x - W / 2} y={n.y - H / 2} width={W} height={H} rx="10" />
          <text x={n.x} y={n.y + 4.5} textAnchor="middle">
            {n.label}
          </text>
        </g>
      ))}

      {/* Timeline */}
      <line x1="40" y1="405" x2="680" y2="405" className={styles.rail} />
      {order.map((n, i) => (
        <circle
          key={n.id}
          cx={tickX[i]}
          cy="405"
          r="4"
          className={styles.tick}
          style={{ animationDelay: `${n.step * STEP_S}s` }}
        />
      ))}
      <line x1="40" y1="391" x2="40" y2="419" className={styles.playhead} />
    </svg>
  );
}
