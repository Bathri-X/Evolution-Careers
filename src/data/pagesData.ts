import { ASSETS, PARTNER_LOGOS } from './assets';
import { PageId } from '../types';

export interface NavServiceItem {
  id: PageId;
  label: string;
  shortDesc: string;
}

export const SERVICE_PAGES: NavServiceItem[] = [
  {
    id: 'home',
    label: 'Employment Services',
    shortDesc: 'Lateral & third-party workforce hiring',
  },
  {
    id: 'counselling',
    label: 'Counselling Services',
    shortDesc: 'Career, student & business advisory',
  },
  {
    id: 'upskilling',
    label: 'Upskilling Programs',
    shortDesc: 'Technical & pre-placement readiness',
  },
  {
    id: 'internships',
    label: 'Internship Services',
    shortDesc: 'Industry-aligned hands-on tracks',
  },
  {
    id: 'digital',
    label: 'Digital Services',
    shortDesc: 'Web, SEO, performance media & AI',
  },
];

export const INDUSTRIES_LIST = [
  { title: 'Information Technology', subtitle: 'Software & Cloud', icon: 'computer', tone: 'blue' },
  { title: 'Core Engineering', subtitle: 'Industrial & Civil', icon: 'settings', tone: 'indigo' },
  { title: 'ITES & Global Operations', subtitle: 'Process Centers', icon: 'headset', tone: 'blue' },
  { title: 'Banking & Finance', subtitle: 'Retail & Commercial', icon: 'bank', tone: 'sky' },
  { title: 'Investment Banking', subtitle: 'Capital Markets', icon: 'trending', tone: 'orange' },
  { title: 'Logistics & Freight', subtitle: 'Global Supply Chain', icon: 'truck', tone: 'slate' },
  { title: 'Advanced Manufacturing', subtitle: 'Automation & Robotics', icon: 'factory', tone: 'orange' },
  { title: 'E-Commerce Platforms', subtitle: 'Retail Ecosystems', icon: 'cart', tone: 'sky' },
  { title: 'Academic Institutions', subtitle: 'IB, Matric & CBSE', icon: 'building', tone: 'indigo' },
  { title: 'Education & Counselling', subtitle: 'Faculty & Advisory', icon: 'brain', tone: 'blue' },
  { title: 'Healthcare & Life Sciences', subtitle: 'Pharma & Devices', icon: 'medical', tone: 'teal' },
  { title: 'MSME & SME', subtitle: 'Fast-Growth Businesses', icon: 'apartment', tone: 'orange' },
] as const;

