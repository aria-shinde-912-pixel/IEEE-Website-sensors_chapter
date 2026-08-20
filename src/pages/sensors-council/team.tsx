import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { User } from 'lucide-react';
import { SC_TEAM_SECTIONS } from '@/lib/sensors-council/team';

export default function SensorsCouncilTeamPage() {
  return (
    <>
      <Helmet>
        <title>Chapter Team — IEEE Sensors Council Student Chapter</title>
        <meta
          name="description"
          content="Meet the IEEE Sensors Council Student Chapter leadership team (placeholder roster)."
        />
      </Helmet>

      <section className="sc-gradient-hero px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl">Chapter Team</h1>
          <p className="mx-auto max-w-2xl text-lg text-white/75">
            Roles currently open — real names and biographies will be added by the chapter.
          </p>
        </div>
      </section>

      {SC_TEAM_SECTIONS.map((section, sIndex) => (
        <section
          key={section.id}
          className={sIndex % 2 === 1 ? 'bg-sc-surface px-4 py-14 md:px-8 lg:px-16' : 'px-4 py-14 md:px-8 lg:px-16'}
          aria-labelledby={`${section.id}-heading`}
        >
          <div className="mx-auto max-w-[1440px]">
            <h2 id={`${section.id}-heading`} className="mb-8 text-2xl font-black text-sc-navy">
              {section.title}
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {section.members.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 4) * 0.06 }}
                >
                  <Card className="sc-card h-full text-center">
                    <CardContent className="flex flex-col items-center pt-6">
                      <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-sc-surface">
                        <User className="h-7 w-7 text-slate-400" aria-hidden="true" />
                      </div>
                      <h3 className="font-bold text-sc-navy">{member.name}</h3>
                      <p className="text-sm text-slate-500">{member.role}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
