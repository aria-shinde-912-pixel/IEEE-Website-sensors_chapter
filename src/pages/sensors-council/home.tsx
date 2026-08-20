import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Calendar } from 'lucide-react';
import { SensorNetwork } from '@/components/sensors-council/SensorNetwork';
import { SensorDashboard } from '@/components/sensors-council/SensorDashboard';
import { SensorPipeline } from '@/components/sensors-council/SensorPipeline';
import { SensorExplorer } from '@/components/sensors-council/SensorExplorer';
import { SensorStory } from '@/components/sensors-council/SensorStory';
import { TECHNOLOGY_DOMAINS } from '@/lib/sensors-council/domains';
import { SC_EVENTS } from '@/lib/sensors-council/events';

export default function SensorsCouncilHomePage() {
  const upcoming = SC_EVENTS.filter((e) => !e.past).slice(0, 2);

  return (
    <>
      <Helmet>
        <title>IEEE Sensors Council Student Chapter — ADYPSOE</title>
        <meta
          name="description"
          content="IEEE Sensors Council Student Chapter at Ajeenkya D Y Patil School of Engineering — sensing the world, engineering the future."
        />
      </Helmet>

      {/* Hero */}
      <section className="sc-gradient-hero sc-grid-pattern relative overflow-hidden px-4 py-20 text-white md:px-8 md:py-28 lg:px-16">
        <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-12 md:grid-cols-2">
          <div>
            <Badge className="mb-4 border border-white/20 bg-white/10 text-white">
              IEEE Sensors Council · Student Chapter
            </Badge>
            <p className="mb-2 text-xs font-bold tracking-[0.2em] text-white/60 uppercase">
              Ajeenkya D Y Patil School of Engineering
            </p>
            <h1 className="mb-6 font-display text-4xl leading-[1.05] font-black tracking-tight md:text-5xl lg:text-6xl">
              Sensing the World. Engineering the Future.
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/75">
              A dedicated chapter for students exploring sensors, instrumentation, and the
              technologies that connect the physical world to intelligent systems.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="rounded-full bg-sc-green px-8 py-3 text-white hover:bg-sc-green-light">
                <Link to="/sensors-council/about">
                  Explore the Chapter <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-white/30 px-8 py-3 text-white hover:bg-white/10">
                <Link to="/sensors-council/events">Upcoming Events</Link>
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-md"
          >
            <SensorNetwork className="w-full" />
          </motion.div>
        </div>
      </section>

      {/* Dashboard */}
      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-16" aria-labelledby="dashboard-heading">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 text-center">
            <h2 id="dashboard-heading" className="mb-3 text-3xl font-black text-sc-navy md:text-4xl">
              Live Sensor Data — Illustrated
            </h2>
            <p className="mx-auto max-w-2xl text-slate-500">
              A simulated dashboard showing the kind of real-time metrics sensor systems can surface.
            </p>
          </div>
          <SensorDashboard />
        </div>
      </section>

      {/* Pipeline */}
      <section className="bg-sc-surface px-4 py-16 md:px-8 md:py-20 lg:px-16" aria-labelledby="pipeline-heading">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 text-center">
            <h2 id="pipeline-heading" className="mb-3 text-3xl font-black text-sc-navy md:text-4xl">
              From Signal to Intelligence
            </h2>
            <p className="mx-auto max-w-2xl text-slate-500">
              How raw sensor data becomes actionable insight.
            </p>
          </div>
          <SensorPipeline />
        </div>
      </section>

      {/* Explorer */}
      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-16" aria-labelledby="explorer-heading">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 text-center">
            <h2 id="explorer-heading" className="mb-3 text-3xl font-black text-sc-navy md:text-4xl">
              Explore Sensor Types
            </h2>
            <p className="mx-auto max-w-2xl text-slate-500">
              Select a category to see an illustrative simulated waveform.
            </p>
          </div>
          <SensorExplorer />
        </div>
      </section>

      {/* Story */}
      <section className="bg-sc-surface px-4 py-16 md:px-8 md:py-20 lg:px-16" aria-labelledby="story-heading">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 text-center">
            <h2 id="story-heading" className="mb-3 text-3xl font-black text-sc-navy md:text-4xl">
              The Sensing Journey
            </h2>
            <p className="mx-auto max-w-2xl text-slate-500">
              From a physical phenomenon to an intelligent response.
            </p>
          </div>
          <SensorStory />
        </div>
      </section>

      {/* Domains preview */}
      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-16" aria-labelledby="domains-heading">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-col items-center gap-4 text-center">
            <h2 id="domains-heading" className="text-3xl font-black text-sc-navy md:text-4xl">
              Technology Domains
            </h2>
            <p className="max-w-2xl text-slate-500">
              The areas of sensing technology our chapter focuses on.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECHNOLOGY_DOMAINS.slice(0, 4).map((domain, i) => (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="sc-card rounded-2xl p-5"
              >
                <domain.icon className="mb-3 h-8 w-8 text-sc-green" aria-hidden="true" />
                <h3 className="mb-1 font-bold text-sc-navy">{domain.title}</h3>
                <p className="text-sm text-slate-500">{domain.description}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline" className="rounded-full border-sc-green text-sc-green hover:bg-sc-green hover:text-white">
              <Link to="/sensors-council/domains">
                View all domains <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Upcoming events preview */}
      <section className="bg-sc-surface px-4 py-16 md:px-8 md:py-20 lg:px-16" aria-labelledby="events-preview-heading">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-col items-center gap-4 text-center">
            <h2 id="events-preview-heading" className="text-3xl font-black text-sc-navy md:text-4xl">
              Upcoming Events
            </h2>
            <p className="max-w-2xl text-slate-500">Illustrative placeholder listings.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {upcoming.map((event) => (
              <div key={event.id} className="sc-card rounded-2xl p-6">
                <Badge className="mb-3 bg-sc-green text-white">{event.category}</Badge>
                <h3 className="mb-2 text-lg font-bold text-sc-navy">{event.title}</h3>
                <div className="mb-3 flex items-center gap-2 text-sm text-slate-500">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>{event.date}</span>
                </div>
                <p className="mb-4 text-sm text-slate-500">{event.excerpt}</p>
                <Link
                  to={`/sensors-council/events/${event.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-sc-green hover:underline"
                >
                  View details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sc-gradient-accent px-4 py-14 text-white md:px-8 lg:px-16" aria-label="Join the chapter">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-4 text-center">
          <h2 className="text-2xl font-black md:text-3xl">Want to get involved?</h2>
          <Button asChild className="rounded-full bg-white px-8 py-3 font-bold text-sc-green hover:bg-slate-100">
            <Link to="/sensors-council/contact">Contact / Join Us</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
