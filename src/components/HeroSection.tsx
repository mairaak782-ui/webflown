import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { studioConfig } from '../config/studioConfig';
import { AfterEffectsBackdrop } from './AfterEffectsBackdrop';
import { StudioLogo } from './StudioLogo';

interface HeroSectionProps {
  onExploreWork: () => void;
  onStartProject: () => void;
  onSelectService?: (websiteType: string) => void;
}

export function HeroSection({ onExploreWork, onStartProject }: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(${nx * -14}px, ${ny * -10}px, 0)`;
      }
      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(${nx * 8}px, ${ny * 6}px, 0)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    if (portraitRef.current) portraitRef.current.style.transform = 'translate3d(0, 0, 0)';
    if (cardRef.current) cardRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden border-b border-[#35231D] bg-[#160D0A] pt-28 pb-14 lg:min-h-[92vh] lg:pt-36 lg:pb-20"
    >
      <AfterEffectsBackdrop />

      {/* Subdued Center-Right Editorial Portrait with Smooth Settle & Subtle Desktop Parallax */}
      <div
        ref={portraitRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden transition-transform duration-500 ease-out"
      >
        {!portraitFailed ? (
          <img
            src={studioConfig.hero.portraitImage}
            alt=""
            width={1376}
            height={768}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setPortraitFailed(true)}
            className="hero-portrait-motion h-[80%] w-full object-cover object-top sm:h-[88%] lg:h-[94%]"
          />
        ) : (
          <div className="mb-24 opacity-20">
            <StudioLogo size={72} showWordmark={false} />
          </div>
        )}

        {/* Directional Contrast Layer Protecting Left Headline & Right Card */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(22, 13, 10, 0.90) 0%, rgba(22, 13, 10, 0.56) 46%, rgba(22, 13, 10, 0.78) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#160D0A] via-transparent to-[#160D0A]/50" />
      </div>

      <span className="sr-only">{studioConfig.hero.portraitAlt}</span>

      {/* Foreground Two-Column Editorial Composition */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1280px] grid-cols-1 items-end gap-12 px-6 py-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left: Primary Value Proposition & CTAs */}
        <div className="hero-fade-up lg:col-span-7">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#D7AD83] uppercase">
            {studioConfig.hero.eyebrow}
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.35rem,4.75vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#FFFFFF]">
            {studioConfig.hero.headline}
          </h1>

          <p className="mt-3 font-editorial text-2xl italic font-medium tracking-normal text-[#D7AD83] sm:text-3xl">
            {studioConfig.hero.editorialEmphasis}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5EFE7]/85 sm:text-lg">
            {studioConfig.hero.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#F15A24] px-6 py-3 text-sm font-semibold tracking-wide text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d84c1a]"
            >
              <span>{studioConfig.hero.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#D7AD83]/35 bg-[#24130F]/80 px-6 py-3 text-sm font-semibold tracking-wide text-[#F5EFE7] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F15A24] hover:text-[#FFFFFF]"
            >
              <span>{studioConfig.hero.secondaryCta}</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#D7AD83] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Right: Founder Introduction Card */}
        <div
          ref={cardRef}
          className="hero-fade-up-delay-1 transition-transform duration-500 ease-out lg:col-span-5"
        >
          <div className="rounded-xl border border-[#35231D] bg-[#24130F]/92 p-7 shadow-[0_24px_50px_rgba(10,5,3,0.45)] transition-colors duration-300 hover:border-[#F15A24]/45 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#35231D] pb-4">
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#D7AD83] uppercase">
                {studioConfig.brand.businessName} · Studio Note
              </span>
              <StudioLogo size={32} showWordmark={false} />
            </div>

            <h2 className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight text-[#FFFFFF] sm:text-2xl">
              {studioConfig.hero.founderCard.heading}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#F5EFE7]/80 sm:text-base">
              {studioConfig.hero.founderCard.copy}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-[#35231D] pt-5">
              <div>
                <p className="font-mono text-xs tracking-[0.15em] text-[#D7AD83] uppercase">
                  {studioConfig.hero.founderCard.founderLabel}
                </p>
                <p className="mt-1 text-base font-semibold text-[#FFFFFF]">
                  {studioConfig.hero.founderCard.name}
                </p>
                <p className="text-xs text-[#D7AD83]/85">
                  {studioConfig.hero.founderCard.role}
                </p>
              </div>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#F15A24] transition-colors hover:text-[#FFFFFF]"
              >
                <span>About Studio</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Tagline Strip */}
      <div className="hero-fade-up-delay-2 relative z-10 mx-auto mt-10 w-full max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#35231D] pt-6 text-xs text-[#D7AD83]">
          <p className="font-editorial text-lg italic text-[#F5EFE7]/90">
            “{studioConfig.brand.tagline}”
          </p>
          <p className="font-mono tracking-[0.14em] uppercase">
            {studioConfig.brand.location}
          </p>
        </div>
      </div>
    </section>
  );
}
