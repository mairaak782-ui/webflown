import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { studioConfig } from '../config/studioConfig';
import { AfterEffectsBackdrop } from './AfterEffectsBackdrop';
import { scrollToSectionId } from './SectionNavButtons';
import { StudioLogo } from './StudioLogo';

interface HeroSectionProps {
  onExploreWork: () => void;
  onStartProject: () => void;
  onSelectService: (websiteType: string) => void;
}

export function HeroSection({
  onExploreWork,
  onStartProject,
  onSelectService,
}: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="home" className="bg-[#0E0908] pb-2">
      {/* Curved Editorial Hero Stage */}
      <div className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden rounded-b-[2rem] border-b border-[#FFF8F2]/15 bg-[#180C08] pt-28 pb-10 lg:min-h-[96vh] lg:rounded-b-[2.75rem] lg:pt-32 lg:pb-12">
        {/* Sunset Gradient + Smooth GPU Motion Light Field */}
        <AfterEffectsBackdrop />

        {/* Centered Modest Editorial Silhouette Portrait Seamlessly Integrated */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden"
        >
          <div className="animate-subtle-orbit absolute top-[14%] h-[420px] w-[420px] rounded-full border border-dashed border-[#FFF8F2]/15 sm:h-[520px] sm:w-[520px]" />

          {!portraitFailed ? (
            <img
              src={studioConfig.hero.portraitImage}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setPortraitFailed(true)}
              className="h-[84%] w-full object-cover object-top opacity-90 mix-blend-normal sm:h-[92%] lg:h-[96%]"
              style={{
                maskImage:
                  'radial-gradient(62% 76% at 50% 48%, #000 54%, rgba(0,0,0,0.45) 78%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(62% 76% at 50% 48%, #000 54%, rgba(0,0,0,0.45) 78%, transparent 100%)',
              }}
            />
          ) : (
            <div className="mb-24 flex flex-col items-center opacity-30">
              <StudioLogo size={72} showWordmark={false} />
            </div>
          )}

          {/* Soft Scrim for Crisp Headline & Glass Panel Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#140906]/78 via-[#140906]/18 to-[#140906]/68" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0908]/90 via-transparent to-[#180B07]/30" />
        </div>

        <span className="sr-only">{studioConfig.hero.portraitAlt}</span>

        {/* Main Hero Foreground: Left Bold Headline + Right Glassmorphic Card */}
        <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-6 py-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
          {/* Left Side: Strong Typographic Presence */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-medium tracking-wide text-[#FFF8F2]/90 sm:text-base">
              {studioConfig.hero.introduction}
            </p>

            <h1 className="mt-3 font-sans text-[clamp(2.55rem,5.2vw,4.6rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#FFF8F2]">
              Your Vision Deserves a Website That{' '}
              <span className="font-editorial italic font-medium tracking-normal text-[#FFD29D]">
                Stands Out.
              </span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#FFF8F2] py-2 pr-2 pl-6 text-xs font-semibold tracking-wide text-[#0E0908] shadow-[0_12px_32px_rgba(14,7,5,0.35)] transition-transform duration-200 hover:scale-[1.02]"
              >
                <span>{studioConfig.hero.primaryCta}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF551A] text-[#FFF8F2]">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#FFF8F2]/25 bg-[#180C08]/45 px-6 py-3 text-xs font-semibold tracking-wide text-[#FFF8F2] backdrop-blur-md transition-colors duration-200 hover:border-[#FFA03A] hover:bg-[#180C08]/70"
              >
                {studioConfig.hero.secondaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          <div className="hidden lg:col-span-2 lg:block" aria-hidden="true" />

          {/* Right Side: Frosted Glassmorphism Panel with Webflown Identity */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <div className="rounded-2xl border border-[#FFF8F2]/20 bg-[#180B08]/45 p-6 shadow-[0_24px_60px_rgba(10,4,2,0.45)] backdrop-blur-md sm:p-7">
              <div className="flex items-center justify-between border-b border-[#FFF8F2]/15 pb-4">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-[#FFA03A]" />
                  <span className="text-xs font-medium tracking-[0.14em] text-[#FFF8F2] uppercase">
                    {studioConfig.hero.availability}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSectionId('about')}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#FFA03A] hover:text-[#FFF8F2]"
                >
                  <span>Forward</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <h2 className="mt-5 font-sans text-xl font-semibold leading-snug tracking-tight text-[#FFF8F2] sm:text-2xl">
                {studioConfig.brand.tagline}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#FFF8F2]/80">
                {studioConfig.hero.supportingText}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#FFF8F2]/15 pt-4">
                <div>
                  <p className="text-sm font-semibold text-[#FFF8F2]">
                    {studioConfig.brand.founderName}
                  </p>
                  <p className="text-xs text-[#FFF8F2]/70">
                    {studioConfig.brand.professionalTitle} · {studioConfig.brand.businessName}
                  </p>
                </div>
                <StudioLogo size={36} showWordmark={false} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: 4-Column Frosted Glass Service Strip */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {studioConfig.services.items.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.inquiryPresetType)}
                className="group flex cursor-pointer flex-col items-start rounded-xl border border-[#FFF8F2]/15 bg-[#140A07]/45 px-5 py-4 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFA03A]/70 hover:bg-[#1E0E0A]/70"
              >
                <span className="font-mono text-xs font-medium text-[#FFA03A]">
                  {service.number}
                </span>
                <span className="mt-1.5 text-sm font-medium text-[#FFF8F2] transition-colors group-hover:text-[#FFD29D]">
                  {service.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
