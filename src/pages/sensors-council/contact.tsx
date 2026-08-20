import { useState, type FormEvent } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Instagram, Linkedin, CheckCircle } from 'lucide-react';

interface ScContactForm {
  name: string;
  email: string;
  message: string;
}

const INITIAL_FORM: ScContactForm = { name: '', email: '', message: '' };

export default function SensorsCouncilContactPage() {
  const [form, setForm] = useState<ScContactForm>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = (field: keyof ScContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    await new Promise((res) => setTimeout(res, 1000));
    setStatus('success');
    setForm(INITIAL_FORM);
  };

  return (
    <>
      <Helmet>
        <title>Contact / Join Us — IEEE Sensors Council Student Chapter</title>
        <meta
          name="description"
          content="Get in touch with or join the IEEE Sensors Council Student Chapter at ADYPSOE."
        />
      </Helmet>

      <section className="sc-gradient-hero px-4 py-14 text-white md:py-18">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-3 text-4xl font-black tracking-tight md:text-5xl">Contact / Join Us</h1>
          <p className="max-w-xl text-lg text-white/75">
            Interested in the chapter? Send a message using the placeholder form below.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="mb-6 text-2xl font-bold text-sc-navy">Send us a message</h2>

              {status === 'success' && (
                <div role="status" className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-600" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-green-800">Message sent!</p>
                    <p className="text-sm text-green-700">This is a placeholder confirmation — no message was actually delivered.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" aria-label="Sensors Council contact form" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="sc-contact-name" className="font-semibold text-sc-navy">
                      Full name <span aria-label="required" className="text-ieee-red">*</span>
                    </Label>
                    <Input
                      id="sc-contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sc-contact-email" className="font-semibold text-sc-navy">
                      Email address <span aria-label="required" className="text-ieee-red">*</span>
                    </Label>
                    <Input
                      id="sc-contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="jane@university.edu"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="sc-contact-message" className="font-semibold text-sc-navy">
                    Message <span aria-label="required" className="text-ieee-red">*</span>
                  </Label>
                  <Textarea
                    id="sc-contact-message"
                    rows={6}
                    required
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us why you'd like to get involved…"
                    className="resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full rounded-full bg-sc-green py-3 font-bold text-white hover:bg-sc-green-dark disabled:opacity-70"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send message'}
                </Button>
              </form>
            </motion.div>
          </div>

          <aside className="lg:col-span-2 lg:pt-14">
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-sc-navy">Chapter contact (placeholder)</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sc-green" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-sc-navy">Email</p>
                    <p className="text-sm text-slate-500">sensorscouncil@adypsoe.example (placeholder)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-sc-green" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-sc-navy">Instagram</p>
                    <p className="text-sm text-slate-500">@ieee.sensorscouncil.adypsoe (placeholder)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Linkedin className="mt-0.5 h-5 w-5 shrink-0 text-sc-green" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-sc-navy">LinkedIn</p>
                    <p className="text-sm text-slate-500">IEEE Sensors Council Student Chapter — ADYPSOE (placeholder)</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400">
                Update these details with the chapter's official contact information before publishing.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