export const COUNSELLING_SERVICES = [
  {
    id: 'career',
    title: 'Career Counselling',
    summary:
      'Guidance on career options, skills, professional development, and long-term career planning for students and professionals.',
    points: [
      'Career & Course Selection',
      'Higher Education Guidance',
      'Skill Development Planning',
      'Job Preparation Support',
    ],
    image: ASSETS.counsellingCareer,
    imageAlt: 'Young professional reviewing resume and career roadmap with career advisor',
    accent: 'bg-[#0d55cf]',
    overview:
      'Our career counselling sessions combine psychometric reflection, current hiring market insights, and structured goal mapping so students and professionals choose paths with long-term momentum.',
    outcomes: [
      'Clarity on top 3 career pathways aligned with strengths',
      '90-day skill and certification roadmap',
      'Resume positioning and interview readiness checklist',
    ],
  },
  {
    id: 'student',
    title: 'Student Counselling',
    summary:
      'Personalized guidance supporting students through academic, personal, and career-related decisions.',
    points: [
      'Academic Guidance',
      'Goal Setting & Motivation',
      'Time Management',
      'Personal Development',
    ],
    image: ASSETS.counsellingStudent,
    imageAlt: 'College student with notebooks speaking with academic counsellor',
    accent: 'bg-[#ea580c]',
    overview:
      'Tailored for school, undergraduate, and postgraduate learners navigating stream selection, academic focus, exam planning, and personal confidence.',
    outcomes: [
      'Structured study and weekly time-blocking framework',
      'Academic milestone tracking with mentor check-ins',
      'Confidence and communication habits for campus life',
    ],
  },
  {
    id: 'mental-health',
    title: 'Mental Health Wellness Counselling',
    summary:
      'Support focused on wellbeing, academic and professional decisions, confidence, and sustainable career development.',
    points: [
      'Stress & Anxiety Management',
      'Confidence Building',
      'Work-Life Balance',
      'Personal & Professional Growth',
    ],
    image: ASSETS.counsellingMentalHealth,
    imageAlt: 'Calm private one-on-one wellness counselling conversation in a warm sunlit room',
    accent: 'bg-rose-500',
    overview:
      'A confidential, non-judgmental space to address performance pressure, career transitions, burnout, and emotional resilience alongside practical decision-making.',
    outcomes: [
      'Evidence-informed stress and anxiety regulation routines',
      'Sustainable workload and boundary strategies',
      'Renewed self-efficacy for interviews and workplace transitions',
    ],
  },
  {
    id: 'business',
    title: 'Business Counselling',
    summary:
      'Expert guidance for businesses, management teams, and organizations seeking practical solutions and sustainable growth.',
    points: [
      'Business Strategy & Planning',
      'Operations Improvement',
      'Leadership & Team Development',
      'Innovation & Expansion',
    ],
    image: ASSETS.counsellingBusiness,
    imageAlt: 'Business leaders and strategy consultant reviewing plans in boardroom',
    accent: 'bg-purple-600',
    overview:
      'Advisory sessions for founders, SME leaders, and department heads looking to sharpen operating cadence, team capability, and workforce alignment.',
    outcomes: [
      'Bottleneck audit across hiring, onboarding, and operations',
      'Quarterly leadership & team capability blueprint',
      'Actionable expansion and resource planning matrix',
    ],
  },
  {
    id: 'thesis',
    title: 'Thesis & Research Counselling',
    summary:
      'Structured guidance for students and researchers working on academic research, dissertations, and project-based studies.',
    points: [
      'Topic Selection & Research Design',
      'Literature Review Guidance',
      'Data Analysis & Interpretation',
      'Thesis Writing & Formatting',
      'Publication Support',
    ],
    image: ASSETS.counsellingThesis,
    imageAlt: 'Graduate researcher and faculty advisor reviewing research charts and laptop in library',
    accent: 'bg-teal-600',
    overview:
      'End-to-end academic mentorship for UG/PG dissertations, doctoral proposals, and journal manuscripts—helping scholars maintain methodological rigor.',
    outcomes: [
      'Well-scoped research problem statement and methodology',
      'Structured literature synthesis and citation discipline',
      'Statistical/qualitative analysis review and formatting readiness',
    ],
  },
  {
    id: 'other',
    title: 'Other Sector Counselling',
    summary:
      'Specialized guidance for diverse professional and organizational requirements across emerging and established sectors.',
    points: [
      'Entrance Exam Guidance',
      'Skill & Talent Assessment',
      'Interview & Job Readiness',
      'Education Abroad Guidance',
      'Parental Counselling',
      'Specialized Professional Guidance',
    ],
    image: ASSETS.counsellingOther,
    imageAlt: 'Counsellor guiding student and family with documents and career guides',
    accent: 'bg-sky-600',
    overview:
      'Focused advisory covering competitive entrance pathways, international education planning, family alignment sessions, and niche domain transitions.',
    outcomes: [
      'Custom shortlist of entrance exams or global programs',
      'Parent-student alignment plan with realistic milestones',
      'Role-specific skill gap evaluation and mentor feedback',
    ],
  },
];

