import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NumberTicker } from '@/components/ui/number-ticker';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Target,
  Eye,
  Heart,
  Users,
  Award,
  Globe,
  BookOpen,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

const STATS = [
  { id: 'members', value: 420, suffix: '+', label: 'Active Members', icon: Users },
  { id: 'events', value: 40, suffix: '+', label: 'Events Hosted', icon: BookOpen },
  { id: 'years', value: 12, suffix: '', label: 'Years Active', icon: Award },
  { id: 'countries', value: 15, suffix: '', label: 'Countries Represented', icon: Globe },
];

const MVV = [
  {
    icon: Target,
    title: 'Mission',
    body: 'To foster technological innovation and excellence for the benefit of humanity by empowering students with IEEE resources, professional development, and a global network of engineers.',
  },
  {
    icon: Eye,
    title: 'Vision',
    body: "A world where every engineering student has the tools, connections, and opportunities to drive meaningful technological advancement and contribute to IEEE's global mission.",
  },
  {
    icon: Heart,
    title: 'Values',
    body: 'Integrity, collaboration, inclusion, and continuous learning. We champion diversity in all our activities and believe that the best ideas emerge from diverse perspectives.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'What is IEEE?',
    a: "IEEE (Institute of Electrical and Electronics Engineers) is the world's largest technical professional organization dedicated to advancing technology for the benefit of humanity. Founded in 1963, IEEE has over 400 000 members across 160+ countries.",
  },
  {
    q: 'How do I become a member of the chapter?',
    a: 'You can join by paying the annual IEEE Student membership fee and then affiliating with our local Student Branch. Visit our Join page or contact us directly for step-by-step guidance.',
  },
  {
    q: 'What events does the chapter organize?',
    a: 'We organize workshops, technical seminars, guest lectures, hackathons, networking nights, and field trips. View our upcoming events on the Events page.',
  },
  {
    q: 'Do I need to be an Electrical Engineering student to join?',
    a: 'No. IEEE welcomes students from all engineering and related disciplines — computer science, mechanical, civil, biomedical engineering, and more.',
  },
  {
    q: 'How can I get involved beyond membership?',
    a: 'You can volunteer as an event organizer, join the leadership team, write for our blog, or participate in IEEE-sponsored competitions. Reach out via the Contact page.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us — IEEE Student Chapter</title>
        <meta
          name="description"
          content="Learn about the mission, vision, and history of the IEEE Student Chapter and how we advance technology at our university."
        />
      </Helmet>

      {/* Section 1: Page hero */}
      <section className="bg-ieee-blue py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-white md:text-5xl">
            About our IEEE Student Chapter
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/80">
            IEEE Student Chapter — advancing technology, building community, and shaping the next
            generation of engineers.
          </p>
        </div>
      </section>

      {/* Section 2: Mission / Vision / Values */}
      <section className="py-16 md:py-20" aria-labelledby="mvv-heading">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h2 id="mvv-heading" className="mb-10 text-3xl font-black text-ieee-navy md:text-4xl">
            Our mission, vision, and values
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
                <Card className="h-full border border-slate-200 shadow-sm">
                  <CardHeader>
                    <Icon className="mb-3 h-10 w-10 text-ieee-teal" aria-hidden="true" />
                    <h3 className="text-xl font-bold text-ieee-navy">{title}</h3>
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

      <Separator />

      {/* Section 3: Our story */}
      <section className="py-16 md:py-20" aria-labelledby="story-heading">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <div className="flex flex-col items-start gap-10 md:flex-row md:gap-16">
            <div className="md:w-3/5">
              <h2 id="story-heading" className="mb-6 text-3xl font-black text-ieee-navy md:text-4xl">
                Our story
              </h2>
              <p className="mb-4 text-base leading-relaxed text-slate-600">
                IEEE Student Chapter was founded over a decade ago by a small group of passionate
                engineering students who recognized the power of professional community. What began as
                informal study groups and technical discussions has grown into one of the most active
                IEEE Student Branches in the region.
              </p>
              <p className="mb-4 text-base leading-relaxed text-slate-600">
                Over the years, IEEE has chartered our chapter with full recognition, allowing us to
                organize IEEE-sanctioned events, access the full suite of IEEE digital resources, and
                connect our members with the global engineering community of over 400 000 professionals.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Today, IEEE Student Chapter hosts more than 40 events per year, from hands-on workshops
                and hackathons to industry networking sessions and leadership seminars.
              </p>
            </div>
            <div className="md:w-2/5">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAMGq5OwGPpAPL1l4cMoBfU3TRAkHaKNrROS5ky6PAidhVMSKphxAfDOiGRnib7f8u_EJIHL8AN-LcUYrUWNxgaNBZXZmUjKFU-Hqinc5PPp8FrdTgnks5pozluE49UnqHjgqcqJY5jbe9oaMaL5VIOTXJhRZhJaOqxBsvjzk2h7D4nlI3QuWl2ZrmDqecDRkYnwM1kiZOk-3JHugo__3jgAmLs8mJM0O-A5kTQF9Nhp2P9EbaeSN_RWl9eKcvYFWyFXVEYg1QeR0"
                alt="IEEE Student Chapter founding members at our first annual symposium."
                loading="lazy"
                className="w-full rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Stats */}
      <section className="bg-ieee-navy py-16 text-white" aria-label="Chapter statistics">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map(({ id, value, suffix, label, icon: Icon }) => (
              <div key={id} className="flex flex-col items-center text-center">
                <Icon className="mb-2 h-8 w-8 text-ieee-cyan" aria-hidden="true" />
                <div
                  aria-label={`${value}${suffix} ${label}`}
                  className="flex items-end text-4xl font-black md:text-5xl"
                >
                  <NumberTicker value={value} className="text-white" />
                  <span aria-hidden="true">{suffix}</span>
                </div>
                <span className="mt-1 text-sm text-white/60">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: IEEE affiliation */}
      <section className="bg-slate-50 py-16" aria-labelledby="affiliation-heading">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <Badge className="mb-4 bg-ieee-teal text-white">IEEE Affiliated</Badge>
          <h2 id="affiliation-heading" className="mb-4 text-3xl font-black text-ieee-navy">
            IEEE affiliation
          </h2>
          <p className="mb-6 text-base leading-relaxed text-slate-600">
            IEEE Student Chapter is a recognized Student Branch Chapter of IEEE — the world's largest
            technical professional organization. Affiliation grants our members access to IEEE's
            global network, publications, standards, and career resources.
          </p>
          <a
            href="https://www.ieee.org"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-ieee-blue font-semibold hover:underline"
          >
            Learn more about IEEE <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Section 6: FAQ */}
      <section className="py-16 md:py-20" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 id="faq-heading" className="mb-8 text-3xl font-black text-ieee-navy">
            Frequently asked questions
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="rounded-lg border border-slate-200 px-4">
                <AccordionTrigger className="text-left font-semibold text-ieee-navy hover:text-ieee-blue">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-slate-600">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Section 7: CTAs */}
      <section className="bg-ieee-blue py-12 text-white" aria-label="Call to action">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center">
            <Button asChild className="rounded-full bg-white px-8 py-3 text-ieee-blue font-bold hover:bg-slate-100">
              <Link to="/events">
                View our events <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-white text-white px-8 py-3 hover:bg-white/10">
              <Link to="/team">Meet the team</Link>
            </Button>
            <Button asChild variant="ghost" className="rounded-full text-white px-8 py-3 hover:bg-white/10">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
