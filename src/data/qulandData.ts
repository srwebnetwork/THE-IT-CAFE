import { 
  ThemeConfig, 
  ServiceItem, 
  PortfolioItem, 
  TestimonialItem, 
  BlogPostItem, 
  ProductItem, 
  TeamMemberItem, 
  PricingPlanItem, 
  FaqItem 
} from '../types';

export const CURRENT_THEME: ThemeConfig = {
  id: 'theme_default',
  name: 'Web Development & Cloud Solutions',
  badge: 'Quland web dev agency',
  primaryColor: '#794AFF', // purple
  secondaryColor: '#101828', // main black
  accentColor: '#00DF8E', // caribbean green
  heroHeadline: 'We’re Modern & effective web development agency',
  heroSubtitle: 'Here, We craft custom web platforms & leverage modern engineering stacks to propel brands towards exponential growth.'
};

export const THEMES: ThemeConfig[] = [CURRENT_THEME];

export const COMPANY_INFO = {
  name: 'Quland',
  fullName: 'Quland - Modern Web Development & Digital Engineering Agency',
  email: 'support@theitcafe.in',
  phone: '7978-636-835',
  address: 'Near PNB Alekhbazar, Siju, Kujang, Paradeep, Jagatsinghpur, Odisha, 754141',
  businessName: 'SRWEBNET',
  mapsUrl: 'https://g.page/r/CQFzhQmFtKDoEBM/review',
  googleReviewUrl: 'https://g.page/r/CQFzhQmFtKDoEBM/review',
  mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.665792036495!2d86.58342367500965!3d20.28285028118671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1bcb3d3125e419%3A0xe8a0b48509857301!2sSRWEBNET!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin',
  workingHours: 'Mon - Fri: 9:00 AM - 6:00 PM IST',
  logo: '/logo.svg',
  logoPng: '/logo.png',
  fallbackLogo: 'https://theitcafe.in/wp-content/uploads/2025/04/LOGO-The-IT-Cafe.png',
  footerLogo: '/logo.svg',
  heroMainImg: '/tech-vector-hero.png',
  heroTechImg: '/tech-vector-hero.png',
  aboutMainImg: '/corporate-it-floor.webp',
  aboutClientImg: 'https://quland.mamunuiux.com/uploads/website-images/1753240891_client_image.webp',
  workingProcessImg: 'https://quland.mamunuiux.com/uploads/website-images/1753259796_working_process_image.webp',
  testimonialMainImg: 'https://quland.mamunuiux.com/uploads/website-images/1753262777_testimonial_image.webp',
  testimonialClientImg: 'https://quland.mamunuiux.com/uploads/website-images/1753262777_client_image.webp'
};

export const PARTNER_LOGOS = [
  'https://beta.theitcafe.in/uploads/custom-images/Partner-2025-11-06-11-58-30-2492.svg',
  'https://beta.theitcafe.in/uploads/custom-images/Partner-2025-11-06-12-00-25-2726.svg',
  'https://beta.theitcafe.in/uploads/custom-images/Partner-2025-11-06-12-00-49-7048.svg',
  'https://beta.theitcafe.in/uploads/custom-images/Partner-2025-11-06-12-01-17-4618.svg',
  'https://beta.theitcafe.in/uploads/custom-images/Partner-2025-11-06-12-01-37-2879.svg',
  'https://beta.theitcafe.in/uploads/custom-images/Partner-2025-11-06-12-02-07-9845.svg',
  'https://beta.theitcafe.in/uploads/custom-images/Partner-2025-11-06-12-02-24-2053.svg',
  'https://beta.theitcafe.in/uploads/custom-images/Partner-2025-11-06-12-02-41-4842.svg',
  'https://beta.theitcafe.in/uploads/custom-images/our-partner-2025-11-06-12-03-00-4773.svg'
];

export const FUN_FACTS = [
  { value: '16+', label: 'Years in Web World' },
  { value: '99.9%', label: 'Uptime Guarantee' },
  { value: '100%', label: 'Deadline Commitment' },
  { value: '30-Day', label: 'Money Back Guarantee' }
];

