/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { HomePage } from './pages/HomePage';
import { CounsellingPage } from './pages/CounsellingPage';
import { DigitalServicesPage } from './pages/DigitalServicesPage';
import { InternshipsPage } from './pages/InternshipsPage';
import { PlacementsPage } from './pages/PlacementsPage';
import { UpskillingPage } from './pages/UpskillingPage';
import { ConsultationContext, PageId } from './types';

const VALID_PAGES: PageId[] = [
  'home',
  'counselling',
  'upskilling',
  'internships',
  'digital',
  'placements',
];

function getInitialPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const rawHash = window.location.hash.replace('#', '').trim() as PageId;
  return VALID_PAGES.includes(rawHash) ? rawHash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPageFromHash);
  const [consultationContext, setConsultationContext] =
    useState<ConsultationContext | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialPageFromHash();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId, sectionId?: string) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenConsultation = (
    title = 'Schedule Consultation',
    category?: string,
    subtitle = 'Share your requirements and our team will connect within 24 hours.'
  ) => {
    setConsultationContext({
      title,
      subtitle,
      defaultCategory: category,
      sourcePage: currentPage,
    });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'counselling':
        return (
          <CounsellingPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        );
      case 'digital':
        return <DigitalServicesPage onNavigate={handleNavigate} />;
      case 'internships':
        return (
          <InternshipsPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        );
      case 'placements':
        return (
          <PlacementsPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        );
      case 'upskilling':
        return (
          <UpskillingPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        );
      case 'home':
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8ff] text-[#131b2e]">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
      />

      <EnquiryModal
        context={consultationContext}
        onClose={() => setConsultationContext(null)}
      />
    </div>
  );
}
