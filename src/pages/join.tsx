import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  BookOpen,
  Globe,
  Network,
  Award,
  Zap,
  ArrowRight,
  CheckCircle,
  ExternalLink,
} from 'lucide-react';

const BENEFITS = [
  {
    icon: BookOpen,
    title: 'IEEE Digital Library',
    body: 'Access IEEE Xplore® — over 5 million technical documents, conference papers, and standards.',
  },
  {
    icon: Globe,
    title: 'Global Network',
    body: 'Join a community of 400 000+ engineers and technologists across 160+ countries.',
  },
  {
    icon: Network,
    title: 'Society Membership',
    body: 'Join one of 39+ IEEE technical societies to connect with experts in your specialty area.',
  },
  {
    icon: Award,
    title: 'Scholarships & Grants',
    body: 'Apply for IEEE-sponsored scholarships, fellowships, and student travel grants.',
  },
  {
    icon: Zap,
    title: 'Career Resources',
    body: 'Access IEEE Career Center, résumé workshops, and mentorship from industry professionals.',
  },
  {
    icon: Globe,
    title: 'IEEE Spectrum',
    body: 'Read IEEE Spectrum — technology news and engineering breakthroughs for forward-thinkers.',
  },
];

const HOW_TO_JOIN = [
  { step: '01', title: 'Create an IEEE account', body: 'Visit ieee.org and create a free account using your university email address.' },
  { step: '02', title: 'Purchase student membership', body: 'Select the Student Grade membership plan. Rates are significantly discounted for full-time students.' },
  { step: '03', title: 'Affiliate with our branch', body: 'During checkout or in your member portal, search for our IEEE Student Branch to affiliate.' },
  { step: '04', title: 'Attend your first meeting', body: 'Join us at our next chapter meeting. Check the Events page for upcoming dates.' },
];

export default function JoinPage() {
  return (
    <>
      <Helmet>
        <title>Join IEEE — IEEE Student Chapter</title>
        <meta
          name="description"
          content="Join IEEE and our Student Chapter to access IEEE Xplore, global networking, scholarships, and career resources. Learn how to become a member today."
        />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden bg-ieee-navy py-20 text-white md:py-28">
        {/* Decorative blobs */}
        <div aria-hidden="true" className="absolute right-0 top-0 h-80 w-80 -translate-y-1/2 translate-x-1/2 rounded-full bg-ieee-blue/30 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-0 left-0 h-60 w-60 -translate-x-1/2 translate-y-1/2 rounded-full bg-ieee-teal/20 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4 bg-ieee-blue text-white">IEEE Membership</Badge>
            <h1 className="mb-5 max-w-2xl text-4xl font-black leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Join IEEE and advance your engineering career
            </h1>
            <p className="mb-8 max-w-xl text-lg text-white/75">
              Student membership gives you access to the world's largest technical professional network,
              IEEE Xplore®, exclusive scholarships, and our local chapter community.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild className="rounded-full bg-ieee-blue px-8 py-4 text-sm font-bold text-white hover:bg-ieee-blue/90">
                <a href="https://www.ieee.org/join" target="_blank" rel="noopener noreferrer">
                  Join IEEE now <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-white/30 px-8 py-4 text-sm font-bold text-white hover:bg-white/10">
                <Link to="/contact">Contact us with questions</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits grid */}
      <section className="py-16 md:py-20" aria-labelledby="benefits-heading">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h2 id="benefits-heading" className="mb-10 text-3xl font-black text-ieee-navy md:text-4xl">
            Member benefits
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
              >
                <Card className="h-full border border-slate-200 shadow-sm transition-shadow hover:shadow-md">
                  <CardHeader>
                    <Icon className="mb-2 h-8 w-8 text-ieee-teal" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-ieee-navy">{title}</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-slate-500">{body}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* How to join — steps */}
      <section className="bg-slate-50 py-16 md:py-20" aria-labelledby="how-heading">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h2 id="how-heading" className="mb-10 text-3xl font-black text-ieee-navy md:text-4xl">
            How to become a member
          </h2>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HOW_TO_JOIN.map(({ step, title, body }) => (
              <li key={step} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="mb-3 block text-4xl font-black text-ieee-blue/20">{step}</span>
                <CheckCircle className="mb-2 h-5 w-5 text-ieee-teal" aria-hidden="true" />
                <h3 className="mb-2 font-bold text-ieee-navy">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ieee-blue py-16 text-white" aria-label="Join call to action">
        <div className="mx-auto max-w-[1440px] px-4 text-center md:px-8">
          <h2 className="mb-4 text-3xl font-black md:text-4xl">Ready to join?</h2>
          <p className="mb-8 text-lg text-white/80">
            IEEE student membership is just a few minutes away.
          </p>
          <Button asChild className="rounded-full bg-white px-10 py-4 text-ieee-blue font-bold hover:bg-slate-100">
            <a href="https://www.ieee.org/join" target="_blank" rel="noopener noreferrer">
              Join IEEE today <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