export const SERVICES: ServiceItem[] = [
  // ==========================================
  // CATEGORY 1: HOSTING
  // ==========================================
  {
    id: 'host-app',
    title: 'Application Hosting',
    slug: 'application-hosting',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-10-11-49-12-1739.png',
    category: 'Hosting',
    shortDesc: 'High-speed, isolated application runtime environments supporting Node.js, Python, PHP, Docker containers, and modern frameworks with automated Git deployments.',
    fullDesc: 'Deploy and scale your web applications with zero friction. Our Application Hosting platform provides isolated containerized environments powered by NVMe Gen4 storage, automated Git push-to-deploy pipelines, environment variable management, and continuous process health supervision. Whether running Express, Django, Laravel, or custom Docker microservices, experience rock-solid stability and sub-millisecond execution.',
    features: [
      'Node.js, Python, PHP, Go & Docker Container Runtimes',
      'Automated Git Push-to-Deploy CI/CD Pipelines',
      'Zero-Downtime Rolling Restarts & SSL Automation',
      'Dedicated CPU Core & Guaranteed RAM Resource Allocation',
      'Real-Time Live Log Streaming & Process Health Monitoring',
      'Automated Daily Snapshots & One-Click Rollbacks'
    ],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'host-cloud',
    title: 'Cloud Hosting',
    slug: 'cloud-hosting',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-16-12-10-14-9923.png',
    category: 'Hosting',
    shortDesc: 'Elastic, auto-scaling cloud infrastructure with multi-datacenter redundancy, 99.99% uptime guarantee, and real-time load distribution.',
    fullDesc: 'Eliminate server bottlenecks and handle viral traffic spikes effortlessly. Our Cloud Hosting architecture leverages high-availability clustered hypervisors, distributed multi-region failover nodes, and intelligent traffic routing. Built for mission-critical portals, e-commerce engines, and high-concurrency SaaS applications needing continuous uptime and instantaneous horizontal scalability.',
    features: [
      '99.99% Enterprise SLA Uptime Guarantee',
      'Elastic Multi-Node Auto-Scaling Infrastructure',
      'Multi-Region Redundancy & Instant Failover Architecture',
      'Enterprise DDoS Mitigation & Web Application Firewall (WAF)',
      'High-Performance Tier-1 Anycast Global CDN Included',
      'Sub-Second SSD / NVMe Cached Database Clusters'
    ],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'host-vps',
    title: 'VPS Server',
    slug: 'vps-server',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-16-12-10-34-8169.png',
    category: 'Hosting',
    shortDesc: 'High-performance Virtual Private Servers with guaranteed KVM virtualization, dedicated NVMe resources, full root access, and choice of OS.',
    fullDesc: 'Experience raw, unthrottled computing power with dedicated Kernel-based Virtual Machines (KVM). Enjoy 100% reserved hardware resources without noisy neighbor contention. Customize custom firewall rules, configure tailored web servers (Nginx/Apache/Caddy), compile bespoke libraries, and manage your instances with full SSH root privileges and out-of-band VNC access.',
    features: [
      'Pure KVM Virtualization with 100% Dedicated RAM & vCPU',
      'Full Root SSH Access & Out-of-Band VNC Console',
      'Blazing Fast Enterprise NVMe Gen4 Storage in RAID-10',
      'OS Selection: Ubuntu, Debian, AlmaLinux, Rocky & Windows',
      'Dedicated IPv4 & IPv6 with Reverse DNS Customization',
      'One-Click Automated OS Re-installations & Snapshots'
    ],
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'host-dedicated',
    title: 'Dedicated Server',
    slug: 'dedicated-server',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-10-11-49-12-1739.png',
    category: 'Hosting',
    shortDesc: 'Single-tenant bare-metal enterprise servers with unmetered bandwidth, highest processing performance, IPMI remote control, and bespoke hardware.',
    fullDesc: 'The pinnacle of computational power, data privacy, and throughput. Our Bare-Metal Dedicated Servers deliver 100% physical hardware dedication with zero virtualization overhead. Engineered for massive relational databases, intensive machine learning models, enterprise ERP platforms, and multi-tenant hosting providers seeking enterprise reliability and round-the-clock priority hardware SLA.',
    features: [
      'Bare-Metal Single-Tenant Intel Xeon & AMD EPYC Processors',
      'Up to 10 Gbps Unmetered High-Speed Network Uplinks',
      'Enterprise Hardware RAID-10 Storage Arrays with Hot-Swap',
      'Out-of-Band IPMI 2.0 / iDRAC for Remote Power & Console',
      'Redundant Power Supplies (A+B Feeds) & Tier-III Facilities',
      '2-Hour Hardware Replacement Guarantee & 24/7 Priority SLA'
    ],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'host-ssl',
    title: 'SSL Certificate',
    slug: 'ssl-certificate',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-16-12-09-30-3520.png',
    category: 'Hosting',
    shortDesc: 'Industry-standard 256-bit encryption certificates, Wildcard SSL, EV certificates, and automated installation to secure transactions and boost SEO.',
    fullDesc: 'Safeguard your website traffic and inspire unwavering consumer confidence. We issue and configure leading SSL/TLS certificates featuring SHA-256 and 2048-bit RSA / ECC encryption. Protect sensitive customer logins, credit card transactions, and proprietary data while fulfilling search engine HTTPS requirements and unlocking the coveted green security indicators.',
    features: [
      'Military-Grade 256-Bit SSL/TLS Data Encryption',
      'Domain Validation (DV), Organization (OV) & Extended (EV)',
      'Wildcard Coverage for Unlimited Subdomains (*.yourdomain.com)',
      'Instant Browser & Mobile Padlock Recognition (99.9% Trust)',
      'Free Automated Lifetime Renewals & Zero-Downtime Migration',
      'Financial Warranty Protection & Google SEO Boost'
    ],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'host-domain',
    title: 'Domain Name',
    slug: 'domain-name',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-10-15-10-55-35-5348.svg',
    category: 'Hosting',
    shortDesc: 'Search, register, and manage top-level domains (.in, .com, .org, .net, etc.) with instant DNS propagation, WHOIS privacy protection, and domain forwarding.',
    fullDesc: 'Your domain name is the cornerstone of your digital presence. Register your perfect brand address across all major gTLDs and ccTLDs (.in, .com, .org, .co, .net, .io, .ai). Every domain registration includes enterprise Anycast DNS hosting for instant record updates, complimentary WHOIS privacy protection against spammers, and domain locking to prevent unauthorized transfers.',
    features: [
      'Instant Registration for .in, .com, .org, .co.in, .net & New gTLDs',
      'Free Lifetime WHOIS Identity Privacy Shield',
      'Ultra-Low Latency Anycast Cloud DNS Management',
      'Domain Theft Locking & Two-Factor Authorization',
      'Intuitive DNS Record Editor (A, CNAME, MX, TXT, SPF, DKIM)',
      'Free URL Forwarding & Email Alias Routing'
    ],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&auto=format&fit=crop&q=80'
  },

  // ==========================================
  // CATEGORY 2: SERVICES
  // ==========================================
  {
    id: 'srv-web-design',
    title: 'Website Designing',
    slug: 'website-designing',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-10-15-10-55-35-5348.svg',
    category: 'Services',
    shortDesc: 'Bespoke UI/UX design, interactive prototypes in Figma, and conversion-focused responsive website layouts tailored to your unique brand identity.',
    fullDesc: 'Create an unforgettable first impression with captivating, human-centered website design. Our design team blends visual elegance, color psychology, and rigorous UX usability research to create bespoke digital interfaces. We prototype user journeys in Figma, construct custom design tokens, and build responsive ergonomics that look exquisite across smartphones, tablets, and ultra-wide desktops.',
    features: [
      'Custom Tokenized Design Systems & Wireframes in Figma',
      'Interactive Clickable Prototypes & User Flow Mapping',
      'Mobile-First Responsive Ergonomics & Micro-Interactions',
      'Conversion Rate Optimization (CRO) Layout Architectures',
      'Accessibility (WCAG 2.1 AA) Compliance & Fast Loading',
      'Complete Design Handoff with SVG Assets & Style Guides'
    ],
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'srv-app-dev',
    title: 'App Developement',
    slug: 'app-developement',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-16-12-10-34-8169.png',
    category: 'Services',
    shortDesc: 'Native & cross-platform mobile apps for Android and iOS, built with Flutter, React Native, and robust backend APIs with smooth 60fps performance.',
    fullDesc: 'Transform your innovative concept into a fluid, market-ready mobile application. We build high-performance mobile apps for iOS and Android utilizing modern frameworks like Flutter and React Native. From biometric login, push notification delivery, and real-time state synchronization to offline database caching and payment gateway embedding, we manage your mobile product journey end-to-end.',
    features: [
      'Cross-Platform iOS & Android Apps with Single Codebase',
      'Flutter & React Native High-Velocity Engineering',
      'Secure RESTful & GraphQL Backend API Integrations',
      'Offline-First Architecture & Encrypted Local Storage',
      'Push Notifications, Geo-Location & Hardware Integrations',
      'End-to-End Google Play Store & Apple App Store Publishing'
    ],
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'srv-seo',
    title: 'SEO',
    slug: 'seo',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-16-12-09-30-3520.png',
    category: 'Services',
    shortDesc: 'Comprehensive Search Engine Optimization including technical audits, high-intent keyword targeting, on-page optimization, and authority backlinks.',
    fullDesc: 'Capture prime organic real estate on search engine result pages (SERPs). Our proven SEO methodology includes granular technical audits to fix crawl bloat and Core Web Vitals, semantic topic clustering, structured schema markup, and white-hat link acquisition. We position your brand for sustainable, compounding organic search traffic that outranks competitors.',
    features: [
      'Comprehensive Technical SEO & Crawlability Audits',
      'High-Intent Commercial Keyword & Search Intent Research',
      'On-Page Title, Meta, Heading & Structured Schema Markup',
      'High-Authority White-Hat Backlink Acquisition Strategy',
      'Local SEO, Google Business Profile & Map Pack Ranking',
      'Transparent Monthly Performance Tracking & Keyword SERP Reports'
    ],
    image: 'https://images.unsplash.com/photo-1571786256017-aee7a0c009b6?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'srv-digital-marketing',
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-16-12-13-43-6868.png',
    category: 'Services',
    shortDesc: 'Results-driven performance marketing spanning Google Ads, Meta Ads (Facebook & Instagram), social media growth, lead funnels, and retargeting.',
    fullDesc: 'Accelerate customer acquisition with laser-targeted digital marketing campaigns. We design omnichannel sales funnels, write persuasive direct-response ad copy, and deploy data-backed campaigns across Google Search, Performance Max, Facebook, Instagram, and LinkedIn. By relentlessly monitoring CAC, ROAS, and conversion metrics, we turn ad spend into predictable revenue.',
    features: [
      'Google Ads Search, Display, Shopping & Performance Max',
      'Meta Ads (Facebook & Instagram) Targeted Campaigns',
      'Full-Funnel Lead Generation & Landing Page Conversion Tuning',
      'Dynamic Retargeting & Custom Lookalike Audience Modeling',
      'Social Media Brand Strategy & Content Calendar Execution',
      'Real-Time Attribution Analytics & ROAS Optimization Dashboards'
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'srv-adsense-admob',
    title: 'Adsense / Admob Services',
    slug: 'adsense-admob-services',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-16-12-10-14-9923.png',
    category: 'Services',
    shortDesc: 'Google AdSense & AdMob approval assistance, policy compliance audits, invalid traffic protection, high-eCPM ad placements, and revenue optimization.',
    fullDesc: 'Monetize your web portals and mobile applications to their full financial potential. We specialize in navigating Google’s stringent publisher guidelines—securing fast AdSense & AdMob approvals, resolving policy violation warnings, and engineering high-eCPM ad layouts. We integrate native ads, interstitial placements, rewarded video formats, and click-fraud shields to maximize revenue while protecting account standing.',
    features: [
      'Fast-Track Google AdSense & AdMob Account Approval Assistance',
      'Publisher Policy Compliance & Policy Violation Resolution',
      'High-eCPM Ad Layout Engineering & Strategic Placement',
      'Invalid Traffic (IVT) & Click-Fraud Mitigation Solutions',
      'Rewarded Video, Native, App Open & Interstitial Ad Integration',
      'Mediation Setup & Multiple Ad Network Yield Optimization'
    ],
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'srv-payment-billing',
    title: 'Payment Gateway / Billing',
    slug: 'payment-gateway-billing',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-10-11-49-12-1739.png',
    category: 'Services',
    shortDesc: 'Secure integration of leading payment gateways (Razorpay, Stripe, Cashfree, PayPal, UPI) and automated recurring subscription billing systems.',
    fullDesc: 'Enable smooth, friction-free transactions for domestic and global buyers. We integrate enterprise-grade payment gateways featuring instant UPI payment links, QR codes, credit/debit cards, net banking, and digital wallets. Complete with automated recurring subscription billing, webhook listener architectures, GST-compliant invoicing, and proactive fraud detection mechanisms.',
    features: [
      'Razorpay, Stripe, Cashfree, PayU, PhonePe & PayPal Integrations',
      'Seamless UPI Intent, QR Codes, Cards, NetBanking & Wallets',
      'Automated Recurring Subscription Billing & Dunning Management',
      'Secure Webhook Processing with Automatic Idempotency & Retries',
      'Automated GST-Compliant PDF Invoicing & Accounting Sync',
      'Instant Refund Handling & Dispute Management Workflows'
    ],
    image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'srv-logo-graphics',
    title: 'Logo / Graphics Design',
    slug: 'logo-graphics-design',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-10-15-10-55-35-5348.svg',
    category: 'Services',
    shortDesc: 'Creative corporate branding, modern logo design, social media kits, marketing collateral, business cards, and vector illustration assets.',
    fullDesc: 'Forge an iconic, recognizable brand identity that stands out in any market. Our graphic design specialists create handcrafted vector logos, cohesive color palettes, typography systems, and brand style guides. We design premium business cards, letterheads, social media kits, promotional brochures, and digital banners tailored for high visual impact.',
    features: [
      '100% Unique Vector Logo Concepts with Complete Copyright Ownership',
      'Comprehensive Brand Identity Guidelines (Typography, Colors, Usage)',
      'Full Production Source Files (.AI, .EPS, .SVG, .PDF, High-Res PNG)',
      'Social Media Brand Kit (Covers, Profile Badges & Post Templates)',
      'Print-Ready Business Stationery (Cards, Letterheads, Envelopes)',
      'Marketing Collateral: Flyers, Banners, Brochures & Digital Graphics'
    ],
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1000&auto=format&fit=crop&q=80'
  },

  // ==========================================
  // CATEGORY 3: AI CONSULTATION
  // ==========================================
  {
    id: 's7',
    title: 'Generative Engine Optimization (GEO)',
    slug: 'generative-engine-optimization',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-16-12-09-30-3520.png',
    category: 'AI Consultation',
    shortDesc: 'Optimize your brand visibility across AI answer engines including ChatGPT, Google Gemini, and Perplexity.',
    fullDesc: 'Position your brand as the authoritative cited source in modern generative search engines. We engineer structured semantic knowledge graphs, optimize context windows, synthesize authoritative data citations, and track AI model training corpus visibility to win the future of search.',
    features: [
      'ChatGPT, Perplexity & Gemini Citation Optimization',
      'Knowledge Graph & Structured Entity Schema Engineering',
      'Autonomous Multi-Agent Fact & Citation Validation',
      'LLM Training Corpus Inclusion & Brand Mentions Strategy',
      'Real-time AI SERP Visibility & Share of Model Dashboards',
      'Competitor Brand Citation Auditing & Strategic Gap Analysis'
    ],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 's8',
    title: 'AI Marketing & Automation',
    slug: 'ai-marketing-automation',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-16-12-10-14-9923.png',
    category: 'AI Consultation',
    shortDesc: 'Deploy intelligent automation for faster ad testing, campaign optimization, and lead qualification.',
    fullDesc: 'Supercharge your marketing velocity with round-the-clock autonomous workflows. We deploy smart machine learning automations to execute continuous multivariable tests on ad creatives, dynamically allocate budget across highest-yield channels, and qualify incoming prospects instantly.',
    features: [
      '24/7 Algorithmic Ad Bid & Budget Optimization',
      'Predictive Customer Lifetime Value (LTV) Scoring',
      'Automated High-Converting Creative & Copy Synthesis',
      'Autonomous Neural Lead Qualification & Appointment Bots',
      'Zero-Touch Multi-Channel Campaign Orchestration',
      'CRM Integration with HubSpot, Salesforce & Custom Webhooks'
    ],
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 's9',
    title: 'Predictive Analytics & Lead Scoring',
    slug: 'predictive-analytics',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-08-16-12-10-34-8169.png',
    category: 'AI Consultation',
    shortDesc: 'Leverage intelligent behavioral models to identify high-intent prospects and improve campaign ROI.',
    fullDesc: 'Leverage predictive machine learning models to identify high-value customer segments before competitors do. Our algorithms correlate cross-platform engagement signals with purchasing intent, forecasting customer lifetime value and churn risk with 94% statistical confidence.',
    features: [
      'Real-time Purchase Intent Signal Detection',
      'Algorithmic Churn Prediction & Retention Workflows',
      'Automated Multi-Touch Attribution Modeling',
      'Dynamic Cohort Segmentation & Lifetime Value Forecasting',
      'Continuous Feedback Training for Ad Platform Optimization',
      'Executive KPI Dashboards with Predictive Forecasting'
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80'
  },
  {
    id: 'srv-ai-strategy',
    title: 'AI Strategy & Enterprise Roadmap',
    slug: 'ai-strategy-enterprise-roadmap',
    icon: 'https://quland.mamunuiux.com/uploads/custom-images/category--2025-10-15-10-55-35-5348.svg',
    category: 'AI Consultation',
    shortDesc: 'Executive consultation to evaluate AI feasibility, select optimal model architectures, integrate private LLMs, and guarantee ROI.',
    fullDesc: 'Navigate the complex AI landscape with clear strategic direction. We assess your operational bottlenecks, identify high-impact AI opportunities, design secure private LLM architectures (RAG, fine-tuning, embeddings), ensure compliance and data privacy, and construct actionable step-by-step implementation blueprints.',
    features: [
      'Comprehensive Enterprise AI Readiness & Feasibility Audits',
      'Private Retrieval-Augmented Generation (RAG) Architecture Design',
      'Open-Source vs Commercial LLM Cost & Latency Benchmarking',
      'Data Privacy, Security Governance & Compliance Frameworks',
      'Custom AI Agent Prototyping & Technology Stack Roadmap',
      'Executive Leadership AI Workshops & Team Upskilling'
    ],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&auto=format&fit=crop&q=80'
  }
];

export const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Discover & Analysis',
    desc: '"Discover & Analysis" encapsulates the crucial initial stages of any project or venture. During this phase, teams conduct deep competitive intelligence, audience interviews, and technical discovery.'
  },
  {
    step: '02',
    title: 'Strategy Development',
    desc: 'Translating research insights into an actionable technical blueprint, design system architecture, marketing milestones, and KPI attribution metrics tailored to your business goals.'
  },
  {
    step: '03',
    title: 'Launch & Execution',
    desc: 'Deploying the refined web solutions, running live smoke tests, tuning production server latency, and initiating aggressive growth distribution campaigns with continuous iteration.'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Nathan S. Tucker',
    role: 'Lead Designer',
    company: 'PixelForge Studio',
    rating: 5,
    avatar: 'https://quland.mamunuiux.com/uploads/website-images/1753262777_client_image.webp',
    comment: 'Working with "Quland" was a game-changer for our brand. Their innovative approach and attention to detail helped us revamp our marketing strategy completely. Results were beyond our expectations!'
  },
  {
    id: 't2',
    name: 'Megha Pandey',
    role: 'Verified Google Reviewer',
    company: 'Google Business Review',
    rating: 4,
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocKRyM1WolpMLB7I5ST-QgQ8an8ltc00RcgGLgHoGDOxQmN6-tk=w120-h120-c-rp-mo-br100',
    comment: 'The team was responsive, creative, and delivered on time. Highly recommend for small businesses and modern web development.'
  },
  {
    id: 't3',
    name: 'shorts',
    role: 'Digital Creator',
    company: 'Google Business Review',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocJG0tfcM6bbhmhyl5SQXYbyeJQSE4WN2ik5GG8a0W-LC8Kq5g=w120-h120-c-rp-mo-br100',
    comment: 'We loved the visuals and layout. Highly professional team with quick delivery, great communication, and dependable technical support.'
  },
  {
    id: 't4',
    name: 'Tp Vlogs01',
    role: 'Content Creator',
    company: 'Google Business Review',
    rating: 4,
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocJeQU1bYRbme--s6aSadLuZ43jAHPeb3YrH250Vb3ptq31h2Q=w120-h120-c-rp-mo-br100',
    comment: 'We loved the visuals and layout. Any small adjustments were addressed quickly after launch. Exceptional team to work with!'
  },
  {
    id: 't5',
    name: 'MOHD KAIF',
    role: 'Verified Reviewer',
    company: 'Google Business Review',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIl8bLgaDjQD99bzR9OygNJV3H94gLuMD7OVr9Pfg0_V-XEjNk=w120-h120-c-rp-mo-br100',
    comment: 'Outstanding engineering and website design service. The team delivered our project seamlessly with great quality and responsive support.'
  },
  {
    id: 't6',
    name: 'Nishant Kumar',
    role: 'Local Guide',
    company: 'Google Business Review',
    rating: 3,
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocLS7iliqG9D4yehQCJGklcLOg1Bko5w7G-08WED1mvmzkYSRQ=w120-h120-c-rp-mo-ba2-br100',
    comment: 'Solid team and great design sense. Working with SRWEBNET has been very beneficial for our digital growth and online reach.'
  },
  {
    id: 't7',
    name: 'Sibani Mukherjee',
    role: 'Verified Client',
    company: 'Google Business Review',
    rating: 4,
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocLrucuKSwUNbJlWi9DtPgfHmMl2udupl1znsWajuX6w5etahw=w120-h120-c-rp-mo-br100',
    comment: 'Professional web designing and dependable IT support. Delighted with the responsive design, turnaround speed, and ongoing guidance.'
  },
  {
    id: 't8',
    name: 'Free fire Kinger',
    role: 'Verified Reviewer',
    company: 'Google Business Review',
    rating: 3,
    avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjU3obKkSPVG1etq1rQSlwV51jJyK69NGdfHGCmosm0KLLwWjJ8=w120-h120-c-rp-mo-br100',
    comment: 'They got the job done with dedication and skill. A dependable partner for custom web development and digital solutions.'
  },
  {
    id: 't9',
    name: 'Rahul Mehta',
    role: 'CEO',
    company: 'VisionTech Enterprises',
    rating: 5,
    avatar: 'https://srwebnet.in/wp-content/uploads/2016/01/rahul-mehta-350x350.jpg',
    comment: 'SR WEB NETWORK ~ THE IT CAFE has been an essential partner for our organization. Their tailored web platforms and responsive team streamlined our operations and boosted productivity significantly.'
  },
  {
    id: 't10',
    name: 'Ankit Sinha',
    role: 'Operations Head',
    company: 'Orion Solutions',
    rating: 5,
    avatar: 'https://srwebnet.in/wp-content/uploads/2016/01/ankit-sinha-350x350.jpg',
    comment: 'From initial consultation to deployment, their team demonstrated deep technical expertise. Our web application and digital performance exceeded all internal benchmarks.'
  },
  {
    id: 't11',
    name: 'Neha Verma',
    role: 'Product Lead',
    company: 'DeltaCore Innovations',
    rating: 4,
    avatar: 'https://srwebnet.in/wp-content/uploads/2016/01/neha-verma-350x350.jpg',
    comment: 'The innovative approach and attention to detail from the engineering team helped revamp our brand presence completely. The end results were delivered well ahead of schedule.'
  },
  {
    id: 't12',
    name: 'Rohit Malhotra',
    role: 'CFO',
    company: 'Apex FinCorp',
    rating: 5,
    avatar: 'https://srwebnet.in/wp-content/uploads/2016/01/rohit-malhotra-350x350.jpg',
    comment: 'Outstanding billing systems and custom ERP architecture. The IT Cafe delivered rock-solid reliability with modern security standards and dependable ongoing technical support.'
  },
  {
    id: 't13',
    name: 'Priya Nair',
    role: 'Sustainability Head',
    company: 'GreenWave Energy',
    rating: 5,
    avatar: 'https://srwebnet.in/wp-content/uploads/2016/01/priya-nair-350x350.jpg',
    comment: 'Exceptional professionalism and timely delivery. Their team crafted a clean, accessible website that our partners love and browse effortlessly.'
  },
  {
    id: 't14',
    name: 'Amit Khurana',
    role: 'Director of Technology',
    company: 'FastRoute Logistics',
    rating: 5,
    avatar: 'https://srwebnet.in/wp-content/uploads/2016/01/amit-khurana-350x350.jpg',
    comment: '24/7 dedicated support and custom web application engineering that consistently exceeds our expectations across multiple transport routes.'
  },
  {
    id: 't15',
    name: 'Sujata Mohanty',
    role: 'Founder',
    company: 'Odisha Artisans Co-op',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    comment: 'Outstanding e-commerce website development for our local handicraft business. Customer engagement has doubled since our new site went live!'
  },
  {
    id: 't16',
    name: 'Debabrata Rout',
    role: 'Managing Director',
    company: 'Kujang Trading Corp',
    rating: 4,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    comment: 'Very reliable team for web hosting, domain setup, and cloud email migrations. Smooth communication throughout the entire process.'
  },
  {
    id: 't17',
    name: 'Sunil Patra',
    role: 'Local Guide',
    company: 'Google Business Review',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    comment: 'Best IT and website development company in Paradeep. Honest pricing and expert technical guidance for complex enterprise applications.'
  },
  {
    id: 't18',
    name: 'Ananya Jena',
    role: 'Marketing Lead',
    company: 'Paradeep Logistics Hub',
    rating: 4,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    comment: 'Super fast response time whenever we need feature updates or maintenance. Their developers are thorough, friendly, and knowledgeable.'
  },
  {
    id: 't19',
    name: 'Bikash Chandra Sahoo',
    role: 'Business Owner',
    company: 'Sahoo Industrial Supplies',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    comment: 'Our corporate portal was developed within deadline with zero server downtime. Highly recommended for full-stack web and cloud development.'
  },
  {
    id: 't20',
    name: 'Pooja Das',
    role: 'Verified Google Reviewer',
    company: 'Google Business Review',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    comment: 'The UI/UX design is clean, intuitive, and modern. Our conversion rate increased significantly after the redesign launched.'
  },
  {
    id: 't21',
    name: 'Manas Ranjan Swain',
    role: 'Tech Consultant',
    company: 'Jagatsinghpur IT Solutions',
    rating: 4,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    comment: 'Very knowledgeable engineers in React, Node, and AWS deployment. They solved our database optimization bottleneck effortlessly.'
  },
  {
    id: 't22',
    name: 'Rashmi Rekha Behera',
    role: 'E-Commerce Merchant',
    company: 'Google Business Review',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    comment: 'Their payment gateway integration and mobile responsive checkout helped us expand pan-India seamlessly. Thank you SRWEBNET!'
  },
  {
    id: 't23',
    name: 'Ashok Kumar Nayak',
    role: 'Store Owner',
    company: 'Google Business Review',
    rating: 3,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    comment: 'Good quality website delivered. Initial setup took a few days longer than expected, but the final support was commendable.'
  },
  {
    id: 't24',
    name: 'Deepak Barik',
    role: 'Local Guide',
    company: 'Google Business Review',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    comment: 'Great experience working with The IT Cafe team. Their hosting speed and customer support are definitely the best in Odisha.'
  },
  {
    id: 't25',
    name: 'Sneha Mishra',
    role: 'Digital Marketer',
    company: 'Google Business Review',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    comment: 'SEO rankings for our target keywords improved within three months of site launch. Solid technical SEO foundation!'
  },
  {
    id: 't26',
    name: 'Rajendra Prasad Panda',
    role: 'Director',
    company: 'Panda Maritime Services',
    rating: 4,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    comment: 'Dependable enterprise software and portal development. They understand corporate workflows and deliver robust code.'
  },
  {
    id: 't27',
    name: 'Tanmay Das',
    role: 'App Developer & Client',
    company: 'Google Business Review',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    comment: 'Collaborated on an Android & iOS app project. Clean API architecture and prompt debugging. Will definitely hire again.'
  },
  {
    id: 't28',
    name: 'Lipsa Rani Biswal',
    role: 'Entrepreneur',
    company: 'Google Business Review',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    comment: 'From logo design to complete website deployment, SRWEBNET handled everything with genuine care and professionalism.'
  },
  {
    id: 't29',
    name: 'Pradeep Kumar Sethi',
    role: 'Operations Head',
    company: 'Eastern Freight Logistics',
    rating: 4,
    avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80',
    comment: 'Solid uptime, reliable email servers, and prompt support ticketing. A trusted technology partner for our daily operations.'
  },
  {
    id: 't30',
    name: 'Smruti Ranjan Mahapatra',
    role: 'Business Leader',
    company: 'Coastal Tech Ventures',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
    comment: 'Over 16 years of consistent digital excellence. Their team brings unmatched dedication, deep technical skills, and reliable support.'
  }
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'b1',
    title: 'People The Office Analyzing Checking Finance Graphs',
    slug: 'people-office-analyzing-checking-finance-graphs',
    category: 'IT Design Solutions',
    date: 'October 10, 2025',
    author: 'Admin Quland',
    readTime: '5 min read',
    image: 'https://quland.mamunuiux.com/uploads/custom-images/blog--2025-08-10-11-05-33-5541.webp',
    excerpt: 'Modern financial modeling and analytics dashboards allow teams to visualize runway, unit economics, and client acquisition velocity with zero guesswork.',
    content: [
      'In today’s hyper-connected corporate ecosystems, cross-functional collaboration hinges upon accurate, real-time data transparency. When executive teams review financial forecasts and client retention metrics, static spreadsheets are no longer sufficient.',
      'Integrating interactive business intelligence visualizers into custom CMS dashboards enables instantaneous scenario modeling. Stakeholders can stress-test operating budgets, model churn scenarios, and align strategic hiring roadmaps with verifiable cash flow horizons.',
      'By coupling responsive design systems with server-side caching, modern agencies can present complex telemetry reports on any mobile viewport seamlessly.'
    ],
    tags: ['Finance', 'Analytics', 'Business', 'Dashboard']
  },
  {
    id: 'b2',
    title: 'Human Capital Cost Trends & Workforce Evolution',
    slug: 'human-capital-cost-trends',
    category: 'IT Design Solutions',
    date: 'October 10, 2025',
    author: 'Admin Quland',
    readTime: '7 min read',
    image: 'https://quland.mamunuiux.com/uploads/custom-images/blog--2025-02-22-04-26-31-7673.webp',
    excerpt: 'Examining global labor rates, hybrid workplace infrastructure, and the productivity multipliers brought by automated content management systems.',
    content: [
      'The modern workforce landscape has shifted irrevocably toward decentralized, outcome-oriented structures. Organizations that leverage intelligent content management systems empower distributed teams to publish, localize, and manage content asynchronously.',
      'Our analysis reveals that companies adopting modular web templates and unified CMS workflows reduce project delivery cycles by up to 45%, while dramatically reducing administrative overhead.',
      'Investing in scalable software ecosystems ensures teams spend less time wrestling with technical roadblocks and more time innovating for clients.'
    ],
    tags: ['Workforce', 'Productivity', 'Strategy', 'Trends']
  },
  {
    id: 'b3',
    title: 'Labor Expense Optimization Strategies for Digital Agencies',
    slug: 'labor-expense-optimization-strategies',
    category: 'Web Design & Development',
    date: 'October 10, 2025',
    author: 'Admin Quland',
    readTime: '6 min read',
    image: 'https://quland.mamunuiux.com/uploads/custom-images/blog--2025-08-10-11-20-39-4702.webp',
    excerpt: 'How leading digital marketing agencies streamline development sprints, eliminate design debt, and enhance profit margins through reusable components.',
    content: [
      'Margins in the digital agency realm are under constant pressure from expanding scope demands and tight deadlines. Standardizing on robust design tokens, reusable component libraries, and a cohesive CMS framework eliminates redundant coding sprints.',
      'Developers can focus on novel business logic and custom client integrations rather than reinventing standard responsive menus, checkout workflows, and authentication flows.',
      'The outcome is faster time-to-market, consistent visual excellence across mobile and desktop, and substantially higher gross margins.'
    ],
    tags: ['Web Design', 'Optimization', 'Agency Growth', 'Code Quality']
  },
  {
    id: 'b4',
    title: 'Generative Search & GEO: Conquering AI Answer Engines',
    slug: 'generative-search-geo-ai-answer-engines',
    category: 'SEO & Marketing',
    date: 'October 14, 2025',
    author: 'Elena Rostova',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&auto=format&fit=crop&q=80',
    excerpt: 'How brands must adjust their content structures to become authoritative citation references inside ChatGPT, Perplexity, and Gemini AI summaries.',
    content: [
      'Search behavior is undergoing its most radical transformation in twenty-five years. Users are increasingly consulting AI answer engines directly rather than clicking through ten blue links on search result pages.',
      'Generative Engine Optimization (GEO) focuses on structured factual assertions, clear entity relationships, and verifiable topical authority that LLMs can ingest and cite with confidence.',
      'By architecting information into semantic knowledge nodes, our clients consistently capture prime citations in multi-agent response streams.'
    ],
    tags: ['SEO', 'AI Search', 'GEO', 'Google Gemini']
  },
  {
    id: 'b5',
    title: 'Headless Architecture vs. Monoliths: A High-Scale Guide',
    slug: 'headless-architecture-vs-monoliths-guide',
    category: 'Web Design & Development',
    date: 'October 18, 2025',
    author: 'Marcus Vance',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Evaluating the performance, security, and developer ergonomics of decoupled frontends versus unified enterprise web platforms.',
    content: [
      'Choosing between headless frontends and tightly coupled traditional monoliths requires balancing team agility against deployment complexity.',
      'Headless architectures excel when distributing content across multiple channels, including mobile native apps, web stores, and IoT interfaces.',
      'We unpack performance benchmarks, caching nuances, and maintenance overhead to help engineering directors make decisive infrastructure commitments.'
    ],
    tags: ['Web Development', 'Headless', 'Architecture', 'NextJS']
  },
  {
    id: 'b6',
    title: 'Next-Gen Core Web Vitals: Achieving Sub-Second Page Speeds',
    slug: 'next-gen-core-web-vitals-sub-second-speeds',
    category: 'Web Design & Development',
    date: 'October 22, 2025',
    author: 'Marcus Vance',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Proven tactics to minimize Interaction to Next Paint (INP) and eliminate cumulative layout shifts on high-traffic ecommerce portals.',
    content: [
      'Speed directly correlates with bottom-line revenue. Every 100ms improvement in page load speed translates into measurable conversion rate lifts.',
      'With INP officially replacing FID in Google Core Web Vitals, optimizing JavaScript execution and breaking up long animation frames has become paramount.',
      'Learn how we prune third-party script bloat, implement asset streaming, and build blazing-fast customer storefronts.'
    ],
    tags: ['Performance', 'Core Web Vitals', 'Optimization', 'Speed']
  },
  {
    id: 'b7',
    title: 'High-Converting B2B Landing Page Design Principles',
    slug: 'high-converting-b2b-landing-page-design',
    category: 'IT Design Solutions',
    date: 'October 25, 2025',
    author: 'Sophia Sterling',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Deconstructing visual hierarchy, optical focal paths, and psychological friction reduction to multiply enterprise inbound demo requests.',
    content: [
      'Enterprise buyers don’t read pages; they scan for immediate proof of competence, risk mitigation, and clear return on investment.',
      'Structuring value propositions above the fold, supporting claims with social validation, and designing low-friction interactive demo flows creates a steady stream of qualified pipeline.',
      'Discover the design formulas that drove an average 240% lift in lead conversions across our enterprise client base.'
    ],
    tags: ['UX Design', 'Conversion', 'B2B', 'Landing Pages']
  },
  {
    id: 'b8',
    title: 'Autonomous Multi-Agent Marketing Systems in Practice',
    slug: 'autonomous-multi-agent-marketing-systems',
    category: 'Business & Strategy',
    date: 'October 28, 2025',
    author: 'Elena Rostova',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    excerpt: 'How autonomous software agents continuously evaluate ad spend, run split-test creatives, and qualify inbound leads with zero manual latency.',
    content: [
      'Autonomous software agents are reshaping digital campaign administration. Rather than relying on periodic manual audits, multi-agent systems operate 24/7.',
      'One agent monitors real-time bidding anomalies, another tests creative variants against micro-audiences, while a coordinator agent synthesizes attribution reports.',
      'We examine safety guardrails, budget caps, and deployment architectures for agency-managed agent collectives.'
    ],
    tags: ['Automation', 'Multi-Agent', 'Marketing', 'AI']
  },
  {
    id: 'b9',
    title: 'Brand Identity Systems for the Digital Era',
    slug: 'brand-identity-systems-digital-era',
    category: 'IT Design Solutions',
    date: 'November 2, 2025',
    author: 'Sophia Sterling',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Moving beyond static PDF style guides to dynamic, code-connected design token systems that evolve with your product ecosystem.',
    content: [
      'Static logo guidelines are relics of print advertising. Modern brands must operate seamlessly across dark mode UIs, micro-interactions, and spatial interfaces.',
      'Connecting design tokens directly between Figma and production CSS ensures visual fidelity is preserved across mobile, desktop, and marketing collaterals.',
      'A scalable design system accelerates sprint velocity by enabling product teams to assemble verified layouts effortlessly.'
    ],
    tags: ['Branding', 'Design Tokens', 'Design System', 'UI/UX']
  },
  {
    id: 'b10',
    title: 'Precision Attribution: Measuring Non-Linear Buyer Journeys',
    slug: 'precision-attribution-non-linear-buyer-journeys',
    category: 'Business & Strategy',
    date: 'November 6, 2025',
    author: 'Elena Rostova',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Solving the multi-touch attribution puzzle in privacy-first ecosystems where cookies and third-party tracking have decayed.',
    content: [
      'With browser tracking restrictions and mobile privacy frameworks, last-touch attribution models provide wildly misleading marketing signals.',
      'First-party data capture, server-side tracking pipelines, and statistical media mix modeling offer an enduring, privacy-compliant foundation for attribution.',
      'Understand how forward-thinking growth teams allocate marketing capital based on verifiable multi-touch influence.'
    ],
    tags: ['Attribution', 'Analytics', 'First-Party Data', 'Growth']
  },
  {
    id: 'b11',
    title: 'Interactive Data Visualizations for Customer Dashboards',
    slug: 'interactive-data-visualizations-customer-dashboards',
    category: 'Web Design & Development',
    date: 'November 10, 2025',
    author: 'Marcus Vance',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Crafting responsive SVG and Canvas charting libraries that translate complex backend datasets into intuitive executive decision tools.',
    content: [
      'Raw data is an executive burden; well-designed graphical visualizers are an actionable superpower.',
      'Leveraging modern D3 and SVG charting primitives with smooth transition animations allows users to explore hierarchical trends without cognitive overload.',
      'We break down mobile touch gestures, accessible color scales, and high-density information architecture patterns.'
    ],
    tags: ['Data Viz', 'D3', 'Frontend', 'Dashboard']
  },
  {
    id: 'b12',
    title: 'Zero-Trust Security for Client Portals and CMS Backends',
    slug: 'zero-trust-security-client-portals-cms',
    category: 'IT Design Solutions',
    date: 'November 14, 2025',
    author: 'Admin Quland',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Hardening digital agency client applications against credential stuffing, API leaks, and session hijacking attacks.',
    content: [
      'Security is not an afterthought; it is a foundational feature of every robust web platform.',
      'Implementing strict role-based access control (RBAC), multi-factor authentication, and encrypted token exchanges safeguards sensitive customer data.',
      'Discover the security checklists and penetration testing regimens our team employs across all enterprise production releases.'
    ],
    tags: ['Security', 'Zero Trust', 'Authentication', 'Infra']
  },
  {
    id: 'b13',
    title: 'Semantic HTML & Web Accessibility (WCAG 2.2 AA) in 2025',
    slug: 'semantic-html-web-accessibility-wcag',
    category: 'Web Design & Development',
    date: 'November 18, 2025',
    author: 'Sophia Sterling',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Why accessible design is both an ethical mandate and a major competitive advantage in modern organic search visibility.',
    content: [
      'Accessibility should never be an afterthought patched on with third-party overlay widgets.',
      'Proper semantic document structures, keyboard navigation traps, contrast compliance, and screen-reader testing ensure digital experiences serve every user equally.',
      'Search engines increasingly reward accessible sites because structural clarity mirrors how web crawlers ingest content.'
    ],
    tags: ['Accessibility', 'a11y', 'WCAG', 'HTML']
  },
  {
    id: 'b14',
    title: 'Hyper-Localized Search Strategies for Global Brands',
    slug: 'hyper-localized-search-strategies-global-brands',
    category: 'SEO & Marketing',
    date: 'November 22, 2025',
    author: 'Elena Rostova',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Mastering multi-language SEO, regional entity schemas, and localized content hubs to capture regional buyer intent at scale.',
    content: [
      'Expanding into international markets requires far more than mechanical machine translation.',
      'Regional search engines and localized Google algorithms reward content that reflects local idioms, geographic landmarks, and localized schema markups.',
      'We highlight how global enterprises manage multi-lingual hreflang configurations without indexation bloat or cannibalization.'
    ],
    tags: ['International SEO', 'Localization', 'Growth', 'Hreflang']
  },
  {
    id: 'b15',
    title: 'The Psychology of Micro-Interactions in Web Applications',
    slug: 'psychology-micro-interactions-web-applications',
    category: 'IT Design Solutions',
    date: 'November 26, 2025',
    author: 'Sophia Sterling',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&auto=format&fit=crop&q=80',
    excerpt: 'How subtle haptic cues, button spring physics, and skeleton loaders create perceived instant responsiveness and delight.',
    content: [
      'The difference between an ordinary website and an unforgettable digital experience lies in the details of micro-interactions.',
      'Spring-physics hover states, optimistic UI updates, and smooth state transitions provide subconscious confirmation that user intent was received.',
      'Learn how we calibrate animation curves and timing to ensure interactions feel natural without introducing layout delays.'
    ],
    tags: ['Micro-Interactions', 'Animation', 'UX', 'Framer Motion']
  },
  {
    id: 'b16',
    title: 'Customer Lifetime Value (LTV) Optimization for SaaS',
    slug: 'customer-lifetime-value-ltv-saas-growth',
    category: 'Business & Strategy',
    date: 'November 30, 2025',
    author: 'Admin Quland',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Identifying early churn signals, automating onboarding touchpoints, and structuring expansion tiers that sustain long-term recurring revenue.',
    content: [
      'Acquiring a new customer costs five to seven times more than retaining an existing one.',
      'Predictive customer health scores allow customer success teams to intervene proactively with personalized support before accounts decide to downgrade.',
      'Discover key retention frameworks, in-app education triggers, and expansion pricing structures that fuel compound SaaS growth.'
    ],
    tags: ['SaaS', 'Retention', 'LTV', 'Unit Economics']
  },
  {
    id: 'b17',
    title: 'API-First Development: Connecting Modern Agency Toolchains',
    slug: 'api-first-development-agency-toolchains',
    category: 'Web Design & Development',
    date: 'December 4, 2025',
    author: 'Marcus Vance',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Unifying Stripe payments, CRM lead feeds, and custom analytics webhooks into high-throughput asynchronous serverless endpoints.',
    content: [
      'Monolithic plugins and brittle point-to-point connections create immense maintenance debt over time.',
      'Adopting an API-first approach with typed schemas (OpenAPI, tRPC) allows frontend and backend developers to iterate in parallel with zero runtime surprises.',
      'Explore our best practices for event-driven webhooks, rate limiting, and automated endpoint contract testing.'
    ],
    tags: ['API', 'Backend', 'Serverless', 'TypeScript']
  },
  {
    id: 'b18',
    title: 'Content Atomization: Multiplying ROI on Research Reports',
    slug: 'content-atomization-multiplying-roi-reports',
    category: 'SEO & Marketing',
    date: 'December 8, 2025',
    author: 'Elena Rostova',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Transforming a single 2,000-word original industry whitepaper into 30 high-impact assets across LinkedIn, newsletter, and video.',
    content: [
      'Creating authoritative, data-backed original research requires substantial intellectual capital. Don’t let it sit idly as a single downloadable PDF.',
      'By decomposing core findings into bite-sized charts, LinkedIn carousels, short executive quote snippets, and targeted email nurture sequences, you maximize distribution impact.',
      'Learn our content atomization playbook to generate 6 months of multi-channel engagement from a single research sprint.'
    ],
    tags: ['Content Marketing', 'Distribution', 'Strategy', 'ROI']
  },
  {
    id: 'b19',
    title: 'Optimizing Edge Caching and CDN Stacks for Dynamic Web Apps',
    slug: 'optimizing-edge-caching-cdn-stacks-web-apps',
    category: 'Web Design & Development',
    date: 'December 12, 2025',
    author: 'Marcus Vance',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Leveraging Cloudflare Workers, stale-while-revalidate headers, and edge computed rendering for instantaneous global delivery.',
    content: [
      'Serving content from centralized origin servers introduces noticeable latency for international visitors.',
      'Deploying compute logic directly to edge nodes lets you authenticate, personalize, and serve cached responses within 15 milliseconds of the user.',
      'We share practical cache invalidation strategies that keep dynamic commerce catalogs real-time fresh without overloading database clusters.'
    ],
    tags: ['Edge Computing', 'CDN', 'Performance', 'Cloudflare']
  },
  {
    id: 'b20',
    title: 'The Modern Digital Agency Tech Stack for 2026',
    slug: 'modern-digital-agency-tech-stack-2026',
    category: 'Business & Strategy',
    date: 'December 16, 2025',
    author: 'Admin Quland',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80',
    excerpt: 'An inside look at our core toolkit: Next.js, Tailwind CSS, TypeScript, modern CMS engines, and automated CI/CD deployment pipelines.',
    content: [
      'Agency efficiency boils down to developer ergonomics, reliable component systems, and zero-friction deployment loops.',
      'By consolidating our technical stack around TypeScript, modular Tailwind components, and continuous linting suites, our teams deliver client milestones 50% faster.',
      'Review our vetted software stack recommendations and tooling choices for high-performance creative engineering agencies.'
    ],
    tags: ['Tech Stack', 'Agency Growth', 'Tooling', 'Engineering']
  }
];

