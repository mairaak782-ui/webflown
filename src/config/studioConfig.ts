/**
 * CENTRALIZED STUDIO CONFIGURATION — WEBFLOWN
 * Update founder details, services, real client projects, concept placeholders,
 * testimonials, editorial articles, FAQs, and contact channels here.
 */
import carouselArchImg from '../assets/images/carousel_architecture_web_1797094574792.webp';
import carouselEcomImg from '../assets/images/carousel_ecommerce_editorial_web_1797094572166.webp';
import carouselSaasImg from '../assets/images/carousel_saas_landing_web_1797094575397.webp';
import heroPortraitImg from '../assets/images/hero_niqab_sunset_silhouette_1797092666116.webp';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  inquiryPresetType: string;
  description: string;
}

export interface PortfolioProject {
  id: string;
  featured: boolean;
  isPlaceholder?: boolean;
  projectName: string;
  projectCategory: string;
  liveWebsiteUrl: string;
  description: string;
  servicesDelivered: string[];
  technologiesUsed: string[];
  caseStudy: {
    overview: string;
    challenge: string;
    approach: string;
    outcomeNotes: string[];
  };
  previewImage: string;
  previewWebp?: string;
  previewImageAlt: string;
  domainLabel: string;
}

export interface ShowcaseSlide {
  id: string;
  statusLabel: string;
  isPlaceholder: boolean;
  title: string;
  category: string;
  description: string;
  image: string;
  imageWebp?: string;
  imageAlt: string;
  presetService: string;
  liveUrl?: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: string;
  statusTag: string;
  readTime: string;
  title: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
  }[];
  relatedLinks: {
    label: string;
    sectionId: string;
  }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  relatedLink?: {
    label: string;
    sectionId: string;
  };
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  roleOrCompany: string;
}

export interface SectionOrderItem {
  id: string;
  label: string;
}

