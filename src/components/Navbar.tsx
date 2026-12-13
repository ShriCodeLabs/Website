import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LOGO_IMAGE_PATH } from '../data/studioData';

export type PageRoute = 'home' | 'services' | 'about' | 'contact';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Services', page: 'services' },
  { label: 'About Us', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B0C10]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Brand mark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
        >
          <span className="h-8 w-8 overflow-hidden rounded-lg border border-white/15 bg-[#0E0F12] shrink-0">
            <img
              src={LOGO_IMAGE_PATH}
              alt="ShriCode Labs logo"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_36%] scale-[1.65]"
            />
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-white">
            ShriCode Labs
          </span>
        </a>

        {/* Zone 2: Clean single-line page links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.page;
            return (
              <a
                key={link.page}
                href={link.page === 'home' ? '/' : `/${link.page}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.page);
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm ${
                  active
                    ? 'text-white underline decoration-cyan-400 underline-offset-8'
                    : 'text-[#9CA3B4] hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-[#081018] transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get in Touch
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5 hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0E1016] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const active = currentPage === link.page;
              return (
                <a
                  key={link.page}
                  href={link.page === 'home' ? '/' : `/${link.page}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.page);
                  }}
                  className={`py-2 text-sm font-medium ${
                    active ? 'text-cyan-300' : 'text-slate-200 hover:text-cyan-300'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 w-full rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-[#081018] hover:bg-cyan-300 cursor-pointer"
            >
              Get in Touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
