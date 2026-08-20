import { motion } from 'framer-motion';
import { NumberTicker } from '@/components/ui/number-ticker';
import { SensorWaveform } from './SensorWaveform';
import type { SensorType } from '@/lib/sensors-council/types';

interface Metric {
  id: string;
  label: string;
  value: number;
  decimals?: number;
  suffix: string;
  sensorType: SensorType;
}

const METRICS: Metric[] = [
  { id: 'temperature', label: 'Temperature', value: 24.6, decimals: 1, suffix: '°C', sensorType: 'temperature' },
  { id: 'pressure', label: 'Atmospheric Pressure', value: 1013, suffix: ' hPa', sensorType: 'pressure' },
  { id: 'light', label: 'Ambient Light', value: 480, suffix: ' lux', sensorType: 'light' },
  { id: 'motion', label: 'Motion Events', value: 27, suffix: '/min', sensorType: 'motion' },
  { id: 'biomedical', label: 'Heart Rate', value: 76, suffix: ' bpm', sensorType: 'biomedical' },
  { id: 'environmental', label: 'Air Quality Index', value: 42, suffix: ' AQI', sensorType: 'environmental' },
];

/**
 * Illustrative sensor dashboard with simulated, animated demo metrics.
 * None of the values shown represent real chapter hardware or measurements.
 */
export function SensorDashboard({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {METRICS.map((metric, i) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="sc-card rounded-2xl p-5"
          >
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-sm font-semibold text-slate-500">{metric.label}</span>
            </div>
            <div className="mb-3 flex items-end gap-1 text-3xl font-black text-sc-navy">
              <NumberTicker value={metric.value} decimalPlaces={metric.decimals ?? 0} />
              <span className="text-lg font-bold text-slate-400">{metric.suffix}</span>
            </div>
            <SensorWaveform type={metric.sensorType} height={56} label={metric.label} />
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-slate-400">
        Simulated data shown for demonstration only — not live sensor readings.
      </p>
    </div>
  );
}
