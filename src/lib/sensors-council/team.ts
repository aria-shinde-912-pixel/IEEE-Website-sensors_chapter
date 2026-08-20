import type { ScTeamSection } from './types';

/**
 * No real names, positions, or biographies have been invented for the
 * Sensors Council leadership team. Every entry below is an open placeholder
 * role — replace with confirmed members before publishing.
 */
export const SC_TEAM_SECTIONS: ScTeamSection[] = [
  {
    id: 'leadership',
    title: 'Chapter Leadership',
    members: [
      { id: 'chair', role: 'Chair', name: 'Position Open', placeholder: true },
      { id: 'vice-chair', role: 'Vice Chair', name: 'Position Open', placeholder: true },
      { id: 'secretary', role: 'Secretary', name: 'Position Open', placeholder: true },
      { id: 'treasurer', role: 'Treasurer', name: 'Position Open', placeholder: true },
    ],
  },
  {
    id: 'technical',
    title: 'Technical Team',
    members: [
      { id: 'technical-lead', role: 'Technical Lead', name: 'Position Open', placeholder: true },
      { id: 'projects-coordinator', role: 'Projects Coordinator', name: 'Position Open', placeholder: true },
      { id: 'workshops-coordinator', role: 'Workshops Coordinator', name: 'Position Open', placeholder: true },
    ],
  },
  {
    id: 'operations',
    title: 'Events & Outreach',
    members: [
      { id: 'events-coordinator', role: 'Events Coordinator', name: 'Position Open', placeholder: true },
      { id: 'outreach-coordinator', role: 'Outreach Coordinator', name: 'Position Open', placeholder: true },
      { id: 'design-media-lead', role: 'Design & Media Lead', name: 'Position Open', placeholder: true },
    ],
  },
  {
    id: 'faculty',
    title: 'Faculty Advisor',
    members: [
      { id: 'faculty-advisor', role: 'Faculty Advisor', name: 'To be announced', placeholder: true },
    ],
  },
];
