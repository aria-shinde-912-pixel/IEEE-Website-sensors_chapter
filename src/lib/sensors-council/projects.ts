import type { ScProject } from './types';

/**
 * Illustrative / placeholder projects only. Replace with real chapter
 * projects, contributors, and outcomes before publishing.
 */
export const SC_PROJECTS: ScProject[] = [
  {
    id: 'sc-proj-1',
    slug: 'environmental-monitoring-node',
    title: 'Low-Power Environmental Monitoring Node',
    domain: 'Environmental Sensing',
    description:
      'A placeholder project concept for a battery-powered node measuring temperature, humidity, and air quality.',
    technologies: ['Microcontroller', 'Low-power radio', 'Environmental sensors'],
    status: 'Proposed',
    placeholder: true,
  },
  {
    id: 'sc-proj-2',
    slug: 'wearable-vitals-tracker',
    title: 'Wearable Vitals Tracker Prototype',
    domain: 'Biomedical Sensors',
    description:
      'A placeholder concept exploring a wrist-worn prototype for basic vitals tracking and alerting.',
    technologies: ['Optical sensor', 'Signal processing', 'Bluetooth Low Energy'],
    status: 'Proposed',
    placeholder: true,
  },
  {
    id: 'sc-proj-3',
    slug: 'smart-agriculture-array',
    title: 'Smart Agriculture Sensor Array',
    domain: 'IoT & Connected Devices',
    description:
      'A placeholder concept for a soil-moisture and irrigation-aware sensor array for small-scale farming.',
    technologies: ['Soil moisture sensors', 'Edge controller', 'Dashboard'],
    status: 'In Progress',
    placeholder: true,
  },
  {
    id: 'sc-proj-4',
    slug: 'obstacle-aware-mobile-robot',
    title: 'Obstacle-Aware Mobile Robot',
    domain: 'Robotics & Automation',
    description:
      'A placeholder concept combining ultrasonic and infrared sensing for basic autonomous navigation.',
    technologies: ['Ultrasonic sensors', 'Motor control', 'Sensor fusion'],
    status: 'In Progress',
    placeholder: true,
  },
  {
    id: 'sc-proj-5',
    slug: 'gesture-controlled-interface',
    title: 'Gesture-Controlled Interface',
    domain: 'AI & Sensor Fusion',
    description:
      'A placeholder concept using motion sensing and lightweight ML for gesture-based device control.',
    technologies: ['IMU', 'On-device inference', 'Embedded firmware'],
    status: 'Completed',
    placeholder: true,
  },
  {
    id: 'sc-proj-6',
    slug: 'structural-vibration-logger',
    title: 'Structural Vibration Logger',
    domain: 'MEMS & Microsystems',
    description:
      'A placeholder concept for a compact vibration-logging module aimed at structural health monitoring.',
    technologies: ['MEMS accelerometer', 'Data logging', 'Signal analysis'],
    status: 'Completed',
    placeholder: true,
  },
];
