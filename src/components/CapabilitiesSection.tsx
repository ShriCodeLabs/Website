import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ENGAGEMENT_OPTIONS, SERVICES, STUDIO_WORKSPACE_IMAGE } from '../data/studioData';
import { PageRoute } from './Navbar';

interface CapabilitiesSectionProps {
  onNavigate: (page: PageRoute) => void;
}

const SIMPLE_STEPS = [
  {
    step: '01.',
    title: 'Plan',
    text: 'We align on your goals, timeline, and core features in a short kickoff call.',
  },
  {
    step: '02.',
    title: 'Build',
    text: 'We share regular working builds every week so you can review real progress.',
  },
  {
    step: '03.',
    title: 'Launch',
    text: 'We test thoroughly, deploy smoothly, and support your team after launch.',
  },
];

export function CapabilitiesSection({ onNavigate }: CapabilitiesSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-cyan-300">Services</p>
          <h1
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            What we build at ShriCode Labs
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A3ABBC]">
            Simple, thoughtful software built around your product goals—without unnecessary
            complexity.
          </p>
        </div>

        {/* Clean 3-column Services */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.index}
              className="rounded-xl border border-white/10 bg-[#13151C] p-6"
            >
              <span className="font-mono text-sm text-cyan-300">{service.index}</span>
              <h2 className="mt-2 font-display text-lg font-semibold text-white">
                {service.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A3ABBC]">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Ways to Work Together */}
        <div className="mt-16 border-t border-white/[0.08] pt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-white">
            Ways to work together
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ENGAGEMENT_OPTIONS.map((option) => (
              <div
                key={option.id}
                className="rounded-xl border border-white/[0.08] bg-[#13151C] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white">
                    {option.title}
                  </h3>
                  <span className="font-mono text-xs text-cyan-300">{option.timeline}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A3ABBC]">
                  {option.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Simple How We Work */}
        <div className="mt-16 border-t border-white/[0.08] pt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-white">
            How we work
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SIMPLE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/[0.08] bg-[#101218] p-6"
              >
                <span className="font-mono text-sm text-cyan-300">{item.step}</span>
                <h3 className="mt-2 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A3ABBC]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Studio Workspace Image + CTA */}
        <div className="mt-14 overflow-hidden rounded-xl border border-white/10 bg-[#13151C]">
          {!imgError ? (
            <div className="relative aspect-[16/9] max-h-[360px] w-full">
              <img
                src={STUDIO_WORKSPACE_IMAGE}
                alt="ShriCode Labs studio team workspace"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Have a project in mind?
              </h3>
              <p className="mt-1 text-sm text-[#A3ABBC]">
                Share your idea and we&apos;ll help map out a clean first release.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#081018] hover:bg-cyan-300 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
