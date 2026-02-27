import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, MapPin, ArrowRight, ExternalLink, Filter } from 'lucide-react';
import type { Event } from '@/types';

const ALL_EVENTS: Event[] = [
  {
    id: 1,
    slug: 'python-robotics-workshop',
    title: 'Mastering Python for Modern Robotics',
    category: 'Workshop',
    date: '15 March 2026',
    time: '2:00 p.m. ET/18:00 UTC-05',
    location: 'Engineering Hall, Room 204',
    description:
      'Learn to build advanced control systems using Python. From sensor integration to motion planning, this hands-on workshop covers the essentials for the next generation of roboticists.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLKi0I8IitFZK7cbiI9wmQY3jz1XBPkL3vviIz1O4YgSaZTyy__X_77LeL7veWyqzcGUwdCpxjOlXh0Js3cc3WTsbrINXRoEbqPXSGRZX9K74ZDd0GUEP0sTA1VruLUYigrG9dWCJQDNBHeDj6ZsRmTzLZQFpjm9dRPLZqc_XRM7voDCywKiTqiAmEFMvP3fS9iT9d2IQG5fU-IVcRSRwp5Zu0BReZgkB8QpUB3E4HZfKm-PvcXK6um4d0cn_vFsCgfMEcrpdQjW0',
    imageAlt: 'Students working on Python robotics projects in a lab setting.',
    registrationUrl: 'https://www.ieee.org',
    past: false,
  },
  {
    id: 2,
    slug: 'ai-power-systems-lecture',
    title: 'Future of AI in Power Systems',
    category: 'Guest Lecture',
    date: '22 March 2026',
    time: '3:00 p.m. ET/19:00 UTC-05',
    location: 'Virtual Session (Zoom)',
    description:
      'Exploring AI-driven advancements in modern power grid management. A leading industry expert will discuss how machine learning is transforming energy distribution.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJLF0u5alh159khthkg69BQPVSiaTGCpFM58xUj4fS36KSFHf6_pP7TI3ZukkAicPTxtzMxOS5qR3cf9uZ-z9ZuXG-h-5Le12f1ktdqFmSHquRJE0M1kA82aG8zrmgr-2rsFakCtYp2eBsaIJ6SjIHjwnq4xKFHTFX8e1C3hiA52BAOJgz4kKzcAwJDv0nrKwMUFXDxH3f4IJ3lgxtuJpyjCitYPLWnQZtV7CFwnfZPemcsJ7EYSlGO7suACC8wFykuXY5UYM1g0k',
    imageAlt: 'Data visualization of a smart power grid powered by AI.',
    past: false,
  },
  {
    id: 3,
    slug: 'industry-night-recruiters',
    title: 'Industry Night with Recruiters',
    category: 'Networking',
    date: '5 April 2026',
    time: '6:00 p.m. ET/22:00 UTC-05',
    location: 'University Ballroom',
    description:
      'Connect with top engineering firms and explore career opportunities. Bring your résumé and meet recruiters from 15+ leading technology companies.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB6aC4hqJzMwmtik2_IQtjqNQvdoWrdnP0Q0iRkfDtMfLteScHPF9WnjzhH3JVlnpjo7fRmPlNvkkyHY6oo9Uo1PmyceC_xl8SFuSJ2IopW7b5BjL9WEsYPMp4e1BTYtmHwVzzB6nI0J5ErcyoP7P2pTZLfqoU78UHAptQCxIHhUjT1yFIWGR8Wo6erK0sC3OWNBHbLQ_UQJcu3NnkxDT-YvUVpLky0x754aA10fmE7jfOxzyuWi_LQ4A1zGI_dYZdwElrBsh-UJWg',
    imageAlt: 'Students networking with engineering recruiters at a university career night.',
    registrationUrl: 'https://www.ieee.org',
    past: false,
  },
  {
    id: 4,
    slug: 'hackathon-2025',
    title: 'Annual IEEE Hackathon 2025',
    category: 'Hackathon',
    date: '10 November 2025',
    time: '9:00 a.m. ET/14:00 UTC-05',
    location: 'Innovation Hub',
    description:
      '24-hour hackathon focused on sustainable technology solutions. Over 150 students competed, producing innovative projects for real-world community challenges.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMLq_cy-wHldyne_JMoIEUh7joClhAS_jK6MQPlZOT_vK_dFPk1Ea7289SS2V3k0f_c3pEGJS5E1UhzWBbtIY-YwMwogmH0-bo-N-8FcPlJI7aUni2R0qQZ2DkeVurw8X1vrHS7grIrVDg9b7O_IJ6zS9fXBEwLszG8IiWEB3VyPIu0U8q22JVWAYYSyF8rp3BueA0YyJqlP8SqHNpkbkfMAxEabRtXbEu2G6aiBfd9bVMvesvPakaAkZYoE8JkKoSKx1ahzjqphk',
    imageAlt: 'IEEE Hackathon 2025 participants collaborating at computer stations.',
    past: true,
  },
  {
    id: 5,
    slug: 'pcb-design-workshop-2025',
    title: 'PCB Design Fundamentals',
    category: 'Workshop',
    date: '3 October 2025',
    time: '10:00 a.m. ET/15:00 UTC-05',
    location: 'Electronics Lab, Rm 110',
    description:
      'A deep dive into printed circuit board design using industry-standard software. Participants learned schematic capture, PCB layout, and design-for-manufacture best practices.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBG0yclMDTsOjM_19fITp3JDMngAHYuB5Z_W4fKwQpBprx5lE45fheqDTE0lE2uNBFeac89BFKdhMyB4PLen6tKhJGQ14wiJcSBXZav_2KYgCXHSeQCttxvP8OO41HzfUTWiQySmULUr958F9i4JY-obdx7XkoCbiBPaFwtO4B20eOK2DGHp2tJSyP_IKZ2gnkoZ6ncJmQVP0xb2WJuARFZZuKohYKbJ1uKUU75IMDFF2QoJ2vxgT-P5zmsshE9fIYPvnzUUFS6CE0',
    imageAlt: 'Student examining a printed circuit board under a microscope.',
    past: true,
  },
];

