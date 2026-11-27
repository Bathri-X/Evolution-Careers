import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  User,
  Users,
  MessageSquare,
  BarChart3,
  Check,
  Search,
  Lightbulb,
  Settings,
  Zap,
  Award,
  Shield,
  Globe,
  ClipboardCheck,
  BookOpen,
  X,
  CheckCircle2,
  GraduationCap,
  Heart,
  Building2,
  FileText,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ASSETS } from '../data/assets';
import { COUNSELLING_SERVICES } from '../data/pagesData';
import { PageId } from '../types';

interface CounsellingPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (title: string, category?: string, subtitle?: string) => void;
}

export const CounsellingPage: React.FC<CounsellingPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [selectedService, setSelectedService] = useState<(typeof COUNSELLING_SERVICES)[number] | null>(
    null
  );
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    counsellingType: '',
    interest: '',
  });
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSelectAndScroll = (typeValue: string) => {
    setFormState((prev) => ({ ...prev, counsellingType: typeValue }));
    setSelectedService(null);
    document.getElementById('counselling-enquire')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim() || !formState.email.trim() || !formState.address.trim()) {
      setFormError('Please fill in all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'career':
        return <GraduationCap className="w-5 h-5" />;
      case 'student':
        return <Users className="w-5 h-5" />;
      case 'mental-health':
        return <Heart className="w-5 h-5" />;
      case 'business':
        return <Building2 className="w-5 h-5" />;
      case 'thesis':
        return <FileText className="w-5 h-5" />;
      default:
        return <Users className="w-5 h-5" />;
    }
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
          <span className="text-slate-700 font-semibold">Counselling Services</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-10 pb-16 bg-gradient-to-b from-blue-50/40 via-white to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-bold tracking-widest uppercase text-[#0d55cf]">
                COUNSELLING SERVICES
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0c2461] leading-[1.12] tracking-tight text-balance">
                Guidance for <span className="text-[#0d55cf]">A Brighter Future</span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                Our counselling services provide personalized guidance and practical direction to help students, professionals, and organizations make informed decisions and move confidently toward their goals.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#counselling-enquire"
                  className="inline-flex items-center gap-2 bg-[#f95716] hover:bg-[#e0470b] text-white px-7 py-3.5 rounded-lg font-bold text-sm sm:text-base shadow-md transition-colors"
                >
                  <span>Book a Counselling Session</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      'Talk to Our Experts',
                      'Counselling Services',
                      'Connect directly with a certified Evolution Careers counsellor.'
                    )
                  }
                  className="inline-flex items-center gap-2 bg-white border border-[#0d55cf] text-[#0d55cf] hover:bg-blue-50 px-6 py-3.5 rounded-lg font-bold text-sm sm:text-base transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Talk to Our Experts</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white min-h-[380px]">
                <SafeImage
                  src={ASSETS.counsellingSession}
                  alt="Empathetic career counsellor in an engaging one-on-one consultation"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-md border border-slate-100 rotate-2">
                  <div className="text-right font-handwriting text-[#0c2461] font-bold text-lg leading-tight">
                    <span className="block text-[#0d55cf]">Listen</span>
                    <span className="block">Understand</span>
                    <span className="block text-[#f95716]">Guide</span>
                    <span className="block text-[#0c2461]">Grow</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Value Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
            {[
              {
                title: 'Personalized Guidance',
                desc: 'Tailored to your goals',
                Icon: User,
                bg: 'bg-orange-100 text-[#f95716]',
              },
              {
                title: 'Expert Counsellors',
                desc: 'Experienced professionals',
                Icon: Users,
                bg: 'bg-blue-100 text-[#0d55cf]',
              },
              {
                title: 'Confidential & Supportive',
                desc: 'Safe and non-judgmental guidance',
                Icon: MessageSquare,
                bg: 'bg-pink-100 text-pink-600',
              },
              {
                title: 'Real Solutions',
                desc: 'Practical direction and actionable support',
                Icon: BarChart3,
                bg: 'bg-emerald-100 text-emerald-600',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-4 flex items-center gap-3.5 border border-slate-200/70 shadow-xs"
              >
                <div
                  className={`w-11 h-11 rounded-full ${item.bg} shrink-0 flex items-center justify-center`}
                >
                  <item.Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 leading-tight">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Counselling Services Grid */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-100" id="counselling-tracks">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0c2461] tracking-tight text-balance">
              Our <span className="text-[#0d55cf]">Counselling Services</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              We offer structured counselling and advisory services designed to support individuals, students, professionals, researchers, and organizations at important decision points.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COUNSELLING_SERVICES.map((svc) => (
              <article
                key={svc.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="h-52 relative">
                  <SafeImage
                    src={svc.image}
                    alt={svc.imageAlt}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                  <div
                    className={`absolute -bottom-5 left-6 w-11 h-11 rounded-full ${svc.accent} text-white flex items-center justify-center shadow-md border-2 border-white`}
                  >
                    {getServiceIcon(svc.id)}
                  </div>
                </div>
                <div className="p-6 pt-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{svc.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">{svc.summary}</p>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700 mb-6">
                      {svc.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#0d55cf] mt-0.5 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedService(svc)}
                    className="inline-flex items-center gap-1.5 text-[#f95716] hover:text-[#e0470b] font-bold text-sm self-start cursor-pointer"
                  >
                    <span>Know More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Stage Counselling Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold tracking-wider uppercase text-[#0d55cf] mb-2">
              STEP-BY-STEP JOURNEY
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0c2461] tracking-tight">
              Our <span className="text-[#0d55cf]">Counselling Process</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              A structured, five-stage counselling framework designed to transform uncertainty into clarity, actionable decisions, and meaningful progress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                stage: 'Stage 01 · Session 1',
                title: 'Understand & Empathize',
                desc: 'We listen carefully to your concerns, goals, background, strengths, and challenges before recommending a direction.',
                items: [
                  'Initial consultation',
                  'Goal & concern identification',
                  'Personal context assessment',
                  'Priority mapping',
                ],
                color: 'bg-blue-600',
                checkColor: 'text-[#0d55cf]',
                Icon: Search,
              },
              {
                stage: 'Stage 02 · Days 2–4',
                title: 'Comprehensive Assessment',
                desc: 'We evaluate relevant academic, professional, personal, and career factors to understand your current position and requirements.',
                items: [
                  'Strengths & skill assessment',
                  'Academic / professional review',
                  'Goals & preferences mapping',
                  'Gap identification',
                ],
                color: 'bg-[#f95716]',
                checkColor: 'text-[#f95716]',
                Icon: BarChart3,
              },
              {
                stage: 'Stage 03 · Week 2',
                title: 'Tailored Guidance',
                desc: 'We translate insights into practical options and recommendations aligned with your goals, capabilities, and future opportunities.',
                items: [
                  'Personalized recommendations',
                  'Decision support',
                  'Career / academic options',
                  'Action roadmap',
                ],
                color: 'bg-purple-600',
                checkColor: 'text-purple-600',
                Icon: Lightbulb,
              },
              {
                stage: 'Stage 04 · Continuous',
                title: 'Active Mentoring',
                desc: 'We provide ongoing guidance, accountability, and practical support as you implement your chosen plan.',
                items: [
                  'Implementation guidance',
                  'Progress reviews',
                  'Skill-development support',
                  'One-to-one mentoring',
                ],
                color: 'bg-teal-600',
                checkColor: 'text-teal-600',
                Icon: Settings,
              },
              {
                stage: 'Stage 05 · Milestone',
                title: 'Career Settlement',
                desc: 'We help you convert your decisions into measurable progress through continued career planning, preparation, and opportunity guidance.',
                items: [
                  'Career action plan',
                  'Next-step recommendations',
                  'Follow-up guidance',
                  'Long-term career support',
                ],
                color: 'bg-rose-500',
                checkColor: 'text-rose-500',
                Icon: Zap,
              },
            ].map((st) => (
              <div
                key={st.stage}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
                    {st.stage}
                  </p>
                  <div
                    className={`w-11 h-11 rounded-xl ${st.color} text-white flex items-center justify-center mb-4`}
                  >
                    <st.Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">{st.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{st.desc}</p>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Key Deliverables
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {st.items.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${st.checkColor}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Counselling Services + Proof Bar */}
      <section className="py-16 bg-slate-50/70 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-bold tracking-wider uppercase text-[#0d55cf] mb-2">
              THE EVOLUTION ADVANTAGE
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0c2461] tracking-tight">
              Why Choose Our <span className="text-[#0d55cf]">Counselling Services?</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              We combine structured assessment, practical career insight, personalized guidance, and ongoing mentorship to help you make clearer, more confident decisions.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="text-center md:border-r border-slate-100 p-2">
              <div className="text-2xl sm:text-3xl font-black text-[#0d55cf] tabular-nums">
                15,000+
              </div>
              <p className="text-xs text-slate-600 font-medium mt-1">Candidates Guided</p>
            </div>
            <div className="text-center md:border-r border-slate-100 p-2">
              <div className="text-2xl sm:text-3xl font-black text-[#f95716] tabular-nums">98%</div>
              <p className="text-xs text-slate-600 font-medium mt-1">Positive Satisfaction</p>
            </div>
            <div className="text-center md:border-r border-slate-100 p-2">
              <div className="text-2xl sm:text-3xl font-black text-purple-600 tabular-nums">25+</div>
              <p className="text-xs text-slate-600 font-medium mt-1">Certified Counsellors</p>
            </div>
            <div className="text-center p-2">
              <div className="text-2xl sm:text-3xl font-black text-emerald-600 tabular-nums">12+</div>
              <p className="text-xs text-slate-600 font-medium mt-1">Years of Advisory</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                meta: '10+ Yrs Exp · Relevant Expertise · Professional Guidance',
                title: 'Certified & Experienced Counsellors',
                desc: 'Work with qualified professionals who combine counselling expertise with practical academic and career knowledge.',
                Icon: Award,
                bg: 'bg-orange-100 text-[#f95716]',
              },
              {
                meta: '100% Custom · Data-Informed Planning · Goal-Based Guidance',
                title: '100% Tailored & Objective Guidance',
                desc: 'Recommendations are built around your individual goals, strengths, circumstances, and aspirations—not a one-size-fits-all approach.',
                Icon: Users,
                bg: 'bg-blue-100 text-[#0d55cf]',
              },
              {
                meta: 'Strict Privacy · Protected Conversations · Supportive Atmosphere',
                title: 'Confidential, Safe & Non-Judgmental',
                desc: 'A respectful environment where you can discuss concerns, decisions, and challenges openly with confidence.',
                Icon: Shield,
                bg: 'bg-teal-100 text-teal-600',
              },
              {
                meta: 'Market Driven · Industry-Aligned · Clear Roadmaps',
                title: 'Actionable, Practical Insights',
                desc: 'We translate complex decisions into clear options, realistic priorities, and practical next steps.',
                Icon: Globe,
                bg: 'bg-purple-100 text-purple-600',
              },
              {
                meta: 'Beyond 1 Session · Decision Support · Ongoing Check-Ins',
                title: 'Continuous Post-Session Support',
                desc: 'Our support can continue beyond the initial session through follow-ups, progress reviews, and implementation guidance.',
                Icon: ClipboardCheck,
                bg: 'bg-pink-100 text-rose-500',
              },
              {
                meta: 'All Disciplines · School to Executive · Global Perspectives',
                title: 'Multi-Disciplinary Expertise',
                desc: 'Access guidance across academic, career, professional, research, and organizational needs through a connected advisory approach.',
                Icon: BookOpen,
                bg: 'bg-emerald-100 text-emerald-600',
              },
            ].map((adv) => (
              <div
                key={adv.title}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl ${adv.bg} flex items-center justify-center mb-4`}
                  >
                    <adv.Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {adv.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{adv.desc}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-500">
                  {adv.meta}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner + Direct Enquiry Form */}
      <section className="py-16 bg-white" id="counselling-enquire">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 bg-[#0b1b3d] rounded-3xl overflow-hidden text-white flex flex-col justify-between shadow-xl">
              <div className="p-8 sm:p-10">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                  Your Goals. <br />
                  Our <span className="text-sky-400">Guidance.</span>
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-4 max-w-md">
                  No matter where you are in your journey—student, professional, business leader, or researcher—our counselling services help you gain clarity, build confidence, and take the next step with purpose.
                </p>
                <div className="mt-8">
                  <a
                    href="#counselling-tracks"
                    className="inline-flex items-center gap-2 bg-[#f95716] hover:bg-[#e0470b] text-white px-7 py-3 rounded-lg font-bold text-sm transition-colors"
                  >
                    <span>Explore Counselling Tracks</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                <SafeImage
                  src={ASSETS.digitalSpecialist}
                  alt="Confident young professional holding analytics tablet"
                  className="w-full h-full object-cover object-[center_28%] brightness-105 contrast-[1.03]"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to bottom, #0b1b3d 0%, rgba(11,27,61,0.45) 14%, rgba(11,27,61,0) 32%)',
                  }}
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-center">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0c2461]">
                    Counselling Enquiry Submitted
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, {formState.name}. An expert counsellor will contact you at {formState.phone} or {formState.email} to confirm your session.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        phone: '',
                        email: '',
                        address: '',
                        counsellingType: '',
                        interest: '',
                      });
                    }}
                    className="px-6 py-2.5 rounded-lg bg-[#0d55cf] text-white text-sm font-bold cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-extrabold text-[#0c2461] mb-2">
                    Enquire About Counselling Services
                  </h3>
                  <p className="text-slate-600 text-sm mb-6">
                    Tell us what you need guidance with, and our team will help you identify the right counselling pathway.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Enter your full name"
                          className="w-full text-sm px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#0d55cf] focus:ring-1 focus:ring-[#0d55cf] outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Phone / Mobile <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          placeholder="Enter your phone number"
                          className="w-full text-sm px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#0d55cf] focus:ring-1 focus:ring-[#0d55cf] outline-none"
                          required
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
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="Enter your email address"
                          className="w-full text-sm px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#0d55cf] focus:ring-1 focus:ring-[#0d55cf] outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formState.address}
                          onChange={(e) => setFormState({ ...formState, address: e.target.value })}
                          placeholder="Enter your city / address"
                          className="w-full text-sm px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#0d55cf] focus:ring-1 focus:ring-[#0d55cf] outline-none"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Counselling Type
                        </label>
                        <select
                          value={formState.counsellingType}
                          onChange={(e) =>
                            setFormState({ ...formState, counsellingType: e.target.value })
                          }
                          className="w-full text-sm px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#0d55cf] focus:ring-1 focus:ring-[#0d55cf] outline-none bg-white"
                        >
                          <option value="">Select counselling type</option>
                          <option value="career">Career Counselling</option>
                          <option value="student">Student Counselling</option>
                          <option value="mental-health">Mental Health &amp; Career Counselling</option>
                          <option value="business">Business Counselling</option>
                          <option value="thesis">Thesis &amp; Research Counselling</option>
                          <option value="other">Other Sector Counselling</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Area of Interest
                        </label>
                        <select
                          value={formState.interest}
                          onChange={(e) =>
                            setFormState({ ...formState, interest: e.target.value })
                          }
                          className="w-full text-sm px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#0d55cf] focus:ring-1 focus:ring-[#0d55cf] outline-none bg-white"
                        >
                          <option value="">Select your area of interest</option>
                          <option value="higher-education">Higher Education Guidance</option>
                          <option value="career-transition">Career Transition / Pivot</option>
                          <option value="study-abroad">Education Abroad</option>
                          <option value="skill-development">Skill &amp; Talent Development</option>
                          <option value="academic-research">Academic &amp; Thesis Research</option>
                          <option value="corporate-growth">Leadership &amp; Business Strategy</option>
                        </select>
                      </div>
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                        {formError}
                      </p>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full bg-[#f95716] hover:bg-[#e0470b] text-white py-3.5 px-6 rounded-lg font-bold text-base shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Counselling Track Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            <button
              type="button"
              aria-label="Close service details"
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0d55cf] mb-1">
              Counselling Track Overview
            </p>
            <h3 className="text-2xl font-extrabold text-[#0c2461] mb-3">{selectedService.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">{selectedService.overview}</p>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Expected Session Outcomes
            </h4>
            <ul className="space-y-2 mb-6">
              {selectedService.outcomes.map((out) => (
                <li key={out} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleSelectAndScroll(selectedService.id)}
                className="px-5 py-2.5 rounded-lg bg-[#f95716] hover:bg-[#e0470b] text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
              >
                <span>Enquire for This Track</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
