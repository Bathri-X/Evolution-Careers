import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Compass,
  Lightbulb,
  BarChart3,
  Headphones,
  Settings,
  Share2,
  TrendingUp,
  Target,
  Megaphone,
  FileText,
  Search,
  Play,
  UserCheck,
  Globe,
  BarChart2,
  Mail,
  Sparkles,
  Laptop,
  Store,
  Building2,
  GraduationCap,
  Trophy,
  Check,
  CheckCircle2,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ASSETS } from '../data/assets';
import { DIGITAL_SERVICES_GRID } from '../data/pagesData';
import { PageId } from '../types';

interface DigitalServicesPageProps {
  onNavigate: (page: PageId) => void;
}

const getServiceCardIcon = (id: string) => {
  switch (id) {
    case 'smm':
      return <Share2 className="w-5 h-5" />;
    case 'seo':
      return <TrendingUp className="w-5 h-5" />;
    case 'sem':
      return <Target className="w-5 h-5" />;
    case 'ads':
    case 'digital-marketing':
      return <Megaphone className="w-5 h-5" />;
    case 'content':
      return <FileText className="w-5 h-5" />;
    case 'keyword':
      return <Search className="w-5 h-5" />;
    case 'youtube':
      return <Play className="w-5 h-5" />;
    case 'leads':
      return <UserCheck className="w-5 h-5" />;
    case 'meta':
      return <Globe className="w-5 h-5" />;
    case 'analytics':
      return <BarChart2 className="w-5 h-5" />;
    case 'email':
      return <Mail className="w-5 h-5" />;
    case 'ai-marketing':
    case 'web-design':
      return <Sparkles className="w-5 h-5" />;
    case 'web-dev':
      return <Laptop className="w-5 h-5" />;
    default:
      return <Compass className="w-5 h-5" />;
  }
};

const COLOR_MAP: Record<string, string> = {
  pink: 'bg-pink-50 text-pink-600 group-hover:bg-pink-600 group-hover:text-white',
  orange: 'bg-orange-50 text-[#f05a28] group-hover:bg-[#f05a28] group-hover:text-white',
  blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
  purple: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white',
  amber: 'bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white',
  rose: 'bg-rose-50 text-rose-500 group-hover:bg-rose-500 group-hover:text-white',
  emerald: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
};

