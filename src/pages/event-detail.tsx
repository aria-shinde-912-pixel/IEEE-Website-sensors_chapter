import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, ArrowLeft, ExternalLink, Users } from 'lucide-react';

// In production this would be fetched from an API/CMS
const EVENTS_DATA: Record<string, {
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  registrationUrl?: string;
  speakers?: string[];
  agenda?: { time: string; item: string }[];
}> = {
  'python-robotics-workshop': {
    title: 'Mastering Python for Modern Robotics',
    category: 'Workshop',
    date: '15 March 2026',
    time: '2:00 p.m. ET/18:00 UTC-05',
    location: 'Engineering Hall, Room 204',
    description:
      'Learn to build advanced control systems using Python. From sensor integration to motion planning, this hands-on workshop covers the essentials for the next generation of roboticists. Participants will implement real control algorithms using ROS2 and Python, gaining practical skills sought after by top robotics employers.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLKi0I8IitFZK7cbiI9wmQY3jz1XBPkL3vviIz1O4YgSaZTyy__X_77LeL7veWyqzcGUwdCpxjOlXh0Js3cc3WTsbrINXRoEbqPXSGRZX9K74ZDd0GUEP0sTA1VruLUYigrG9dWCJQDNBHeDj6ZsRmTzLZQFpjm9dRPLZqc_XRM7voDCywKiTqiAmEFMvP3fS9iT9d2IQG5fU-IVcRSRwp5Zu0BReZgkB8QpUB3E4HZfKm-PvcXK6um4d0cn_vFsCgfMEcrpdQjW0',
    imageAlt: 'Students working on Python robotics projects in a lab setting.',
    registrationUrl: 'https://www.ieee.org/join',
    speakers: ['Dr. Aisha Patel, Ph.D. in Robotics Engineering', 'Prof. Marcus Chen, M.S. in Computer Science'],
    agenda: [
      { time: '2:00 p.m.', item: 'Introduction to Python for Robotics' },
      { time: '2:45 p.m.', item: 'ROS2 Integration Workshop' },
      { time: '3:30 p.m.', item: 'Hands-on Project: Autonomous Navigation' },
      { time: '4:30 p.m.', item: 'Q&A and Wrap-Up' },
    ],
  },
  'ai-power-systems-lecture': {
    title: 'Future of AI in Power Systems',
    category: 'Guest Lecture',
    date: '22 March 2026',
    time: '3:00 p.m. ET/19:00 UTC-05',
    location: 'Virtual Session (Zoom)',
    description:
      'Exploring AI-driven advancements in modern power grid management. A leading industry expert will discuss how machine learning is transforming energy distribution and what role students can play in the upcoming green energy revolution.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJLF0u5alh159khthkg69BQPVSiaTGCpFM58xUj4fS36KSFHf6_pP7TI3ZukkAicPTxtzMxOS5qR3cf9uZ-z9ZuXG-h-5Le12f1ktdqFmSHquRJE0M1kA82aG8zrmgr-2rsFakCtYp2eBsaIJ6SjIHjwnq4xKFHTFX8e1C3hiA52BAOJgz4kKzcAwJDv0nrKwMUFXDxH3f4IJ3lgxtuJpyjCitYPLWnQZtV7CFwnfZPemcsJ7EYSlGO7suACC8wFykuXY5UYM1g0k',
    imageAlt: 'Smart power grid data visualization.',
    agenda: [
      { time: '3:00 p.m.', item: 'Welcome and Introduction' },
      { time: '3:10 p.m.', item: 'AI Applications in Grid Management' },
      { time: '4:00 p.m.', item: 'Industry Case Studies' },
      { time: '4:30 p.m.', item: 'Q&A Session' },
    ],
  },
  'industry-night-recruiters': {
    title: 'Industry Night with Recruiters',
    category: 'Networking',
    date: '5 April 2026',
    time: '6:00 p.m. ET/22:00 UTC-05',
    location: 'University Ballroom',
    description:
      'Connect with top engineering firms and explore career opportunities. Bring your résumé and meet recruiters from 15+ leading technology companies including IEEE corporate members.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB6aC4hqJzMwmtik2_IQtjqNQvdoWrdnP0Q0iRkfDtMfLteScHPF9WnjzhH3JVlnpjo7fRmPlNvkkyHY6oo9Uo1PmyceC_xl8SFuSJ2IopW7b5BjL9WEsYPMp4e1BTYtmHwVzzB6nI0J5ErcyoP7P2pTZLfqoU78UHAptQCxIHhUjT1yFIWGR8Wo6erK0sC3OWNBHbLQ_UQJcu3NnkxDT-YvUVpLky0x754aA10fmE7jfOxzyuWi_LQ4A1zGI_dYZdwElrBsh-UJWg',
    imageAlt: 'Students networking with engineering recruiters.',
    registrationUrl: 'https://www.ieee.org/join',
    agenda: [
      { time: '6:00 p.m.', item: 'Doors open, refreshments' },
      { time: '6:30 p.m.', item: 'Opening remarks' },
      { time: '6:45 p.m.', item: 'Open networking with recruiters (15+ companies)' },
      { time: '8:30 p.m.', item: 'Closing remarks' },
    ],
  },
};