export const DIGITAL_SERVICES_GRID = [
  {
    id: 'smm',
    title: 'Social Media Marketing (SMM)',
    desc: 'Build engaged communities, publish structured content calendars, and drive brand loyalty across Instagram, Facebook, and LinkedIn.',
    color: 'pink',
  },
  {
    id: 'seo',
    title: 'Search Engine Optimization (SEO)',
    desc: 'Achieve sustainable page rankings with comprehensive technical audits, authoritative link building, and targeted search visibility.',
    color: 'orange',
  },
  {
    id: 'sem',
    title: 'Search Engine Marketing (SEM)',
    desc: 'Instant high-intent visibility with targeted Pay-Per-Click campaigns, quality score optimization, and strategic bid management.',
    color: 'blue',
  },
  {
    id: 'ads',
    title: 'Meta Ads & Google Ads',
    desc: 'High-converting multi-platform advertising with pinpoint audience segmentation, precision retargeting, and ROI maximization.',
    color: 'purple',
  },
  {
    id: 'content',
    title: 'Content Strategy & Marketing',
    desc: 'Thought leadership editorial planning, customer-centric narratives, and persuasive copywriting engineered for conversions.',
    color: 'orange',
  },
  {
    id: 'keyword',
    title: 'Keyword Research & Optimization',
    desc: 'In-depth search volume analysis, buyer intent mapping, competitor ranking gaps, and semantic on-page keyword clustering.',
    color: 'amber',
  },
  {
    id: 'youtube',
    title: 'YouTube SEO & Channel Growth',
    desc: 'Video tags optimization, high-CTR thumbnails, viewer retention strategies, and YouTube Shorts expansion frameworks.',
    color: 'rose',
  },
  {
    id: 'leads',
    title: 'Lead Generation & Conversion Optimization',
    desc: 'High-converting sales funnels, persuasive landing pages, A/B split testing, and qualified pipeline capture systems.',
    color: 'emerald',
  },
  {
    id: 'meta',
    title: 'Website Metadata Optimization',
    desc: 'Precise meta titles, compelling descriptions, Open Graph protocol, canonical tags, and descriptive image alt tags.',
    color: 'blue',
  },
  {
    id: 'analytics',
    title: 'Marketing Analytics & Reporting',
    desc: 'Google Analytics 4 setup, Search Console auditing, custom KPI dashboards, and data-backed business insights.',
    color: 'emerald',
  },
  {
    id: 'email',
    title: 'Email Marketing & Automation',
    desc: 'Automated drip sequences, subscriber segmentation, persuasive newsletters, and relationship-building workflows.',
    color: 'pink',
  },
  {
    id: 'ai-marketing',
    title: 'AI-Powered Digital Marketing',
    desc: 'Predictive analytics, intelligent copy generation, automated campaign optimization, and cutting-edge digital efficiency.',
    color: 'purple',
  },
  {
    id: 'web-design',
    title: 'Web Designing',
    desc: 'Responsive UI/UX design, modern wireframing, brand style guides, interactive prototypes, and intuitive user experiences.',
    color: 'orange',
  },
  {
    id: 'web-dev',
    title: 'Website Development',
    desc: 'High-performance custom web applications, responsive corporate websites, eCommerce platforms, clean code, and CMS integrations.',
    color: 'blue',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    desc: 'Comprehensive 360° digital marketing strategies encompassing multi-channel brand exposure, customer acquisition, and performance campaigns.',
    color: 'purple',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX & Interactive Design',
    desc: 'User-centric digital product interfaces, conversion design, seamless buyer journeys, and design system integration.',
    color: 'emerald',
  },
] as const;

