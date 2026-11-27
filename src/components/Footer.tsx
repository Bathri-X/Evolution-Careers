import React, { useState } from 'react';
import { Phone, Mail, MapPin, X } from 'lucide-react';
import { PageId } from '../types';
import { SERVICE_PAGES } from '../data/pagesData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenConsultation: (title?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenConsultation }) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer className="bg-[#0b192c] text-slate-300 pt-16 pb-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
            {/* Brand & Info */}
            <div className="lg:col-span-4 space-y-4">
              <BrandLogo variant="on-dark" size="lg" showTagline />
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Empowering students, professionals, and organizations with workforce staffing, career counselling, upskilling programs, internships, and placement opportunities.
              </p>
            </div>

            {/* Services Navigation */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Our Services</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {SERVICE_PAGES.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Outcomes & Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Outcomes</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('placements')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Placement Record
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('placements', 'reviews')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Trainee Reviews
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'how-it-works')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Hiring Process
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation('Request Workforce / Enquire')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Get In Touch</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#f95721] shrink-0 mt-0.5" />
                  <span>Evolution Towers, Knowledge Park Road, Chennai &amp; Tech Hubs across India</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#f95721] shrink-0" />
                  <a href="tel:+919876543210" className="hover:text-white transition-colors tabular-nums">
                    +91 98765 43210
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#f95721] shrink-0" />
                  <a
                    href="mailto:info@evolutioncareers.com"
                    className="hover:text-white transition-colors"
                  >
                    info@evolutioncareers.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
            <p>© 2026 Evolution Careers Inc. Executive Talent &amp; Strategic Placement. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms of Engagement
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative text-slate-800">
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setLegalModal(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-[#131b2e] mb-3">
              {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Engagement'}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              {legalModal === 'privacy'
                ? 'Evolution Careers keeps candidate profiles, academic records, counselling notes, and corporate hiring requirements strictly confidential. Information submitted through our enquiry forms is used solely to connect you with relevant career advisory, training, internship, or recruitment support.'
                : 'All training, internship, counselling, and workforce placement engagements are structured around clear milestones, transparent communication, and ethical recruitment practices across our partner employer network.'}
            </p>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="px-5 py-2.5 rounded-lg bg-[#0d55cf] text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
