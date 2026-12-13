import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ENGAGEMENT_OPTIONS,
  SERVICES,
  STUDIO_DETAILS,
  STUDIO_HIGHLIGHTS,
  STUDIO_WORKSPACE_IMAGE,
} from '../data/studioData';
import { PageRoute } from './Navbar';

interface HeroSectionProps {
  onNavigate: (page: PageRoute) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [studioError, setStudioError] = useState(false);

  return (
    <div>
      {/* Clean Hero Banner without main-page logo box */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1120px] px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1
                className="font-display font-semibold tracking-tight text-white leading-[1.1]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                We build clean, reliable websites and software.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A3ABBC] sm:text-lg">
                ShriCode Labs is a software studio led by {STUDIO_DETAILS.founder}, helping startups
                and growing businesses design, build, and launch custom web applications and
                digital products.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#081018] transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="text-sm font-medium text-slate-300 underline decoration-white/25 underline-offset-8 transition-colors duration-150 hover:text-white hover:decoration-cyan-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Services
                </button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/[0.08] pt-6 text-xs text-[#8E96A8]">
                <span>{STUDIO_DETAILS.founder}</span>
                <span aria-hidden="true">·</span>
                <span>{STUDIO_DETAILS.location}</span>
                <span aria-hidden="true">·</span>
                <span>{STUDIO_DETAILS.established}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={`mailto:${STUDIO_DETAILS.email}`}
                  className="text-slate-300 hover:text-cyan-300"
                >
                  {STUDIO_DETAILS.email}
                </a>
              </div>
            </div>

            {/* Studio Workspace Photography */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#13151C]">
                {!studioError ? (
                  <div className="aspect-[16/10] w-full">
                    <img
                      src={STUDIO_WORKSPACE_IMAGE}
                      alt="ShriCode Labs studio team workspace"
                      referrerPolicy="no-referrer"
                      onError={() => setStudioError(true)}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center text-sm text-[#8E96A8]">
                    ShriCode Labs Studio
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Clean 4-column studio track record strip */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 lg:grid-cols-4">
            {STUDIO_HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  {item.value}
                </div>
                <p className="mt-1 text-xs text-[#8E96A8]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Home Overview Cards linking to Services & Contact */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1120px] px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#13151C] p-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">What We Build</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A3ABBC]">
                  From {SERVICES[0].title.toLowerCase()} to {SERVICES[1].title.toLowerCase()} and{' '}
                  {SERVICES[2].title.toLowerCase()}, we keep every build clear and dependable.
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 cursor-pointer"
                >
                  <span>View Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#13151C] p-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  Work With {STUDIO_DETAILS.founder}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A3ABBC]">
                  Choose between a {ENGAGEMENT_OPTIONS[0].title.toLowerCase()},{' '}
                  {ENGAGEMENT_OPTIONS[1].title.toLowerCase()}, or{' '}
                  {ENGAGEMENT_OPTIONS[2].title.toLowerCase()}.
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 cursor-pointer"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
