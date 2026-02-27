import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Users, Calendar, Tag, ArrowRight } from 'lucide-react';

const POSTS_DETAIL: Record<string, {
  title: string;
  category: string;
  date: string;
  author: string;
  image: string;
  imageAlt: string;
  tags: string[];
  content: string;
  relatedSlug?: string;
  relatedTitle?: string;
}> = {
  'hackathon-winners': {
    title: 'Annual Hackathon Winners Announced: Shaping Sustainable Cities',
    category: 'Event Recap',
    date: '28 September 2025',
    author: 'Sarah Chen',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMLq_cy-wHldyne_JMoIEUh7joClhAS_jK6MQPlZOT_vK_dFPk1Ea7289SS2V3k0f_c3pEGJS5E1UhzWBbtIY-YwMwogmH0-bo-N-8FcPlJI7aUni2R0qQZ2DkeVurw8X1vrHS7grIrVDg9b7O_IJ6zS9fXBEwLszG8IiWEB3VyPIu0U8q22JVWAYYSyF8rp3BueA0YyJqlP8SqHNpkbkfMAxEabRtXbEu2G6aiBfd9bVMvesvPakaAkZYoE8JkKoSKx1ahzjqphk',
    imageAlt: 'IEEE Hackathon 2025 winning team presenting their energy monitoring project.',
    tags: ['Hackathon', 'Sustainability', 'Awards'],
    content: `
This year's **"Hack for Good"** hackathon was IEEE Student Chapter's most ambitious event yet. Over **150 students** from across the university gathered in the Innovation Hub over 24 hours to tackle real-world community challenges.

## The Challenge

Teams were given five problem areas to choose from, all related to **urban sustainability and smart cities**: energy efficiency, water conservation, transportation, waste management, and urban agriculture.

## The Winners

After deliberation by a panel of five industry judges — including representatives from IEEE Corporate Members and local engineering firms — the results were announced:

### 🥇 Grand Prize — Team "SolarSave"
Developed an IoT energy monitoring system that integrates with existing household smart meters to identify energy waste patterns. Their system demonstrated a **30% reduction** in household electricity consumption in trial data. The team impressed judges with the quality of their embedded firmware, a React-based dashboard, and a compelling business case.

### 🥈 Second Place — Team "AquaTrack"
Built a real-time water consumption monitoring app integrated with city infrastructure data. Their machine learning model predicted peak demand periods and suggested targeted conservation measures.

### 🥉 Third Place — Team "GreenRoute"
Created an optimized public transit mapping tool that minimizes carbon emissions per trip by integrating real-time occupancy data.

## Judge's Comments

*"The quality of solutions was outstanding. What impressed us most was not just the technical execution but the demonstrable real-world impact. These students are thinking like engineers and entrepreneurs simultaneously."*

— Lead Judge, IEEE Region 5 Representative

## What's Next

All winning teams have been invited to present their projects at the upcoming **IEEE Region 5 Student Paper Conference**. SolarSave is also in discussions with a local utility company for a pilot program.

Congratulations to all participants. The energy and creativity on display over those 24 hours exemplified exactly what IEEE Student Chapter is all about.
`,
    relatedSlug: 'interview-davis',
    relatedTitle: 'Sustainable Tech: A Chat with Prof. Davis',
  },
  'interview-davis': {
    title: 'Sustainable Tech: A Chat with Prof. Davis',
    category: 'Interview',
    date: '15 September 2025',
    author: 'James Wu',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBG0yclMDTsOjM_19fITp3JDMngAHYuB5Z_W4fKwQpBprx5lE45fheqDTE0lE2uNBFeac89BFKdhMyB4PLen6tKhJGQ14wiJcSBXZav_2KYgCXHSeQCttxvP8OO41HzfUTWiQySmULUr958F9i4JY-obdx7XkoCbiBPaFwtO4B20eOK2DGHp2tJSyP_IKZ2gnkoZ6ncJmQVP0xb2WJuARFZZuKohYKbJ1uKUU75IMDFF2QoJ2vxgT-P5zmsshE9fIYPvnzUUFS6CE0',
    imageAlt: 'Professor Davis at the IEEE Energy Systems workshop.',
    tags: ['Interview', 'Sustainability', 'Energy'],
    content: `
Dr. Eleanor Davis has been a faculty advisor to IEEE Student Chapter for three years. As a professor in the Electrical Engineering department specializing in power systems, she's at the forefront of the renewable energy transition. We sat down with her to learn more.

**You've been researching smart grids for over a decade. What's changed in the last three years?**

The acceleration has been extraordinary. Three years ago, AI in power systems was largely theoretical in student curricula. Today, every major utility company I consult with is deploying machine learning models for demand forecasting and fault detection. The barrier to entry has dropped dramatically — students can now build meaningful grid models with open-source tools.

**What role do student chapters like ours play in this transition?**

An enormous one. Industry moves faster than academia can sometimes track. Student chapters are where the bleeding edge meets practical experimentation. When your IEEE team runs a hackathon around energy efficiency, you're producing ideas that industry is genuinely watching. I've seen startup pitches emerge directly from university hackathon projects.

**Any advice for students interested in the renewable energy space?**

Three things: First, learn power systems fundamentals — they're not glamorous but they're the foundation. Second, master at least one data science or ML toolkit. The convergence of power engineering and data science is where the real opportunities are. Third, get involved with IEEE. The network is invaluable. More than half of my professional collaborations began through IEEE connections.

**What are you most excited about in the next five years?**

The bidirectional grid. When electric vehicles become standard, they double as distributed storage. Managing that at scale with AI is a fascinating problem — and one where student researchers can make genuine contributions right now.
`,
    relatedSlug: 'hackathon-winners',
    relatedTitle: 'Annual Hackathon Winners Announced',
  },
};