export const INTERNSHIP_DOMAINS = [
  {
    id: 'it-software',
    category: 'Technology',
    featuredLabel: 'Flagship Track',
    title: 'Information Technology (IT) & Software',
    subtitle: 'Comprehensive Software & Tech Disciplines',
    desc: 'Industry-focused technology internships designed around practical development and digital skills.',
    tracks: [
      'Full-Stack Development',
      'Data Analytics',
      'Artificial Intelligence & Machine Learning',
      'Cybersecurity',
      'Cloud & DevOps',
      'Software Testing',
    ],
    tools: 'MERN, Python, AWS, Docker',
    image: ASSETS.internIt,
    accent: 'blue',
  },
  {
    id: 'electronics',
    category: 'Engineering',
    title: 'Electronics & Communication',
    subtitle: 'Hardware & Connected Systems',
    desc: 'Hands-on exposure to electronics, embedded technologies, communication systems, and connected devices.',
    tracks: [
      'Embedded Systems',
      'IoT & Smart Devices',
      'PCB',
      'Circuit Design',
      'Assembly Line',
      'Semiconductor Sector',
      'Chip Design',
      'Quality Inspector',
    ],
    tools: 'Arduino, ESP32, Keil, Verilog',
    image: ASSETS.internEce,
    accent: 'emerald',
  },
  {
    id: 'mechanical',
    category: 'Engineering',
    title: 'Mechanical Engineering',
    subtitle: 'Design, Analysis & Manufacturing',
    desc: 'Practical engineering experience across design, manufacturing, quality, and industrial applications.',
    tracks: ['2D & 3D CAD', 'Production Engineering', 'Quality Assurance', 'Manufacturing Systems'],
    tools: 'SolidWorks, ANSYS, AutoCAD',
    image: ASSETS.internMech,
    accent: 'amber',
  },
  {
    id: 'civil',
    category: 'Engineering',
    title: 'Civil Engineering',
    subtitle: 'Structures & Infrastructure',
    desc: 'Industry-oriented exposure to construction, infrastructure, design, planning, and project execution.',
    tracks: ['Structural Design', 'AutoCAD & Civil 3D', 'Site Engineering', 'Lumion', 'Sketchup'],
    tools: 'ETABS, STAAD.Pro, Revit, GIS',
    image: ASSETS.internCivil,
    accent: 'rose',
  },
  {
    id: 'automation',
    category: 'Engineering',
    title: 'Automation & Robotics',
    subtitle: 'Mechatronics & Industry 4.0',
    desc: 'Build practical knowledge in industrial automation, robotics, control systems, and smart manufacturing.',
    tracks: ['PLC Programming', 'Industry Automation'],
    tools: 'Siemens PLC, ROS, LabVIEW',
    image: ASSETS.internRobotics,
    accent: 'purple',
  },
  {
    id: 'arts-media',
    category: 'Creative & Business',
    title: 'Arts, Media & Creative',
    subtitle: 'Design, Content & Media',
    desc: 'Develop practical experience across creative communication, digital media, design, and content-driven roles.',
    tracks: [
      'Graphic Design',
      'UI/UX Design',
      'Digital Content',
      'Social Media',
      'Video & Visual Communication',
      'Creative Strategy',
      'Tally',
      'Web Development & Design',
      'Photography & Editing',
      'Quality & Testing',
    ],
    tools: 'Adobe CC, Figma, Premiere Pro',
    image: ASSETS.internCreative,
    accent: 'pink',
  },
  {
    id: 'business-strategy',
    category: 'Creative & Business',
    title: 'Business & Corporate Strategy',
    subtitle: 'Analytics, Operations & Strategy',
    desc: 'Gain practical exposure to business operations, analysis, strategy, and corporate functions.',
    tracks: ['Supply Chains', 'Business Development Associate', 'Data Mining', 'Customer Relation Associate'],
    tools: 'Advanced Excel, PowerBI, Tableau, ERP',
    image: ASSETS.internBusiness,
    accent: 'sky',
  },
  {
    id: 'management-hr',
    category: 'Creative & Business',
    title: 'Management & Human Resources',
    subtitle: 'People, Processes & Talent',
    desc: 'Develop practical understanding of people, processes, recruitment, and organizational functions.',
    tracks: [
      'Talent Acquisition',
      'Human Resources',
      'Recruitment',
      'Employee Engagement',
      'HR Operations',
      'Learning & Development',
    ],
    tools: 'Workday, LinkedIn Recruiter, BambooHR',
    image: ASSETS.internHr,
    accent: 'indigo',
  },
  {
    id: 'marketing-growth',
    category: 'Creative & Business',
    title: 'Marketing & Growth',
    subtitle: 'Demand Gen & Performance Media',
    desc: 'Build practical marketing capabilities across digital channels, customer engagement, and business growth.',
    tracks: [
      'Digital Marketing',
      'Market Research',
      'Social Media Marketing',
      'Content Strategy',
      'Brand Management',
      'Growth Marketing',
    ],
    tools: 'Google Ads, Meta Business Suite, GA4, HubSpot',
    image: ASSETS.internMarketing,
    accent: 'orange',
  },
  {
    id: 'healthcare',
    category: 'Healthcare',
    featuredLabel: 'Featured Track',
    title: 'Healthcare & Pharmaceutical Sciences',
    subtitle: 'Clinical, Formulation & Regulatory',
    desc: 'Gain structured exposure to healthcare, pharmaceutical, research, quality, and life-science environments.',
    tracks: ['Nursing Facility Management', 'Healthcare Management', 'Life Sciences'],
    tools: 'LIMS, SAS, HPLC, GCP Guidelines',
    image: ASSETS.internPharma,
    accent: 'emerald',
  },
];

