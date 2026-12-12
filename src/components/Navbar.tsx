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
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#33211C] bg-[#0E0908]/88 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
        {/* Zone 1: Custom MA Monogram & Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/', 'home');
          }}
          className="shrink-0 whitespace-nowrap transition-opacity hover:opacity-90"
        >
          <StudioLogo size={34} variant="dark" />
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {studioConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium tracking-wide text-[#FFF8F2]/85 transition-colors hover:text-[#FFF8F2]"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#FFA03A] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single High-Contrast Primary CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="hidden shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#FFF8F2] py-1.5 pr-1.5 pl-4 text-xs font-semibold tracking-wide text-[#0E0908] shadow-sm transition-transform duration-200 hover:scale-[1.02] sm:inline-flex"
          >
            <span>{studioConfig.hero.primaryCta}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF551A] text-[#FFF8F2]">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#FFF8F2]/20 bg-[#18100E]/80 text-[#FFF8F2] backdrop-blur-md transition-colors hover:border-[#FF551A] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#33211C] bg-[#0E0908]/95 px-6 py-6 backdrop-blur-md lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {studioConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex min-h-[44px] items-center border-b border-[#33211C]/70 py-2 text-base font-medium text-[#FFF8F2] transition-colors hover:text-[#FFA03A]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="mt-4 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#FFF8F2] px-6 py-3 text-xs font-semibold tracking-wide text-[#0E0908]"
            >
              {studioConfig.hero.primaryCta}
              <ArrowRight className="h-3.5 w-3.5 text-[#FF551A]" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