const PAST_YEARS = ['2025', '2024', '2023'];

function EventCard({ event }: { event: Event }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <Card className="h-full overflow-hidden border border-slate-200 shadow-sm transition-shadow hover:shadow-md">
        <div className="aspect-video overflow-hidden">
          <img
            src={event.image}
            alt={event.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <CardHeader className="pb-2">
          <Badge className="w-fit bg-ieee-teal text-white">{event.category}</Badge>
          <h3 className="mt-2 text-lg font-bold leading-snug text-ieee-navy">{event.title}</h3>
        </CardHeader>
        <CardContent className="space-y-1.5 pb-2">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Calendar className="h-4 w-4 text-ieee-gray" aria-hidden="true" />
            <time dateTime={event.date}>{event.date}</time>
          </div>
          {event.time && (
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Clock className="h-4 w-4 text-ieee-gray" aria-hidden="true" />
              <span>{event.time}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="h-4 w-4 text-ieee-gray" aria-hidden="true" />
            <span>{event.location}</span>
          </div>
          <p className="line-clamp-2 pt-2 text-sm leading-relaxed text-slate-500">
            {event.description}
          </p>
        </CardContent>
        <CardFooter className="flex gap-3 pt-0">
          <Button asChild variant="outline" size="sm" className="border-ieee-blue text-ieee-blue hover:bg-ieee-blue hover:text-white">
            <Link to={`/events/${event.slug}`}>
              View details <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
          {event.registrationUrl && !event.past && (
            <Button asChild size="sm" className="bg-ieee-blue text-white hover:bg-ieee-navy">
              <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                Register <ExternalLink className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.article>
  );
}

export default function EventsPage() {
  const [yearFilter, setYearFilter] = useState<string>('all');

  const upcoming = ALL_EVENTS.filter((e) => !e.past);
  const past = ALL_EVENTS.filter((e) => e.past).filter(
    (e) => yearFilter === 'all' || e.date.endsWith(yearFilter)
  );

  return (
    <>
      <Helmet>
        <title>Events — IEEE Student Chapter</title>
        <meta
          name="description"
          content="Discover upcoming workshops, talks, hackathons, and networking events organized by the IEEE Student Chapter."
        />
      </Helmet>

      {/* Hero */}
      <section className="bg-ieee-blue py-16 text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-3 text-4xl font-black tracking-tight md:text-5xl">Events</h1>
          <p className="max-w-2xl text-lg text-white/80">
            Discover workshops, talks, hackathons, and networking opportunities organized by
            IEEE Student Chapter.
          </p>
        </div>
      </section>

      {/* Tabs + Filter */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <Tabs defaultValue="upcoming">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <TabsList className="w-fit rounded-full bg-slate-100 p-1">
                <TabsTrigger value="upcoming" className="rounded-full px-5 text-sm font-semibold data-[state=active]:bg-ieee-blue data-[state=active]:text-white">
                  Upcoming
                </TabsTrigger>
                <TabsTrigger value="past" className="rounded-full px-5 text-sm font-semibold data-[state=active]:bg-ieee-blue data-[state=active]:text-white">
                  Past events
                </TabsTrigger>
              </TabsList>

              {/* Year filter — only shown on Past tab visually via CSS */}
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <label htmlFor="year-filter" className="sr-only">
                  Filter by year
                </label>
                <Select
                  value={yearFilter}
                  onValueChange={setYearFilter}
                >
                  <SelectTrigger id="year-filter" className="w-36 text-sm">
                    <SelectValue placeholder="All years" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All years</SelectItem>
                    {PAST_YEARS.map((y) => (
                      <SelectItem key={y} value={y}>
                        {y}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Upcoming events grid */}
            <TabsContent value="upcoming" role="tabpanel" aria-label="Upcoming events">
              {upcoming.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {upcoming.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <div className="py-24 text-center">
                  <Calendar className="mx-auto mb-4 h-12 w-12 text-slate-300" aria-hidden="true" />
                  <p className="text-lg font-semibold text-slate-500">No upcoming events</p>
                  <p className="text-sm text-slate-400">
                    Check back soon or{' '}
                    <Link to="/contact" className="text-ieee-blue hover:underline">
                      contact us
                    </Link>{' '}
                    for information.
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Past events grid */}
            <TabsContent value="past" role="tabpanel" aria-label="Past events">
              {past.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {past.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <div className="py-24 text-center">
                  <Calendar className="mx-auto mb-4 h-12 w-12 text-slate-300" aria-hidden="true" />
                  <p className="text-lg font-semibold text-slate-500">No past events found</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}
