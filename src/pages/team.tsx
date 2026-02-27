import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Mail, Linkedin, Github, GraduationCap } from 'lucide-react';
import type { TeamMember } from '@/types';

const TEAM: TeamMember[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Chapter Chair',
    bio: 'Electrical Engineering, Class of 2026. Passionate about renewable energy systems and IEEE outreach programs.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMLq_cy-wHldyne_JMoIEUh7joClhAS_jK6MQPlZOT_vK_dFPk1Ea7289SS2V3k0f_c3pEGJS5E1UhzWBbtIY-YwMwogmH0-bo-N-8FcPlJI7aUni2R0qQZ2DkeVurw8X1vrHS7grIrVDg9b7O_IJ6zS9fXBEwLszG8IiWEB3VyPIu0U8q22JVWAYYSyF8rp3BueA0YyJqlP8SqHNpkbkfMAxEabRtXbEu2G6aiBfd9bVMvesvPakaAkZYoE8JkKoSKx1ahzjqphk',
    email: 'chair@ieee-student.org',
    linkedin: 'https://linkedin.com',
    program: 'Electrical Engineering, Class of 2026',
  },
  {
    id: 2,
    name: 'James Wu',
    role: 'Vice Chair',
    bio: 'Computer Engineering, Class of 2026. Specializes in embedded systems and FPGA design for IoT applications.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG0yclMDTsOjM_19fITp3JDMngAHYuB5Z_W4fKwQpBprx5lE45fheqDTE0lE2uNBFeac89BFKdhMyB4PLen6tKhJGQ14wiJcSBXZav_2KYgCXHSeQCttxvP8OO41HzfUTWiQySmULUr958F9i4JY-obdx7XkoCbiBPaFwtO4B20eOK2DGHp2tJSyP_IKZ2gnkoZ6ncJmQVP0xb2WJuARFZZuKohYKbJ1uKUU75IMDFF2QoJ2vxgT-P5zmsshE9fIYPvnzUUFS6CE0',
    email: 'vicechair@ieee-student.org',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    program: 'Computer Engineering, Class of 2026',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Secretary',
    bio: 'Biomedical Engineering, Class of 2027. Leads chapter communications and documentation. Interested in medical device innovation.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLKi0I8IitFZK7cbiI9wmQY3jz1XBPkL3vviIz1O4YgSaZTyy__X_77LeL7veWyqzcGUwdCpxjOlXh0Js3cc3WTsbrINXRoEbqPXSGRZX9K74ZDd0GUEP0sTA1VruLUYigrG9dWCJQDNBHeDj6ZsRmTzLZQFpjm9dRPLZqc_XRM7voDCywKiTqiAmEFMvP3fS9iT9d2IQG5fU-IVcRSRwp5Zu0BReZgkB8QpUB3E4HZfKm-PvcXK6um4d0cn_vFsCgfMEcrpdQjW0',
    email: 'secretary@ieee-student.org',
    program: 'Biomedical Engineering, Class of 2027',
  },
  {
    id: 4,
    name: 'Marcus Johnson',
    role: 'Treasurer',
    bio: 'Electrical Engineering, Class of 2027. Oversees chapter budget and sponsors. Interested in power electronics and EV technology.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJLF0u5alh159khthkg69BQPVSiaTGCpFM58xUj4fS36KSFHf6_pP7TI3ZukkAicPTxtzMxOS5qR3cf9uZ-z9ZuXG-h-5Le12f1ktdqFmSHquRJE0M1kA82aG8zrmgr-2rsFakCtYp2eBsaIJ6SjIHjwnq4xKFHTFX8e1C3hiA52BAOJgz4kKzcAwJDv0nrKwMUFXDxH3f4IJ3lgxtuJpyjCitYPLWnQZtV7CFwnfZPemcsJ7EYSlGO7suACC8wFykuXY5UYM1g0k',
    email: 'treasurer@ieee-student.org',
    linkedin: 'https://linkedin.com',
    program: 'Electrical Engineering, Class of 2027',
  },
  {
    id: 5,
    name: 'Aisha Patel',
    role: 'Events Director',
    bio: 'Robotics Engineering, Class of 2025. Organizes all workshops, seminars, and industry nights. IEEE Robotics & Automation Society member.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6aC4hqJzMwmtik2_IQtjqNQvdoWrdnP0Q0iRkfDtMfLteScHPF9WnjzhH3JVlnpjo7fRmPlNvkkyHY6oo9Uo1PmyceC_xl8SFuSJ2IopW7b5BjL9WEsYPMp4e1BTYtmHwVzzB6nI0J5ErcyoP7P2pTZLfqoU78UHAptQCxIHhUjT1yFIWGR8Wo6erK0sC3OWNBHbLQ_UQJcu3NnkxDT-YvUVpLky0x754aA10fmE7jfOxzyuWi_LQ4A1zGI_dYZdwElrBsh-UJWg',
    email: 'events@ieee-student.org',
    linkedin: 'https://linkedin.com',
    program: 'Robotics Engineering, Class of 2025',
  },
  {
    id: 6,
    name: 'Daniel Kim',
    role: 'Technical Director',
    bio: "Computer Science, Class of 2026. Leads technical workshops and manages the chapter's digital infrastructure.",
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAMGq5OwGPpAPL1l4cMoBfU3TRAkHaKNrROS5ky6PAidhVMSKphxAfDOiGRnib7f8u_EJIHL8AN-LcUYrUWNxgaNBZXZmUjKFU-Hqinc5PPp8FrdTgnks5pozluE49UnqHjgqcqJY5jbe9oaMaL5VIOTXJhRZhJaOqxBsvjzk2h7D4nlI3QuWl2ZrmDqecDRkYnwM1kiZOk-3JHugo__3jgAmLs8mJM0O-A5kTQF9Nhp2P9EbaeSN_RWl9eKcvYFWyFXVEYg1QeR0',
    email: 'tech@ieee-student.org',
    github: 'https://github.com',
    program: 'Computer Science, Class of 2026',
  },
  {
    id: 7,
    name: 'Fatima Al-Hassan',
    role: 'Outreach Coordinator',
    bio: 'Environmental Engineering, Class of 2027. Coordinates community engagement, K–12 STEM outreach, and partnerships with local schools.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLKi0I8IitFZK7cbiI9wmQY3jz1XBPkL3vviIz1O4YgSaZTyy__X_77LeL7veWyqzcGUwdCpxjOlXh0Js3cc3WTsbrINXRoEbqPXSGRZX9K74ZDd0GUEP0sTA1VruLUYigrG9dWCJQDNBHeDj6ZsRmTzLZQFpjm9dRPLZqc_XRM7voDCywKiTqiAmEFMvP3fS9iT9d2IQG5fU-IVcRSRwp5Zu0BReZgkB8QpUB3E4HZfKm-PvcXK6um4d0cn_vFsCgfMEcrpdQjW0',
    email: 'outreach@ieee-student.org',
    linkedin: 'https://linkedin.com',
    program: 'Environmental Engineering, Class of 2027',
  },
  {
    id: 8,
    name: 'Lucas Rivera',
    role: 'Webmaster',
    bio: 'Software Engineering, Class of 2025. Develops and maintains the chapter\'s web presence and digital tools.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJLF0u5alh159khthkg69BQPVSiaTGCpFM58xUj4fS36KSFHf6_pP7TI3ZukkAicPTxtzMxOS5qR3cf9uZ-z9ZuXG-h-5Le12f1ktdqFmSHquRJE0M1kA82aG8zrmgr-2rsFakCtYp2eBsaIJ6SjIHjwnq4xKFHTFX8e1C3hiA52BAOJgz4kKzcAwJDv0nrKwMUFXDxH3f4IJ3lgxtuJpyjCitYPLWnQZtV7CFwnfZPemcsJ7EYSlGO7suACC8wFykuXY5UYM1g0k',
    email: 'webmaster@ieee-student.org',
    github: 'https://github.com',
    program: 'Software Engineering, Class of 2025',
  },
];

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 4) * 0.08 }}
    >
      <Card className="h-full border border-slate-200 text-center shadow-sm transition-shadow hover:shadow-md">
        <CardContent className="flex flex-col items-center pt-8 pb-6">
          <div className="mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-ieee-blue/20 bg-slate-100">
            <img
              src={member.avatar}
              alt={`${member.name}, ${member.role} of IEEE Student Chapter.`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <h3 className="mb-1 text-lg font-bold text-ieee-navy">{member.name}</h3>
          <Badge className="mb-2 bg-ieee-blue text-white text-xs">{member.role}</Badge>
          {member.program && (
            <div className="mb-3 flex items-center gap-1.5 text-xs text-slate-400">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{member.program}</span>
            </div>
          )}
          <p className="mb-4 text-sm leading-relaxed text-slate-500">{member.bio}</p>
          {/* Social links */}
          <TooltipProvider>
            <div className="flex gap-3">
              {member.email && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`${member.name}'s email`}
                      className="rounded-full bg-slate-100 p-2 text-slate-500 transition-colors hover:bg-ieee-blue hover:text-white"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>Email {member.name}</TooltipContent>
                </Tooltip>
              )}
              {member.linkedin && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name}'s LinkedIn profile`}
                      className="rounded-full bg-slate-100 p-2 text-slate-500 transition-colors hover:bg-ieee-blue hover:text-white"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>{member.name} on LinkedIn</TooltipContent>
                </Tooltip>
              )}
              {member.github && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name}'s GitHub profile`}
                      className="rounded-full bg-slate-100 p-2 text-slate-500 transition-colors hover:bg-ieee-blue hover:text-white"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>{member.name} on GitHub</TooltipContent>
                </Tooltip>
              )}
            </div>
          </TooltipProvider>
        </CardContent>
      </Card>
    </motion.article>
  );
}