export const RECRUITING_COMPANIES = [
  { name: 'TCS', sub: 'Tata Consultancy Services', sector: 'IT & Consulting', color: '#e01e2b', logo: PARTNER_LOGOS.tcs },
  { name: 'Tech Mahindra', sub: 'IT & Engineering', sector: 'IT & Consulting', color: '#d2232a', logo: PARTNER_LOGOS.techMahindra },
  { name: '[24]7.ai', sub: 'Customer Experience', sector: 'ITES & Operations', color: '#0f172a', logo: PARTNER_LOGOS.ai247 },
  { name: 'Wipro', sub: 'Global IT Services', sector: 'IT & Consulting', color: '#1e293b', logo: PARTNER_LOGOS.wipro },
  { name: 'HCL', sub: 'Technology Solutions', sector: 'IT & Consulting', color: '#006cb4', logo: PARTNER_LOGOS.hcl },
  { name: 'Accenture', sub: 'Strategy & Tech', sector: 'IT & Consulting', color: '#a100ff', logo: PARTNER_LOGOS.accenture },
  { name: 'Capgemini', sub: 'Digital Transformation', sector: 'IT & Consulting', color: '#0070ad', logo: PARTNER_LOGOS.capgemini },
  { name: 'Cognizant', sub: 'Digital Engineering', sector: 'IT & Consulting', color: '#105697', logo: PARTNER_LOGOS.cognizant },
  { name: 'Infosys', sub: 'Enterprise Tech', sector: 'IT & Consulting', color: '#007cc3', logo: PARTNER_LOGOS.infosys },
  { name: 'Muthoot Finance', sub: 'Banking & Finance', sector: 'BFSI', color: '#e31e24', logo: PARTNER_LOGOS.muthoot },
  { name: 'Sakthi Auto', sub: 'Component Limited', sector: 'Manufacturing', color: '#d2232a', logo: PARTNER_LOGOS.sakthiAuto },
  { name: 'Zoho', sub: 'Cloud SaaS Suite', sector: 'Product & SaaS', color: '#e84335', logo: PARTNER_LOGOS.zoho },
  { name: 'Amazon', sub: 'Tech & Operations', sector: 'E-Commerce', color: '#0f172a', logo: PARTNER_LOGOS.amazon },
  { name: 'HP', sub: 'Hardware & Systems', sector: 'Product & SaaS', color: '#0096d6', logo: PARTNER_LOGOS.hp },
  { name: 'IBM', sub: 'Cloud & AI Systems', sector: 'IT & Consulting', color: '#1f70c1', logo: PARTNER_LOGOS.ibm },
  { name: 'Virtusa', sub: 'Digital Engineering', sector: 'IT & Consulting', color: '#006699', logo: PARTNER_LOGOS.virtusa },
  { name: 'Sutherland', sub: 'Process Transformation', sector: 'ITES & Operations', color: '#f25c05', logo: PARTNER_LOGOS.sutherland },
];

