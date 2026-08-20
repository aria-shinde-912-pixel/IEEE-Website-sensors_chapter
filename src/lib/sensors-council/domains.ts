import {
  Thermometer,
  Wifi,
  Cpu,
  Bot,
  HeartPulse,
  Layers,
  Leaf,
  BrainCircuit,
} from 'lucide-react';
import type { TechnologyDomain } from './types';

export const TECHNOLOGY_DOMAINS: TechnologyDomain[] = [
  {
    id: 'smart-sensors',
    title: 'Smart Sensors',
    description:
      'Sensing elements combined with on-board signal conditioning, processing, and communication for intelligent, self-aware measurement.',
    icon: Thermometer,
  },
  {
    id: 'iot-connected-devices',
    title: 'IoT & Connected Devices',
    description:
      'Networks of sensor-enabled devices that collect, exchange, and act on data across wireless and wired infrastructure.',
    icon: Wifi,
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems',
    description:
      'Microcontroller and firmware design that bridges raw sensor signals with real-time decision-making at the edge.',
    icon: Cpu,
  },
  {
    id: 'robotics-automation',
    title: 'Robotics & Automation',
    description:
      'Sensor fusion for perception, navigation, and control in autonomous and semi-autonomous mechanical systems.',
    icon: Bot,
  },
  {
    id: 'biomedical-sensors',
    title: 'Biomedical Sensors',
    description:
      'Devices and wearables that measure physiological signals for health monitoring, diagnostics, and assistive technology.',
    icon: HeartPulse,
  },
  {
    id: 'mems-microsystems',
    title: 'MEMS & Microsystems',
    description:
      'Micro-electromechanical systems that miniaturize sensing and actuation onto chip-scale devices.',
    icon: Layers,
  },
  {
    id: 'environmental-sensing',
    title: 'Environmental Sensing',
    description:
      'Instrumentation for air, water, soil, and climate monitoring that supports sustainability and safety applications.',
    icon: Leaf,
  },
  {
    id: 'ai-sensor-fusion',
    title: 'AI & Sensor Fusion',
    description:
      'Machine learning techniques that combine multiple sensor streams into robust, context-aware intelligence.',
    icon: BrainCircuit,
  },
];
