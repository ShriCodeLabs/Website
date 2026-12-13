import { LOGO_IMAGE_PATH, STUDIO_DETAILS } from '../data/studioData';
import { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#090A0E] py-10">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex items-center gap-3 w-fit"
        >
          <span className="h-8 w-8 overflow-hidden rounded-lg border border-white/15 bg-[#0E0F12] shrink-0">
            <img
              src={LOGO_IMAGE_PATH}
              alt="ShriCode Labs logo"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_36%] scale-[1.65]"
            />
          </span>
          <div>
            <div className="font-display text-sm font-semibold text-white">ShriCode Labs</div>
            <div className="text-xs text-[#8A93A6]">{STUDIO_DETAILS.location}</div>
          </div>
        </a>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#9CA3B4]">
          {(
            [
              { label: 'Home', page: 'home' },
              { label: 'Services', page: 'services' },
              { label: 'Contact', page: 'contact' },
            ] as { label: string; page: PageRoute }[]
          ).map((item) => (
            <a
              key={item.page}
              href={item.page === 'home' ? '/' : `/${item.page}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.page);
              }}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${STUDIO_DETAILS.email}`}
            className="text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            {STUDIO_DETAILS.email}
          </a>
          <span className="text-[#737B8E]">© 2026 ShriCode Labs</span>
        </nav>
      </div>
    </footer>
  );
}
