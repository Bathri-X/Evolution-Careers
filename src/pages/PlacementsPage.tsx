import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  Briefcase,
  Users,
  Award,
  Sparkles,
  FileText,
  X,
  MapPin,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { BrandLogo } from '../components/BrandLogo';
import { ASSETS } from '../data/assets';
import { OFFER_LETTERS, RECRUITING_COMPANIES, TRAINEE_REVIEWS } from '../data/pagesData';
import { PageId } from '../types';

interface PlacementsPageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenConsultation: (title: string, category?: string, subtitle?: string) => void;
}

const SECTORS = [
  'All',
  'IT & Consulting',
  'ITES & Operations',
  'Product & SaaS',
  'BFSI',
  'Manufacturing',
  'E-Commerce',
] as const;

export const PlacementsPage: React.FC<PlacementsPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [selectedSector, setSelectedSector] = useState<(typeof SECTORS)[number]>('All');
  const [showAllCompaniesModal, setShowAllCompaniesModal] = useState(false);

  const [offerStartIndex, setOfferStartIndex] = useState(0);
  const [showAllOffers, setShowAllOffers] = useState(false);
  const [activeOfferModal, setActiveOfferModal] = useState<(typeof OFFER_LETTERS)[number] | null>(
    null
  );

  const [showAllReviews, setShowAllReviews] = useState(false);

  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    email: '',
    interest: 'Placement Support & Job Drives',
    notes: '',
  });
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filteredCompanies =
    selectedSector === 'All'
      ? RECRUITING_COMPANIES
      : RECRUITING_COMPANIES.filter((c) => c.sector === selectedSector);

  const visibleOffers = showAllOffers
    ? OFFER_LETTERS
    : Array.from({ length: 4 }, (_, idx) => OFFER_LETTERS[(offerStartIndex + idx) % OFFER_LETTERS.length]);

  const visibleReviews = showAllReviews ? TRAINEE_REVIEWS : TRAINEE_REVIEWS.slice(0, 4);

  const handlePrevOffer = () => {
    setShowAllOffers(false);
    setOfferStartIndex((prev) => (prev - 1 + OFFER_LETTERS.length) % OFFER_LETTERS.length);
  };

  const handleNextOffer = () => {
    setShowAllOffers(false);
    setOfferStartIndex((prev) => (prev + 1) % OFFER_LETTERS.length);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.phone.trim() || !formState.email.trim()) {
      setFormError('Please fill in your name, phone number, and email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="bg-slate-50/80 border-b border-slate-100 py-3">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center gap-2 text-xs font-medium text-slate-500">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-[#0d55cf] hover:underline cursor-pointer"
          >
            Home
          </button>
          <span aria-hidden="true">›</span>
          <span className="text-slate-700 font-semibold">
            Placement Record &amp; Trainee Reviews
          </span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-8 pb-12 bg-gradient-to-b from-blue-50/50 via-white to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-bold tracking-widest uppercase text-[#0d55cf]">
                PLACEMENT RECORD &amp; TRAINEE REVIEWS
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0c2461] leading-[1.12] tracking-tight text-balance">
                Real Opportunities. <span className="text-[#0d55cf]">Real Success Stories.</span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                Backed by 150+ corporate partners, structured interview coaching, and verified offer letters across IT, engineering, BFSI, and operations.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('placement-process')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg bg-[#0d55cf] hover:bg-[#093e9a] text-white text-sm font-semibold transition-colors shadow-sm gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Placement Opportunities</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      'Talk to Our Placement Team',
                      'Placement Support & Hiring Drives',
                      'Connect with our placement cell for upcoming drives or employer campus partnerships.'
                    )
                  }
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-slate-300 bg-white text-[#131b2e] hover:bg-slate-50 text-sm font-semibold transition-colors gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Talk to Our Placement Team</span>
                  <ArrowRight className="w-4 h-4 text-[#0d55cf] shrink-0" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 h-[360px] sm:h-[400px] lg:h-[430px] w-full">
                <SafeImage
                  src={ASSETS.placementGraduate}
                  alt="Successful graduate celebrating verified job placement"
                  className="w-full h-full object-cover object-[center_30%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c2461]/90 via-[#0c2461]/25 to-transparent" />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl shadow-md">
                  <p className="font-handwriting text-2xl text-[#0c2461] leading-none">
                    Skills · Training / Placement &amp; Growth
                  </p>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3.5 text-white">
                  <BrandLogo variant="on-dark" size="md" showWordmark={false} />
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-orange-300 mb-0.5">
                      EVOLUTION CAREERS · VERIFIED PLACEMENT CELL
                    </p>
                    <p className="text-sm sm:text-base font-bold leading-snug">
                      From Training to Career · 100% Dedicated Guidance &amp; Support
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Stat Proof Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              { value: '5,000+', label: 'Trainees Trained', tone: 'text-[#0c2461]' },
              { value: '3,000+', label: 'Trainees Placed', tone: 'text-[#0d55cf]' },
              { value: '150+', label: 'Recruiting Companies', tone: 'text-[#cc4900]' },
              { value: '90%+', label: 'Placement Success Rate', tone: 'text-emerald-700' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col items-center justify-center text-center gap-1.5"
              >
                <p className={`text-3xl sm:text-4xl font-extrabold tabular-nums leading-tight ${stat.tone}`}>
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tailored Recruitment Pathways */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0d55cf] mb-2">
              HIRING MODELS
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2461] text-balance">
              Tailored Recruitment Pathways
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Structured recruitment formats designed to match graduates directly with active hiring managers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'On-Campus Placements',
                desc: 'Dedicated corporate assessment panels hosted directly at partner institutions for graduating cohorts.',
                Icon: Building2,
                tone: 'bg-blue-50 text-[#0d55cf]',
              },
              {
                title: 'Off-Campus Placements',
                desc: 'Curated interview referrals and pool drives connecting certified trainees with open roles year-round.',
                Icon: Briefcase,
                tone: 'bg-orange-50 text-[#cc4900]',
              },
              {
                title: 'Job Fairs',
                desc: 'Multi-employer mega hiring events featuring on-the-spot screening, HR rounds, and provisional offers.',
                Icon: Users,
                tone: 'bg-emerald-50 text-emerald-700',
              },
            ].map((pathway) => (
              <div
                key={pathway.title}
                className="p-7 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl ${pathway.tone} flex items-center justify-center mb-5`}
                  >
                    <pathway.Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0c2461] mb-2">{pathway.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pathway.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      pathway.title,
                      pathway.title,
                      `Enquire about upcoming ${pathway.title.toLowerCase()} schedules and requirements.`
                    )
                  }
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#0d55cf] hover:underline self-start cursor-pointer"
                >
                  <span>Enquire About Drives</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruiting Companies Directory */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0d55cf] mb-2">
                HIRING PARTNERS
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0c2461] text-balance">
                Our Trainees Work at <span className="text-[#0d55cf]">Leading Companies</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Trusted hiring relationships across IT services, SaaS, BFSI, manufacturing, and global operations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllCompaniesModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-bold text-[#0c2461] hover:bg-slate-50 self-start lg:self-auto cursor-pointer"
            >
              <span>View Full Partner Directory ({RECRUITING_COMPANIES.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Sector Tabs */}
          <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter companies by sector">
            {SECTORS.map((sec) => {
              const active = selectedSector === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSector(sec)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0c2461] text-white'
                      : 'bg-slate-50 text-slate-600 border border-slate-200 hover:border-[#0d55cf]'
                  }`}
                >
                  {sec}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {filteredCompanies.map((company) => (
              <div
                key={company.name}
                className="p-4 rounded-xl bg-white border border-slate-200/80 hover:border-[#0d55cf]/50 shadow-xs transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="h-8 w-full mb-3 flex items-center justify-start">
                    <SafeImage
                      src={company.logo}
                      alt={`${company.name} logo`}
                      className="h-7 w-full object-contain object-left"
                    />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#0c2461]">{company.name}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{company.sub}</p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-3 block">
                  {company.sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Talent Stories — Offer Letters Carousel / Grid */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#cc4900] mb-2">
                VERIFIED OFFER LETTERS
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0c2461] text-balance">
                Our Talent Stories
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1">
                Click any offer record to inspect placement details and track background.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous offer letters"
                onClick={handlePrevOffer}
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next offer letters"
                onClick={handleNextOffer}
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowAllOffers((prev) => !prev)}
                className="px-4 py-2.5 rounded-lg bg-[#0c2461] text-white text-xs font-bold hover:bg-[#0d55cf] transition-colors cursor-pointer"
              >
                {showAllOffers ? 'Show Carousel (4)' : 'View More Offer Letters'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleOffers.map((offer) => (
              <button
                key={offer.id}
                type="button"
                onClick={() => setActiveOfferModal(offer)}
                className="text-left p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-[#0d55cf] hover:shadow-md transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      {offer.headerLabel}
                    </span>
                    <span className="text-xs font-extrabold text-[#0d55cf]">
                      {offer.badgeLogo}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-base font-bold text-[#0c2461]">{offer.candidate}</h3>
                    <p className="text-xs font-semibold text-[#cc4900] mt-0.5">{offer.role}</p>
                    <p className="text-xs text-slate-500 mt-1">{offer.company}</p>
                  </div>

                  <div className="mt-4 space-y-2 bg-slate-50 rounded-xl p-3 border border-slate-100">
                    {offer.details.map((d) => (
                      <div key={d.label} className="flex justify-between text-xs gap-2">
                        <span className="text-slate-500">{d.label}</span>
                        <span className="font-bold text-[#0c2461] tabular-nums">{d.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0d55cf]">
                  <span>Inspect Record</span>
                  <FileText className="w-3.5 h-3.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trainee Reviews */}
      <section className="py-16 bg-white" id="reviews">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0d55cf] mb-2">
                CANDIDATE FEEDBACK
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0c2461] text-balance">
                What Our Candidates Say
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAllReviews((prev) => !prev)}
              className="px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-bold text-[#0c2461] hover:bg-slate-50 self-start sm:self-auto cursor-pointer"
            >
              {showAllReviews ? 'Show Fewer Reviews' : 'View More Reviews'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleReviews.map((review) => (
              <div
                key={review.id}
                className="p-7 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#cc4900]">
                      {review.kicker}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                    {review.quote}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#0c2461]">{review.name}</h3>
                    <p className="text-xs text-slate-500">
                      {review.role} · <span className="font-semibold text-[#0d55cf]">{review.company}</span>
                    </p>
                  </div>
                  <Award className="w-5 h-5 text-[#0d55cf] opacity-70" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Placement Support Process */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200/70" id="placement-process">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0d55cf] mb-2">
              HOW PLACEMENT WORKS
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2461] text-balance">
              Our 5-Step Placement Support Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              {
                num: '01',
                title: 'Upskilling',
                desc: 'Job-aligned technical and domain modules delivered through practical labs.',
              },
              {
                num: '02',
                title: 'Career Counselling & Guidance',
                desc: 'One-on-one roadmap alignment based on strengths and hiring demand.',
              },
              {
                num: '03',
                title: 'Company Connect',
                desc: 'Direct coordination with 150+ corporate HR partners and drive schedules.',
              },
              {
                num: '04',
                title: 'Professional Edge',
                desc: 'Aptitude drills, resume engineering, and AI-assisted mock interviews.',
              },
              {
                num: '05',
                title: 'Placement & Beyond',
                desc: 'Offer finalization, onboarding follow-up, and continuous career mentorship.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0d55cf] text-white text-xs font-extrabold tabular-nums mb-4">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-[#0c2461] mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Placement Enquiry Split */}
      <section className="py-16 bg-white" id="placement-enquire">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-[#0B2253] text-white flex flex-col justify-between shadow-xl">
            <div className="relative h-64 w-full overflow-hidden">
              <SafeImage
                src={ASSETS.placementBriefingCta}
                alt="Placement briefing session"
                className="h-full w-full object-cover object-[center_20%] brightness-105 contrast-105"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(11,34,83,0) 35%, rgba(11,34,83,0.75) 75%, #0B2253 100%)',
                }}
              />
            </div>
            <div className="relative z-10 px-8 pb-8 -mt-6 space-y-4">
              <BrandLogo variant="on-dark" size="sm" />
              <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
                YOUR JOURNEY STARTS HERE
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-balance">
                Your Success Could Be Next
              </h2>
              <p className="text-sm text-blue-100 leading-relaxed">
                Whether you are a fresher preparing for your first offer or an employer organizing a hiring drive, our placement cell is ready to help.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-slate-50 border border-slate-200/80 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-[#0c2461] mb-1">
              Request Placement Support
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Leave your contact details and our placement officer will schedule a briefing.
            </p>

            {submitted ? (
              <div className="bg-white rounded-2xl border border-emerald-200 p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0c2461]">Placement Request Logged</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-[#0c2461]">{formState.fullName}</span>. Our placement desk will contact you on {formState.phone} regarding <span className="font-semibold text-[#0d55cf]">{formState.interest}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-lg bg-[#0c2461] text-white text-xs font-bold hover:bg-[#0d55cf] transition-colors cursor-pointer"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {formError && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                    {formError}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Phone <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Course / Service Interested In
                    </label>
                    <select
                      value={formState.interest}
                      onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf]"
                    >
                      <option>Placement Support &amp; Job Drives</option>
                      <option>Technical Upskilling + Placement</option>
                      <option>Pre-Placement Training &amp; AI Mock Interviews</option>
                      <option>Campus / Corporate Hiring Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formState.notes}
                    onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                    placeholder="Share your qualification, preferred city, or hiring needs..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#0d55cf] hover:bg-[#093e9a] text-white text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Placement Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Offer Letter Modal */}
      {activeOfferModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-7 shadow-2xl border border-slate-200 relative">
            <button
              type="button"
              aria-label="Close offer letter details"
              onClick={() => setActiveOfferModal(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d55cf]">
              {activeOfferModal.headerLabel}
            </p>
            <h3 className="text-2xl font-bold text-[#0c2461] mt-1">
              {activeOfferModal.candidate}
            </h3>
            <p className="text-sm font-semibold text-[#cc4900] mt-0.5">
              {activeOfferModal.role} · {activeOfferModal.company}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-[#0d55cf]" />
              <span>{activeOfferModal.location}</span>
              <span aria-hidden="true">·</span>
              <span>Track: {activeOfferModal.track}</span>
            </div>

            <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              {activeOfferModal.details.map((d) => (
                <div key={d.label} className="flex justify-between text-sm">
                  <span className="text-slate-500">{d.label}</span>
                  <span className="font-bold text-[#0c2461] tabular-nums">{d.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveOfferModal(null)}
                className="px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const trackName = activeOfferModal.track;
                  setActiveOfferModal(null);
                  onOpenConsultation(
                    'Enquire About Placement Track',
                    trackName,
                    `Explore how our ${trackName} prepares learners for similar roles.`
                  );
                }}
                className="px-5 py-2.5 rounded-lg bg-[#0d55cf] hover:bg-[#093e9a] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore This Track</span>
                <Sparkles className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Partner Directory Modal */}
      {showAllCompaniesModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-7 shadow-2xl border border-slate-200 relative">
            <button
              type="button"
              aria-label="Close partner directory"
              onClick={() => setShowAllCompaniesModal(false)}
              className="sticky top-0 float-right w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0d55cf]">
              VERIFIED RECRUITERS
            </p>
            <h3 className="text-2xl font-bold text-[#0c2461] mt-1 mb-5">
              Hiring Partner Directory
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {RECRUITING_COMPANIES.map((c) => (
                <div
                  key={c.name}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                >
                  <p className="text-sm font-bold text-[#0c2461]">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.sub}</p>
                  <p className="text-[11px] font-semibold text-[#0d55cf] mt-1">{c.sector}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
