import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { studioConfig } from '../config/studioConfig';
import { StudioLogo } from './StudioLogo';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 32);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [currentPath]);

  useEffect(() => {
    if (currentPath !== '/') {
      setActiveSection('');
      return;
    }

    const navIds = studioConfig.navigation.map((item) => item.href.replace('#', ''));
    const observed = navIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (observed.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.4],
      },
    );

    observed.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPath]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const sectionId = href.replace('#', '');
    setActiveSection(sectionId);
    if (currentPath !== '/') {
      onNavigate('/', sectionId);
    } else {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#35231D] bg-[#160D0A]/96 backdrop-blur-sm'
          : 'border-b border-transparent bg-gradient-to-b from-[#160D0A]/75 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-4 lg:px-10">
        {/* Left: Webflown Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            setActiveSection('home');
            onNavigate('/', 'home');
          }}
          className="shrink-0 whitespace-nowrap transition-opacity hover:opacity-90"
        >
          <StudioLogo size={34} variant="dark" />
        </a>

        {/* Center: Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {studioConfig.navigation.map((item) => {
            const targetId = item.href.replace('#', '');
            const isActive = currentPath === '/' && activeSection === targetId;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium tracking-wide transition-colors ${
                  isActive ? 'text-[#FFFFFF]' : 'text-[#D7AD83]/85 hover:text-[#FFFFFF]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-[#F15A24] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Start Your Project CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="hidden shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#F15A24] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors duration-200 hover:bg-[#d84c1a] sm:inline-flex"
          >
            <span>{studioConfig.hero.primaryCta}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#35231D] bg-[#24130F] text-[#F5EFE7] transition-colors hover:border-[#F15A24] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#35231D] bg-[#160D0A] px-6 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {studioConfig.navigation.map((item) => {
              const targetId = item.href.replace('#', '');
              const isActive = currentPath === '/' && activeSection === targetId;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`flex min-h-[44px] items-center justify-between border-b border-[#35231D]/70 py-2.5 text-base font-medium transition-colors ${
                    isActive ? 'text-[#F15A24]' : 'text-[#F5EFE7] hover:text-[#D7AD83]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#F15A24]" />}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="mt-4 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F15A24] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#d84c1a]"
            >
              <span>{studioConfig.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}

      {/* Subtle Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#F15A24] transition-opacity duration-300"
        style={{
          transform: `scaleX(${scrollProgress})`,
          opacity: scrolled ? 0.9 : 0,
        }}
      />
    </header>
  );
}
