import { useReducedMotion, motion } from 'framer-motion';

interface Node {
  id: string;
  x: number;
  y: number;
  r: number;
}

interface Edge {
  from: string;
  to: string;
  duration: number;
  delay: number;
}

const NODES: Node[] = [
  { id: 'n1', x: 40, y: 60, r: 5 },
  { id: 'n2', x: 130, y: 30, r: 4 },
  { id: 'n3', x: 220, y: 70, r: 6 },
  { id: 'n4', x: 310, y: 40, r: 4 },
  { id: 'n5', x: 380, y: 90, r: 5 },
  { id: 'n6', x: 90, y: 150, r: 4 },
  { id: 'n7', x: 200, y: 170, r: 7 },
  { id: 'n8', x: 300, y: 150, r: 4 },
  { id: 'n9', x: 150, y: 240, r: 4 },
  { id: 'n10', x: 260, y: 250, r: 5 },
];

const EDGES: Edge[] = [
  { from: 'n1', to: 'n2', duration: 2.6, delay: 0 },
  { from: 'n2', to: 'n3', duration: 3.1, delay: 0.4 },
  { from: 'n3', to: 'n4', duration: 2.4, delay: 0.8 },
  { from: 'n4', to: 'n5', duration: 2.9, delay: 0.2 },
  { from: 'n1', to: 'n6', duration: 3.4, delay: 0.6 },
  { from: 'n6', to: 'n7', duration: 2.7, delay: 1 },
  { from: 'n3', to: 'n7', duration: 3.2, delay: 0.3 },
  { from: 'n7', to: 'n8', duration: 2.5, delay: 0.9 },
  { from: 'n8', to: 'n5', duration: 3, delay: 0.1 },
  { from: 'n7', to: 'n9', duration: 2.8, delay: 0.5 },
  { from: 'n9', to: 'n10', duration: 2.3, delay: 1.1 },
  { from: 'n10', to: 'n8', duration: 3.3, delay: 0.7 },
];

const nodeById = (id: string) => NODES.find((n) => n.id === id)!;

/**
 * Decorative animated sensor-network visualization for the chapter hero.
 * Purely illustrative — represents connected sensing nodes, not real data.
 */
export function SensorNetwork({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 420 280"
      className={className}
      role="img"
      aria-label="Illustrative diagram of interconnected sensor nodes"
      aria-hidden={false}
    >
      <g stroke="rgba(255,255,255,0.14)" strokeWidth={1}>
        {EDGES.map((edge) => {
          const a = nodeById(edge.from);
          const b = nodeById(edge.to);
          return <line key={`${edge.from}-${edge.to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
        })}
      </g>

      {!prefersReducedMotion &&
        EDGES.map((edge) => {
          const a = nodeById(edge.from);
          const b = nodeById(edge.to);
          return (
            <motion.circle
              key={`packet-${edge.from}-${edge.to}`}
              r={2.2}
              fill="#17A673"
              initial={{ cx: a.x, cy: a.y, opacity: 0 }}
              animate={{ cx: [a.x, b.x], cy: [a.y, b.y], opacity: [0, 1, 0] }}
              transition={{
                duration: edge.duration,
                delay: edge.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          );
        })}

      {NODES.map((node) => (
        <g key={node.id}>
          <circle cx={node.x} cy={node.y} r={node.r + 6} fill="rgba(0,181,226,0.08)" />
          <circle cx={node.x} cy={node.y} r={node.r} fill="#ffffff" fillOpacity={0.9} />
        </g>
      ))}
    </svg>
  );
}
