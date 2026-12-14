import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { INQUIRE_STEPS, SERVICES, STUDIO_DETAILS } from '../data/studioData';

interface SubmittedMessage {
  name: string;
  email: string;
  service: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${STUDIO_DETAILS.email}`;
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

function InquireIllustration() {
  return (
    <svg
      viewBox="0 0 320 150"
      className="h-36 w-full rounded-lg border border-white/[0.06] bg-[#0B0C10]"
      role="img"
      aria-label="Envelope and paper airplane inquiry illustration"
    >
      <defs>
        <linearGradient id="inquireGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      {/* Envelope */}
      <rect x="92" y="54" width="112" height="72" rx="8" fill="#11141D" stroke="url(#inquireGrad)" strokeWidth="1.5" />
      <path d="M 94 58 L 148 96 L 202 58" fill="none" stroke="#22D3EE" strokeWidth="1.4" />
      <path d="M 94 122 L 130 92 M 202 122 L 166 92" fill="none" stroke="#334155" strokeWidth="1.2" />

      {/* Paper airplane */}
      <polygon points="168,46 226,22 204,68 188,52" fill="#151A28" stroke="url(#inquireGrad)" strokeWidth="1.5" />
      <line x1="188" y1="52" x2="226" y2="22" stroke="#22D3EE" strokeWidth="1.2" />
      <path d="M 146 72 Q 160 66 172 56" fill="none" stroke="#22D3EE" strokeDasharray="3 3" strokeWidth="1.2" />
    </svg>
  );
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedMessage | null>(null);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please write a short note about your project (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Project Inquiry: ${service} — ${name.trim() || 'Client'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nService: ${service}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${STUDIO_DETAILS.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;

    if (honeypot.trim()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const payload: SubmittedMessage = {
      name: name.trim(),
      email: email.trim(),
      service,
      message: message.trim(),
    };

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 25000);

    try {
      let response: Response;

      if (WEB3FORMS_KEY) {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `New ShriCode Labs Inquiry: ${payload.service} (${payload.name})`,
            from_name: payload.name,
            replyto: payload.email,
            name: payload.name,
            email: payload.email,
            service: payload.service,
            message: payload.message,
          }),
        });
      } else {
        const formData = new FormData();
        formData.append('name', payload.name);
        formData.append('email', payload.email);
        formData.append('service', payload.service);
        formData.append('message', payload.message);
        formData.append('_replyto', payload.email);
        formData.append('_subject', `New ShriCode Labs Inquiry: ${payload.service} (${payload.name})`);
        formData.append('_template', 'table');
        formData.append('_captcha', 'false');
        formData.append('_honey', '');

        response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: formData,
        });
      }

      const result = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isFailure =
        !response.ok ||
        !result ||
        result.success === false ||
        result.success === 'false';

      if (isFailure) {
        throw new Error(result?.message || 'Unable to send inquiry right now.');
      }

      setSubmitted(payload);
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      const reason = isTimeout
        ? 'The mail server took too long to respond.'
        : err instanceof Error && err.message
          ? err.message
          : 'Network error while sending your message.';
      setSubmitError(`${reason} You can also send it directly via your email app below.`);
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setSubmitError(null);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-cyan-300">Inquire</p>
              <h1
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s build together.
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#A3ABBC]">
                DM &ldquo;BUILD&rdquo; to {STUDIO_DETAILS.handle} or send your idea below—inquiries
                go straight to {STUDIO_DETAILS.email}.
              </p>
            </div>

            <InquireIllustration />

            <ol className="space-y-3 border-t border-white/[0.08] pt-5">
              {INQUIRE_STEPS.map((item) => (
                <li key={item.step} className="flex items-baseline gap-3 text-sm">
                  <span className="font-mono text-xs text-cyan-300">{item.step}</span>
                  <span className="text-slate-200">{item.title}</span>
                </li>
              ))}
            </ol>

            <div className="space-y-1.5 border-t border-white/[0.08] pt-5 text-sm text-[#9CA3B4]">
              <p>
                Email:{' '}
                <a
                  href={`mailto:${STUDIO_DETAILS.email}`}
                  className="text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 hover:text-cyan-200"
                >
                  {STUDIO_DETAILS.email}
                </a>
              </p>
              <p className="text-xs text-[#8E96A8]">Handle: {STUDIO_DETAILS.handle}</p>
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
                      Thanks, {submitted.name}. Your inquiry has been sent to{' '}
                      <span className="text-white">{STUDIO_DETAILS.email}</span> and we&apos;ll
                      reply to <span className="text-cyan-300">{submitted.email}</span> soon.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-white/[0.06] rounded-lg border border-white/[0.08] bg-[#0E1016] px-4 text-xs">
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#8E96A8]">Service</dt>
                    <dd className="text-cyan-300">{submitted.service}</dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[#8E96A8]">Message</dt>
                    <dd className="mt-1 text-slate-200">{submitted.message}</dd>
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
                {/* Spam honeypot field */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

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
                      name="name"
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
                      name="email"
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

                <div>
                  <label
                    htmlFor="simple-service"
                    className="block text-xs font-medium text-slate-300"
                  >
                    What would you like to build?
                  </label>
                  <select
                    id="simple-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Coaching Institute Platform / Custom">
                      Coaching Institute Platform / Custom
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="simple-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Idea
                  </label>
                  <textarea
                    id="simple-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    placeholder="Tell us about your website, app, or brand design goals."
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

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-rose-400/30 bg-rose-500/10 p-3.5 text-xs text-rose-200 space-y-2.5"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 text-rose-400 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#13151C] px-3 py-1.5 font-medium text-cyan-300 hover:text-cyan-200"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                )}

                <div className="pt-1 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#081018] transition-colors duration-150 hover:bg-cyan-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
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
