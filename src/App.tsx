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

const ROUTE_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'ShriCode Labs – Websites, Mobile Apps & Brand Design',
    description:
      'ShriCode Labs builds fast websites, custom web & Android apps, and modern logos & posters. Founded by Rishi Shrivastav. Contact shricodelabs@zohomail.in.',
  },
  services: {
    title: 'Services – ShriCode Labs | Web, Mobile & Brand Design',
    description:
      'Explore ShriCode Labs services: responsive websites, custom web and Android apps, logo design, promotional posters, and social media kits.',
  },
  about: {
    title: 'About Us – ShriCode Labs & Founder Rishi Shrivastav',
    description:
      'Welcome to ShriCode Labs. Founded at 17 by Rishi Shrivastav, a Class 12 developer & designer building websites, mobile apps, and brand kits.',
  },
  contact: {
    title: 'Contact ShriCode Labs – Start Your Project Today',
    description:
      'Get in touch with ShriCode Labs to build your website, mobile app, or brand design. Email shricodelabs@zohomail.in or message @shricodelabs.',
  },
};

function getRouteFromPath(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/services') return 'services';
  if (normalized === '/about') return 'about';
  if (normalized === '/contact') return 'contact';
  return 'home';
}

function updateMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    getRouteFromPath(window.location.pathname)
  );

  useEffect(() => {
    const meta = ROUTE_META[currentPage];
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    document.title = meta.title;
    updateMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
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
