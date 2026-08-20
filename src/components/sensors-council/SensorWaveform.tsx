import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { SensorType } from '@/lib/sensors-council/types';

interface SensorWaveformProps {
  type: SensorType;
  className?: string;
  height?: number;
  label?: string;
}

const WAVE_STYLE: Record<SensorType, { color: string; frequency: number; amplitude: number; noise: number }> = {
  temperature: { color: '#FFA300', frequency: 0.9, amplitude: 0.35, noise: 0.04 },
  pressure: { color: '#00629B', frequency: 1.6, amplitude: 0.5, noise: 0.02 },
  light: { color: '#00B5E2', frequency: 2.4, amplitude: 0.6, noise: 0.06 },
  motion: { color: '#981D97', frequency: 3.2, amplitude: 0.75, noise: 0.1 },
  biomedical: { color: '#BA0C2F', frequency: 1.1, amplitude: 0.45, noise: 0.03 },
  environmental: { color: '#0B6B4F', frequency: 0.6, amplitude: 0.3, noise: 0.05 },
};

/**
 * Oscilloscope-style animated waveform rendered on canvas using simulated
 * data. Freezes on a single static trace when the user prefers reduced
 * motion. All values are illustrative demo data, not live sensor readings.
 */
export function SensorWaveform({ type, className, height = 120, label }: SensorWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const style = WAVE_STYLE[type];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    let t = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, rect.width * dpr);
      canvas.height = Math.max(1, rect.height * dpr);
    };

    const draw = () => {
      const { width, height: h } = canvas;
      ctx.clearRect(0, 0, width, h);

      ctx.strokeStyle = 'rgba(11, 107, 79, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 24 * dpr) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.strokeStyle = style.color;
      ctx.lineWidth = 2 * dpr;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      const points = 140;
      for (let i = 0; i <= points; i++) {
        const x = (i / points) * width;
        const phase = (i / points) * Math.PI * 2 * style.frequency + t;
        const noiseVal = Math.sin(phase * 5.3) * style.noise;
        const y = h / 2 - Math.sin(phase) * (h / 2 - 8 * dpr) * style.amplitude - noiseVal * h;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    resize();
    draw();

    if (prefersReducedMotion) {
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    const loop = () => {
      t += 0.035;
      draw();
      frameId = requestAnimationFrame(loop);
    };
    frameId = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion, style]);

  return (
    <div className={className}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label ? `Simulated ${label} waveform` : 'Simulated sensor waveform'}
        style={{ width: '100%', height }}
        className="rounded-lg"
      />
    </div>
  );
}