export const PORTFOLIO_PROJECTS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'TechFlow Mobile & Web Platform',
    slug: 'techflow-platform',
    category: 'Web Development',
    client: 'TechFlow Global Inc.',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80',
    tags: ['Laravel', 'Tailwind CSS', 'React', 'Cloud'],
    summary: 'A unified enterprise SaaS platform handling cross-team sprint tracking, real-time customer support, and financial reporting across 14 global divisions.',
    deliverables: ['Custom Web App', 'Design System', 'API Architecture', 'Performance Tuning']
  },
  {
    id: 'p2',
    title: 'Alpha Organic SEO Growth Campaign',
    slug: 'alpha-seo-campaign',
    category: 'SEO & Marketing',
    client: 'Alpha Retail Brands',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=80',
    tags: ['SEO', 'Analytics', 'Content Strategy'],
    summary: 'Multiplied organic non-brand search traffic by 420% in 9 months, securing #1 rankings for 180+ commercial intent e-commerce keywords.',
    deliverables: ['Technical SEO Audit', 'Content Marketing Plan', 'Link Building Engine', 'Schema Markup']
  },
  {
    id: 'p3',
    title: 'Horizon Autonomous AI Platform',
    slug: 'horizon-ai-platform',
    category: 'AI Software',
    client: 'Horizon Systems',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=80',
    tags: ['AI/ML', 'Next.js', 'Tailwind', 'Real-time'],
    summary: 'An intuitive interface for querying enterprise unstructured documents with conversational AI and strict compliance verification.',
    deliverables: ['UI/UX Redesign', 'Semantic Vector Search', 'Enterprise Access Control']
  },
  {
    id: 'p4',
    title: 'Quantum Cloud Hosting Dashboard',
    slug: 'quantum-cloud-dashboard',
    category: 'Cloud Solutions',
    client: 'Quantum Networks',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&auto=format&fit=crop&q=80',
    tags: ['Cloud', 'DevOps', 'Microservices'],
    summary: 'Real-time telemetry monitor and server management console providing edge latency alerts and auto-scaling rules.',
    deliverables: ['Microservices Dashboard', 'WebSocket Feed', 'Dark Mode UI']
  },
  {
    id: 'p5',
    title: 'Lumina Luxury Fashion Store',
    slug: 'lumina-ecommerce',
    category: 'UI/UX Design',
    client: 'Lumina Paris',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&auto=format&fit=crop&q=80',
    tags: ['E-Commerce', 'Branding', 'Mobile First'],
    summary: 'A high-converting, minimalist fashion shopping experience that elevated cart completion rates by 34% in the first quarter.',
    deliverables: ['E-Commerce Storefront', 'Checkout Funnel Optimization', 'Editorial Lookbook']
  },
  {
    id: 'p6',
    title: 'Vertex Corporate Rebranding & CMS',
    slug: 'vertex-rebranding',
    category: 'Branding',
    client: 'Vertex Capital Partners',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&auto=format&fit=crop&q=80',
    tags: ['Identity', 'Typography', 'CMS'],
    summary: 'End-to-end brand transformation including modern logomark, typography guidelines, responsive corporate web portal, and CMS management.',
    deliverables: ['Brand Guidelines', 'Corporate Website', 'Multilingual CMS']
  }
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prd-1',
    name: 'Quland Ultimate Agency UI Kit',
    slug: 'quland-agency-ui-kit',
    price: 49.00,
    originalPrice: 89.00,
    rating: 4.9,
    reviewsCount: 128,
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=80',
    category: 'Digital Assets',
    badge: 'Best Seller',
    stock: 250,
    description: 'Over 200+ meticulously crafted Figma components, modern responsive landing pages, and responsive design tokens for digital agencies.'
  },
  {
    id: 'prd-2',
    name: 'Enterprise SEO Audit Toolkit',
    slug: 'enterprise-seo-toolkit',
    price: 29.00,
    originalPrice: 59.00,
    rating: 4.8,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
    category: 'Marketing Tools',
    badge: 'Popular',
    stock: 180,
    description: 'Complete checklist, crawl comparison sheets, backlink toxicity matrices, and automated client presentation slides.'
  },
  {
    id: 'prd-3',
    name: 'SaaS Marketing Playbook 2026',
    slug: 'saas-marketing-playbook',
    price: 39.00,
    originalPrice: 65.00,
    rating: 5.0,
    reviewsCount: 76,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
    category: 'E-Books & Guides',
    stock: 500,
    description: 'Proven growth loops, cold email outbound templates, PLG onboarding teardowns, and high-conversion landing page blueprints.'
  },
  {
    id: 'prd-4',
    name: 'Cloud Security Compliance Bundle',
    slug: 'cloud-security-bundle',
    price: 79.00,
    originalPrice: 120.00,
    rating: 4.9,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
    category: 'DevOps & Cloud',
    stock: 95,
    description: 'Terraform configurations, SOC2 audit readiness templates, and zero-trust IAM policy modules for AWS, GCP, and Azure.'
  },
  {
    id: 'prd-5',
    name: 'Modern Tailwind CSS Dashboard Kit',
    slug: 'tailwind-dashboard-kit',
    price: 55.00,
    originalPrice: 95.00,
    rating: 4.8,
    reviewsCount: 110,
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&auto=format&fit=crop&q=80',
    category: 'Code Templates',
    badge: 'Hot',
    stock: 320,
    description: 'Clean admin dashboard layout with dark/light themes, data tables, analytical charts, role-based controls, and responsive navigation.'
  },
  {
    id: 'prd-6',
    name: 'Social Media Growth Content Pack',
    slug: 'social-media-content-pack',
    price: 25.00,
    originalPrice: 45.00,
    rating: 4.7,
    reviewsCount: 65,
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&auto=format&fit=crop&q=80',
    category: 'Social Media',
    stock: 400,
    description: '300+ editable Canva & Figma carousel slides, video reel covers, and copy formulas designed for organic viral engagement.'
  }
];

