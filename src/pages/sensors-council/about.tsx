import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Target, Eye, Radio, ExternalLink } from 'lucide-react';

const MVV = [
  {
    icon: Target,
    title: 'Mission',
    body: 'To bring students together around the study and application of sensors, instrumentation, and measurement technology, in the spirit of IEEE Sensors Council.',
  },
  {
    icon: Eye,
    title: 'Vision',
    body: 'A chapter where students gain hands-on experience with sensing technology and connect it to real engineering challenges across disciplines.',
  },
  {
    icon: Radio,
    title: 'Focus',
    body: 'Sensor systems, IoT, embedded instrumentation, and the technologies that translate the physical world into actionable data.',
  },
];

export default function SensorsCouncilAboutPage() {
  return (
    <>
      <Helmet>
        <title>About — IEEE Sensors Council Student Chapter</title>
        <meta
          name="description"
          content="Learn about the IEEE Sensors Council Student Chapter at Ajeenkya D Y Patil School of Engineering."
        />
      </Helmet>

      <section className="sc-gradient-hero px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl">
            About the Chapter
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/75">
            A student chapter dedicated to the IEEE Sensors Council's mission — advancing sensor
            technology for the benefit of engineering and society.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-16" aria-labelledby="mvv-heading">
        <div className="mx-auto max-w-[1440px]">
          <h2 id="mvv-heading" className="mb-10 text-3xl font-black text-sc-navy md:text-4xl">
            Mission, vision, and focus
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MVV.map(({ icon: Icon, title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <Card className="sc-card h-full">
                  <CardHeader>
                    <Icon className="mb-3 h-10 w-10 text-sc-green" aria-hidden="true" />
                    <h3 className="text-xl font-bold text-sc-navy">{title}</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-base leading-relaxed text-slate-600">{body}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sc-surface px-4 py-16 md:px-8 md:py-20 lg:px-16" aria-labelledby="about-council-heading">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="about-council-heading" className="mb-4 text-3xl font-black text-sc-navy">
            About the IEEE Sensors Council
          </h2>
          <p className="mb-6 text-base leading-relaxed text-slate-600">
            The IEEE Sensors Council is a technical council within IEEE focused on sensors and
            sensing technology, including physical, chemical, and biological sensors, and their
            associated signal processing and networking. This student chapter connects members
            of the ADYPSOE community to that global technical community.
          </p>
          <a
            href="https://www.ieee-sensors.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-sc-green hover:underline"
          >
            Learn more about IEEE Sensors Council <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-16" aria-labelledby="chapter-story-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="chapter-story-heading" className="mb-4 text-3xl font-black text-sc-navy">
            Our chapter
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            Chapter history, milestones, and detailed background will be added here as the
            Sensors Council Student Chapter grows at ADYPSOE. This section is a placeholder for
            future chapter-specific content.
          </p>
        </div>
      </section>
    </>
  );
}
