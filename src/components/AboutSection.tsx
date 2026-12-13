import { ArrowRight } from 'lucide-react';
import { SERVICES, STUDIO_DETAILS } from '../data/studioData';
import { PageRoute } from './Navbar';

interface AboutSectionProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-300">About Us</p>
          <h1
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Welcome to {STUDIO_DETAILS.brand}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A3ABBC]">
            {STUDIO_DETAILS.brand} is an independent software and design studio focused on building
            fast, clean websites, mobile apps, and modern brand identities.
          </p>
        </div>

        {/* Core Focus of the Company */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#13151C] p-6">
            <h2 className="font-display text-lg font-semibold text-white">What the studio builds</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C7CEDB]">
              <li className="flex items-baseline gap-2.5">
                <span className="text-cyan-300" aria-hidden="true">
                  •
                </span>
                <span>Custom Websites &amp; Web Apps</span>
              </li>
              <li className="flex items-baseline gap-2.5">
                <span className="text-cyan-300" aria-hidden="true">
                  •
                </span>
                <span>Mobile App Development (Web &amp; Android)</span>
              </li>
              <li className="flex items-baseline gap-2.5">
                <span className="text-cyan-300" aria-hidden="true">
                  •
                </span>
                <span>Logos &amp; Promotional Posters</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#13151C] p-6">
            <h2 className="font-display text-lg font-semibold text-white">Current focus</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A3ABBC]">
              Alongside client websites and brand kits, we are currently building a dedicated{' '}
              <span className="font-medium text-white">{STUDIO_DETAILS.currentProject}</span>{' '}
              designed for clean daily student and faculty workflows.
            </p>
            <p className="mt-4 text-xs text-[#8E96A8]">
              {SERVICES[0].title} · {SERVICES[1].title}
            </p>
          </div>
        </div>

        {/* Minimal Founder Note */}
        <div className="mt-8 rounded-xl border border-white/10 bg-[#101218] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-white">{STUDIO_DETAILS.founderNote}</p>
            <p className="mt-1 text-xs text-[#8E96A8]">
              {STUDIO_DETAILS.founderName} · {STUDIO_DETAILS.handle} · {STUDIO_DETAILS.email}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#081018] hover:bg-cyan-300 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