export const TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: 'tm-rashmi',
    name: 'Rashmi Ranjan',
    role: 'Founder, System Admin',
    image: '/team-rrs.webp',
    bio: 'Dealing with Technical Resolution With Core Tech Function Integration.',
    email: 'support@theitcafe.in',
    socials: { linkedin: '#', twitter: '#' }
  },
  {
    id: 'tm-jyoti',
    name: 'Jyoti Ranjan',
    role: 'Co-Founder, HR Head',
    image: '/team-jyoti.jpg',
    bio: 'Involving with Leading The Team Management, Recruitments etc.',
    email: 'support@theitcafe.in',
    socials: { linkedin: '#', twitter: '#' }
  },
  {
    id: 'tm-bikram',
    name: 'Bikram S.',
    role: 'Head of Design',
    image: '/team-bikram.webp',
    bio: 'UI/UX Developer, With Leading Design Expert To Clients Projects.',
    email: 'support@theitcafe.in',
    socials: { linkedin: '#', twitter: '#' }
  },
  {
    id: 'tm-kartikey',
    name: 'Kumar Kartikey',
    role: 'Fullstack Developer',
    image: '/team-kartikeya.jpg',
    bio: 'Delivering Your Specified Needs With The Excellent Expertise.',
    email: 'support@theitcafe.in',
    socials: { linkedin: '#', github: '#' }
  },
  {
    id: 'tm-manoranjan',
    name: 'Mano Ranjan',
    role: 'Client Relationship Manager (CRM)',
    image: '/team-manoranjan.webp',
    bio: 'Onboarding Clients To System, Management Of Projects, Lead Management.',
    email: 'support@theitcafe.in',
    socials: { linkedin: '#' }
  },
  {
    id: 'tm-anand',
    name: 'Anand Kumar',
    role: 'CMO, QA Lead',
    image: '/team-anand.webp',
    bio: 'Core Responsibilities for Marketing Quality Strategy.',
    email: 'support@theitcafe.in',
    socials: { linkedin: '#' }
  },
  {
    id: 'tm-santosh',
    name: 'Santosh S.',
    role: 'SEO Expert',
    image: '/team-santosh.jpg',
    bio: 'Responsible For Boost Your Business With SEO Expertise.',
    email: 'support@theitcafe.in',
    socials: { linkedin: '#' }
  }
];