export default function TeamPage() {
  const executives = TEAM.slice(0, 4);
  const directors = TEAM.slice(4);

  return (
    <>
      <Helmet>
        <title>Leadership Team — IEEE Student Chapter</title>
        <meta
          name="description"
          content="Meet the leadership team of the IEEE Student Chapter — the elected officers and directors driving our mission forward."
        />
      </Helmet>

      {/* Hero */}
      <section className="bg-ieee-blue py-16 text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-3 text-4xl font-black tracking-tight md:text-5xl">
            Chapter Leadership Team
          </h1>
          <p className="max-w-2xl text-lg text-white/80">
            Meet the dedicated officers and directors who lead IEEE Student Chapter and
            drive our mission of advancing technology for humanity.
          </p>
        </div>
      </section>

      {/* Executive officers */}
      <section className="py-16 md:py-20" aria-labelledby="executives-heading">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h2 id="executives-heading" className="mb-10 text-3xl font-black text-ieee-navy">
            Executive officers
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {executives.map((member, i) => (
              <MemberCard key={member.id} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Directors */}
      <section className="bg-slate-50 py-16 md:py-20" aria-labelledby="directors-heading">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h2 id="directors-heading" className="mb-10 text-3xl font-black text-ieee-navy">
            Directors
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {directors.map((member, i) => (
              <MemberCard key={member.id} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
