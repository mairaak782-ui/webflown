/**
 * CENTRALIZED STUDIO CONFIGURATION — WEBFLOWN
 * Edit brand details, colors, services, skills, portfolio projects,
 * showcase carousel slides, blog articles, FAQs, or contact channels here.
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
  projectName: string;
  projectCategory: string;
  liveWebsiteUrl: string;
  description: string;
  storyHeadline: string;
  storyParagraphs: string[];
  clientImpactHighlights: string[];
  deliverables: string[];
  previewImage: string;
  previewWebp?: string;
  previewImageAlt: string;
  domainLabel: string;
}

export interface ShowcaseSlide {
  id: string;
  badge: string;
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
  readTime: string;
  publishedDate: string;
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
    professionalTitle: 'Founder & Web Developer',
    tagline: 'Thoughtful Websites. Stronger Digital Presence.',
    location: 'Pakistan',
    email: 'mairaak782@gmail.com',
    whatsappDisplay: '03303093773',
    whatsappUrl: 'https://wa.me/923303093773',
    socials: {
      linkedin: 'https://www.linkedin.com/in/maira-jabeen-90b785301',
      instagram: null as string | null,
      github: null as string | null,
    },
    copyrightYear: 2026,
  },

  colors: {
    espresso: '#0E0908',
    umber: '#18100E',
    tangerine: '#FF551A',
    amber: '#FFA03A',
    ivory: '#FFF8F2',
    sand: '#CBB5A8',
    border: '#33211C',
  },

  seo: {
    title: 'Webflown | Custom Business Websites, SEO & Web Design',
    description:
      'Webflown builds conversion-focused business websites, landing pages, and portfolios with clean SEO architecture for local and international clients.',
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
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'skills', label: 'Skills' },
    { id: 'why-webflown', label: 'Why Webflown' },
    { id: 'process', label: 'Process' },
    { id: 'blog', label: 'Blog' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'contact', label: 'Contact' },
  ] as SectionOrderItem[],

  hero: {
    introduction: 'Independent Web Designer & Developer',
    headline: 'Your Vision Deserves a Website That Stands Out.',
    supportingText:
      'I design and develop thoughtful, modern, and high-performing websites that help businesses build credibility, attract local and international customers, and grow their digital presence.',
    primaryCta: 'Start Your Project',
    secondaryCta: 'Explore My Work',
    availability: 'Available for New Projects',
    portraitImage: heroPortraitImg,
    portraitAlt:
      'Dramatic editorial silhouette portrait of a modest founder wearing a black hijab and black niqab against a glowing burnt-orange and amber studio backdrop',
  },

  about: {
    sectionLabel: 'ABOUT WEBFLOWN',
    heading: 'The Person Behind the Pixels.',
    paragraphs: [
      "Hello, I'm Maira.",
      "I believe a website should do more than simply look beautiful. It should communicate your brand's value, create a memorable experience, and turn visitors into potential customers.",
      'At Webflown, I work on creating modern digital experiences that combine thoughtful design, clean functionality, search engine readiness, and a user-focused approach.',
      'My goal is simple: to help businesses establish a stronger and more professional online presence that attracts both local and international clients.',
    ],
    founder: {
      name: 'Maira',
      role: 'Founder & Web Developer',
      location: 'Pakistan · Serving Clients Worldwide',
      // Replace with a personal photograph path if desired; displays official Webflown emblem when null.
      personalPhotoUrl: null as string | null,
      personalPhotoAlt: 'Maira — Founder & Web Developer at Webflown',
    },
  },

  services: {
    sectionLabel: 'SERVICES',
    heading: 'Crafted Digital Solutions for Growing Brands.',
    introduction:
      'Thoughtful design, SEO-friendly structure, and purposeful development tailored around how your business communicates and converts.',
    items: [
      {
        id: 'business-website',
        number: '01',
        title: 'Business Website Development',
        inquiryPresetType: 'Business Website',
        description:
          'Professional websites that establish credibility, rank cleanly on search engines, and help businesses attract customers.',
      },
      {
        id: 'landing-page',
        number: '02',
        title: 'Landing Page Design',
        inquiryPresetType: 'Landing Page',
        description:
          'Conversion-focused landing pages designed to communicate offers clearly and encourage immediate client action.',
      },
      {
        id: 'portfolio-website',
        number: '03',
        title: 'Portfolio Website Development',
        inquiryPresetType: 'Portfolio Website',
        description:
          'Personal and studio portfolios that showcase skills, live case studies, and a distinctive professional identity.',
      },
      {
        id: 'website-redesign',
        number: '04',
        title: 'Website Redesign',
        inquiryPresetType: 'Website Redesign',
        description:
          'Transform outdated websites into modern, fast, responsive, and user-friendly experiences.',
      },
    ] as ServiceItem[],
  },

  portfolio: {
    sectionLabel: 'CLIENT SUCCESS & SELECTED WORK',
    heading: 'Successful & Satisfied Client Websites.',
    ctaLabel: 'View Live Website',
    carouselHeading: 'Website Design Showcase Carousel',
    carouselSubheading:
      'Explore live client delivery alongside curated website interface concepts crafted across industries.',
    projects: [
      {
        id: 'decent-disposal',
        featured: true,
        projectName: 'Decent Disposal',
        projectCategory: 'Live Client Website · Commercial & Industrial Services',
        liveWebsiteUrl: 'https://decentdisposal.pk',
        description:
          'A complete business platform built for commercial scrap buying and selling, office renovation, and heavy lifting & shifting operations.',
        storyHeadline:
          'From Local Operations to Expanding Inquiries & International Client Reach',
        storyParagraphs: [
          'Decent Disposal needed a commanding digital presence capable of presenting multiple high-trust industrial services—including heavy machinery lifting and shifting, office relocation, corporate renovation, and commercial scrap trading—under one clear roof.',
          'Webflown structured their website with crisp service navigation, bilingual English and Urdu accessibility, clear process pages, and immediate WhatsApp conversion pathways so corporate decision-makers could verify capabilities and request quotes effortlessly.',
          'With stronger online credibility, structured service presentation, and search-ready pages, the business expanded its reach, earned consistent client trust, and began attracting larger corporate contracts and international inquiries.',
        ],
        clientImpactHighlights: [
          'Stronger brand trust for corporate & international visitors',
          'Seamless bilingual navigation (EN / اردو) with clear service pages',
          'Direct WhatsApp & quote pathways driving qualified business inquiries',
        ],
        deliverables: [
          'Service-focused architecture',
          'Bilingual EN / Urdu experience',
          'Direct WhatsApp & inquiry flow',
        ],
        previewImage: '/assets/aistudio/image_390f4878.png',
        previewWebp: '/assets/aistudio/image_390f4878.webp',
        previewImageAlt:
          'Decent Disposal live website interface showing Lifting & Shifting Service, navigation bar, and direct WhatsApp call-to-action',
        domainLabel: 'decentdisposal.pk',
      },
    ] as PortfolioProject[],
    showcaseCarousel: [
      {
        id: 'slide-decent-disposal',
        badge: 'LIVE CLIENT WEBSITE',
        title: 'Decent Disposal — Industrial & Commercial Services',
        category: 'Business Website · decentdisposal.pk',
        description:
          'Production client website featuring lifting & shifting services, bilingual navigation, scrap rates, and instant WhatsApp quote requests.',
        image: '/assets/aistudio/image_390f4878.png',
        imageWebp: '/assets/aistudio/image_390f4878.webp',
        imageAlt: 'Decent Disposal live website screenshot',
        presetService: 'Business Website',
        liveUrl: 'https://decentdisposal.pk',
      },
      {
        id: 'slide-architecture',
        badge: 'SHOWCASE CONCEPT',
        title: 'Atelier Stone & Form — Architecture & Interiors',
        category: 'Portfolio Website · Editorial Dark Theme',
        description:
          'Architectural portfolio layout built around atmospheric full-bleed project photography, refined serif hierarchy, and studio storytelling.',
        image: carouselArchImg,
        imageAlt: 'Luxury architecture and interior design website UI showcase',
        presetService: 'Portfolio Website',
      },
      {
        id: 'slide-saas',
        badge: 'SHOWCASE CONCEPT',
        title: 'AetherFlow — SaaS & Analytics Landing Page',
        category: 'Landing Page · Conversion Architecture',
        description:
          'High-contrast product landing experience highlighting interactive dashboard previews, crisp feature grids, and streamlined trial signups.',
        image: carouselSaasImg,
        imageAlt: 'Modern dark SaaS product landing page UI showcase',
        presetService: 'Landing Page',
      },
      {
        id: 'slide-ecommerce',
        badge: 'SHOWCASE CONCEPT',
        title: 'Aurélia Fragrances — Boutique Brand Storefront',
        category: 'Website Redesign · Minimalist Editorial',
        description:
          'Clean luxury storefront concept balancing warm ivory whitespace, editorial product framing, and distraction-free browsing.',
        image: carouselEcomImg,
        imageAlt: 'Minimalist luxury fragrance e-commerce website UI showcase',
        presetService: 'Website Redesign',
      },
    ] as ShowcaseSlide[],
  },

  skills: {
    sectionLabel: 'SKILLS & EXPERTISE',
    heading: 'Design Craft Meets Modern Web Engineering.',
    capabilities: [
      {
        title: 'Frontend Development',
        detail: 'Clean, accessible interfaces built with modern component architecture.',
      },
      {
        title: 'Backend Development',
        detail: 'Structured server routes, form validation, and reliable data handling.',
      },
      {
        title: 'Responsive Web Design',
        detail: 'Seamless layouts refined for desktop, tablet, and mobile screens.',
      },
      {
        title: 'Search Engine Optimization',
        detail: 'Semantic markup, metadata structure, schema data, and search visibility foundations.',
      },
      {
        title: 'Website Content Writing',
        detail: 'Clear, conversion-oriented messaging aligned with your brand voice.',
      },
      {
        title: 'UI/UX Design',
        detail: 'Thoughtful visual hierarchy, intuitive navigation, and purposeful user flows.',
      },
    ],
    toolsHeading: 'Working Tools & Platform Stack',
    tools: [
      {
        name: 'Google AI Studio',
        role: 'AI-assisted prototyping & modern development workflows',
      },
      {
        name: 'Vercel',
        role: 'Production deployment, edge routing & custom domains',
      },
      {
        name: 'Google Search Console',
        role: 'Indexing verification & search performance monitoring',
      },
    ],
  },

  whyWorkWithMe: {
    sectionLabel: 'WHY WORK WITH WEBFLOWN',
    heading: 'More Than Just a Beautiful Website.',
    benefits: [
      {
        number: '01',
        title: 'Design focused on your business goals.',
      },
      {
        number: '02',
        title: 'Responsive experience across devices.',
      },
      {
        number: '03',
        title: 'Clean and functional development.',
      },
      {
        number: '04',
        title: 'User-friendly navigation.',
      },
      {
        number: '05',
        title: 'SEO-ready structure from day one.',
      },
      {
        number: '06',
        title: 'Direct, transparent communication.',
      },
    ],
  },

  process: {
    sectionLabel: 'WORK PROCESS',
    heading: 'From Idea to Launch, With Clarity.',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        description: 'Understanding your business, audience, and commercial goals.',
      },
      {
        number: '02',
        title: 'Design',
        description: 'Creating a cohesive visual direction, layout hierarchy, and user experience.',
      },
      {
        number: '03',
        title: 'Development',
        description: 'Turning the design into a fast, responsive, SEO-ready website.',
      },
      {
        number: '04',
        title: 'Launch',
        description: 'Testing, search console setup, final refinements, and deployment.',
      },
    ],
  },

  blog: {
    sectionLabel: 'INSIGHTS & SEO JOURNAL',
    heading: 'Practical Guides for Growing Brands Online.',
    subheading:
      'Actionable insights on business websites, search engine optimization, and turning visitors into real client inquiries.',
    articles: [
      {
        id: 'international-client-credibility',
        slug: 'website-credibility-international-clients',
        category: 'Client Growth & Strategy',
        readTime: '4 min read',
        publishedDate: '2026',
        title: 'How a Thoughtful Business Website Attracts Corporate & International Clients',
        excerpt:
          'Why clear service architecture, mobile polish, and instant inquiry pathways separate trusted businesses from generic templates—and how real platforms like Decent Disposal turn traffic into global opportunities.',
        sections: [
          {
            heading: 'First Impressions Decide Client Confidence',
            body: 'When prospective buyers or international partners evaluate your company, your website is often their very first interaction with your brand. Slow pages, cluttered navigation, or vague descriptions silently push high-value leads toward competitors.',
          },
          {
            heading: 'Structuring Services for Immediate Clarity',
            body: 'Just as we built for Decent Disposal, organizing complex services into dedicated sections with straightforward call-to-actions—like direct WhatsApp inquiry buttons and clean project forms—removes hesitation and helps serious clients act immediately.',
          },
          {
            heading: 'Building for Worldwide Accessibility',
            body: 'International clients expect responsive mobile performance, clean typography, fast loading times, and transparent communication channels. Investing in tailored development signals reliability before the first call even begins.',
          },
        ],
        relatedLinks: [
          { label: 'Read Decent Disposal Client Story', sectionId: 'portfolio' },
          { label: 'Explore Business Website Services', sectionId: 'services' },
          { label: 'Start Your Project Inquiry', sectionId: 'contact' },
        ],
      },
      {
        id: 'on-page-seo-foundations',
        slug: 'on-page-seo-foundations-for-businesses',
        category: 'Technical & On-Page SEO',
        readTime: '5 min read',
        publishedDate: '2026',
        title: 'On-Page SEO Foundations Every Business Website Needs From Day One',
        excerpt:
          'From semantic heading hierarchy and OpenGraph cards to Schema.org structured data and Google Search Console verification, here is what helps search engines index and rank your site properly.',
        sections: [
          {
            heading: 'Semantic HTML & Clean Heading Hierarchy',
            body: 'Search engines rely on logical page structure—one descriptive H1 per page, clear H2 and H3 subheadings, descriptive image alt attributes, and meaningful internal links connecting your services, case studies, and FAQs.',
          },
          {
            heading: 'Structured Data & Social Share Metadata',
            body: 'Adding Schema.org JSON-LD (ProfessionalService, FAQPage, and Article schemas) alongside crisp OpenGraph and Twitter cards ensures your brand looks authoritative across Google snippets, LinkedIn, and WhatsApp link previews.',
          },
          {
            heading: 'Verification Through Google Search Console',
            body: 'Launching is only half the journey. Connecting your live domain to Google Search Console lets you submit sitemaps, monitor indexing coverage, and track real search queries bringing visitors to your business.',
          },
        ],
        relatedLinks: [
          { label: 'See Webflown SEO & Technical Stack', sectionId: 'skills' },
          { label: 'Browse SEO & Project FAQs', sectionId: 'faqs' },
          { label: 'Request an SEO-Ready Website', sectionId: 'contact' },
        ],
      },
      {
        id: 'website-redesign-conversion-checklist',
        slug: 'website-redesign-checklist-conversion',
        category: 'UI/UX & Conversion',
        readTime: '4 min read',
        publishedDate: '2026',
        title: 'Website Redesign Checklist: Turning Outdated Pages Into High-Converting Experiences',
        excerpt:
          'Signs your existing website is costing you customers and the step-by-step approach Webflown uses to modernize visual design, speed, and lead capture.',
        sections: [
          {
            heading: 'Eliminate Friction & Visual Clutter',
            body: 'Outdated websites often bury key offers beneath stock clichés or confusing menus. A modern redesign strips away noise, sharpens your value proposition above the fold, and guides eyes naturally toward your core services.',
          },
          {
            heading: 'Mobile-First Responsiveness & Smooth Motion',
            body: 'Most outreach clicks via LinkedIn and WhatsApp open on mobile devices first. Lightweight, GPU-smooth layouts ensure every visitor experiences zero lag, legible text, and accessible tap targets.',
          },
          {
            heading: 'Clear Paths to Start a Conversation',
            body: 'Every section should connect logically through helpful internal links and Back/Forward navigation so visitors can explore your work at their own pace and reach your inquiry form whenever they are ready.',
          },
        ],
        relatedLinks: [
          { label: 'View Website Redesign Service', sectionId: 'services' },
          { label: 'Review Our 4-Step Work Process', sectionId: 'process' },
          { label: 'Discuss Your Redesign', sectionId: 'contact' },
        ],
      },
    ] as BlogArticle[],
  },

  faqs: {
    sectionLabel: 'FREQUENTLY ASKED QUESTIONS',
    heading: 'Answers Before We Begin.',
    subheading:
      'Clear answers about timelines, SEO setup, international collaboration, and how Webflown approaches every build.',
    items: [
      {
        id: 'faq-services',
        question: 'What types of websites does Webflown design and develop?',
        answer:
          'Webflown specializes in Business Website Development, Conversion-Focused Landing Pages, Personal & Studio Portfolio Websites, and full Website Redesigns—each crafted with responsive layouts and clean code.',
        relatedLink: { label: 'Explore all services', sectionId: 'services' },
      },
      {
        id: 'faq-international',
        question: 'Do you work with international clients outside Pakistan?',
        answer:
          'Yes. While Webflown is founded in Pakistan, projects are delivered remotely for businesses, startups, and professionals worldwide with clear milestone updates via email and WhatsApp.',
        relatedLink: { label: 'See Decent Disposal client story', sectionId: 'portfolio' },
      },
      {
        id: 'faq-seo',
        question: 'Are websites built with SEO best practices included?',
        answer:
          'Every website includes clean semantic HTML, optimized page titles and meta descriptions, OpenGraph social cards, Schema.org structured data, internal linking architecture, and Google Search Console readiness.',
        relatedLink: { label: 'Read our SEO guides in the blog', sectionId: 'blog' },
      },
      {
        id: 'faq-process',
        question: 'How does the project process work from start to launch?',
        answer:
          'We follow four transparent stages: Discovery (understanding your goals), Design (visual layout and UX direction), Development (responsive, functional build), and Launch (testing, SEO verification, and deployment).',
        relatedLink: { label: 'View the 4-step process', sectionId: 'process' },
      },
      {
        id: 'faq-redesign',
        question: 'Can you redesign my existing outdated website without losing my brand identity?',
        answer:
          'Yes. During a Website Redesign, we preserve your core brand trust while upgrading visual presentation, mobile responsiveness, page clarity, and inquiry conversion pathways.',
        relatedLink: { label: 'Start a redesign inquiry', sectionId: 'contact' },
      },
      {
        id: 'faq-start',
        question: 'How do I get started or request a quote for my website?',
        answer:
          'Simply submit your project details in the contact form below or message directly on WhatsApp (03303093773). Maira reviews every inquiry personally and replies promptly with next steps.',
        relatedLink: { label: 'Go to project inquiry form', sectionId: 'contact' },
      },
    ] as FaqItem[],
  },

  contact: {
    sectionLabel: 'CONTACT',
    heading: "Let's Build Something Remarkable.",
    text: "Have an idea for your next website? Let's turn it into a digital experience that represents your business beautifully and reaches new clients.",
    primaryCta: "Let's Discuss Your Project",
    websiteTypes: [
      'Business Website',
      'Landing Page',
      'Portfolio Website',
      'Website Redesign',
      'Other',
    ],
    consentText:
      'I agree that Webflown may use the details I submit to respond to my inquiry.',
  },

  footer: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Blog', href: '#blog' },
      { label: 'FAQs', href: '#faqs' },
      { label: 'Contact', href: '#contact' },
    ],
  },
} as const;
