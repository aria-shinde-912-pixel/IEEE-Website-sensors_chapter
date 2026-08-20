import { motion, useReducedMotion } from 'framer-motion';
import { Radio, Cpu, Waves, BrainCircuit, Cloud } from 'lucide-react';

const STAGES = [
  { id: 'sensor', label: 'Sensor', icon: Radio, description: 'Raw physical signal capture' },
  { id: 'edge', label: 'Edge', icon: Cpu, description: 'On-device filtering & conditioning' },
  { id: 'processing', label: 'Signal Processing', icon: Waves, description: 'Feature extraction' },
  { id: 'ai', label: 'AI', icon: BrainCircuit, description: 'Pattern recognition & inference' },
  { id: 'cloud', label: 'Cloud', icon: Cloud, description: 'Aggregation & visualization' },
];

/**
 * Illustrative sensor-to-cloud data pipeline diagram: Sensor → Edge →
 * Signal Processing → AI → Cloud. Purely conceptual, not a live system.
 */
export function SensorPipeline({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={className}>
      <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-4">
        <div
          aria-hidden="true"
          className="absolute top-8 left-8 right-8 hidden h-px bg-gradient-to-r from-sc-green via-ieee-blue to-sc-green-dark md:block"
        />
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="absolute top-[30px] hidden h-2 w-2 rounded-full bg-sc-green-light shadow-[0_0_8px_2px_rgba(23,166,115,0.6)] md:block"
            animate={{ left: ['2rem', 'calc(100% - 2rem)'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {STAGES.map((stage, i) => {
          const Icon = stage.icon;
          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative z-10 flex flex-1 flex-col items-center text-center"
            >
              <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-sc-border bg-white shadow-sm">
                <Icon className="h-7 w-7 text-sc-green" aria-hidden="true" />
              </div>
              <span className="text-sm font-bold text-sc-navy">{stage.label}</span>
              <span className="mt-1 max-w-[10rem] text-xs text-slate-500">{stage.description}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
