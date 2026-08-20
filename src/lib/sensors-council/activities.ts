import {
  Wrench,
  Mic,
  GraduationCap,
  Users2,
  FlaskConical,
  Trophy,
  Building2,
  Lightbulb,
} from 'lucide-react';
import type { ActivityCategory } from './types';

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  {
    id: 'technical-workshops',
    title: 'Technical Workshops',
    description:
      'Hands-on sessions covering sensor interfacing, embedded programming, and instrumentation fundamentals.',
    icon: Wrench,
  },
  {
    id: 'expert-talks',
    title: 'Expert Talks',
    description:
      'Guest sessions with researchers and practitioners sharing insight into sensing and instrumentation careers.',
    icon: Mic,
  },
  {
    id: 'training-mentoring',
    title: 'Training & Mentoring',
    description:
      'Structured peer and faculty mentoring to help members build technical depth in sensor technologies.',
    icon: GraduationCap,
  },
  {
    id: 'technical-gatherings',
    title: 'Technical Gatherings',
    description:
      'Chapter meetups for open discussion, knowledge sharing, and community building among members.',
    icon: Users2,
  },
  {
    id: 'student-projects',
    title: 'Student Projects',
    description:
      'Chapter-supported project teams exploring sensing applications from concept through prototype.',
    icon: FlaskConical,
  },
  {
    id: 'competitions-hackathons',
    title: 'Competitions & Hackathons',
    description:
      'Time-boxed technical challenges that encourage rapid prototyping of sensor-driven solutions.',
    icon: Trophy,
  },
  {
    id: 'industry-interaction',
    title: 'Industry Interaction',
    description:
      'Sessions connecting members with organizations working on sensing, instrumentation, and IoT.',
    icon: Building2,
  },
  {
    id: 'research-innovation',
    title: 'Research & Innovation Activities',
    description:
      'Encouraging early-stage research, paper writing, and exploration of emerging sensor technologies.',
    icon: Lightbulb,
  },
];
