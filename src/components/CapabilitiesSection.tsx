import { ArrowRight } from 'lucide-react';
import { INQUIRE_STEPS, SERVICES } from '../data/studioData';
import { PageRoute } from './Navbar';

interface CapabilitiesSectionProps {
  onNavigate: (page: PageRoute) => void;
}

function WebAppsIllustration() {
  return (
    <svg
      viewBox="0 0 360 190"
      className="h-44 w-full rounded-lg border border-white/[0.06] bg-[#0B0C10]"
      role="img"
      aria-label="Responsive website and mobile app interface wireframe"
    >
      <defs>
        <linearGradient id="webGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      {/* Desktop browser frame */}
      <rect x="28" y="24" width="224" height="138" rx="8" fill="#11141D" stroke="url(#webGrad)" strokeWidth="1.4" />
      <line x1="28" y1="44" x2="252" y2="44" stroke="#23293A" />
      <circle cx="42" cy="34" r="2.5" fill="#22D3EE" />
      <circle cx="51" cy="34" r="2.5" fill="#6366F1" />
      <circle cx="60" cy="34" r="2.5" fill="#8B5CF6" />
      <rect x="44" y="56" width="108" height="36" rx="4" fill="#171C28" stroke="#2D354A" />
      <rect x="52" y="64" width="54" height="6" rx="3" fill="#22D3EE" fillOpacity="0.6" />
      <rect x="52" y="75" width="84" height="4" rx="2" fill="#475569" />
      <rect x="44" y="102" width="52" height="44" rx="4" fill="#171C28" stroke="#2D354A" />
      <rect x="104" y="102" width="52" height="44" rx="4" fill="#171C28" stroke="#2D354A" />
      <rect x="164" y="102" width="52" height="44" rx="4" fill="#171C28" stroke="#2D354A" />
      <path d="M 112 136 L 124 122 L 136 128 L 148 114" fill="none" stroke="#22D3EE" strokeWidth="1.5" />

      {/* Mobile app frame */}
      <rect x="240" y="52" width="84" height="118" rx="10" fill="#131622" stroke="url(#webGrad)" strokeWidth="1.5" />
      <rect x="270" y="60" width="24" height="3" rx="1.5" fill="#334155" />
      <circle cx="282" cy="80" r="10" fill="#1A2030" stroke="#22D3EE" strokeOpacity="0.6" />
      <rect x="254" y="98" width="56" height="22" rx="4" fill="#1A2030" stroke="#2D354A" />
      <rect x="254" y="126" width="56" height="16" rx="4" fill="#1A2030" stroke="#2D354A" />
      <rect x="254" y="148" width="25" height="10" rx="3" fill="#22D3EE" fillOpacity="0.35" />
      <rect x="285" y="148" width="25" height="10" rx="3" fill="#8B5CF6" fillOpacity="0.35" />
    </svg>
  );
}

function BrandDesignIllustration() {
  return (
    <svg
      viewBox="0 0 360 190"
      className="h-44 w-full rounded-lg border border-white/[0.06] bg-[#0B0C10]"
      role="img"
      aria-label="Vector pen nib and poster layout design illustration"
    >
      <defs>
        <linearGradient id="brandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      {/* Poster artboard */}
      <rect x="148" y="24" width="154" height="142" rx="8" fill="#11141D" stroke="url(#brandGrad)" strokeWidth="1.4" />
      <circle cx="170" cy="44" r="6" fill="none" stroke="#22D3EE" strokeWidth="1.4" />
      <line x1="184" y1="44" x2="282" y2="44" stroke="#334155" strokeWidth="2" />
      <rect x="164" y="62" width="122" height="62" rx="5" fill="#171C28" stroke="#2D354A" />
      <polygon points="225,74 245,93 225,112 205,93" fill="none" stroke="url(#brandGrad)" strokeWidth="1.8" />
      <rect x="164" y="134" width="74" height="5" rx="2.5" fill="#475569" />
      <rect x="164" y="144" width="54" height="5" rx="2.5" fill="#334155" />
      <rect x="262" y="134" width="24" height="20" rx="3" fill="none" stroke="#8B5CF6" strokeOpacity="0.7" />

      {/* Vector bezier curve + fountain pen nib */}
      <path d="M 46 84 Q 98 34 150 84" fill="none" stroke="#22D3EE" strokeWidth="1.6" />
      <line x1="46" y1="54" x2="150" y2="54" stroke="#475569" strokeWidth="1.2" />
      <rect x="42" y="80" width="8" height="8" fill="#0B0C10" stroke="#22D3EE" strokeWidth="1.4" />
      <rect x="94" y="50" width="8" height="8" fill="#22D3EE" />
      <rect x="146" y="80" width="8" height="8" fill="#0B0C10" stroke="#8B5CF6" strokeWidth="1.4" />

      <path d="M 98 62 L 118 118 L 110 144 L 86 144 L 78 118 Z" fill="#141824" stroke="url(#brandGrad)" strokeWidth="1.5" />
      <line x1="98" y1="62" x2="98" y2="104" stroke="#22D3EE" strokeWidth="1.4" />
      <circle cx="98" cy="107" r="3" fill="#22D3EE" />
      <rect x="82" y="144" width="32" height="14" rx="3" fill="#181D2B" stroke="#6366F1" />
    </svg>
  );
}

export function CapabilitiesSection({ onNavigate }: CapabilitiesSectionProps) {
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
            Two focused disciplines—modern software development and clean visual brand design.
          </p>
        </div>

        {/* Clean 2-card Services Grid with matching custom SVG artwork */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#13151C] p-6"
            >
              <div>
                {service.id === 'web-apps' ? (
                  <WebAppsIllustration />
                ) : (
                  <BrandDesignIllustration />
                )}

                <div className="mt-5 flex items-center gap-2 text-xs font-mono text-cyan-300">
                  <span>{service.index}</span>
                  <span>{service.label}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-semibold text-white">
                  {service.title}
                </h2>

                <ul className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-4">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-baseline gap-2.5 text-sm text-[#C7CEDB]">
                      <span className="text-cyan-300" aria-hidden="true">
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Simple How We Work */}
        <div className="mt-16 border-t border-white/[0.08] pt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-white">
            How we work
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INQUIRE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/[0.08] bg-[#101218] p-6"
              >
                <span className="font-mono text-sm text-cyan-300">{item.step}</span>
                <h3 className="mt-2 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A3ABBC]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Text-Only CTA Banner */}
        <div className="mt-14 flex flex-col gap-4 rounded-xl border border-white/10 bg-[#13151C] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Ready to start your project?
            </h3>
            <p className="mt-1 text-sm text-[#A3ABBC]">
              Tell us your idea and we&apos;ll reply with next steps.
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
    </section>
  );
}
