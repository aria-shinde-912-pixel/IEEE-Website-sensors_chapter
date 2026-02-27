import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ArrowUpRight, Users } from 'lucide-react';
import type { BlogPost } from '@/types';

const POSTS: BlogPost[] = [
  {
    id: 1,
    slug: 'hackathon-winners',
    title: 'Annual Hackathon Winners Announced: Shaping Sustainable Cities',
    category: 'Event Recap',
    excerpt:
      'This year\'s "Hack for Good" brought together over 150 students to solve local community challenges. Team "SolarSave" took the grand prize with their innovative energy monitoring solution that reduces household waste by 30%.',
    date: '28 September 2025',
    author: 'Sarah Chen',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMLq_cy-wHldyne_JMoIEUh7joClhAS_jK6MQPlZOT_vK_dFPk1Ea7289SS2V3k0f_c3pEGJS5E1UhzWBbtIY-YwMwogmH0-bo-N-8FcPlJI7aUni2R0qQZ2DkeVurw8X1vrHS7grIrVDg9b7O_IJ6zS9fXBEwLszG8IiWEB3VyPIu0U8q22JVWAYYSyF8rp3BueA0YyJqlP8SqHNpkbkfMAxEabRtXbEu2G6aiBfd9bVMvesvPakaAkZYoE8JkKoSKx1ahzjqphk',
    imageAlt: 'IEEE Hackathon 2025 winning team presenting their energy monitoring project.',
    featured: true,
    tags: ['Hackathon', 'Sustainability', 'Awards'],
  },
  {
    id: 2,
    slug: 'interview-davis',
    title: 'Sustainable Tech: A Chat with Prof. Davis',
    category: 'Interview',
    excerpt:
      'We sat down with Dr. Davis from the Electrical Engineering department to discuss the future of renewable energy grids and what role students can play in the upcoming green revolution.',
    date: '15 September 2025',
    author: 'James Wu',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBG0yclMDTsOjM_19fITp3JDMngAHYuB5Z_W4fKwQpBprx5lE45fheqDTE0lE2uNBFeac89BFKdhMyB4PLen6tKhJGQ14wiJcSBXZav_2KYgCXHSeQCttxvP8OO41HzfUTWiQySmULUr958F9i4JY-obdx7XkoCbiBPaFwtO4B20eOK2DGHp2tJSyP_IKZ2gnkoZ6ncJmQVP0xb2WJuARFZZuKohYKbJ1uKUU75IMDFF2QoJ2vxgT-P5zmsshE9fIYPvnzUUFS6CE0',
    imageAlt: 'Professor Davis speaking at the IEEE Energy Systems workshop.',
    featured: false,
    tags: ['Interview', 'Sustainability', 'Energy'],
  },
  {
    id: 3,
    slug: 'robotics-club-collaboration',
    title: 'IEEE Partners with Robotics Club for Semester-Long Project',
    category: 'Collaboration',
    excerpt:
      'A new cross-club collaboration brings together hardware enthusiasts and software developers to build an autonomous delivery robot for the campus library.',
    date: '1 September 2025',
    author: 'Aisha Patel',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLKi0I8IitFZK7cbiI9wmQY3jz1XBPkL3vviIz1O4YgSaZTyy__X_77LeL7veWyqzcGUwdCpxjOlXh0Js3cc3WTsbrINXRoEbqPXSGRZX9K74ZDd0GUEP0sTA1VruLUYigrG9dWCJQDNBHeDj6ZsRmTzLZQFpjm9dRPLZqc_XRM7voDCywKiTqiAmEFMvP3fS9iT9d2IQG5fU-IVcRSRwp5Zu0BReZgkB8QpUB3E4HZfKm-PvcXK6um4d0cn_vFsCgfMEcrpdQjW0',
    imageAlt: 'IEEE and Robotics Club students collaborating on the autonomous delivery robot.',
    featured: false,
    tags: ['Robotics', 'Collaboration'],
  },
];

export default function BlogPage() {
  const featured = POSTS.find((p) => p.featured);
  const rest = POSTS.filter((p) => !p.featured);

  return (
    <>
      <Helmet>
        <title>News &amp; Blog — IEEE Student Chapter</title>
        <meta
          name="description"
          content="Read the latest news, event recaps, interviews, and technical articles from the IEEE Student Chapter."
        />
      </Helmet>

      {/* Hero */}
      <section className="bg-ieee-blue py-16 text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-3 text-4xl font-black tracking-tight md:text-5xl">
            News &amp; Blog
          </h1>
          <p className="max-w-2xl text-lg text-white/80">
            Event recaps, member spotlights, technical deep dives, and chapter news.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 lg:px-16">
        {/* Featured post */}
        {featured && (
          <section aria-labelledby="featured-post-heading" className="mb-16">
            <h2 id="featured-post-heading" className="mb-6 text-sm font-bold uppercase tracking-widest text-ieee-gray">
              Featured story
            </h2>
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              className="group grid grid-cols-1 gap-8 overflow-hidden rounded-3xl border border-slate-200 shadow-lg md:grid-cols-2"
            >
              <div className="relative overflow-hidden md:h-full">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  loading="eager"
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-full"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <Badge className="mb-4 w-fit bg-ieee-teal text-white">{featured.category}</Badge>
                <h3 className="mb-4 text-2xl font-black leading-tight text-ieee-navy md:text-3xl">
                  {featured.title}
                </h3>
                <p className="mb-6 leading-relaxed text-slate-500">{featured.excerpt}</p>
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100">
                    <Users className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                    {featured.author} · {featured.date}
                  </span>
                </div>
                <Link
                  to={`/blog/${featured.slug}`}
                  className="inline-flex w-fit items-center gap-2 font-bold text-ieee-blue hover:underline"
                  aria-label={`Read the full story: ${featured.title}`}
                >
                  Read full story <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          </section>
        )}

        {/* Other posts grid */}
        <section aria-labelledby="more-posts-heading">
          <h2 id="more-posts-heading" className="mb-6 text-sm font-bold uppercase tracking-widest text-ieee-gray">
            More stories
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="mb-5 aspect-video overflow-hidden rounded-2xl">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <Badge className="mb-3 bg-ieee-blue/10 text-ieee-blue">{post.category}</Badge>
                <h3 className="mb-3 text-xl font-bold leading-snug text-ieee-navy transition-colors group-hover:text-ieee-blue">
                  {post.title}
                </h3>
                <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-slate-500">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">{post.date}</span>
                  <Link
                    to={`/blog/${post.slug}`}
                    aria-label={`Read more about ${post.title}`}
                    className="text-ieee-blue hover:text-ieee-navy"
                  >
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