export const studioConfig = {
  brand: {
    businessName: 'Webflown',
    wordmark: 'Webflown',
    logoImage: '/assets/aistudio/image_bf74ee9b.png',
    logoWebp: '/assets/aistudio/image_bf74ee9b.webp',
    logoSmallWebp: '/assets/aistudio/image_bf74ee9b_sm.webp',
    founderName: 'Maira',
    professionalTitle: 'Independent Web Designer & Developer',
    tagline: 'Digital Experiences. Designed to Make an Impact.',
    footerTagline: 'Thoughtfully designed. Purposefully developed.',
    coreMessage:
      'I design and develop thoughtful, modern websites that help businesses establish credibility, attract customers and grow their digital presence.',
    location: 'Pakistan · Working with Local & International Clients',
    email: 'mairaak782@gmail.com',
    whatsappDisplay: '+92 330 3093773',
    whatsappUrl: 'https://wa.me/923303093773',
    socials: {
      linkedin: 'https://www.linkedin.com/in/maira-jabeen-90b785301',
      instagram: null as string | null,
      github: null as string | null,
    },
    copyrightYear: 2026,
  },

  colors: {
    espresso: '#160D0A',
    umber: '#24130F',
    ivory: '#F5EFE7',
    pureWhite: '#FFFFFF',
    burntOrange: '#F15A24',
    champagne: '#D7AD83',
    mutedBrown: '#35231D',
  },

  seo: {
    title: 'Webflown | Independent Web Design & Development Studio',
    description:
      'Webflown is an independent web design and development studio founded by Maira, crafting thoughtful, responsive websites for Pakistani and international clients.',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Blog', href: '#blog' },
    { label: 'FAQs', href: '#faqs' },
  ],

  sectionOrder: [
    { id: 'home', label: 'Home' },
    { id: 'intro', label: 'Philosophy' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'ai-craft', label: 'AI Craft' },
    { id: 'why-webflown', label: 'Why Webflown' },
    { id: 'process', label: 'Process' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'blog', label: 'Blog' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'contact', label: 'Contact' },
  ] as SectionOrderItem[],

  hero: {
    eyebrow: 'Independent Web Design & Development Studio',
    headline: 'Digital Experiences That Make Businesses Stand Out.',
    editorialEmphasis: 'Designed to Impress. Built to Convert.',
    supportingText:
      'I design and develop modern, responsive websites that help businesses build credibility, connect with customers and grow online.',
    primaryCta: 'Start Your Project',
    secondaryCta: 'Explore My Work',
    founderCard: {
      heading: 'Thoughtful Websites. Stronger Digital Presence.',
      copy: 'I create strategic, visually refined digital experiences that combine thoughtful design, functional development and a clear focus on business goals.',
      founderLabel: 'Founder',
      name: 'Maira',
      role: 'Independent Web Designer & Developer',
    },
    portraitImage: heroPortraitImg,
    portraitAlt:
      'Editorial silhouette portrait of Webflown founder wearing a black hijab and niqab illuminated by warm burnt-orange studio light',
  },

  intro: {
    sectionLabel: 'PHILOSOPHY',
    heading: 'Crafted Digital Solutions for Growing Brands.',
    supportingText:
      'Thoughtful design, SEO-friendly structure and purposeful development tailored around how your business communicates and converts.',
    pillars: [
      {
        number: '01',
        title: 'Credibility From the First Screen',
        body: 'Clear hierarchy, refined typography, and calm visual pacing help prospective customers trust what your business offers before they scroll.',
      },
      {
        number: '02',
        title: 'Engineered Around Real Conversion Paths',
        body: 'From service discovery to direct WhatsApp and inquiry submission, every page guides visitors naturally without clutter or friction.',
      },
    ],
  },

  portfolio: {
    sectionLabel: 'PORTFOLIO',
    heading: 'Selected Work. Thoughtful Execution.',
    supportingText: 'Digital experiences designed with purpose, creativity and attention to detail.',
    liveCtaLabel: 'View Live Website',
    caseStudyCtaLabel: 'View Case Study',
    carouselHeading: 'Layout & Concept Explorations',
    carouselSubheading:
      'Alongside verified client launches, explore clearly labeled interface concepts prepared to demonstrate visual versatility.',
    projects: [
      {
        id: 'decent-disposal',
        featured: true,
        isPlaceholder: false,
        projectName: 'Decent Disposal',
        projectCategory: 'Commercial & Industrial Services · Live Client Project',
        liveWebsiteUrl: 'https://decentdisposal.pk',
        description:
          'A multi-service business website designed to present commercial scrap trading, office renovation, and heavy lifting & shifting capabilities with clear navigation and direct inquiry paths.',
        servicesDelivered: [
          'Website Architecture & UI Design',
          'Bilingual Navigation (EN / اردو)',
          'Service Showcase Pages',
          'Direct WhatsApp & Quote Flow',
        ],
        technologiesUsed: [
          'Responsive Frontend UI',
          'Semantic HTML & Clean SEO Markup',
          'Mobile-First Asset Optimization',
        ],
        caseStudy: {
          overview:
            'Decent Disposal needed an authoritative digital home uniting commercial scrap buying/selling, industrial lifting and shifting, and corporate renovation services into one accessible experience.',
          challenge:
            'Industrial and B2B decision-makers evaluate capability and reliability quickly; presenting diverse heavy-equipment services without overwhelming visitors required careful information hierarchy.',
          approach:
            'Structured dedicated service sections, bilingual English and Urdu navigation support, scannable capability summaries, and immediate WhatsApp and contact pathways tailored for commercial inquiries.',
          outcomeNotes: [
            'Unified core service lines inside a single structured business website at decentdisposal.pk.',
            'Built direct inquiry pathways so local and overseas visitors can verify services and reach out cleanly.',
            'Delivered across desktop and mobile viewports with clean typography and straightforward navigation.',
          ],
        },
        previewImage: '/assets/aistudio/image_390f4878.png',
        previewWebp: '/assets/aistudio/image_390f4878.webp',
        previewImageAlt:
          'Decent Disposal live website preview showing Lifting & Shifting Service headline, navigation menu, and WhatsApp action buttons',
        domainLabel: 'decentdisposal.pk',
      },
    ] as PortfolioProject[],
    showcaseCarousel: [
      {
        id: 'slide-decent-disposal',
        statusLabel: 'VERIFIED CLIENT PROJECT',
        isPlaceholder: false,
        title: 'Decent Disposal',
        category: 'Business Website · decentdisposal.pk',
        description:
          'Live commercial and industrial services website combining heavy lifting & shifting overview, bilingual navigation, and direct inquiry actions.',
        image: '/assets/aistudio/image_390f4878.png',
        imageWebp: '/assets/aistudio/image_390f4878.webp',
        imageAlt: 'Decent Disposal live website interface preview',
        presetService: 'Business Website Development',
        liveUrl: 'https://decentdisposal.pk',
      },
      {
        id: 'slide-concept-architecture',
        statusLabel: 'DESIGN CONCEPT · PLACEHOLDER',
        isPlaceholder: true,
        title: 'Editorial Architecture Portfolio Concept',
        category: 'Portfolio Concept · Not an Actual Client',
        description:
          'Conceptual dark-toned showcase template demonstrating editorial typography, full-bleed architectural framing, and quiet whitespace.',
        image: carouselArchImg,
        imageAlt: 'Editorial architecture website layout design concept',
        presetService: 'Website Redesign',
      },
      {
        id: 'slide-concept-saas',
        statusLabel: 'DESIGN CONCEPT · PLACEHOLDER',
        isPlaceholder: true,
        title: 'Product & SaaS Landing Concept',
        category: 'Landing Page Concept · Not an Actual Client',
        description:
          'Conceptual SaaS conversion page illustrating focused above-the-fold messaging, structured feature highlights, and clean contrast.',
        image: carouselSaasImg,
        imageAlt: 'SaaS product landing page layout design concept',
        presetService: 'Landing Page Design',
      },
      {
        id: 'slide-concept-ecommerce',
        statusLabel: 'DESIGN CONCEPT · PLACEHOLDER',
        isPlaceholder: true,
        title: 'Boutique Storefront Redesign Concept',
        category: 'E-commerce Concept · Not an Actual Client',
        description:
          'Conceptual warm-ivory storefront layout balancing product storytelling, uncluttered catalog hierarchy, and attentive typography.',
        image: carouselEcomImg,
        imageAlt: 'Minimalist e-commerce storefront layout design concept',
        presetService: 'E-commerce Website Design',
      },
    ] as ShowcaseSlide[],
  },

  about: {
    sectionLabel: 'ABOUT',
    heading: 'Independent by Design. Thoughtful by Nature.',
    paragraphs: [
      'Webflown is an independent web design and development studio founded by Maira.',
      "I believe a website should do more than simply look attractive. It should communicate a brand's value, build confidence with visitors and support real business growth.",
      'At Webflown, every project is approached with personal attention, careful structure and modern design standards, combining creative thinking with clean development.',
    ],
    philosophyTitle: 'Design Philosophy',
    philosophyText:
      'Every pixel earns its place by helping a visitor understand who you are, why your offer matters, and how easily they can start a conversation.',
    principles: [
      {
        label: '01',
        title: 'Clarity Over Clutter',
        detail: 'Calm layouts and readable typography let your brand message speak with quiet authority.',
      },
      {
        label: '02',
        title: 'Independent Accountability',
        detail: 'You collaborate directly with the designer and developer crafting your site from concept to launch.',
      },
      {
        label: '03',
        title: 'Built for Growth',
        detail: 'Clean code, responsive behavior, and search-friendly foundations designed to serve both Pakistani and global audiences.',
      },
    ],
    founder: {
      name: 'Maira',
      role: 'Founder · Independent Web Designer & Developer',
      location: 'Pakistan · Remote Worldwide',
      // Optional: replace null with a real portrait file path when available.
      personalPhotoUrl: null as string | null,
      personalPhotoAlt: 'Webflown Studio Emblem — Maira, Independent Web Designer & Developer',
    },
  },

  services: {
    sectionLabel: 'SERVICES',
    heading: 'Focused Services Built Around Real Business Needs.',
    introduction:
      'From launching a new company presence to refining an established site, each engagement is tailored directly to your goals.',
    items: [
      {
        id: 'business-website-development',
        number: '01',
        title: 'Business Website Development',
        inquiryPresetType: 'Business Website Development',
        description:
          'Custom multi-page websites structured to present your services clearly, build client trust, and support business inquiries locally and internationally.',
      },
      {
        id: 'landing-page-design',
        number: '02',
        title: 'Landing Page Design',
        inquiryPresetType: 'Landing Page Design',
        description:
          'Focused single-page layouts crafted around a single offer, campaign, or launch with clear messaging and direct conversion flow.',
      },
      {
        id: 'website-redesign',
        number: '03',
        title: 'Website Redesign',
        inquiryPresetType: 'Website Redesign',
        description:
          'Upgrading outdated layouts into cohesive, responsive, modern web experiences while protecting your brand identity and content clarity.',
      },
      {
        id: 'ecommerce-website-design',
        number: '04',
        title: 'E-commerce Website Design',
        inquiryPresetType: 'E-commerce Website Design',
        description:
          'Clean, thoughtfully organized online storefronts designed to highlight products clearly and provide smooth browsing across devices.',
      },
      {
        id: 'website-maintenance-support',
        number: '05',
        title: 'Website Maintenance & Support',
        inquiryPresetType: 'Website Maintenance & Support',
        description:
          'Reliable post-launch updates, content revisions, visual refinements, and ongoing care so your website stays current and dependable.',
      },
      {
        id: 'seo-friendly-structure',
        number: '06',
        title: 'SEO-Friendly Website Structure',
        inquiryPresetType: 'SEO-Friendly Website Structure',
        description:
          'Semantic headings, clean metadata, internal linking, Schema.org data, and search console readiness built directly into the foundation.',
      },
    ] as ServiceItem[],
  },

  whyWorkWithMe: {
    sectionLabel: 'WHY CHOOSE WEBFLOWN',
    heading: 'Good Design Should Do More Than Look Good.',
    subheading:
      'Working with an independent studio means thoughtful craftsmanship paired with personal ownership at every step.',
    benefits: [
      {
        number: '01',
        title: 'Thoughtful Design',
        description:
          'Every layout, typographic pairing, and spacing decision is intentional—creating a polished impression rather than a template look.',
      },
      {
        number: '02',
        title: 'Built Around Your Business',
        description:
          'Structure, copy framing, and calls to action are shaped around how your specific customers evaluate trust and reach out.',
      },
      {
        number: '03',
        title: 'Responsive by Default',
        description:
          'Pages adapt gracefully across smartphones, tablets, and wide desktop screens with readable hierarchy and comfortable tap targets.',
      },
      {
        number: '04',
        title: 'Direct Communication',
        description:
          'Work one-on-one directly with Maira throughout discovery, design, build, and launch—without handoff layers or miscommunication.',
      },
    ],
  },

  aiCraft: {
    sectionLabel: 'STUDIO EDGE · MODERN WORKFLOW',
    heading: 'AI-Powered Website Design & Development',
    subheading:
      'Modern, responsive and professional websites for businesses, startups and entrepreneurs.',
    advantageHeading: 'Your Competitive Advantage',
    note: 'Visual layout direction previews demonstrating Webflown multi-device craft.',
    showcases: [
      {
        id: 'showcase-saas-desktop',
        eyebrow: '01 · Brand & Product Display',
        title: 'Conversion-Focused Desktop Architecture',
        image: carouselSaasImg,
        imageAlt: 'High-contrast SaaS and digital brand landing page displayed on a studio monitor',
        presetService: 'Business Website Development',
        frameType: 'angled-desktop' as const,
      },
      {
        id: 'showcase-editorial-responsive',
        eyebrow: '02 · Multi-Screen Cohesion',
        title: 'Desktop & Mobile Editorial Portfolio',
        image: carouselEcomImg,
        imageAlt: 'Responsive light editorial portfolio and storefront displayed across desktop and mobile devices',
        presetService: 'Website Redesign',
        frameType: 'layered-mobile' as const,
      },
      {
        id: 'showcase-luxury-brand',
        eyebrow: '03 · Atmospheric Craft',
        title: 'Refined Hospitality & Studio Presence',
        image: carouselArchImg,
        imageAlt: 'Dark atmospheric brand website framed inside a sleek laptop and smartphone preview',
        presetService: 'Landing Page Design',
        frameType: 'dark-duo' as const,
      },
    ],
    advantages: [
      {
        number: '01',
        title: 'Custom-designed websites.',
        detail: 'Purpose-built layouts shaped around your business identity instead of recycled templates.',
      },
      {
        number: '02',
        title: 'AI-assisted development.',
        detail: 'Modern accelerated engineering workflows paired with careful human design oversight.',
      },
      {
        number: '03',
        title: 'Responsive layouts.',
        detail: 'Fluid grids refined across widescreen desktops, laptops, tablets, and mobile phones.',
      },
      {
        number: '04',
        title: 'Modern UI/UX.',
        detail: 'Clear typographic hierarchy, calm spacing, and intuitive customer inquiry pathways.',
      },
      {
        number: '05',
        title: 'SEO-friendly structure.',
        detail: 'Semantic HTML, structured metadata, internal linking, and search readiness from day one.',
      },
      {
        number: '06',
        title: 'Professional deployment.',
        detail: 'Production hosting configuration, speed optimization, custom domains, and clean handoff.',
      },
    ],
  },

  process: {
    sectionLabel: 'PROJECT PROCESS',
    heading: 'From First Idea to Final Launch.',
    subheading: 'A clear, steady workflow designed to keep feedback simple and progress transparent.',
    steps: [
      {
        number: '01',
        title: 'Discover',
        description:
          'Clarifying your business goals, target audience, required pages, and brand voice before any layout begins.',
      },
      {
        number: '02',
        title: 'Design',
        description:
          'Shaping visual direction, editorial typography, layout flow, and responsive structure tailored to your brand.',
      },
      {
        number: '03',
        title: 'Develop',
        description:
          'Translating the approved design into clean, fast, responsive frontend and backend code with SEO-ready structure.',
      },
      {
        number: '04',
        title: 'Launch',
        description:
          'Cross-device testing, metadata checks, search console readiness, and smooth live deployment.',
      },
    ],
  },

  testimonials: {
    sectionLabel: 'CLIENT WORDS',
    heading: "Words From People I've Worked With.",
    placeholderNotice:
      'Verified client feedback is published here only with direct client permission. Real client quotes and project reviews will be added as additional engagements are approved for public display.',
    items: [] as TestimonialItem[],
  },

  blog: {
    sectionLabel: 'JOURNAL & INSIGHTS',
    heading: 'Thoughts on the Digital World.',
    subheading:
      'Draft editorial notes exploring trust, design clarity, and practical website decisions for growing businesses.',
    articles: [
      {
        id: 'why-small-businesses-need-website',
        slug: 'why-small-businesses-need-a-professional-website',
        category: 'Business Strategy',
        statusTag: 'Draft Editorial Note',
        readTime: '4 min read',
        title: 'Why Small Businesses Need a Professional Website',
        excerpt:
          'Social profiles help people discover you briefly, yet an owned website gives serious buyers a focused place to verify credibility, review services, and inquire directly.',
        sections: [
          {
            heading: 'Ownership Beyond Social Feeds',
            body: 'Social media algorithms decide when followers see your posts. A dedicated business website puts your full services, story, and contact pathways under one stable address you control completely.',
          },
          {
            heading: 'Making Evaluation Effortless for Local and Global Clients',
            body: 'Whether someone is comparing vendors in Pakistan or looking across borders, visitors expect clear service explanations, accurate contact details, and a clean experience on mobile.',
          },
        ],
        relatedLinks: [
          { label: 'Explore Business Website Development', sectionId: 'services' },
          { label: 'View Decent Disposal Project', sectionId: 'portfolio' },
        ],
      },
      {
        id: 'what-makes-website-look-trustworthy',
        slug: 'what-makes-a-website-look-trustworthy',
        category: 'Visual Credibility',
        statusTag: 'Draft Editorial Note',
        readTime: '4 min read',
        title: 'What Makes a Website Look Trustworthy',
        excerpt:
          'Visitors form trust judgments in seconds through typography restraint, clear navigation, authentic information, and transparent ways to reach a real person.',
        sections: [
          {
            heading: 'Calm Hierarchy & Honest Content',
            body: 'Overcrowded layouts, generic stock clichés, and unverified claims weaken confidence immediately. Cohesive typography, balanced spacing, and accurate project information signal professionalism.',
          },
          {
            heading: 'Frictionless Contact & Privacy Clarity',
            body: 'Clear email and WhatsApp options alongside transparent consent practices show visitors there is an accountable business ready to respond.',
          },
        ],
        relatedLinks: [
          { label: 'Read About Webflown', sectionId: 'about' },
          { label: 'Start Your Project Inquiry', sectionId: 'contact' },
        ],
      },
      {
        id: 'common-website-mistakes',
        slug: 'common-mistakes-businesses-make-on-websites',
        category: 'Conversion Clarity',
        statusTag: 'Draft Editorial Note',
        readTime: '5 min read',
        title: 'Common Mistakes Businesses Make on Their Websites',
        excerpt:
          'Burying core services beneath vague headlines, neglecting mobile spacing, and leaving visitors without a clear next step quietly turn away qualified leads.',
        sections: [
          {
            heading: 'Unclear Value Above the Fold',
            body: 'If a visitor cannot tell what your company offers and who it helps within moments of landing, even strong visual styling loses its purpose.',
          },
          {
            heading: 'Inconsistent Mobile Experience',
            body: 'Tiny text, cramped buttons, or broken layouts on smartphones frustrate prospects clicking through from search or LinkedIn.',
          },
        ],
        relatedLinks: [
          { label: 'Review Website Redesign', sectionId: 'services' },
          { label: 'See Our 4-Step Process', sectionId: 'process' },
        ],
      },
      {
        id: 'good-design-improves-customer-trust',
        slug: 'how-good-design-improves-customer-trust',
        category: 'Brand Perception',
        statusTag: 'Draft Editorial Note',
        readTime: '4 min read',
        title: 'How Good Design Improves Customer Trust',
        excerpt:
          'Thoughtful visual craft does not exist to impress other designers—it reassures customers that your business cares just as deeply about the quality of its work.',
        sections: [
          {
            heading: 'Attention to Detail Reflects Service Quality',
            body: 'When headings align cleanly, contrast is comfortable to read, and interactions behave smoothly, visitors naturally extend that same confidence to your core services.',
          },
          {
            heading: 'Guiding Attention Without Overwhelming',
            body: 'Purposeful color contrast and quiet whitespace let important actions stand out calmly instead of competing for attention.',
          },
        ],
        relatedLinks: [
          { label: 'Why Choose Webflown', sectionId: 'why-webflown' },
          { label: 'Browse FAQs', sectionId: 'faqs' },
        ],
      },
      {
        id: 'signs-website-needs-redesign',
        slug: 'signs-your-website-needs-a-redesign',
        category: 'Website Redesign',
        statusTag: 'Draft Editorial Note',
        readTime: '4 min read',
        title: 'Signs Your Website Needs a Redesign',
        excerpt:
          'If your website feels awkward on mobile, no longer reflects how far your business has grown, or creates hesitation instead of inquiries, a focused redesign helps bridge the gap.',
        sections: [
          {
            heading: 'Outdated Visual Identity & Slow Pages',
            body: 'Heavy unoptimized assets and dated templates make capable businesses appear behind the times even when their offline reputation is strong.',
          },
          {
            heading: 'Updating Structure Around Current Goals',
            body: 'A thoughtful redesign aligns navigation, SEO structure, and inquiry forms with the services and clients you want to attract today.',
          },
        ],
        relatedLinks: [
          { label: 'Request a Website Redesign', sectionId: 'contact' },
          { label: 'View Selected Work', sectionId: 'portfolio' },
        ],
      },
    ] as BlogArticle[],
  },

  faqs: {
    sectionLabel: 'FAQS',
    heading: 'Clear Answers Before We Start.',
    subheading:
      'Straightforward details on scope, collaboration, mobile responsiveness, and requesting a quote.',
    items: [
      {
        id: 'faq-types',
        question: 'What types of websites do you create?',
        answer:
          'Webflown designs and develops business websites, focused landing pages, website redesigns, e-commerce websites, personal or studio portfolios, and SEO-friendly site structures tailored to your brand.',
        relatedLink: { label: 'View services', sectionId: 'services' },
      },
      {
        id: 'faq-international',
        question: 'Do you work with international clients?',
        answer:
          'Yes. Webflown is based in Pakistan and collaborates remotely with clients worldwide using clear written milestones, design reviews, email, and WhatsApp communication.',
        relatedLink: { label: 'Start an inquiry', sectionId: 'contact' },
      },
      {
        id: 'faq-redesign',
        question: 'Can you redesign an existing website?',
        answer:
          'Yes. Existing websites can be redesigned to improve visual polish, navigation clarity, mobile usability, page speed, and inquiry flow while preserving your brand identity.',
        relatedLink: { label: 'Explore redesign service', sectionId: 'services' },
      },
      {
        id: 'faq-timeline',
        question: 'How long does a website project take?',
        answer:
          'Project duration depends on page count, design complexity, custom functionality, and how quickly content and feedback are shared. After reviewing your brief, a realistic milestone schedule is provided before work starts.',
        relatedLink: { label: 'See project process', sectionId: 'process' },
      },
      {
        id: 'faq-start-info',
        question: 'What information do you need to start?',
        answer:
          'A short summary of your business, the main goal of the website, key pages or features needed, any existing logo or brand colors, and any reference websites you like are enough to kick off discovery.',
        relatedLink: { label: 'Share project details', sectionId: 'contact' },
      },
      {
        id: 'faq-maintenance',
        question: 'Do you provide website maintenance?',
        answer:
          'Yes. Ongoing website maintenance and support are available for content updates, layout adjustments, technical checks, and post-launch refinements.',
        relatedLink: { label: 'See maintenance service', sectionId: 'services' },
      },
      {
        id: 'faq-mobile',
        question: 'Will my website work on mobile devices?',
        answer:
          'Yes. Every website is built responsive by default so text sizing, grids, navigation menus, imagery, and forms remain comfortable and legible on mobile phones, tablets, and desktop displays.',
        relatedLink: { label: 'See design approach', sectionId: 'why-webflown' },
      },
      {
        id: 'faq-quote',
        question: 'How can I request a project quote?',
        answer:
          'Fill out the project inquiry form below with your website type, country, preferred currency (PKR or USD), and project notes, or send a message directly on WhatsApp to discuss scope.',
        relatedLink: { label: 'Request a quote', sectionId: 'contact' },
      },
    ] as FaqItem[],
  },

  contact: {
    sectionLabel: 'START A PROJECT',
    heading: 'Have a Project in Mind?',
    text: "Share what you're building and your business goals. I review every inquiry personally and reply with thoughtful next steps.",
    primaryCta: 'Start Your Project',
    whatsappCta: 'Chat on WhatsApp',
    websiteTypes: [
      'Business Website Development',
      'Landing Page Design',
      'Website Redesign',
      'E-commerce Website Design',
      'Website Maintenance & Support',
      'SEO-Friendly Website Structure',
      'Other',
    ],
    countries: [
      'Pakistan',
      'United Arab Emirates',
      'Saudi Arabia',
      'United Kingdom',
      'United States',
      'Canada',
      'Australia',
      'Germany',
      'Other / International',
    ],
    budgetPresets: {
      PKR: [
        'Under PKR 50,000',
        'PKR 50,000 – 100,000',
        'PKR 100,000 – 200,000',
        'PKR 200,000+',
        'Not sure yet — help me scope',
      ],
      USD: [
        'Under $500',
        '$500 – $1,200',
        '$1,200 – $2,500',
        '$2,500+',
        'Not sure yet — help me scope',
      ],
    },
    consentText:
      'I agree that Webflown may use the submitted details to respond to my project inquiry.',
  },

  footer: {
    navigationLinks: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Blog', href: '#blog' },
      { label: 'FAQs', href: '#faqs' },
      { label: 'Contact', href: '#contact' },
    ],
    serviceLinks: [
      { label: 'Business Websites', preset: 'Business Website Development' },
      { label: 'Landing Pages', preset: 'Landing Page Design' },
      { label: 'Website Redesign', preset: 'Website Redesign' },
      { label: 'E-commerce Design', preset: 'E-commerce Website Design' },
      { label: 'Maintenance & SEO', preset: 'SEO-Friendly Website Structure' },
    ],
  },
} as const;
