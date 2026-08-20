import { useState } from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Gauge, Sun, Move3d, HeartPulse, Leaf } from 'lucide-react';
import { SensorWaveform } from './SensorWaveform';
import type { SensorType } from '@/lib/sensors-council/types';
import { cn } from '@/lib/utils';

interface ExplorerEntry {
  type: SensorType;
  label: string;
  icon: typeof Thermometer;
  description: string;
}

const ENTRIES: ExplorerEntry[] = [
  { type: 'temperature', label: 'Temperature', icon: Thermometer, description: 'Measures thermal energy, used across environmental and industrial monitoring.' },
  { type: 'pressure', label: 'Pressure', icon: Gauge, description: 'Detects force per unit area, common in weather stations and fluid systems.' },
  { type: 'light', label: 'Light', icon: Sun, description: 'Captures ambient illumination for automation and imaging applications.' },
  { type: 'motion', label: 'Motion', icon: Move3d, description: 'Tracks acceleration and orientation for robotics and wearable devices.' },
  { type: 'biomedical', label: 'Biomedical', icon: HeartPulse, description: 'Reads physiological signals for health monitoring and diagnostics.' },
  { type: 'environmental', label: 'Environmental', icon: Leaf, description: 'Monitors air, water, and soil conditions for sustainability applications.' },
];

/**
 * Interactive explorer letting visitors switch between sensor categories to
 * see an illustrative waveform and short description for each.
 */
export function SensorExplorer({ className }: { className?: string }) {
  const [active, setActive] = useState<SensorType>('temperature');
  const activeEntry = ENTRIES.find((e) => e.type === active)!;

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label="Sensor type explorer"
        className="mb-6 flex flex-wrap justify-center gap-2"
      >
        {ENTRIES.map((entry) => {
          const Icon = entry.icon;
          const isActive = entry.type === active;
          return (
            <button
              key={entry.type}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(entry.type)}
              className={cn(
                'flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                isActive
                  ? 'border-sc-green bg-sc-green text-white'
                  : 'border-sc-border bg-white text-slate-600 hover:border-sc-green hover:text-sc-green',
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {entry.label}
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeEntry.type}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        role="tabpanel"
        className="sc-card mx-auto max-w-2xl rounded-2xl p-6"
      >
        <h3 className="mb-2 text-lg font-bold text-sc-navy">{activeEntry.label} Sensing</h3>
        <p className="mb-4 text-sm leading-relaxed text-slate-600">{activeEntry.description}</p>
        <SensorWaveform type={activeEntry.type} height={90} label={activeEntry.label} />
      </motion.div>
    </div>
  );
}
