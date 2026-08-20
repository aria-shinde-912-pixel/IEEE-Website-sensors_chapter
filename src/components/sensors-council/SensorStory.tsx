import { motion } from 'framer-motion';
import { Globe2, Radio, Waves, Cpu, BrainCircuit, Zap } from 'lucide-react';

const STAGES = [
  { id: 'world', title: 'Physical World', icon: Globe2, description: 'Temperature, motion, light, and countless other physical phenomena occur constantly around us.' },
  { id: 'sensing', title: 'Sensing', icon: Radio, description: 'Sensors convert these physical phenomena into measurable electrical signals.' },
  { id: 'acquisition', title: 'Signal Acquisition', icon: Waves, description: 'Raw signals are sampled, filtered, and digitized for downstream use.' },
  { id: 'processing', title: 'Processing', icon: Cpu, description: 'Embedded systems extract meaningful features from the digitized data.' },
  { id: 'intelligence', title: 'Intelligence', icon: BrainCircuit, description: 'Algorithms and models interpret patterns to generate insight.' },
  { id: 'action', title: 'Action', icon: Zap, description: 'Insight drives a response — an alert, an automated action, or a decision.' },
];

/**
 * Scroll-revealed narrative connecting a physical phenomenon to an
 * intelligent outcome, illustrating the sensing pipeline conceptually.
 */
export function SensorStory({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="relative mx-auto max-w-2xl">
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-6 w-px bg-sc-border md:left-8"
        />
        <ol className="space-y-10">
          {STAGES.map((stage, i) => {
            const Icon = stage.icon;
            return (
              <motion.li
                key={stage.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: i * 0.05 }}
                className="relative flex gap-5 pl-0 md:gap-6"
              >
                <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-sc-border bg-white shadow-sm md:h-16 md:w-16">
                  <Icon className="h-5 w-5 text-sc-green md:h-6 md:w-6" aria-hidden="true" />
                </div>
                <div className="pt-1">
                  <span className="text-xs font-bold tracking-wide text-sc-green uppercase">
                    Stage {i + 1}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-sc-navy">{stage.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{stage.description}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
