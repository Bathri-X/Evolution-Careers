import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ArrowRight, Menu, X } from 'lucide-react';
import { PageId } from '../types';
import { SERVICE_PAGES } from '../data/pagesData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenConsultation: (title?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenConsultation,
}) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const isServicePage =
    currentPage === 'home' ||
    currentPage === 'counselling' ||
    currentPage === 'upskilling' ||
    currentPage === 'internships' ||
    currentPage === 'digital';

  const handleLinkClick = (page: PageId, sectionId?: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/70 shadow-xs">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d55cf] rounded-lg cursor-pointer"
        >
          <BrandLogo variant="on-light" size="md" />
        </button>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors cursor-pointer ${
              currentPage === 'home'
                ? 'text-[#a33900] border-[#a33900]'
                : 'border-transparent hover:text-[#131b2e] hover:border-slate-300'
            }`}
          >
            Home
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors cursor-pointer ${
                isServicePage && currentPage !== 'home'
                  ? 'text-[#0d55cf] border-[#0d55cf]'
                  : 'border-transparent hover:text-[#131b2e] hover:border-slate-300'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-2 z-50"
              >
                {SERVICE_PAGES.map((item) => {
                  const active = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      role="menuitem"
                      type="button"
                      onClick={() => handleLinkClick(item.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-colors flex flex-col cursor-pointer ${
                        active
                          ? 'bg-blue-50 text-[#0d55cf]'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-[#131b2e]'
                      }`}
                    >
                      <span className="text-sm font-bold leading-snug">{item.label}</span>
                      <span className="text-xs text-slate-500 font-normal mt-0.5">
                        {item.shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('placements')}
            className={`whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors cursor-pointer ${
              currentPage === 'placements'
                ? 'text-[#0d55cf] border-[#0d55cf]'
                : 'border-transparent hover:text-[#131b2e] hover:border-slate-300'
            }`}
          >
            Placements
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('home', 'why-choose-us')}
            className="whitespace-nowrap shrink-0 pb-1 border-b-2 border-transparent hover:text-[#131b2e] hover:border-slate-300 transition-colors cursor-pointer"
          >
            About
          </button>

          <button
            type="button"
            onClick={() => onOpenConsultation('Contact Our Team')}
            className="whitespace-nowrap shrink-0 pb-1 border-b-2 border-transparent hover:text-[#131b2e] hover:border-slate-300 transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenConsultation('Schedule Consultation')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#cc4900] hover:bg-[#a33900] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc4900]"
          >
            <span>Schedule Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-4 space-y-2 shadow-lg">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 pb-1">
            Services &amp; Pages
          </p>
          {SERVICE_PAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                currentPage === item.id
                  ? 'bg-orange-50 text-[#a33900]'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>{item.label}</span>
              <ArrowRight className="w-4 h-4 opacity-60" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick('placements')}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between cursor-pointer ${
              currentPage === 'placements'
                ? 'bg-blue-50 text-[#0d55cf]'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>Placement Record &amp; Reviews</span>
            <ArrowRight className="w-4 h-4 opacity-60" />
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'why-choose-us')}
            className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-between cursor-pointer"
          >
            <span>About</span>
            <ArrowRight className="w-4 h-4 opacity-60" />
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsultation('Schedule Consultation');
              }}
              className="w-full py-3 px-4 rounded-xl bg-[#cc4900] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
