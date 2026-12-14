import { SpeedInsights } from '@vercel/speed-insights/react';
import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { KineticMarquee } from './components/KineticMarquee';
import { LegalPage } from './components/LegalPage';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectInquiryForm } from './components/ProjectInquiryForm';
import { FloatingNavigator } from './components/SectionNavButtons';
import { ServicesSection } from './components/ServicesSection';
import { StudioAdvantageSection } from './components/StudioAdvantageSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { UnsubscribePage } from './components/UnsubscribePage';
import { WhyChooseSection } from './components/WhyChooseSection';
import { studioConfig } from './config/studioConfig';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );
  const [presetWebsiteType, setPresetWebsiteType] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (currentPath === '/privacy-policy') {
      document.title = `Privacy Policy | ${studioConfig.brand.businessName}`;
    } else if (currentPath === '/terms-of-service') {
      document.title = `Terms of Service | ${studioConfig.brand.businessName}`;
    } else if (currentPath === '/unsubscribe') {
      document.title = `Unsubscribe | ${studioConfig.brand.businessName}`;
    } else if (currentPath !== '/') {
      document.title = `Page Not Found | ${studioConfig.brand.businessName}`;
    } else {
      document.title = studioConfig.seo.title;
    }

    const canonicalUrl = `${window.location.origin}${currentPath}`;
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonicalUrl);

    let ogUrlTag = document.querySelector('meta[property="og:url"]');
    if (!ogUrlTag) {
      ogUrlTag = document.createElement('meta');
      ogUrlTag.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlTag);
    }
    ogUrlTag.setAttribute('content', canonicalUrl);
  }, [currentPath]);

  const navigate = (rawPath: string, sectionId?: string) => {
    const [pathnameOnly] = rawPath.split('?');
    const cleanPath = normalizePath(pathnameOnly);

    if (window.location.pathname + window.location.search !== rawPath) {
      window.history.pushState({}, '', rawPath);
    }
    setCurrentPath(cleanPath);

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToInquiryWithService = (websiteType?: string) => {
    if (websiteType) {
      setPresetWebsiteType(websiteType);
    }
    if (currentPath !== '/') {
      navigate('/', 'contact');
      return;
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return (
        <main>
          <HeroSection
            onExploreWork={() => {
              document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
            }}
            onStartProject={() => scrollToInquiryWithService()}
          />
          <KineticMarquee />
          <IntroSection />
          <PortfolioSection onSelectService={(type) => scrollToInquiryWithService(type)} />
          <AboutSection />
          <ServicesSection onSelectService={(type) => scrollToInquiryWithService(type)} />
          <StudioAdvantageSection onSelectService={(type) => scrollToInquiryWithService(type)} />
          <WhyChooseSection />
          <ProcessSection />
          <TestimonialsSection />
          <BlogSection />
          <FaqSection />
          <ProjectInquiryForm presetWebsiteType={presetWebsiteType} />
        </main>
      );
    }

    if (currentPath === '/privacy-policy') {
      return (
        <LegalPage
          type="privacy"
          onBackHome={() => navigate('/', 'home')}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/terms-of-service') {
      return (
        <LegalPage
          type="terms"
          onBackHome={() => navigate('/', 'home')}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/unsubscribe') {
      return <UnsubscribePage onBackHome={() => navigate('/', 'home')} />;
    }

    return (
      <NotFoundPage
        onBackHome={() => navigate('/', 'home')}
        onStartProject={() => scrollToInquiryWithService()}
      />
    );
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#160D0A] text-[#F5EFE7]">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      {renderPage()}
      <Footer
        onNavigate={navigate}
        onSelectService={(type) => scrollToInquiryWithService(type)}
      />
      <FloatingNavigator currentPath={currentPath} onNavigate={navigate} />
      <SpeedInsights route={currentPath} />
    </div>
  );
}