// Very simple markdown-to-JSX renderer for **bold**, ##/### headings, paragraphs
function RenderContent({ content }: { content: string }) {
  const paragraphs = content
    .trim()
    .split(/\n{2,}/)
    .map((block, i) => {
      const trimmed = block.trim();
      if (trimmed.startsWith('### ')) {
        return <h3 key={i} className="mt-6 mb-3 text-xl font-bold text-ieee-navy">{trimmed.slice(4)}</h3>;
      }
      if (trimmed.startsWith('## ')) {
        return <h2 key={i} className="mt-8 mb-4 text-2xl font-bold text-ieee-navy">{trimmed.slice(3)}</h2>;
      }
      if (trimmed.startsWith('*') && trimmed.endsWith('*')) {
        const inner = trimmed.replace(/^\*|\*$/g, '');
        return <blockquote key={i} className="my-6 border-l-4 border-ieee-teal pl-4 italic text-slate-600">{inner}</blockquote>;
      }
      // Handle **bold**
      const parts = trimmed.split(/(\*\*[^*]+\*\*)/g);
      return (
        <p key={i} className="mb-4 leading-relaxed text-slate-600">
          {parts.map((part, j) =>
            part.startsWith('**') && part.endsWith('**') ? (
              <strong key={j} className="font-semibold text-ieee-navy">{part.slice(2, -2)}</strong>
            ) : (
              part
            )
          )}
        </p>
      );
    });

  return <>{paragraphs}</>;
}

export default function BlogPostPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const post = POSTS_DETAIL[slug];

  if (!post) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-3xl font-black text-ieee-navy">Article Not Found</h1>
        <p className="mb-6 text-slate-500">The article you're looking for doesn't exist or has been removed.</p>
        <Button asChild className="bg-ieee-blue text-white hover:bg-ieee-navy">
          <Link to="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" /> Back to Blog
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} — IEEE Student Chapter Blog</title>
        <meta name="description" content={`${post.category}: ${post.title} by ${post.author} on ${post.date}.`} />
      </Helmet>

      {/* Featured image */}
      <div className="h-72 w-full overflow-hidden md:h-96">
        <img
          src={post.image}
          alt={post.imageAlt}
          loading="eager"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Article content */}
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 lg:px-0">
        {/* Meta */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Badge className="bg-ieee-teal text-white">{post.category}</Badge>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <time dateTime={post.date}>{post.date}</time>
          </div>
        </div>

        <h1 className="mb-6 text-3xl font-black leading-tight text-ieee-navy md:text-4xl">
          {post.title}
        </h1>

        {/* Tags */}
        <div className="mb-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500">
              <Tag className="h-3 w-3" aria-hidden="true" /> {tag}
            </span>
          ))}
        </div>

        {/* Article body */}
        <div className="prose-ieee">
          <RenderContent content={post.content} />
        </div>

        {/* Back to blog */}
        <div className="mt-12 border-t border-slate-200 pt-8">
          <Button asChild variant="outline" className="border-ieee-blue text-ieee-blue hover:bg-ieee-blue hover:text-white">
            <Link to="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" /> Back to all posts
            </Link>
          </Button>
        </div>

        {/* Related post */}
        {post.relatedSlug && post.relatedTitle && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">Related</p>
            <Link
              to={`/blog/${post.relatedSlug}`}
              className="flex items-center gap-2 text-lg font-bold text-ieee-navy hover:text-ieee-blue"
            >
              {post.relatedTitle}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
