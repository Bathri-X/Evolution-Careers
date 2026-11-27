import React from 'react';
import {
  ArrowRight,
  UserPlus,
  BadgeCheck,
  Users,
  Laptop,
  Settings,
  Headphones,
  Landmark,
  TrendingUp,
  Truck,
  Factory,
  ShoppingCart,
  Building2,
  Brain,
  Stethoscope,
  Briefcase,
  Search,
  FileText,
  Calendar,
  Sparkles,
  Compass,
  Rocket,
  BarChart3,
  Quote,
  Check,
  Link2,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ASSETS } from '../data/assets';
import { INDUSTRIES_LIST, SERVICE_PAGES } from '../data/pagesData';
import { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenConsultation: (title: string, category?: string, subtitle?: string) => void;
}

const renderIndustryIcon = (icon: string) => {
  switch (icon) {
    case 'computer':
      return <Laptop className="w-5 h-5" />;
    case 'settings':
      return <Settings className="w-5 h-5" />;
    case 'headset':
      return <Headphones className="w-5 h-5" />;
    case 'bank':
      return <Landmark className="w-5 h-5" />;
    case 'trending':
      return <TrendingUp className="w-5 h-5" />;
    case 'truck':
      return <Truck className="w-5 h-5" />;
    case 'factory':
      return <Factory className="w-5 h-5" />;
    case 'cart':
      return <ShoppingCart className="w-5 h-5" />;
    case 'building':
      return <Building2 className="w-5 h-5" />;
    case 'brain':
      return <Brain className="w-5 h-5" />;
    case 'medical':
      return <Stethoscope className="w-5 h-5" />;
    default:
      return <Briefcase className="w-5 h-5" />;
  }
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenConsultation }) => {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#faf8ff] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#4059aa]">
                EMPLOYMENT SERVICES · INDIA
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight text-[#131b2e] leading-[1.1] text-balance">
                The Right People.{' '}
                <span className="text-[#007bb9]">For the Work That Matters.</span>
              </h1>
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-[#131b2e]">
                  Workforce (Lateral and Third-Party) Hiring
                </h2>
                <p className="text-base text-[#5a4138] max-w-xl leading-relaxed">
                  Evolution Careers outsources the hiring process to provide workforce where we help get the right candidates the clients are looking for and help reduce the effort of your time.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      'Request Manpower',
                      'Employment & Workforce Hiring',
                      'Share your staffing requirements, roles, and timelines.'
                    )
                  }
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#cc4900] hover:bg-[#a33900] text-white text-sm font-semibold transition-colors shadow-sm gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Request Manpower</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      'Join Our Workforce',
                      'Candidate Profile Registration',
                      'Register your profile to access verified openings across 12+ industries.'
                    )
                  }
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-[#e2bfb2] bg-white text-[#131b2e] hover:bg-[#f2f3ff] hover:border-[#006194] text-sm font-semibold transition-colors gap-2 whitespace-nowrap cursor-pointer"
                >
                  <UserPlus className="w-4 h-4 text-[#4059aa]" />
                  <span>Join Our Workforce</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-8 border-t border-[#e2e7ff] w-full grid grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#4059aa] tabular-nums">
                    97%+
                  </p>
                  <p className="text-xs font-semibold text-[#5a4138] mt-0.5">Client Satisfaction</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#131b2e] tabular-nums">
                    500+
                  </p>
                  <p className="text-xs font-semibold text-[#5a4138] mt-0.5">Corporate Associates</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#a33900] tabular-nums">
                    34K+
                  </p>
                  <p className="text-xs font-semibold text-[#5a4138] mt-0.5">
                    Candidates in Network
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-5 relative flex flex-col">
              <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-lg flex-1 min-h-[380px] lg:min-h-[460px]">
                <SafeImage
                  src={ASSETS.recruitmentTeam}
                  alt="Professional HR recruitment consultants collaborating in modern office"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e]/80 via-[#131b2e]/20 to-transparent" />
                <div className="absolute top-4 right-4 bg-[#4059aa] text-white px-3.5 py-2 rounded-lg shadow-md hidden sm:flex items-center gap-2">
                  <BadgeCheck className="w-4 h-4" />
                  <span className="text-xs font-semibold">Trusted Workforce Partner</span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/70 shadow-sm flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#ffdbce] flex items-center justify-center text-[#a33900] shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#131b2e] leading-tight">
                      Connecting Businesses with Reliable Talent.
                    </h3>
                    <p className="text-xs text-[#5a4138] mt-0.5">People · Skills · Productivity</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ecosystem Quick Bar to Explore All 6 Screens */}
          <div className="mt-12 pt-8 border-t border-slate-200/70">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Explore Evolution Careers Services
              </span>
              <button
                type="button"
                onClick={() => onNavigate('placements')}
                className="text-xs font-bold text-[#006194] hover:underline inline-flex items-center gap-1 self-start sm:self-auto cursor-pointer"
              >
                <span>View Placement Record &amp; Trainee Reviews</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {SERVICE_PAGES.map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => onNavigate(svc.id)}
                  className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                    svc.id === 'home'
                      ? 'bg-[#131b2e] text-white border-[#131b2e]'
                      : 'bg-white border-slate-200/80 hover:border-[#006194] text-[#131b2e]'
                  }`}
                >
                  <span className="block text-sm font-bold leading-snug">{svc.label}</span>
                  <span
                    className={`block text-xs mt-1 ${
                      svc.id === 'home' ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {svc.shortDesc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DIVERSE INDUSTRIES SECTION */}
      <section className="bg-[#f2f3ff]/60 py-14 md:py-16 border-t border-slate-200/60" id="industries">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#4059aa] mb-2">
              INDUSTRY COVERAGE
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#131b2e] text-balance">
              Diverse Industries, <span className="text-[#006194]">Real Workforce Solutions</span>
            </h2>
            <p className="text-base text-[#5a4138] mt-3 leading-relaxed">
              We provide workforce across a wide range of industries, helping businesses meet their operational and project-based staffing needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {INDUSTRIES_LIST.map((ind) => (
              <div
                key={ind.title}
                className="p-5 rounded-xl bg-white border border-slate-200/70 hover:border-[#006194]/50 transition-colors flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-lg bg-[#edf4ff] flex items-center justify-center text-[#006194] shrink-0">
                  {renderIndustryIcon(ind.icon)}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#131b2e] leading-snug">{ind.title}</h3>
                  <span className="text-xs text-[#5a4138]">{ind.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW EVOLUTION CAREERS WORKS (6-STEP ARROW FLOW) */}
      <section className="bg-white py-14 md:py-16 border-y border-slate-200/70" id="how-it-works">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ea580c] mb-2">HOW IT WORKS</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-3 text-balance">
              How Evolution Careers <span className="text-[#ea580c]">Works</span>
            </h2>
            <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto">
              A simple process for candidates and businesses to find the right opportunities.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Row 1: Steps 1 -> 2 -> 3 */}
            <div className="flex flex-col lg:flex-row items-stretch gap-4 lg:gap-3">
              {/* Step 1 */}
              <div className="flex-1 w-full flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-full border-2 border-orange-100 overflow-hidden bg-slate-100">
                    <SafeImage
                      src={ASSETS.internshipStudents}
                      alt="Job seeker registering on portal"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#ea580c] text-white flex items-center justify-center shadow-sm ring-2 ring-white">
                    <UserPlus className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#ea580c]">
                    01 · Register
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">Register</h3>
                  <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                    Create a profile as a job seeker or an employer on Evolution Careers.
                  </p>
                </div>
              </div>

              <div className="hidden lg:flex shrink-0 items-center justify-center w-8 text-[#ea580c]">
                <ArrowRight className="w-6 h-6" />
              </div>

              {/* Step 2 */}
              <div className="flex-1 w-full flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-full border-2 border-orange-100 bg-slate-50 flex items-center justify-center p-2.5">
                    <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-1.5 flex flex-col justify-between">
                      <span className="text-[8px] font-extrabold tracking-wider text-slate-700 uppercase border-b border-slate-100 pb-0.5">
                        RESUME
                      </span>
                      <div className="space-y-1">
                        <div className="w-8 h-1 bg-slate-300 rounded" />
                        <div className="w-11 h-1 bg-slate-200 rounded" />
                      </div>
                      <div className="h-1 w-full bg-orange-200 rounded" />
                    </div>
                  </div>
                  <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#ea580c] text-white flex items-center justify-center shadow-sm ring-2 ring-white">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#ea580c]">
                    02 · Requirements
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">Share Requirements</h3>
                  <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                    Add key details such as roles, skills, location, and timelines.
                  </p>
                </div>
              </div>

              <div className="hidden lg:flex shrink-0 items-center justify-center w-8 text-[#ea580c]">
                <ArrowRight className="w-6 h-6" />
              </div>

              {/* Step 3 */}
              <div className="flex-1 w-full flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-full border-2 border-orange-100 overflow-hidden bg-slate-100">
                    <SafeImage
                      src={ASSETS.counsellingSession}
                      alt="Recruiting consultant interview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#ea580c] text-white flex items-center justify-center shadow-sm ring-2 ring-white">
                    <Search className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#ea580c]">
                    03 · Matching
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">Get Matched</h3>
                  <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                    Our team connects with the most suitable candidates or opportunities.
                  </p>
                </div>
              </div>
            </div>

            {/* Dashed S-Curve Connector between Row 1 and Row 2 */}
            <div className="my-3 hidden lg:block relative h-14 w-full" aria-hidden="true">
              <svg
                className="w-full h-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 1000 60"
              >
                <path
                  d="M 835 2 C 835 26, 835 30, 800 30 L 200 30 C 165 30, 165 34, 165 56"
                  stroke="#ea580c"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                />
                <polygon fill="#ea580c" points="165,59 160,50 170,50" />
              </svg>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-orange-50 border border-orange-200 px-3 py-0.5 rounded-md">
                <span className="text-[11px] font-bold text-[#ea580c] uppercase tracking-wider">
                  Next Phase
                </span>
              </div>
            </div>

            {/* Row 2: Steps 4 -> 5 -> 6 */}
            <div className="flex flex-col lg:flex-row items-stretch gap-4 lg:gap-3 mt-4 lg:mt-0">
              {/* Step 4 */}
              <div className="flex-1 w-full flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-full border-2 border-orange-100 bg-slate-50 flex items-center justify-center p-2.5">
                    <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-1.5 flex flex-col justify-between text-[7px] font-bold text-slate-600">
                      <div className="flex justify-between gap-1 whitespace-nowrap">
                        <span>A. Kumar</span>
                        <span className="text-amber-600">5.0</span>
                      </div>
                      <div className="flex justify-between gap-1 whitespace-nowrap">
                        <span>R. Nair</span>
                        <span className="text-emerald-600">OK</span>
                      </div>
                      <div className="flex justify-between gap-1 whitespace-nowrap">
                        <span>S. Priya</span>
                        <span className="text-amber-600">4.9</span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#ea580c] text-white flex items-center justify-center shadow-sm ring-2 ring-white">
                    <Users className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#ea580c]">
                    04 · Shortlist
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">Review Shortlist</h3>
                  <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                    Evaluate profiles and select the best fit with ease.
                  </p>
                </div>
              </div>

              <div className="hidden lg:flex shrink-0 items-center justify-center w-8 text-[#ea580c]">
                <ArrowRight className="w-6 h-6" />
              </div>

              {/* Step 5 */}
              <div className="flex-1 w-full flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-full border-2 border-orange-100 bg-slate-50 flex items-center justify-center p-2.5">
                    <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-1.5 flex flex-col justify-between">
                      <span className="text-[7px] font-bold text-[#ea580c] uppercase">SCHEDULE</span>
                      <div className="grid grid-cols-4 gap-0.5 text-[7px] text-center">
                        <span>14</span>
                        <span className="bg-[#ea580c] text-white rounded font-bold">15</span>
                        <span>16</span>
                        <span>17</span>
                      </div>
                      <div className="h-1 bg-orange-100 rounded" />
                    </div>
                  </div>
                  <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#ea580c] text-white flex items-center justify-center shadow-sm ring-2 ring-white">
                    <Calendar className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#ea580c]">
                    05 · Interviews
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    Schedule and Connect
                  </h3>
                  <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                    We facilitate interviews and discussions at your convenience.
                  </p>
                </div>
              </div>

              <div className="hidden lg:flex shrink-0 items-center justify-center w-8 text-[#ea580c]">
                <ArrowRight className="w-6 h-6" />
              </div>

              {/* Step 6 */}
              <div className="flex-1 w-full flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-full border-2 border-orange-100 overflow-hidden bg-slate-100">
                    <SafeImage
                      src={ASSETS.recruitmentTeam}
                      alt="Successful hiring and onboarding"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#ea580c] text-white flex items-center justify-center shadow-sm ring-2 ring-white">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#ea580c]">
                    06 · Outcome
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">Achieve Your Goals</h3>
                  <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                    Successfully hire top talent or secure the right career opportunity with Evolution Careers.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() =>
                  onOpenConsultation(
                    'Get Started with Evolution Careers',
                    'Employment & Workforce Hiring',
                    'Tell us whether you are hiring talent or exploring opportunities.'
                  )
                }
                className="inline-flex items-center justify-center bg-[#ea580c] hover:bg-[#c2410c] text-white font-semibold px-8 py-3.5 rounded-lg shadow-md transition-colors text-base gap-2 cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SIMPLE, EFFECTIVE HIRING PROCESS (4 STAGES) */}
      <section className="bg-[#faf8ff] py-14 md:py-16" id="process">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#4059aa] mb-2">
              HOW WE WORK
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#131b2e] text-balance">
              A Simple, Effective <span className="text-[#006194]">Hiring Process</span>
            </h2>
            <p className="text-base text-[#5a4138] mt-3 leading-relaxed">
              We handle the end-to-end workforce hiring process, so you can focus on your business.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: '01',
                title: 'Understand',
                desc: 'A comprehensive assessment of workforce requirements, role specifications, skill sets, location preferences, and hiring timelines.',
                bg: 'bg-[#006194]',
                iconColor: 'text-[#006194]',
                Icon: FileText,
              },
              {
                num: '02',
                title: 'Talents',
                desc: 'We identify and match qualified candidates from our network based on your specific workforce requirements, including lateral and third-party hiring.',
                bg: 'bg-[#cc4900]',
                iconColor: 'text-[#cc4900]',
                Icon: Users,
              },
              {
                num: '03',
                title: 'Profiling',
                desc: 'We conduct candidate interviews, evaluate their qualifications, and shortlist the best-fit talent to meet your specific hiring requirements.',
                bg: 'bg-[#4059aa]',
                iconColor: 'text-[#4059aa]',
                Icon: Link2,
              },
              {
                num: '04',
                title: 'Talent Integration',
                desc: 'Ongoing candidate follow-ups, employment experience feedback, and employer liaison to facilitate smooth workplace integration and sustained placement success.',
                bg: 'bg-[#007bb9]',
                iconColor: 'text-[#007bb9]',
                Icon: Calendar,
              },
            ].map((stage) => (
              <div key={stage.num} className="flex flex-col items-center text-center">
                <div
                  className={`w-14 h-14 rounded-full ${stage.bg} text-white flex items-center justify-center text-lg font-bold mb-5 tabular-nums shadow-sm`}
                >
                  {stage.num}
                </div>
                <div className={`w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center ${stage.iconColor} mb-4`}>
                  <stage.Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#131b2e] mb-2">{stage.title}</h3>
                <p className="text-sm text-[#5a4138] leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BUSINESSES CHOOSE US + RAGHAV MENON ENDORSEMENT */}
      <section className="bg-[#f2f3ff]/50 border-y border-slate-200/70 py-14 md:py-16" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#4059aa] mb-2">
              WHY CHOOSE US
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#131b2e] text-balance">
              Why Businesses Choose <span className="text-[#006194]">Evolution Careers</span>
            </h2>
            <p className="text-base text-[#5a4138] mt-2">
              A trusted partner for reliable, flexible, and efficient workforce solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  title: 'Lead with Clarity',
                  desc: 'Streamline recruitment operations, simplify workflows, and focus on strategic hiring decisions.',
                  Icon: Compass,
                  bg: 'bg-[#ffdbce]',
                  fg: 'text-[#a33900]',
                },
                {
                  title: 'Accelerate Onboarding',
                  desc: 'Simplify background verification and onboarding processes for faster, smoother candidate integration.',
                  Icon: Rocket,
                  bg: 'bg-[#dce1ff]',
                  fg: 'text-[#4059aa]',
                },
                {
                  title: 'Strengthen Connections',
                  desc: 'Foster collaboration, recognition, and workplace culture to improve employee engagement and retention.',
                  Icon: Users,
                  bg: 'bg-[#cce5ff]',
                  fg: 'text-[#006194]',
                },
                {
                  title: 'Turn Exits into Insights',
                  desc: 'Capture valuable feedback, preserve organizational knowledge, and ensure seamless employee transitions.',
                  Icon: BarChart3,
                  bg: 'bg-[#e2e7ff]',
                  fg: 'text-[#4059aa]',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="p-6 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-start"
                >
                  <div className={`w-11 h-11 rounded-xl ${card.bg} ${card.fg} flex items-center justify-center mb-4`}>
                    <card.Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#131b2e] mb-2">{card.title}</h3>
                  <p className="text-sm text-[#5a4138] leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 flex">
              <div className="p-8 sm:p-10 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-between w-full">
                <div>
                  <Quote className="w-10 h-10 text-[#cc4900] mb-5 opacity-80" />
                  <blockquote className="text-xl text-[#131b2e] italic leading-relaxed mb-8">
                    “Evolution Careers has been a reliable partner in helping us find the right manpower quickly and efficiently. Their support has significantly reduced our hiring effort and time.”
                  </blockquote>
                </div>
                <div className="flex items-center gap-4 pt-6 border-t border-slate-200">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#dce1ff] shrink-0">
                    <SafeImage
                      src={ASSETS.raghavMenon}
                      alt="Raghav Menon"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#131b2e]">Raghav Menon</h4>
                    <p className="text-xs font-semibold text-[#5a4138]">
                      Operations Head · Leading Logistics Company
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ONE NETWORK. TWO OPPORTUNITIES. */}
      <section className="bg-[#faf8ff] py-14 md:py-16" id="opportunities">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#4059aa] mb-2">
              WORK TOGETHER
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#131b2e] text-balance">
              One Network. <span className="text-[#006194]">Two Opportunities.</span>
            </h2>
            <p className="text-base text-[#5a4138] mt-3 leading-relaxed">
              Connecting businesses with qualified talent and job seekers with career opportunities through tailored recruitment and workforce solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* For Businesses */}
            <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden flex flex-col justify-between">
              <div className="p-8">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#ffdbce] flex items-center justify-center text-[#a33900]">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#131b2e]">For Businesses</h3>
                </div>
                <p className="text-sm text-[#5a4138] mb-6">
                  Get the right talent for your operational, project-based, or long-term workforce needs.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      'Request Manpower',
                      'Employment & Workforce Hiring',
                      'Share your hiring needs and receive pre-screened candidate shortlists.'
                    )
                  }
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#cc4900] hover:bg-[#a33900] text-white text-sm font-semibold transition-colors gap-2 mb-7 cursor-pointer"
                >
                  <span>Request Manpower</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <ul className="space-y-3 pt-5 border-t border-slate-100">
                  {[
                    'Fresher, Lateral & Third-Party Hiring',
                    'Pre-Screened Candidates',
                    'Faster Turnaround Time',
                    'Dedicated Support',
                    'Placement Events',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#131b2e]">
                      <Check className="w-4 h-4 text-[#cc4900] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="h-64 overflow-hidden border-t border-slate-100">
                <SafeImage
                  src={ASSETS.researchStrategy}
                  alt="For Businesses Consulting"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* For Candidates */}
            <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden flex flex-col justify-between">
              <div className="p-8">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#dce1ff] flex items-center justify-center text-[#4059aa]">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#131b2e]">For Candidates</h3>
                </div>
                <p className="text-sm text-[#5a4138] mb-6">
                  Join our workforce network and get access to verified job opportunities across multiple industries.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      'Register Your Profile',
                      'Candidate Profile Registration',
                      'Submit your background to receive regular job updates and interview invitations.'
                    )
                  }
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#4059aa] hover:bg-[#264191] text-white text-sm font-semibold transition-colors gap-2 mb-7 cursor-pointer"
                >
                  <span>Register Your Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <ul className="space-y-3 pt-5 border-t border-slate-100">
                  {[
                    'Wide Industry Opportunities',
                    'Join our Network',
                    'Regular Job Updates',
                    'Career Guidance Support',
                    'Career Opportunities',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#131b2e]">
                      <Check className="w-4 h-4 text-[#4059aa] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="h-64 overflow-hidden border-t border-slate-100">
                <SafeImage
                  src={ASSETS.placementGraduate}
                  alt="Ambitious young professional prepared for career opportunities"
                  className="w-full h-full object-cover object-[center_30%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-[#faf8ff] py-14 md:py-16" id="consultation">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="relative rounded-3xl bg-gradient-to-r from-[#131b2e] via-[#283044] to-[#4059aa] overflow-hidden shadow-xl p-10 lg:p-14 text-white">
            <div className="max-w-3xl">
              <p className="text-xs font-bold text-[#ffdbce] tracking-wider uppercase mb-3">
                TAKE THE NEXT STEP
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight text-balance">
                Let's Meet Your Workforce Requirements.
              </h2>
              <p className="text-base text-[#e2e7ff] mt-4 leading-relaxed max-w-2xl">
                Partner with Evolution Careers for reliable manpower solutions, or join our network to explore new opportunities.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      'Schedule Consultation',
                      'Employment & Workforce Hiring',
                      'Speak with our recruitment team about lateral or third-party staffing.'
                    )
                  }
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#cc4900] hover:bg-[#a33900] text-white text-sm font-semibold transition-colors gap-2 cursor-pointer"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('placements')}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  View Placement Record
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