export const DigitalServicesPage: React.FC<DigitalServicesPageProps> = ({ onNavigate }) => {
  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    email: '',
    businessType: '',
    serviceInterested: '',
    projectDetails: '',
  });
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectServiceAndScroll = (serviceId: string) => {
    const mapToOption: Record<string, string> = {
      'web-design': 'web-design',
      'web-dev': 'web-dev',
      'digital-marketing': 'digital-marketing',
      smm: 'smm',
      seo: 'seo',
      sem: 'sem',
      ads: 'ads',
      content: 'content',
      keyword: 'keyword',
      youtube: 'youtube',
      leads: 'leads',
      meta: 'meta',
      analytics: 'analytics',
      email: 'email',
      'ai-marketing': 'ai-marketing',
      'ui-ux': 'web-design',
    };
    setFormState((prev) => ({
      ...prev,
      serviceInterested: mapToOption[serviceId] || 'all',
    }));
    document.getElementById('digital-enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.phone.trim() || !formState.email.trim()) {
      setFormError('Please fill in your name, phone number, and email address.');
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
    <div className="bg-[#fbfcfe]">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="bg-slate-50/80 border-b border-slate-100 py-3">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center gap-2 text-xs font-medium text-slate-500">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-blue-600 transition-colors cursor-pointer"
          >
            Home
          </button>
          <span aria-hidden="true">›</span>
          <span className="text-blue-600 font-semibold">Digital Services</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-10 pb-16 bg-gradient-to-b from-sky-50/50 via-white to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                DIGITAL SERVICES
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-slate-900 leading-[1.12] tracking-tight text-balance">
                Turn Your Ideas into <span className="text-[#0d6efd]">Digital Success</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Our digital services help businesses strengthen their online presence, build credible brands, reach the right audience, and create measurable opportunities for sustainable growth.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#digital-enquiry-form"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#f05a28] hover:bg-[#d94918] text-white text-sm font-bold shadow-md transition-colors"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#digital-solutions-grid"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:text-blue-600 hover:border-blue-300 text-sm font-bold shadow-xs transition-colors"
                >
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  <span>Explore 16 Solutions</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-100 min-h-[360px]">
                <SafeImage
                  src={ASSETS.digitalAgency}
                  alt="Digital services agency team collaborating on strategy and web design"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-md border border-white/70 hidden sm:block">
                  <p className="font-handwriting text-xl lg:text-2xl text-blue-700 font-bold leading-tight text-right">
                    Ideas
                    <br />
                    <span className="text-orange-500">Design</span>
                    <br />
                    Content
                    <br />
                    <span className="text-emerald-600">Strategy</span>
                    <br />
                    Growth
                  </p>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 text-xs font-bold text-slate-800">
                  <span className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-sm">
                    Web Design &amp; Development
                  </span>
                  <span className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-sm">
                    Search Engine Optimization
                  </span>
                  <span className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-sm text-emerald-700 tabular-nums">
                    Conversion Growth +38%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Feature Strip */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Strategic Digital Approach',
                sub: 'Goal-Driven Planning',
                Icon: Compass,
                cls: 'bg-orange-50 border-orange-100 text-[#f05a28]',
              },
              {
                title: 'Creative & Professional Execution',
                sub: 'Quality-First Delivery',
                Icon: Lightbulb,
                cls: 'bg-amber-50 border-amber-100 text-amber-600',
              },
              {
                title: 'Real-World Digital Growth',
                sub: 'Business-Focused Results',
                Icon: BarChart3,
                cls: 'bg-emerald-50 border-emerald-100 text-emerald-600',
              },
              {
                title: 'End-to-End Support',
                sub: 'From Strategy to Scale',
                Icon: Headphones,
                cls: 'bg-purple-50 border-purple-100 text-purple-600',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs flex items-center gap-4"
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.cls}`}
                >
                  <item.Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 leading-tight">{item.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Strong Online Presence */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                A STRONG DIGITAL PRESENCE
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight text-balance">
                A Strong Online Presence Creates{' '}
                <span className="text-[#0d6efd]">Real Opportunities</span>
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Before people visit your business, they often discover you online. We build digital experiences that make your brand easier to find, easier to trust, and easier to choose—across search, social, websites, and other digital touchpoints.
              </p>
              <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-200/70 flex gap-4 items-start">
                <div className="w-11 h-11 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Our Approach</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    We combine strategy, audience understanding, creative execution, technology, and performance insights to create digital solutions that attract attention and advance practical business results.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900 p-3">
                <SafeImage
                  src={ASSETS.digitalAgency}
                  alt="Digital Analytics Dashboard on Laptop Screen"
                  className="rounded-2xl w-full object-cover aspect-[16/10]"
                />
                <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-slate-300 py-1">
                  <span>Website</span>
                  <span aria-hidden="true">·</span>
                  <span>SEO</span>
                  <span aria-hidden="true">·</span>
                  <span>Social Media</span>
                  <span aria-hidden="true">·</span>
                  <span>Content</span>
                  <span aria-hidden="true">·</span>
                  <span>Digital Marketing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 16 Complete Digital Services Grid */}
      <section
        id="digital-solutions-grid"
        className="py-16 bg-[#f8fafc] border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
              OUR DIGITAL SERVICES
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight text-balance">
              Complete Digital Solutions <span className="text-[#0d6efd]">for Your Growth</span>
            </h2>
            <p className="text-slate-600 text-base mt-3">
              From strategy and planning to design, content, marketing, and ongoing optimization, we provide end-to-end digital services built around your business objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIGITAL_SERVICES_GRID.map((item) => (
              <div
                key={item.id}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-blue-300 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-colors ${
                      COLOR_MAP[item.color] || COLOR_MAP.blue
                    }`}
                  >
                    {getServiceCardIcon(item.id)}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-5">{item.desc}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => selectServiceAndScroll(item.id)}
                    className="text-blue-600 hover:text-blue-800 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Request Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Core Service Pillars */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
              CORE SERVICE PILLARS
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight text-balance">
              Key Focus Areas &amp; <span className="text-[#0d6efd]">Growth Framework</span>
            </h2>
            <p className="text-slate-600 text-base mt-2">
              Explore our core strategic pillars engineered to drive predictable visibility, audience engagement, and sustainable digital results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {[
              {
                num: '01',
                title: 'Instagram & Facebook Marketing',
                desc: 'Social media management, content calendars, Reels, audience engagement, Meta Ads, and lead generation.',
                bg: 'bg-pink-600',
              },
              {
                num: '02',
                title: 'YouTube Channel Management',
                desc: 'Channel optimization, video SEO, thumbnails, titles, descriptions, Shorts, and audience analytics.',
                bg: 'bg-rose-500',
              },
              {
                num: '03',
                title: 'SEO & Keyword Research',
                desc: 'Keyword planning, search intent, on-page SEO, competitor analysis, and organic traffic growth.',
                bg: 'bg-[#f05a28]',
              },
              {
                num: '04',
                title: 'Website Metadata & Digital Analytics',
                desc: 'Meta titles, meta descriptions, image alt text, Google Analytics 4, Search Console, and campaign performance tracking.',
                bg: 'bg-blue-600',
              },
              {
                num: '05',
                title: 'Paid Advertising & Campaign Optimization',
                desc: 'Meta Ads Manager, Google Ads, audience targeting, retargeting, conversion tracking, and ROI analysis.',
                bg: 'bg-purple-600',
              },
            ].map((pillar) => (
              <div
                key={pillar.num}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 text-center flex flex-col items-center"
              >
                <div
                  className={`w-12 h-12 rounded-full ${pillar.bg} text-white font-extrabold text-base flex items-center justify-center mb-4 tabular-nums`}
                >
                  {pillar.num}
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">{pillar.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Can Benefit & Why Choose Us */}
      <section className="py-16 bg-slate-50/70 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Store className="w-5 h-5" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Who Can Benefit?
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'New Businesses',
                    desc: 'Build a credible digital presence from the ground up and establish a strong foundation for online visibility.',
                    Icon: Store,
                  },
                  {
                    title: 'Established Businesses',
                    desc: 'Modernize your digital presence, strengthen your brand, and create more effective customer touchpoints.',
                    Icon: Building2,
                  },
                  {
                    title: 'Freelancers & Professionals',
                    desc: 'Showcase your expertise, build professional credibility, and attract relevant opportunities through a stronger digital identity.',
                    Icon: UserCheck,
                  },
                  {
                    title: 'Schools & Organizations',
                    desc: 'Create engaging digital experiences that communicate your services, programs, expertise, and value effectively.',
                    Icon: GraduationCap,
                  },
                ].map((group) => (
                  <div
                    key={group.title}
                    className="bg-white p-5 rounded-2xl border border-slate-200/80"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                      <group.Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1">{group.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{group.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-slate-200/80 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Trophy className="w-5 h-5" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Why Choose Us?
                </h2>
              </div>
              <div className="space-y-3.5">
                {[
                  'Business-focused digital strategy',
                  'Creative work built around your brand',
                  'Responsive and user-friendly experiences',
                  'Search-optimized digital foundations',
                  'Performance and conversion focused',
                  'Transparent communication and reporting',
                  'Scalable solutions for evolving business needs',
                  'End-to-end support from strategy to execution',
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Banner */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="rounded-3xl bg-[#0b192c] overflow-hidden text-white shadow-xl p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  LET'S BUILD TOGETHER
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-white tracking-tight text-balance">
                  Let Your Brand Be Seen, <span className="text-sky-400">Trusted and Remembered</span>
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                  A strong digital presence is more than a website—it is how your business communicates, builds credibility, reaches the right audience, and creates opportunities.
                </p>
                <div className="pt-1">
                  <a
                    href="#digital-enquiry-form"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#f05a28] hover:bg-[#d94918] text-white text-sm font-bold shadow-lg transition-colors"
                  >
                    <span>Get a Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border border-white/20 bg-slate-800 aspect-[4/3] lg:aspect-[5/4]">
                  <SafeImage
                    src={ASSETS.digitalSpecialist}
                    alt="Digital growth partner specialist holding tablet with analytics"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b192c]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between gap-2">
                    <div className="bg-white/95 px-3 py-1.5 rounded-lg text-slate-900">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">
                        Visibility
                      </span>
                      <span className="text-xs font-extrabold text-blue-600">More Visibility</span>
                    </div>
                    <div className="bg-white/95 px-3 py-1.5 rounded-lg text-slate-900">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">
                        Conversion
                      </span>
                      <span className="text-xs font-extrabold text-purple-600">Higher ROI</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section
        id="digital-enquiry-form"
        className="py-16 bg-slate-50 border-t border-slate-200/80"
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Digital Project Enquiry Sent
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, {formState.fullName}. Our digital strategy team will review your requirements and get back to you at {formState.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({
                      fullName: '',
                      phone: '',
                      email: '',
                      businessType: '',
                      serviceInterested: '',
                      projectDetails: '',
                    });
                  }}
                  className="px-6 py-2.5 rounded-lg bg-[#0d6efd] text-white text-sm font-bold cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Enquire About Digital Services
                  </h2>
                  <p className="text-slate-600 text-sm mt-1">
                    Tell us about your business and digital requirements. Our team will recommend a practical approach based on your goals, audience, and growth priorities.
                  </p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState({ ...formState, fullName: e.target.value })
                        }
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Phone / Mobile <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="Enter your phone number"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="Enter your email address"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm outline-none"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Business Type
                      </label>
                      <select
                        value={formState.businessType}
                        onChange={(e) =>
                          setFormState({ ...formState, businessType: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm bg-white outline-none"
                      >
                        <option value="">Select business type</option>
                        <option value="startup">Startup / New Business</option>
                        <option value="sme">Small / Medium Business (SME)</option>
                        <option value="enterprise">Corporate / Enterprise</option>
                        <option value="freelance">Freelancer / Professional</option>
                        <option value="education">School / Training Institution</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Service of Interest
                      </label>
                      <select
                        value={formState.serviceInterested}
                        onChange={(e) =>
                          setFormState({ ...formState, serviceInterested: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm bg-white outline-none"
                      >
                        <option value="">Select service</option>
                        <option value="all">Complete Digital Solutions (All-in-One)</option>
                        <option value="web-design">Web Designing &amp; UI/UX</option>
                        <option value="web-dev">Website Development</option>
                        <option value="digital-marketing">Digital Marketing (360°)</option>
                        <option value="smm">Social Media Marketing (SMM)</option>
                        <option value="seo">Search Engine Optimization (SEO)</option>
                        <option value="sem">Search Engine Marketing (SEM)</option>
                        <option value="ads">Meta Ads &amp; Google Ads</option>
                        <option value="content">Content Strategy &amp; Marketing</option>
                        <option value="keyword">Keyword Research &amp; Optimization</option>
                        <option value="youtube">YouTube SEO &amp; Channel Growth</option>
                        <option value="leads">Lead Generation &amp; Conversion Optimization</option>
                        <option value="meta">Website Metadata Optimization</option>
                        <option value="analytics">Marketing Analytics &amp; Reporting</option>
                        <option value="email">Email Marketing &amp; Automation</option>
                        <option value="ai-marketing">AI-Powered Digital Marketing</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                    <div className="lg:col-span-9">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Project Details
                      </label>
                      <textarea
                        rows={3}
                        value={formState.projectDetails}
                        onChange={(e) =>
                          setFormState({ ...formState, projectDetails: e.target.value })
                        }
                        placeholder="Tell us about your requirements"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm outline-none resize-none"
                      />
                    </div>
                    <div className="lg:col-span-3">
                      <button
                        type="submit"
                        className="w-full h-[50px] inline-flex items-center justify-center gap-2 px-6 rounded-xl bg-[#f05a28] hover:bg-[#d94918] text-white text-sm font-bold shadow-md transition-colors cursor-pointer"
                      >
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {formError && (
                    <p role="alert" className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                      {formError}
                    </p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
