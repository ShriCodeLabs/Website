/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar, PageRoute } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'ShriCode Labs — Websites, Mobile Apps & Brand Design',
  services: 'Services — ShriCode Labs',
  about: 'About Us — ShriCode Labs',
  contact: 'Contact — ShriCode Labs',
};

function getRouteFromPath(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/services') return 'services';
  if (normalized === '/about') return 'about';
  if (normalized === '/contact') return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    getRouteFromPath(window.location.pathname)
  );

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (page: PageRoute) => {
    if (page !== currentPage) {
      const targetPath = page === 'home' ? '/' : `/${page}`;
      window.history.pushState({}, '', targetPath);
      setCurrentPage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0C10] text-[#F4F6FA]">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main className="flex-1">
        {currentPage === 'home' && <HeroSection onNavigate={navigate} />}
        {currentPage === 'services' && <CapabilitiesSection onNavigate={navigate} />}
        {currentPage === 'about' && <AboutSection onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactSection />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
