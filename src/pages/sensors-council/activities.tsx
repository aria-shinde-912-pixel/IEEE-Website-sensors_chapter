import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ACTIVITY_CATEGORIES } from '@/lib/sensors-council/activities';

export default function SensorsCouncilActivitiesPage() {
  return (
    <>
      <Helmet>
        <title>Activities — IEEE Sensors Council Student Chapter</title>
        <meta
          name="description"
          content="Discover the activities organized by the IEEE Sensors Council Student Chapter, from workshops to research initiatives."
        />
      </Helmet>

      <section className="sc-gradient-hero px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl">Activities</h1>
          <p className="mx-auto max-w-2xl text-lg text-white/75">
            The kinds of activities our chapter organizes for members.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACTIVITY_CATEGORIES.map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.08 }}
                className="sc-card rounded-2xl p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sc-surface">
                  <activity.icon className="h-6 w-6 text-sc-green" aria-hidden="true" />
                </div>
                <h2 className="mb-2 text-lg font-bold text-sc-navy">{activity.title}</h2>
                <p className="text-sm leading-relaxed text-slate-500">{activity.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
