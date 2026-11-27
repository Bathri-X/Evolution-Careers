import React, { useState } from 'react';
import {
  ArrowRight,
  Cpu,
  CircuitBoard,
  Settings,
  Factory,
  Briefcase,
  FlaskConical,
  Plane,
  BarChart3,
  MessageSquare,
  Mic,
  Bot,
  Check,
  CheckCircle2,
  Award,
  Users,
  Laptop,
  BookOpen,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ASSETS } from '../data/assets';
import { PREPLACEMENT_MODULES, TECHNICAL_PROGRAMS } from '../data/pagesData';
import { PageId } from '../types';

interface UpskillingPageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenConsultation: (title: string, category?: string, subtitle?: string) => void;
}

const renderProgramIcon = (icon: string) => {
  switch (icon) {
    case 'memory':
      return <Cpu className="w-5 h-5" />;
    case 'board':
      return <CircuitBoard className="w-5 h-5" />;
    case 'settings':
      return <Settings className="w-5 h-5" />;
    case 'precision':
      return <Factory className="w-5 h-5" />;
    case 'business':
      return <Briefcase className="w-5 h-5" />;
    case 'science':
      return <FlaskConical className="w-5 h-5" />;
    default:
      return <Plane className="w-5 h-5" />;
  }
};

const renderModuleIcon = (icon: string) => {
  switch (icon) {
    case 'analytics':
      return <BarChart3 className="w-5 h-5" />;
    case 'chat':
      return <MessageSquare className="w-5 h-5" />;
    case 'voice':
      return <Mic className="w-5 h-5" />;
    default:
      return <Bot className="w-5 h-5" />;
  }
};