export const OFFER_LETTERS = [
  {
    id: 'toppr',
    headerLabel: 'OFFER OF EMPLOYMENT',
    badgeLogo: 'toppr',
    company: 'Topper Technologies',
    role: 'Assistant Consultant, Business Development Executive',
    location: 'Bengaluru',
    details: [
      { label: 'Designation', value: 'Assistant Consultant' },
      { label: 'Joining Location', value: 'Bengaluru' },
    ],
    candidate: 'Praveen Kumar S.',
    track: 'Business Development & Pre-Placement',
  },
  {
    id: 'techm',
    headerLabel: 'APPOINTMENT LETTER',
    badgeLogo: 'Tech Mahindra',
    company: 'Tech Mahindra',
    role: 'Associate Engineer',
    location: 'Bengaluru / Pune',
    details: [
      { label: 'Designation', value: 'Assoc. Engineer' },
      { label: 'Joining Location', value: 'Bengaluru / Pune' },
    ],
    candidate: 'T. Dinesh Kumar',
    track: 'Full-Stack Software Engineering',
  },
  {
    id: 'muthoot',
    headerLabel: 'OFFICIAL JOINING',
    badgeLogo: 'Muthoot Fin.',
    company: 'Muthoot Finance',
    role: 'Junior Relationship Executive',
    location: 'Chennai',
    details: [
      { label: 'Status', value: 'Confirmed Position' },
      { label: 'Division', value: 'Retail Banking' },
    ],
    candidate: 'R. Bharathi',
    track: 'Banking & Relationship Operations',
  },
  {
    id: '247ai',
    headerLabel: 'OFFER LETTER',
    badgeLogo: '[24]7.ai',
    company: '[24]7 Customer Pvt. Ltd.',
    role: 'Advisor I',
    location: 'Chennai / Remote',
    details: [
      { label: 'Role', value: 'Advisor L1' },
      { label: 'Process', value: 'Global Processes' },
    ],
    candidate: 'Akash Kumar Asokan',
    track: 'Communication & Global Operations',
  },
  {
    id: 'sakthi',
    headerLabel: 'OFFER OF APPOINTMENT',
    badgeLogo: 'Sakthi Auto',
    company: 'Sakthi Auto Component Limited',
    role: 'Business Development Executive',
    location: 'Coimbatore / Chennai',
    details: [
      { label: 'Department', value: 'Corporate Growth' },
      { label: 'Joining Mode', value: 'Full-Time' },
    ],
    candidate: 'Sangeetha M.',
    track: 'Corporate Strategy & Presentation',
  },
  {
    id: 'tcs',
    headerLabel: 'OFFER LETTER',
    badgeLogo: 'tcs',
    company: 'Tata Consultancy Services',
    role: 'Assistant System Engineer',
    location: 'Chennai',
    details: [
      { label: 'Track', value: 'Digital Cadre' },
      { label: 'Location', value: 'Chennai Siruseri' },
    ],
    candidate: 'Karthik Rajendran',
    track: 'AI & Full-Stack Upskilling',
  },
];

