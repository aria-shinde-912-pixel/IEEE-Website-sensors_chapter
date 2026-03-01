import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, MapPin, ArrowRight, Filter } from 'lucide-react';
import type { Event } from '@/types';
import { EVENTS as ALL_EVENTS } from '@/lib/events';

const PAST_YEARS = ['2026'];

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
          {/* {event.time && (
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Clock className="h-4 w-4 text-ieee-gray" aria-hidden="true" />
              <span>{event.time}</span>
            </div>
          )} */}
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="h-4 w-4 text-ieee-gray" aria-hidden="true" />
            <span>{event.location}</span>
          </div>
          <p className="line-clamp-2 pt-2 text-sm leading-relaxed text-slate-500">
            {event.excerpt}
          </p>
        </CardContent>
        <CardFooter className="flex gap-3 pt-0">
          <Button asChild variant="outline" size="sm" className="border-ieee-blue text-ieee-blue hover:bg-ieee-blue hover:text-white">
            <Link to={`/events/${event.slug}`}>
              View details <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
          {/* {event.registrationUrl && !event.past && (
            <Button asChild size="sm" className="bg-ieee-blue text-white hover:bg-ieee-navy">
              <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                Register <ExternalLink className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
          )} */}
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
