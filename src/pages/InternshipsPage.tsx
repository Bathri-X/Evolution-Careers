import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  GraduationCap,
  Briefcase,
  Award,
  Sparkles,
  FileCheck2,
  Building2,
  Users,
  Compass,
  Laptop,
  BookOpen,
  ShieldCheck,
  Home,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ASSETS } from '../data/assets';
import { INTERNSHIP_DOMAINS } from '../data/pagesData';
import { PageId } from '../types';

interface InternshipsPageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenConsultation: (title: string, category?: string, subtitle?: string) => void;
}

const DOMAIN_CATEGORIES = [
  'All',
  'Technology',
  'Engineering',
  'Creative & Business',
  'Healthcare',
] as const;

const INTERNSHIP_DURATIONS = [
  {
    id: '15-days',
    label: '15 Days',
    tier: 'Short-Term',
    desc: 'Intensive industrial orientation, tool exposure, and mini-project Sprint for semester breaks.',
  },
  {
    id: '1-month',
    label: '1 Month',
    tier: 'Foundation',
    desc: 'Structured fundamentals, guided lab exercises, and verified completion certificate.',
  },
  {
    id: '3-months',
    label: '3 Months',
    tier: 'Industry Experience',
    desc: 'Live client/capstone project delivery, mentor code reviews, and resume integration.',
  },
  {
    id: '6-months',
    label: '6 Months',
    tier: 'Advanced Experience',
    desc: 'Deep functional ownership, cross-team collaboration, and Pre-Placement Offer (PPO) pathway.',
  },
  {
    id: '1-year',
    label: '1 Year',
    tier: 'Extended Engagement',
    desc: 'Full apprenticeship immersion embedded with partner teams and dedicated placement tracking.',
  },
] as const;

const ACCENT_MAP: Record<string, { badge: string; dot: string; btn: string }> = {
  blue: {
    badge: 'bg-blue-50 text-[#0d55cf]',
    dot: 'text-[#0d55cf]',
    btn: 'bg-[#0d55cf] hover:bg-[#093e9a] text-white',
  },
  emerald: {
    badge: 'bg-emerald-50 text-emerald-700',
    dot: 'text-emerald-600',
    btn: 'bg-emerald-700 hover:bg-emerald-800 text-white',
  },
  amber: {
    badge: 'bg-amber-50 text-amber-800',
    dot: 'text-amber-600',
    btn: 'bg-amber-700 hover:bg-amber-800 text-white',
  },
  rose: {
    badge: 'bg-rose-50 text-rose-700',
    dot: 'text-rose-600',
    btn: 'bg-rose-700 hover:bg-rose-800 text-white',
  },
  purple: {
    badge: 'bg-purple-50 text-purple-700',
    dot: 'text-purple-600',
    btn: 'bg-purple-700 hover:bg-purple-800 text-white',
  },
  pink: {
    badge: 'bg-pink-50 text-pink-700',
    dot: 'text-pink-600',
    btn: 'bg-pink-700 hover:bg-pink-800 text-white',
  },
  sky: {
    badge: 'bg-sky-50 text-sky-700',
    dot: 'text-sky-600',
    btn: 'bg-sky-700 hover:bg-sky-800 text-white',
  },
  indigo: {
    badge: 'bg-indigo-50 text-indigo-700',
    dot: 'text-indigo-600',
    btn: 'bg-indigo-700 hover:bg-indigo-800 text-white',
  },
  orange: {
    badge: 'bg-orange-50 text-[#cc4900]',
    dot: 'text-[#cc4900]',
    btn: 'bg-[#cc4900] hover:bg-[#a33900] text-white',
  },
};

