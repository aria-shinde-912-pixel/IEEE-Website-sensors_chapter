import type { ScEvent } from './types';

/**
 * Illustrative / placeholder events only. No real dates, speakers, or venues
 * have been invented — replace every entry here with confirmed chapter data
 * before publishing.
 */
export const SC_EVENTS: ScEvent[] = [
  {
    id: 'sc-evt-1',
    slug: 'sensor-systems-workshop',
    title: 'Introduction to Sensor Systems Workshop',
    category: 'Workshop',
    date: 'Date to be announced',
    time: 'Time to be announced',
    location: 'Venue to be announced',
    excerpt:
      'A hands-on introduction to sensor interfacing, signal conditioning, and basic data acquisition.',
    description:
      'This illustrative workshop outline covers sensor fundamentals, interfacing with microcontrollers, and simple data acquisition pipelines. Replace this description with the confirmed workshop plan once scheduled.',
    agenda: [
      { time: 'Session 1', item: 'Sensor fundamentals and classification' },
      { time: 'Session 2', item: 'Interfacing sensors with microcontrollers' },
      { time: 'Session 3', item: 'Hands-on data acquisition exercise' },
    ],
    featured: true,
    past: false,
    placeholder: true,
  },
  {
    id: 'sc-evt-2',
    slug: 'sensing-technologies-talk',
    title: 'Guest Talk: Emerging Sensing Technologies',
    category: 'Expert Talk',
    date: 'Date to be announced',
    time: 'Time to be announced',
    location: 'Venue to be announced',
    excerpt: 'An illustrative placeholder for a future expert session on emerging sensor technologies.',
    description:
      'A placeholder listing for a guest talk slot. No speaker has been confirmed — update this entry once a guest and topic are finalized.',
    agenda: [
      { time: 'Part 1', item: 'Guest presentation' },
      { time: 'Part 2', item: 'Open Q&A with attendees' },
    ],
    featured: true,
    past: false,
    placeholder: true,
  },
  {
    id: 'sc-evt-3',
    slug: 'iot-hackathon',
    title: 'IoT & Sensing Hackathon',
    category: 'Hackathon',
    date: 'Date to be announced',
    location: 'Venue to be announced',
    excerpt: 'A placeholder listing for a future team-based sensing and IoT hackathon.',
    description:
      'A placeholder hackathon format spanning ideation, prototyping, and demos. Replace with real rules and timing once planned.',
    featured: false,
    past: false,
    placeholder: true,
  },
  {
    id: 'sc-evt-4',
    slug: 'inaugural-orientation-session',
    title: 'Chapter Orientation Session',
    category: 'Orientation',
    date: 'Illustrative — past session',
    location: 'Venue not recorded',
    excerpt: 'A placeholder record representing a prior orientation session for new chapter members.',
    description:
      'This illustrative past-event entry stands in for a completed orientation session. Replace with the actual session summary and photos when available.',
    featured: false,
    past: true,
    placeholder: true,
  },
  {
    id: 'sc-evt-5',
    slug: 'sensor-fundamentals-seminar',
    title: 'Sensor Fundamentals Seminar',
    category: 'Seminar',
    date: 'Illustrative — past session',
    location: 'Venue not recorded',
    excerpt: 'A placeholder record representing a prior introductory seminar on sensing fundamentals.',
    description:
      'This illustrative past-event entry stands in for a completed seminar. Replace with the actual recap once documented.',
    featured: false,
    past: true,
    placeholder: true,
  },
];

export function getScEventBySlug(slug: string | undefined): ScEvent | undefined {
  return SC_EVENTS.find((event) => event.slug === slug);
}
