import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { TECHNOLOGY_DOMAINS } from '@/lib/sensors-council/domains';

export default function SensorsCouncilDomainsPage() {
  return (
    <>
      <Helmet>
        <title>Technology Domains — IEEE Sensors Council Student Chapter</title>
        <meta
          name="description"
          content="Explore the sensing technology domains the IEEE Sensors Council Student Chapter focuses on."
        />
      </Helmet>

      <section className="sc-gradient-hero px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl">
            Technology Domains
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/75">
            The sensing technology areas our chapter explores and builds around.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TECHNOLOGY_DOMAINS.map((domain, i) => (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.08 }}
                className="sc-card rounded-2xl p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sc-surface">
                  <domain.icon className="h-6 w-6 text-sc-green" aria-hidden="true" />
                </div>
                <h2 className="mb-2 text-lg font-bold text-sc-navy">{domain.title}</h2>
                <p className="text-sm leading-relaxed text-slate-500">{domain.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
