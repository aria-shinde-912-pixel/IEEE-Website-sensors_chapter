import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { SC_PROJECTS } from '@/lib/sensors-council/projects';

const STATUS_STYLES: Record<string, string> = {
  Proposed: 'bg-slate-200 text-slate-700',
  'In Progress': 'bg-ieee-blue text-white',
  Completed: 'bg-sc-green text-white',
};

export default function SensorsCouncilProjectsPage() {
  return (
    <>
      <Helmet>
        <title>Projects — IEEE Sensors Council Student Chapter</title>
        <meta
          name="description"
          content="Illustrative placeholder projects exploring sensing technologies by the IEEE Sensors Council Student Chapter."
        />
      </Helmet>

      <section className="sc-gradient-hero px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl">Projects</h1>
          <p className="mx-auto max-w-2xl text-lg text-white/75">
            Illustrative project concepts — replace with real chapter projects as they develop.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SC_PROJECTS.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
              >
                <Card className="sc-card h-full">
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between">
                      <Badge className={STATUS_STYLES[project.status]}>{project.status}</Badge>
                      <span className="text-xs font-semibold text-slate-400">{project.domain}</span>
                    </div>
                    <h2 className="text-lg font-bold text-sc-navy">{project.title}</h2>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-sm leading-relaxed text-slate-500">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="rounded-full bg-sc-surface px-2.5 py-1 text-xs font-semibold text-sc-green">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