export const UpskillingPage: React.FC<UpskillingPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [selectedProgram, setSelectedProgram] = useState<string>(
    'Artificial Intelligence & Machine Learning'
  );

  const handleSelectProgram = (programTitle: string) => {
    setSelectedProgram(programTitle);
    onOpenConsultation(
      `Enquire: ${programTitle}`,
      programTitle,
      `Get curriculum details, batch schedules, and placement support for ${programTitle}.`
    );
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
          <span className="text-slate-700 font-semibold">Upskilling Programs</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-10 pb-14 bg-gradient-to-b from-blue-50/40 via-white to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-bold tracking-widest uppercase text-[#0d55cf]">
                STRATEGIC TALENT &amp; WORKFORCE DEVELOPMENT
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0c2461] leading-[1.12] tracking-tight text-balance">
                Explore Our <span className="text-[#0d55cf]">Upskilling Programs</span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                Industry-aligned technical training and pre-placement readiness modules built with active hiring benchmarks so learners transition smoothly into high-growth roles.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('learning-paths')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#0d55cf] hover:bg-[#093e9a] text-white text-sm font-semibold transition-colors shadow-sm gap-2 cursor-pointer"
                >
                  <span>Explore Programs</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      'Talk to an Upskilling Advisor',
                      selectedProgram,
                      'Speak with an advisor to match your degree or work background to the right training track.'
                    )
                  }
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-slate-300 bg-white text-[#131b2e] hover:bg-slate-50 text-sm font-semibold transition-colors gap-2 cursor-pointer"
                >
                  <span>Talk to an Advisor</span>
                  <ArrowRight className="w-4 h-4 text-[#0d55cf]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex flex-col">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 min-h-[360px] lg:min-h-[430px] flex-1">
                <SafeImage
                  src={ASSETS.upskillingLab}
                  alt="Technical upskilling training lab with mentors and students"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c2461]/90 via-[#0c2461]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-xl p-4 border border-slate-200/80 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0d55cf]">
                      INDUSTRY-RECOGNIZED CERTIFICATION
                    </p>
                    <p className="text-sm font-bold text-[#0c2461] tabular-nums">
                      98.4% Placement Benchmark &amp; Career Acceleration
                    </p>
                  </div>
                  <Award className="w-8 h-8 text-[#cc4900] shrink-0" />
                </div>
              </div>
            </div>
          </div>

          {/* 4-Metric Ribbon */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: '1,00,000+', label: 'Learners Trained', tone: 'text-[#0c2461]' },
              { value: '15 Lakh+', label: 'Training Hours', tone: 'text-[#0d55cf]' },
              {
                value: 'Hands-On',
                label: 'Industry-Aligned Practical Learning',
                tone: 'text-[#cc4900]',
              },
              {
                value: 'Career Support',
                label: 'Your Growth, Our Priority',
                tone: 'text-emerald-700',
              },
            ].map((metric) => (
              <div
                key={metric.label}
                className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
              >
                <p className={`text-xl sm:text-2xl font-extrabold tabular-nums ${metric.tone}`}>
                  {metric.value}
                </p>
                <p className="text-xs font-semibold text-slate-600 mt-1">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choose Your Learning Path (8-col Technical + 4-col Preplacement) */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200/70" id="learning-paths">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0d55cf] mb-2">
              CURRICULUM ARCHITECTURE
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2461] text-balance">
              Choose Your Learning Path
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Click any technical specialization or pre-placement module to request syllabus details and upcoming batch dates.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Cols: Technical Programs (7 Structured Panels) */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#0c2461]">Technical Programs</h3>
                <span className="text-xs font-bold text-slate-500">
                  7 Specialized Domains
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {TECHNICAL_PROGRAMS.map((prog) => {
                  const toneClasses =
                    prog.tone === 'tertiary'
                      ? 'bg-orange-50 text-[#cc4900]'
                      : prog.tone === 'secondary'
                        ? 'bg-blue-50 text-[#0d55cf]'
                        : 'bg-indigo-50 text-[#0c2461]';

                  return (
                    <div
                      key={prog.title}
                      className={`p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs ${
                        prog.fullWidth ? 'md:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${toneClasses}`}
                        >
                          {renderProgramIcon(prog.icon)}
                        </div>
                        <h4 className="text-base font-bold text-[#0c2461] leading-snug">
                          {prog.title}
                        </h4>
                      </div>

                      <div
                        className={`grid gap-2 ${
                          prog.fullWidth ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1'
                        }`}
                      >
                        {prog.items.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => handleSelectProgram(item)}
                            className="w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200/70 hover:border-[#0d55cf]/50 transition-colors flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0c2461] cursor-pointer"
                          >
                            <span>{item}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#0d55cf] shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 4 Cols: Preplacement Modules + Custom Coaching */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#0c2461]">Preplacement</h3>
                <span className="text-xs font-bold text-[#cc4900]">Interview Readiness</span>
              </div>

              <div className="space-y-4">
                {PREPLACEMENT_MODULES.map((mod) => (
                  <button
                    key={mod.title}
                    type="button"
                    onClick={() => handleSelectProgram(mod.title)}
                    className="w-full text-left p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-[#0d55cf] transition-colors flex items-start gap-3.5 cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0d55cf] flex items-center justify-center shrink-0">
                      {renderModuleIcon(mod.icon)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-[#0c2461]">{mod.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{mod.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-[#0c2461] text-white space-y-3 shadow-md">
                <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
                  CUSTOM COACHING
                </p>
                <h4 className="text-lg font-bold leading-snug">Need Customized Coaching?</h4>
                <p className="text-xs text-blue-100 leading-relaxed">
                  We design cohort-specific institutional bootcamps and corporate workforce upskilling tracks tailored to your hiring matrix.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      'Request Customized Coaching',
                      'Institutional / Corporate Upskilling',
                      'Share your team size, domain focus, and timeline.'
                    )
                  }
                  className="w-full py-2.5 px-4 rounded-lg bg-[#cc4900] hover:bg-[#a33900] text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Custom Syllabus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Evolution Careers (4-Pillar Grid) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0d55cf] mb-2">
              THE TRAINING ADVANTAGE
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2461] text-balance">
              A Learning Experience That Leads to <span className="text-[#0d55cf]">Real Careers</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Industry-Focused Curriculum',
                desc: 'Updated continuously with technical hiring leads so learners master tools companies actually deploy.',
                Icon: BookOpen,
              },
              {
                title: 'Expert Trainers',
                desc: 'Mentored by engineers, domain leads, and certified career coaches with production experience.',
                Icon: Users,
              },
              {
                title: 'Hands-On Learning',
                desc: 'Project labs, real datasets, hardware kits, and peer code/design reviews over rote slides.',
                Icon: Laptop,
              },
              {
                title: 'Career & Placement Support',
                desc: 'Integrated mock interviews, resume engineering, and direct placement drive referrals.',
                Icon: Award,
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#0d55cf] flex items-center justify-center mb-4">
                  <pillar.Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0c2461] mb-2">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Card Program Overview Grid */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Who Can Join */}
          <div className="p-7 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-5">
            <h3 className="text-xl font-bold text-[#0c2461]">Who Can Join</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100">
                <h4 className="text-sm font-bold text-[#0c2461] mb-1">
                  Freshers &amp; Final-Year Students
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Students from Engineering, Arts &amp; Science, and Management streams preparing to enter top technical and corporate roles.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-orange-50/60 border border-orange-100">
                <h4 className="text-sm font-bold text-[#0c2461] mb-1">Working Professionals</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Early- and mid-career professionals upgrading technical stacks, analytics skills, or transitioning into emerging specializations.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: What's Included */}
          <div className="p-7 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
            <h3 className="text-xl font-bold text-[#0c2461] mb-5">What&apos;s Included</h3>
            <ul className="space-y-3">
              {[
                'Structured classroom & live lab sessions',
                'Capstone real-world project deliverables',
                'Aptitude, GD & communication drills',
                'AI-powered mock interview evaluations',
                'Resume & LinkedIn portfolio engineering',
                'Industry-recognized completion certificate',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#0d55cf] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 3: Program Outcomes */}
          <div className="p-7 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
            <h3 className="text-xl font-bold text-[#0c2461] mb-5">Program Outcomes</h3>
            <ul className="space-y-3">
              {[
                'Job-ready technical mastery in chosen track',
                'Demonstrable portfolio of completed projects',
                'Clear verbal and presentation confidence',
                'Readiness for technical & HR assessment rounds',
                'Direct access to off-campus & campus drives',
                'Personalized advisor feedback on interview gaps',
                'Long-term mentorship through offer onboarding',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="rounded-3xl bg-gradient-to-r from-[#0c2461] via-[#13327e] to-[#0d55cf] p-10 lg:p-14 text-white shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-300 mb-2">
                TAKE THE NEXT STEP
              </p>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-balance">
                Build the Skills for a Brighter Future
              </h2>
              <p className="text-sm sm:text-base text-blue-100 mt-3 leading-relaxed">
                Speak with our academic counselors to reserve your seat in the next cohort or explore our verified placement outcomes.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onOpenConsultation(
                    'Enquire About Upskilling Programs',
                    selectedProgram,
                    'Request upcoming batch timings, fee structure, and placement details.'
                  )
                }
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-[#cc4900] hover:bg-[#a33900] text-white text-sm font-bold shadow-md transition-colors gap-2 cursor-pointer"
              >
                <span>Enquire About Programs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('placements')}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                View Placements
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
