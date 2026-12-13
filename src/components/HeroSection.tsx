import { ArrowRight } from 'lucide-react';
import { SERVICES, STUDIO_DETAILS } from '../data/studioData';
import { PageRoute } from './Navbar';

interface HeroSectionProps {
  onNavigate: (page: PageRoute) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <div>
      {/* Clean Hero Banner */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1120px] px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <h1
              className="font-display font-semibold tracking-tight text-white leading-[1.1]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
            >
              Websites, mobile apps, and modern brand design.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A3ABBC] sm:text-lg">
              {STUDIO_DETAILS.brand} designs and builds fast, responsive websites, custom web &amp;
              Android apps, and clean visual identities for creators, institutes, and growing
              businesses.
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
          </div>
        </div>
      </section>

      {/* Clean Home Overview Cards */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1120px] px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#13151C] p-6">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  {SERVICES[0].title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A3ABBC]">
                  Fast, mobile-responsive websites and custom web &amp; Android applications built
                  for real users.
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
                <h2 className="font-display text-lg font-semibold text-white">
                  {SERVICES[1].title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A3ABBC]">
                  Minimalist logo identities, promotional posters, event banners, and social media
                  kits.
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 cursor-pointer"
                >
                  <span>See Brand Design</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#13151C] p-6">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">About Us</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A3ABBC]">
                  Learn about {STUDIO_DETAILS.brand}, our mission, and what we are currently
                  building.
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 cursor-pointer"
                >
                  <span>Read About Us</span>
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
