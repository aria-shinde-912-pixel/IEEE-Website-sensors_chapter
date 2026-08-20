import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { SC_EVENTS } from '@/lib/sensors-council/events';
import type { ScEvent } from '@/lib/sensors-council/types';

function ScEventCard({ event }: { event: ScEvent }) {
  return (
    <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <Card className="sc-card h-full">
        <CardHeader className="pb-2">
          <Badge className="w-fit bg-sc-green text-white">{event.category}</Badge>
          <h3 className="mt-2 text-lg font-bold leading-snug text-sc-navy">{event.title}</h3>
        </CardHeader>
        <CardContent className="space-y-1.5 pb-2">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>{event.location}</span>
          </div>
          <p className="line-clamp-2 pt-2 text-sm leading-relaxed text-slate-500">{event.excerpt}</p>
        </CardContent>
        <CardFooter className="pt-0">
          <Link
            to={`/sensors-council/events/${event.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-sc-green hover:underline"
          >
            View details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </CardFooter>
      </Card>
    </motion.article>
  );
}

export default function SensorsCouncilEventsPage() {
  const [tab, setTab] = useState('upcoming');
  const upcoming = SC_EVENTS.filter((e) => !e.past);
  const past = SC_EVENTS.filter((e) => e.past);

  return (
    <>
      <Helmet>
        <title>Events — IEEE Sensors Council Student Chapter</title>
        <meta
          name="description"
          content="Illustrative upcoming and past events for the IEEE Sensors Council Student Chapter."
        />
      </Helmet>

      <section className="sc-gradient-hero px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl">Events</h1>
          <p className="mx-auto max-w-2xl text-lg text-white/75">
            Illustrative placeholder listings — replace with confirmed chapter events.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="mb-8 w-fit rounded-full bg-sc-surface p-1">
              <TabsTrigger value="upcoming" className="rounded-full px-5 text-sm font-semibold data-[state=active]:bg-sc-green data-[state=active]:text-white">
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="past" className="rounded-full px-5 text-sm font-semibold data-[state=active]:bg-sc-green data-[state=active]:text-white">
                Past events
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((event) => (
                  <ScEventCard key={event.id} event={event} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="past">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {past.map((event) => (
                  <ScEventCard key={event.id} event={event} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}
