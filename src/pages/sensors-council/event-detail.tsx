import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, ArrowLeft } from 'lucide-react';
import { getScEventBySlug } from '@/lib/sensors-council/events';

export default function SensorsCouncilEventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const event = getScEventBySlug(slug);

  if (!event) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-3xl font-black text-sc-navy">Event Not Found</h1>
        <p className="mb-6 text-slate-500">
          The event you're looking for doesn't exist or has been removed.
        </p>
        <Button asChild className="bg-sc-green text-white hover:bg-sc-green-dark">
          <Link to="/sensors-council/events">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" /> Back to Events
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{event.title} — IEEE Sensors Council Student Chapter</title>
        <meta name="description" content={event.excerpt} />
      </Helmet>

      <section className="sc-gradient-hero px-4 py-14 text-white md:px-8 lg:px-16">
        <div className="mx-auto max-w-3xl">
          <Badge className="mb-3 bg-sc-green text-white">{event.category}</Badge>
          <h1 className="text-3xl font-black md:text-4xl">{event.title}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 lg:px-0">
        <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-sc-border bg-sc-surface p-6 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-sc-green" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">Date</p>
              <p className="font-semibold text-sc-navy">{event.date}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-sc-green" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">Location</p>
              <p className="font-semibold text-sc-navy">{event.location}</p>
            </div>
          </div>
        </div>

        <h2 className="mb-3 text-2xl font-bold text-sc-navy">About this event</h2>
        <p className="mb-8 text-base leading-relaxed text-slate-600">{event.description}</p>

        {event.agenda && (
          <>
            <h2 className="mb-3 text-xl font-bold text-sc-navy">Agenda</h2>
            <ol className="mb-8 space-y-3">
              {event.agenda.map(({ time, item }, i) => (
                <li key={i} className="flex gap-4 border-l-2 border-sc-green pl-4">
                  <span className="w-28 shrink-0 text-sm font-bold text-sc-green">{time}</span>
                  <span className="text-slate-600">{item}</span>
                </li>
              ))}
            </ol>
          </>
        )}

        <p className="mb-8 text-sm text-slate-400">
          This is an illustrative placeholder listing — replace with confirmed event details.
        </p>

        <Button asChild variant="outline" className="border-sc-green text-sc-green hover:bg-sc-green hover:text-white">
          <Link to="/sensors-council/events">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" /> Back to all events
          </Link>
        </Button>
      </div>
    </>
  );
}
