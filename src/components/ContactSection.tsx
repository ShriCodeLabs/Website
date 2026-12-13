import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { ENGAGEMENT_OPTIONS, STUDIO_DETAILS } from '../data/studioData';

interface SubmittedMessage {
  name: string;
  email: string;
  company: string;
  track: string;
  message: string;
}

const STORAGE_KEY = 'shricode_labs_message';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [track, setTrack] = useState(ENGAGEMENT_OPTIONS[0].title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmittedMessage | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SubmittedMessage) : null;
    } catch {
      return null;
    }
  });

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please write a short note about your project.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload: SubmittedMessage = {
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || 'Independent',
      track,
      message: message.trim(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
    setSubmitted(payload);
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSubmitted(null);
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
    setErrors({});
  };

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-cyan-300">Contact</p>
            <h1
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s build something together.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#A3ABBC]">
              Tell us a bit about what you are working on and we&apos;ll reply within one business
              day.
            </p>

            <div className="mt-8 space-y-3 border-t border-white/[0.08] pt-6 text-sm text-[#9CA3B4]">
              <div>
                <div className="font-medium text-white">{STUDIO_DETAILS.founder}</div>
                <div className="text-xs text-[#8E96A8]">{STUDIO_DETAILS.founderRole}</div>
              </div>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${STUDIO_DETAILS.email}`}
                  className="text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 hover:text-cyan-200"
                >
                  {STUDIO_DETAILS.email}
                </a>
              </p>
              <p>{STUDIO_DETAILS.location}</p>
              <p className="text-xs text-[#8E96A8]">{STUDIO_DETAILS.timezones}</p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#13151C] p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-lg font-semibold text-white">Message sent</h2>
                    <p className="mt-1 text-sm text-[#A3ABBC]">
                      Thanks, {submitted.name}. We&apos;ll get back to you at{' '}
                      <span className="text-cyan-300">{submitted.email}</span> soon.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-white/[0.06] rounded-lg border border-white/[0.08] bg-[#0E1016] px-4 text-xs">
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#8E96A8]">Company</dt>
                    <dd className="text-white">{submitted.company}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#8E96A8]">Engagement</dt>
                    <dd className="text-cyan-300">{submitted.track}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-white/15 bg-[#1A1D26] px-4 py-2 text-xs font-medium text-white hover:border-cyan-400/50 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="simple-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="simple-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-[#616A7D] focus:border-cyan-400 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="simple-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="simple-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-[#616A7D] focus:border-cyan-400 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="simple-company"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Company (Optional)
                    </label>
                    <input
                      id="simple-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company or startup"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-[#616A7D] focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="simple-track"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Project Type
                    </label>
                    <select
                      id="simple-track"
                      value={track}
                      onChange={(e) => setTrack(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                    >
                      {ENGAGEMENT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.title}>
                          {opt.title} ({opt.timeline})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="simple-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="simple-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    placeholder="What would you like to build?"
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-[#616A7D] focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#8A93A6]">NDA available upon request.</span>
                  <button
                    type="submit"
                    className="rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#081018] transition-colors duration-150 hover:bg-cyan-300 cursor-pointer"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