export const PRICING_PLANS: PricingPlanItem[] = [
  {
    id: 'starter',
    name: 'Startup Launch',
    monthlyPrice: 29,
    yearlyPrice: 290,
    description: 'Ideal for early-stage startups and small creative businesses ready to launch their digital footprint.',
    features: [
      { title: 'Responsive Multi-page Website', included: true },
      { title: 'Content Management System (CMS)', included: true },
      { title: 'Basic SEO & Analytics Integration', included: true },
      { title: 'Standard SSL & Hosting Setup', included: true },
      { title: 'Priority 24/7 Slack Channel', included: false },
      { title: 'Custom API Integrations', included: false },
      { title: 'Dedicated Account Strategist', included: false }
    ],
    ctaText: 'Get Started'
  },
  {
    id: 'business',
    name: 'Growth Agency',
    monthlyPrice: 79,
    yearlyPrice: 790,
    description: 'Designed for scaling companies needing custom design systems, speed optimization, and lead funnels.',
    isPopular: true,
    features: [
      { title: 'Responsive Multi-page Website', included: true },
      { title: 'Content Management System (CMS)', included: true },
      { title: 'Advanced Technical SEO & Schema', included: true },
      { title: 'E-commerce & Checkout Setup', included: true },
      { title: 'Priority 24/7 Slack Channel', included: true },
      { title: 'Custom API & Webhooks', included: true },
      { title: 'Dedicated Account Strategist', included: false }
    ],
    ctaText: 'Scale Your Agency'
  },
  {
    id: 'enterprise',
    name: 'Enterprise VIP',
    monthlyPrice: 199,
    yearlyPrice: 1990,
    description: 'Tailor-made cloud architecture, custom software development, and dedicated engineering sprint teams.',
    features: [
      { title: 'Unlimited Custom Pages & Layouts', included: true },
      { title: 'Enterprise CMS with Custom Roles', included: true },
      { title: 'Dedicated Cloud Infrastructure', included: true },
      { title: 'Full E-commerce & Multi-currency', included: true },
      { title: '24/7 Dedicated Support & SLA', included: true },
      { title: 'Zero-trust Security & Compliance', included: true },
      { title: 'Dedicated Engineering Squad', included: true }
    ],
    ctaText: 'Contact Enterprise'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    category: 'General',
    question: 'What is Quland Laravel Content Management System?',
    answer: 'Quland is a modern, high-performance Laravel 10 CMS crafted specifically for digital agencies, startups, and enterprises. It provides 7-9 unique ready-to-use themes, complete e-commerce shop capabilities, dynamic portfolios, service showcases, user management, and seamless multilingual support.'
  },
  {
    id: 'f2',
    category: 'General',
    question: 'Can I switch between different theme styles easily?',
    answer: 'Yes! Quland features an integrated real-time theme selector allowing you to switch instantly between Digital Marketing, Business Consulting, SEO Agency, Creative Agency, AI Software, IT Business, SaaS, Portfolio, and Finance themes with adaptive color palettes and layouts.'
  },
  {
    id: 'f3',
    category: 'Services',
    question: 'How does Quland handle SEO optimization and core web vitals?',
    answer: 'Every page is structured with semantic HTML5 tags, automatic OpenGraph meta attributes, lightweight minified Tailwind CSS utilities, responsive image loaders, and clean canonical routes to ensure lightning-fast 95+ Google PageSpeed scores.'
  },
  {
    id: 'f4',
    category: 'Pricing',
    question: 'Are payments secure and which gateways are supported?',
    answer: 'The system is architected to support major secure payment processors including Stripe, PayPal, Razorpay, and direct offline bank transfers with SSL encryption and automated PDF invoice generation.'
  },
  {
    id: 'f5',
    category: 'Support',
    question: 'How do I contact support or request a custom quote?',
    answer: 'You can submit an inquiry through our Contact Us form, email us directly at support@theitcafe.in, or call our hotline at 7978-636-835. Our technical agency team responds within 2 business hours.'
  }
];