export const InternshipsPage: React.FC<InternshipsPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [activeCategory, setActiveCategory] = useState<(typeof DOMAIN_CATEGORIES)[number]>('All');
  const [selectedDuration, setSelectedDuration] = useState<string>('3 Months · Industry Experience');

  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    educationType: 'Undergraduate (UG)',
    qualification: '',
    trainingType: 'Offline / Campus Immersion',
    domain: 'Information Technology (IT) & Software',
    duration: '3 Months · Industry Experience',
  });
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filteredDomains =
    activeCategory === 'All'
      ? INTERNSHIP_DOMAINS
      : INTERNSHIP_DOMAINS.filter((d) => d.category === activeCategory);

  const activeDurationObj =
    INTERNSHIP_DURATIONS.find((d) => `${d.label} · ${d.tier}` === selectedDuration) ||
    INTERNSHIP_DURATIONS[2];

  const handleSelectDuration = (label: string, tier: string) => {
    const formatted = `${label} · ${tier}`;
    setSelectedDuration(formatted);
    setFormState((prev) => ({ ...prev, duration: formatted }));
  };

  const handleApplyDomain = (domainTitle: string) => {
    setFormState((prev) => ({ ...prev, domain: domainTitle }));
    setSubmitted(false);
    document.getElementById('internship-enquire')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formState.fullName.trim() ||
      !formState.phone.trim() ||
      !formState.email.trim() ||
      !formState.address.trim()
    ) {
      setFormError('Please fill in all required fields marked with *.');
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
          <span className="text-slate-700 font-semibold">Internships</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-10 pb-16 bg-gradient-to-b from-blue-50/50 via-white to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-bold tracking-widest uppercase text-[#0d55cf]">
                INTERNSHIP PROGRAMS
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0c2461] leading-[1.12] tracking-tight text-balance">
                From Learning to a <span className="text-[#0d55cf]">Successful Career</span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                Gain practical industry exposure, build job-ready skills, work on live workflows, and move smoothly from structured internships into full-time employment.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('internship-enquire')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#0d55cf] hover:bg-[#093e9a] text-white text-sm font-semibold transition-colors shadow-sm gap-2 cursor-pointer"
                >
                  <span>Apply for Internship</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('internship-journey')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-slate-300 bg-white text-[#131b2e] hover:bg-slate-50 text-sm font-semibold transition-colors gap-2 cursor-pointer"
                >
                  <span>Get Guidance</span>
                  <ArrowRight className="w-4 h-4 text-[#0d55cf]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex flex-col">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 min-h-[360px] lg:min-h-[430px] flex-1">
                <SafeImage
                  src={ASSETS.internshipStudents}
                  alt="University interns collaborating on real-world industry assignments"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0c2461]/80 via-[#0c2461]/30 to-transparent" />
                <div className="absolute top-6 left-6 right-6">
                  <p className="font-handwriting text-3xl sm:text-4xl text-white drop-shadow-md leading-tight">
                    Learn · Build · Grow · Get Placed
                  </p>
                </div>
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-xl p-4 border border-slate-200/80 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0d55cf]">
                      10+ Industry Domains
                    </p>
                    <p className="text-sm font-bold text-[#131b2e]">
                      Pre-Final, Final-Year &amp; Graduate Tracks
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('internship-domains')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="px-3.5 py-2 rounded-lg bg-[#0c2461] text-white text-xs font-semibold hover:bg-[#0d55cf] transition-colors shrink-0 cursor-pointer"
                  >
                    Browse Tracks
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 5-Item Value Strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                title: 'Job-Ready Experience',
                desc: 'Real toolsets & project workflows',
                Icon: Briefcase,
              },
              {
                title: 'Expert Mentorship',
                desc: 'Guidance from active practitioners',
                Icon: Users,
              },
              {
                title: 'Certificate & Docs',
                desc: 'Verified letters & project records',
                Icon: FileCheck2,
              },
              {
                title: 'Internship Opportunities',
                desc: '10 core & emerging domains',
                Icon: Compass,
              },
              {
                title: 'Support Until Placed',
                desc: 'Pre-placement to full-time conversion',
                Icon: ShieldCheck,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0d55cf] flex items-center justify-center shrink-0">
                  <item.Icon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#131b2e] leading-snug">{item.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7-Step Internship Journey */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200/70" id="internship-journey">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0d55cf] mb-2">
              THE INTERNSHIP JOURNEY
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2461] text-balance">
              A Structured Path From Day One to <span className="text-[#0d55cf]">Full-Time Career</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: '01',
                title: 'Registration',
                desc: 'Submit your academic profile, preferred domain, and availability window.',
              },
              {
                step: '02',
                title: 'Profile Review & Goal Identification',
                desc: 'Counselors assess your strengths and align the right technical or business track.',
              },
              {
                step: '03',
                title: 'Pre-Internship Preparation',
                desc: 'Foundational refresher sessions, tool setup, and workplace etiquette briefing.',
              },
              {
                step: '04',
                title: 'Internship Experience',
                desc: 'Execute real project deliverables alongside mentor check-ins and reviews.',
              },
              {
                step: '05',
                title: 'Pre-Placement Opportunity',
                desc: 'Performance evaluation for direct pre-placement interviews with hiring partners.',
              },
              {
                step: '06',
                title: 'Convert to Full-Time',
                desc: 'Transition seamlessly into confirmed full-time offers upon successful completion.',
              },
              {
                step: '07',
                title: 'Career Support',
                desc: 'Continued interview scheduling and placement follow-ups until you settle in a job.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-extrabold text-[#cc4900] uppercase tracking-wider mb-2 tabular-nums">
                    Step {item.step}
                  </span>
                  <h3 className="text-base font-bold text-[#0c2461] mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
            <div className="p-6 rounded-2xl bg-[#0c2461] text-white flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-200 mb-2">
                  READY TO START?
                </p>
                <h3 className="text-lg font-bold leading-snug mb-2">
                  Get matched to your ideal track
                </h3>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Speak with an internship advisor to choose the best duration and schedule.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenConsultation(
                    'Internship Guidance Call',
                    'Internship Advisory',
                    'Get help picking the right internship duration and domain for your semester.'
                  )
                }
                className="mt-4 inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#cc4900] hover:bg-[#a33900] text-white text-xs font-bold gap-1.5 cursor-pointer"
              >
                <span>Talk to Advisor</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility & Duration Split */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Who Can Apply */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0d55cf] mb-2">
                ELIGIBILITY
              </p>
              <h2 className="text-3xl font-bold text-[#0c2461] text-balance">
                Who Can Apply?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Designed for learners across academic streams seeking real workplace readiness.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Engineering',
                  desc: 'B.E. / B.Tech / M.E. / Diploma across CSE, IT, ECE, EEE, Mech & Civil.',
                  Icon: Laptop,
                },
                {
                  title: 'Arts & Commerce',
                  desc: 'B.Sc, B.Com, BBA, BCA & M.Sc graduates building job skills.',
                  Icon: BookOpen,
                },
                {
                  title: "MBA & Master's",
                  desc: 'PG students specializing in HR, Finance, Analytics & Marketing.',
                  Icon: GraduationCap,
                },
                {
                  title: 'Business & Management',
                  desc: 'Aspiring strategists, analysts, and client relationship trainees.',
                  Icon: Building2,
                },
                {
                  title: 'Pharmacy & Healthcare',
                  desc: 'B.Pharm, M.Pharm, Biotech, Nursing & Life Sciences learners.',
                  Icon: ShieldCheck,
                },
                {
                  title: 'Other Disciplines',
                  desc: 'Fresh graduates & career-switchers preparing for industry entry.',
                  Icon: Sparkles,
                },
              ].map((elig) => (
                <div
                  key={elig.title}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-[#0d55cf] flex items-center justify-center shrink-0">
                    <elig.Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0c2461]">{elig.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{elig.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Duration Selector & Final Year Focus */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-2 text-[#0d55cf] mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">
                  INTERNSHIP DURATION
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[#0c2461] mb-4">
                Choose a Timeline That Fits Your Academic Schedule
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {INTERNSHIP_DURATIONS.map((dur) => {
                  const fullName = `${dur.label} · ${dur.tier}`;
                  const active = selectedDuration === fullName;
                  return (
                    <button
                      key={dur.id}
                      type="button"
                      onClick={() => handleSelectDuration(dur.label, dur.tier)}
                      className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0c2461] text-white border-[#0c2461] shadow-sm'
                          : 'bg-white text-[#131b2e] border-slate-200 hover:border-[#0d55cf]'
                      }`}
                    >
                      <span className="block text-sm font-extrabold tabular-nums">{dur.label}</span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          active ? 'text-blue-200' : 'text-slate-500'
                        }`}
                      >
                        {dur.tier}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-white border border-blue-100">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0d55cf] mb-1">
                  Selected: {selectedDuration}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeDurationObj.desc}
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c2461] to-[#1e3a8a] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-300 mb-2">
                FINAL-YEAR TRACK
              </p>
              <h3 className="text-xl font-bold mb-3">
                Special Focus for Pre-Final &amp; Final-Year Students
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  'Industry Projects',
                  'Skill Development',
                  'Resume & Profile',
                  'Pre-Placement Support',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-orange-300 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-blue-100 leading-relaxed">
                Aligned with university academic credit norms, weekly logbooks, project viva reviews, and direct campus placement readiness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Internship Domains Filterable Grid */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200/70" id="internship-domains">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0d55cf] mb-2">
                PRACTICAL DOMAINS
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0c2461] text-balance">
                Explore Internship Domains
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
                Filter across our 10 specialized tracks and apply directly with your chosen domain pre-selected.
              </p>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter internship domains">
              {DOMAIN_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0c2461] text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0d55cf] hover:text-[#0d55cf]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDomains.map((domain) => {
              const tone = ACCENT_MAP[domain.accent] || ACCENT_MAP.blue;
              return (
                <div
                  key={domain.id}
                  className="rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <SafeImage
                        src={domain.image}
                        alt={domain.title}
                        className={`w-full h-full object-cover ${
                          domain.id === 'healthcare' ? 'object-center' : 'object-[center_20%]'
                        }`}
                      />
                      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-white bg-black/55 backdrop-blur-xs px-2.5 py-1 rounded">
                          {domain.category}
                        </span>
                        {domain.featuredLabel && (
                          <span className="text-[11px] font-bold text-orange-200 drop-shadow-xs">
                            {domain.featuredLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-bold text-[#0c2461] leading-snug">
                        {domain.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-0.5">
                        {domain.subtitle}
                      </p>
                      <p className="text-sm text-slate-600 mt-3 leading-relaxed">{domain.desc}</p>

                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                          Key Tracks
                        </p>
                        <ul className="grid grid-cols-1 gap-1.5">
                          {domain.tracks.slice(0, 6).map((t) => (
                            <li
                              key={t}
                              className="flex items-center gap-2 text-xs text-slate-700 font-medium"
                            >
                              <Check className={`w-3.5 h-3.5 shrink-0 ${tone.dot}`} />
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 bg-slate-50/50 space-y-3">
                    <p className="text-xs text-slate-600">
                      <span className="font-bold text-[#0c2461]">Tools:</span> {domain.tools}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleApplyDomain(domain.title)}
                      className={`w-full py-2.5 px-4 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer ${tone.btn}`}
                    >
                      <span>Apply for This Track</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Internship Split Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 h-[400px]">
              <SafeImage
                src={ASSETS.studentCampus}
                alt="Confident student stepping from campus learning to corporate projects"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c2461]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-handwriting text-3xl text-orange-300 leading-tight">
                  Practical Experience · Real Skills · Brighter Careers
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0d55cf] mb-2">
                WHY AN INTERNSHIP MATTERS
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0c2461] text-balance">
                More Than a Line on Your Resume
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                Employers hire candidates who can contribute from week one. Our internships bridge classroom concepts and real production demands.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Industry-Relevant Work Culture',
                  desc: 'Experience sprint standups, task tracking, documentation, and real team collaboration.',
                },
                {
                  title: 'Career-Ready Skills',
                  desc: 'Build demonstrable proficiency with the frameworks and tools recruiters test for.',
                },
                {
                  title: 'Work on Live Projects',
                  desc: 'Deliver functional modules, case analyses, and portfolio artifacts you can present.',
                },
                {
                  title: 'Improve Employment Prospects',
                  desc: 'Stand out in campus and lateral interviews with verified practical tenure.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200/80"
                >
                  <h3 className="text-base font-bold text-[#0c2461] mb-1.5">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Benefit Grids */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              kicker: "WHAT YOU'LL LEARN",
              Icon: BookOpen,
              items: [
                'Core domain workflows & toolchains',
                'Project scoping & execution sprints',
                'Quality checks & reporting standards',
                'Technical presentation & documentation',
              ],
            },
            {
              kicker: 'BENEFITS FOR STUDENTS',
              Icon: Award,
              items: [
                'Verified internship completion certificate',
                'Project portfolio & GitHub/case proofs',
                'Pre-placement mock interviews',
                'Direct access to partner hiring drives',
              ],
            },
            {
              kicker: 'BENEFITS FOR ORGANIZATIONS',
              Icon: Building2,
              items: [
                'Trained project-ready interns',
                'Zero screening overhead for shortlists',
                'Evaluate talent before full-time offers',
                'Flexible 15-day to 1-year engagements',
              ],
            },
            {
              kicker: 'ACCOMMODATION SUPPORT',
              Icon: Home,
              items: [
                'Guidance for outstation interns',
                'Verified hostel & PG partner options',
                'Safe commuter-friendly locations',
                'Campus-to-city onboarding orientation',
              ],
            },
          ].map((col) => (
            <div
              key={col.kicker}
              className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0d55cf] flex items-center justify-center shrink-0">
                  <col.Icon className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0c2461]">
                  {col.kicker}
                </h3>
              </div>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                    <Check className="w-4 h-4 text-[#cc4900] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Enquiry Section */}
      <section className="py-16 bg-white" id="internship-enquire">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Dark Navy Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#0c2461] text-white overflow-hidden flex flex-col justify-between shadow-xl">
            <div className="h-56 overflow-hidden relative">
              <SafeImage
                src={ASSETS.placementGraduate}
                alt="Graduate moving from internship to full-time employment"
                className="w-full h-full object-cover object-[center_30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c2461] via-[#0c2461]/40 to-transparent" />
            </div>
            <div className="p-8 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
                  CAREER COMMITMENT
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-balance">
                  We Stay With You Until You Settle in a Job
                </h2>
                <p className="text-sm text-blue-100 leading-relaxed">
                  Your internship is the beginning. Your career is the goal. From day-one onboarding through final placement offers, our mentors track every milestone with you.
                </p>
              </div>
              <div className="pt-4 border-t border-white/15 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-xl font-extrabold text-white tabular-nums">10+</p>
                  <p className="text-blue-200">Core Industry Domains</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-orange-300 tabular-nums">15D – 1Y</p>
                  <p className="text-blue-200">Flexible Durations</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 rounded-3xl bg-slate-50 border border-slate-200/80 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-[#0c2461] mb-1">Enquire About Internship</h2>
            <p className="text-sm text-slate-600 mb-6">
              Select your preferred domain and schedule. Our academic &amp; placement coordinators will respond within 24 hours.
            </p>

            {submitted ? (
              <div className="bg-white rounded-2xl border border-emerald-200 p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0c2461]">
                  Internship Application Received
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-[#0c2461]">{formState.fullName}</span>. Your application for{' '}
                  <span className="font-semibold text-[#0d55cf]">{formState.domain}</span> ({formState.duration}) has been logged. Our coordinator will reach out at {formState.phone}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-lg bg-[#0c2461] text-white text-xs font-bold hover:bg-[#0d55cf] transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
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
                      placeholder="Enter your full name"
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
                      Address / City <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.address}
                      onChange={(e) => setFormState({ ...formState, address: e.target.value })}
                      placeholder="City, State"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Education Type
                    </label>
                    <select
                      value={formState.educationType}
                      onChange={(e) =>
                        setFormState({ ...formState, educationType: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf]"
                    >
                      <option>Undergraduate (UG)</option>
                      <option>Postgraduate (PG)</option>
                      <option>Diploma / Polytechnic</option>
                      <option>Recent Graduate / Job Seeker</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Current Qualification
                    </label>
                    <input
                      type="text"
                      value={formState.qualification}
                      onChange={(e) =>
                        setFormState({ ...formState, qualification: e.target.value })
                      }
                      placeholder="e.g., B.E. CSE Final Year, MBA HR"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Preferred Training Type
                    </label>
                    <select
                      value={formState.trainingType}
                      onChange={(e) =>
                        setFormState({ ...formState, trainingType: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf]"
                    >
                      <option>Offline / Campus Immersion</option>
                      <option>Live Online Instructor-Led</option>
                      <option>Hybrid (Project + Lab)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Preferred Duration
                    </label>
                    <select
                      value={formState.duration}
                      onChange={(e) => setFormState({ ...formState, duration: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf]"
                    >
                      {INTERNSHIP_DURATIONS.map((d) => {
                        const val = `${d.label} · ${d.tier}`;
                        return (
                          <option key={d.id} value={val}>
                            {val}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Preferred Internship Domain
                  </label>
                  <select
                    value={formState.domain}
                    onChange={(e) => setFormState({ ...formState, domain: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0d55cf]/20 focus:border-[#0d55cf]"
                  >
                    {INTERNSHIP_DOMAINS.map((d) => (
                      <option key={d.id} value={d.title}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#0d55cf] hover:bg-[#093e9a] text-white text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Internship Application</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
