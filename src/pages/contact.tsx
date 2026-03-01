import { useState, type FormEvent } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Mail, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import type { ContactFormData } from '@/types/index';

const INQUIRY_TYPES = [
  'General inquiry',
  'Membership question',
  'Event information',
  'Sponsorship opportunity',
  'Media request',
  'Other',
];

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  inquiryType: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setForm((prev: ContactFormData) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate async submission
    await new Promise((res) => setTimeout(res, 1200));
    setStatus('success');
    setForm(INITIAL_FORM);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us — IEEE Student Chapter</title>
        <meta
          name="description"
          content="Get in touch with IEEE Student Chapter. We welcome membership inquiries, sponsorship opportunities, guest speaker requests, and general questions."
        />
      </Helmet>

      {/* Hero */}
      <section className="bg-ieee-blue py-14 text-white md:py-18">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-3 text-4xl font-black tracking-tight md:text-5xl">Contact Us</h1>
          <p className="max-w-xl text-lg text-white/80">
            Have a question? Want to collaborate? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">

          {/* Form — 3/5 width on desktop */}
          <div className="lg:col-span-3">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="mb-6 text-2xl font-bold text-ieee-navy">Send us a message</h2>

              {/* Success state */}
              {status === 'success' && (
                <div role="status" className="mb-6 flex items-start gap-3 rounded-xl bg-green-50 border border-green-200 p-4">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-600" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-green-800">Message sent!</p>
                    <p className="text-sm text-green-700">Thank you for reaching out. We'll reply within 2 business days.</p>
                  </div>
                </div>
              )}

              {/* Error state */}
              {status === 'error' && (
                <div role="alert" className="mb-6 flex items-start gap-3 rounded-xl bg-red-50 border border-red-200 p-4">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                  <p className="text-sm text-red-700">Something went wrong. Please try again or email us directly.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" aria-label="Contact form" noValidate>
                {/* Name */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-name" className="font-semibold text-ieee-navy">
                      Full name <span aria-label="required" className="text-ieee-red">*</span>
                    </Label>
                    <Input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Jane Smith"
                      className="focus:ring-ieee-blue"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-email" className="font-semibold text-ieee-navy">
                      Email address <span aria-label="required" className="text-ieee-red">*</span>
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="jane@university.edu"
                      className="focus:ring-ieee-blue"
                    />
                  </div>
                </div>

                {/* Inquiry type */}
                <div className="space-y-1.5">
                  <Label htmlFor="contact-inquiry" className="font-semibold text-ieee-navy">
                    Inquiry type
                  </Label>
                  <Select value={form.inquiryType} onValueChange={(v) => handleChange('inquiryType', v)}>
                    <SelectTrigger id="contact-inquiry">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {INQUIRY_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <Label htmlFor="contact-subject" className="font-semibold text-ieee-navy">
                    Subject <span aria-label="required" className="text-ieee-red">*</span>
                  </Label>
                  <Input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Brief description of your message"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <Label htmlFor="contact-message" className="font-semibold text-ieee-navy">
                    Message <span aria-label="required" className="text-ieee-red">*</span>
                  </Label>
                  <Textarea
                    id="contact-message"
                    rows={6}
                    required
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your question or request…"
                    className="resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full rounded-full bg-ieee-blue py-3 text-white font-bold hover:bg-ieee-navy disabled:opacity-70"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send message'}
                </Button>
              </form>
            </motion.div>
          </div>

          {/* Contact info — 2/5 width on desktop */}
          <aside className="lg:col-span-2 lg:pt-14">
            <div className="space-y-8">
              <div>
                <h2 className="mb-4 text-xl font-bold text-ieee-navy">Chapter contact</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-ieee-blue" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-ieee-navy">Email</p>
                      <a
                        href="mailto:contact@ieee-student.org"
                        className="text-sm text-ieee-blue hover:underline"
                      >
                        contact@ieee-student.org
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ieee-blue" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-ieee-navy">Office</p>
                      <address className="text-sm not-italic text-slate-500">
                        Engineering Building, Room 204<br />
                        123 University Drive<br />
                        Tech City, ST 12345
                      </address>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-ieee-blue" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-ieee-navy">Office hours</p>
                      <p className="text-sm text-slate-500">Monday – Friday, 10:00 a.m. – 4:00 p.m.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6 text-center">
                <p className="mb-1 text-sm font-semibold text-ieee-navy">Typical response time</p>
                <Badge className="bg-ieee-teal text-white">2 business days</Badge>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