export const TRAINEE_REVIEWS = [
  {
    id: 'dinesh',
    kicker: 'Career Transition',
    quote:
      '"The technical guidance and structured mock interviews completely changed my confidence level. I learned how to address core technical challenges and successfully cleared interviews for my role."',
    name: 'T. Dinesh Kumar',
    company: 'Tech Mahindra',
    role: 'Associate Engineer',
    rating: 5,
  },
  {
    id: 'sangeetha',
    kicker: 'Remarkable Success',
    quote:
      '"Personalized resume mentoring and industry-driven presentation modules gave me the edge I needed. The team\'s active employer connect made landing my dream opportunity seamless."',
    name: 'Sangeetha M',
    company: 'Sakthi Auto Component Limited',
    role: 'Business Development Executive',
    rating: 5,
  },
  {
    id: 'akash',
    kicker: 'Dedicated Effort & Growth',
    quote:
      '"From communication coaching to real-world corporate process orientation, Evolution Careers provided exactly what fresh graduates need to stand out in competitive screening rounds."',
    name: 'Akash Kumar Asokan',
    company: '24/7 Customer Pvt. Ltd.',
    role: 'Advisor I',
    rating: 5,
  },
  {
    id: 'bharathi',
    kicker: 'Dream Placement',
    quote:
      '"The continuous assessment support and one-on-one interview guidance gave me full clarity. I am delighted to step into a leading banking & finance organization right after my course!"',
    name: 'R. Bharathi',
    company: 'Muthoot Finance',
    role: 'Junior Relationship Executive',
    rating: 5,
  },
  {
    id: 'karthik',
    kicker: 'Technical Upskilling',
    quote:
      '"Working on live full-stack projects and AI-powered mock interview simulations prepared me for every technical round. The trainers genuinely stayed invested until my joining letter arrived."',
    name: 'Karthik Rajendran',
    company: 'Tata Consultancy Services',
    role: 'Assistant System Engineer',
    rating: 5,
  },
  {
    id: 'divya',
    kicker: 'Internship to Full-Time',
    quote:
      '"My 3-month embedded systems internship gave me hands-on hardware exposure that stood out immediately to recruiters. Moving from campus training to a full-time offer felt effortless."',
    name: 'Divya Krishnan',
    company: 'HCL Technologies',
    role: 'Graduate Engineer Trainee',
    rating: 5,
  },
];

export const TECHNICAL_PROGRAMS = [
  {
    title: 'Information Technology (IT)',
    icon: 'memory',
    tone: 'tertiary',
    items: [
      'Artificial Intelligence & Machine Learning',
      'Cybersecurity',
      'Application Development',
      'Software Testing & Automation',
      'Full-Stack Web Development',
    ],
  },
  {
    title: 'Electronics & Electrical',
    icon: 'board',
    tone: 'secondary',
    items: [
      'Internet of Things (IoT)',
      'Electronic Circuit Design',
      'MATLAB',
      'Embedded Systems',
      'Electrical CAD',
    ],
  },
  {
    title: 'Mechanical Engineering',
    icon: 'settings',
    tone: 'primary',
    items: [
      '2D CAD',
      '3D CAD',
      'Production Engineering',
      'Quality Assurance',
      'Finite Element Analysis (FEA)',
    ],
  },
  {
    title: 'Automation & Emerging Technologies',
    icon: 'precision',
    tone: 'secondary',
    items: [
      'Programmable Logic Controllers (PLC)',
      'Robotics & Industrial Automation',
      'Hybrid Electric Vehicles (HEV)',
      'Industrial SCADA Systems',
      'Smart Sensor Integration',
    ],
  },
  {
    title: 'MBA / Management Studies',
    icon: 'business',
    tone: 'primary',
    items: [
      'Human Resource Management',
      'Supply Chain & Logistics Management',
      'Accounting & Taxation',
      'Business Analytics',
    ],
  },
  {
    title: 'Arts & Science',
    icon: 'science',
    tone: 'secondary',
    items: [
      'Computer Science & Information Technology',
      'Data Analytics & Business Intelligence',
      'Commerce & Accounting',
      'Digital Marketing & Communication',
    ],
  },
  {
    title: 'Specialized & Applied Technologies',
    icon: 'applied',
    tone: 'tertiary',
    fullWidth: true,
    items: ['Drone Technology', 'Printing Technology', 'Aerospace Industry Immersion'],
  },
];

export const PREPLACEMENT_MODULES = [
  {
    title: 'Aptitude Training',
    desc: 'Quantitative, Logical & Verbal Reasoning',
    icon: 'analytics',
    tone: 'primary',
  },
  {
    title: 'Communication Skills',
    desc: 'Develop clear, confident, and professional versant communication.',
    icon: 'chat',
    tone: 'secondary',
  },
  {
    title: 'Group Discussion (GD)',
    desc: 'Structured Discussion & Moderation',
    icon: 'voice',
    tone: 'tertiary',
  },
  {
    title: 'AI-Powered Mock Interviews',
    desc: 'Adaptive HR & Technical Interviews · AI-Based Communication & Response Analysis.',
    icon: 'interview',
    tone: 'primary',
  },
];