export default function EventDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const event = EVENTS_DATA[slug];

  if (!event) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-3xl font-black text-ieee-navy">Event Not Found</h1>
        <p className="mb-6 text-slate-500">
          The event you're looking for doesn't exist or has been removed.
        </p>
        <Button asChild className="bg-ieee-blue text-white hover:bg-ieee-navy">
          <Link to="/events">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" /> Back to Events
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{event.title} — IEEE Student Chapter Events</title>
        <meta name="description" content={event.description.slice(0, 155)} />
      </Helmet>

      {/* Event hero image */}
      <div className="relative h-64 w-full overflow-hidden md:h-96">
        <img
          src={event.image}
          alt={event.imageAlt}
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ieee-navy/80 to-transparent" />
        <div className="absolute bottom-6 left-4 md:left-8 lg:left-16">
          <Badge className="mb-2 bg-ieee-teal text-white">{event.category}</Badge>
          <h1 className="max-w-3xl text-2xl font-black text-white md:text-4xl">{event.title}</h1>
        </div>
      </div>

      {/* Main content */}
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 lg:px-0">
        {/* Meta details */}
        <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-ieee-blue" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Date</p>
              <time dateTime={event.date} className="font-semibold text-ieee-navy">
                {event.date}
              </time>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-ieee-blue" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Time</p>
              <p className="font-semibold text-ieee-navy">{event.time}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-ieee-blue" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Location</p>
              <p className="font-semibold text-ieee-navy">{event.location}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <h2 className="mb-3 text-2xl font-bold text-ieee-navy">About this event</h2>
        <p className="mb-8 text-base leading-relaxed text-slate-600">{event.description}</p>

        {/* Speakers */}
        {event.speakers && (
          <>
            <h2 className="mb-3 text-xl font-bold text-ieee-navy">Speakers</h2>
            <ul className="mb-8 space-y-2">
              {event.speakers.map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <Users className="h-4 w-4 text-ieee-teal" aria-hidden="true" />
                  <span className="text-slate-600">{s}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Agenda */}
        {event.agenda && (
          <>
            <h2 className="mb-3 text-xl font-bold text-ieee-navy">Agenda</h2>
            <ol className="mb-8 space-y-3">
              {event.agenda.map(({ time, item }, i) => (
                <li key={i} className="flex gap-4 border-l-2 border-ieee-blue pl-4">
                  <span className="w-24 shrink-0 text-sm font-bold text-ieee-blue">{time}</span>
                  <span className="text-slate-600">{item}</span>
                </li>
              ))}
            </ol>
          </>
        )}

        {/* CTAs */}
        <div className="flex flex-col gap-3 sm:flex-row">
          {event.registrationUrl && (
            <Button asChild className="bg-ieee-blue text-white hover:bg-ieee-navy">
              <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                Register for this event <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          )}
          <Button asChild variant="outline" className="border-ieee-blue text-ieee-blue hover:bg-ieee-blue hover:text-white">
            <Link to="/events">
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" /> Back to all events
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
