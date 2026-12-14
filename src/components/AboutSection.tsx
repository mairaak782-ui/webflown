import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { studioConfig } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { scrollToSectionId, SectionStepControls } from './SectionNavButtons';

export function AboutSection() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const personalPhotoUrl = studioConfig.about.founder.personalPhotoUrl;

  return (
    <section
      id="about"
      className="border-b border-[#35231D]/15 bg-[#F5EFE7] py-20 text-[#160D0A] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Founder Identity & Studio Emblem */}
          <ScrollReveal direction="left" className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#35231D]/20 bg-[#160D0A] text-[#F5EFE7]">
              {personalPhotoUrl && !photoFailed ? (
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={personalPhotoUrl}
                    alt={studioConfig.about.founder.personalPhotoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col justify-between p-7 sm:p-8">
                  <div className="flex items-center justify-between border-b border-[#35231D] pb-4">
                    <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#D7AD83] uppercase">
                      {studioConfig.brand.businessName} Studio
                    </span>
                    <span className="font-mono text-[11px] text-[#D7AD83]/80">
                      EST. {studioConfig.brand.copyrightYear}
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center justify-center py-6">
                    {!logoFailed ? (
                      <picture>
                        <source srcSet={studioConfig.brand.logoWebp} type="image/webp" />
                        <img
                          src={studioConfig.brand.logoImage}
                          alt="Webflown official brand emblem"
                          width={512}
                          height={512}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => setLogoFailed(true)}
                          className="h-52 w-52 rounded-xl object-contain sm:h-64 sm:w-64"
                        />
                      </picture>
                    ) : (
                      <p className="font-display text-4xl font-bold tracking-tight text-[#FFFFFF]">
                        Web<span className="text-[#F15A24]">flown</span>
                      </p>
                    )}
                  </div>

                  <div className="border-t border-[#35231D] pt-5">
                    <p className="font-display text-lg font-semibold text-[#FFFFFF]">
                      {studioConfig.about.founder.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#D7AD83]">
                      {studioConfig.about.founder.role}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#F5EFE7]/65">
                      {studioConfig.about.founder.location}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Right Column: Editorial Story, Philosophy & Working Principles */}
          <ScrollReveal direction="right" delay={80} className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
              {studioConfig.about.sectionLabel}
            </p>

            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#160D0A] sm:text-4xl lg:text-[2.75rem]">
              {studioConfig.about.heading}
            </h2>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-[#35231D] sm:text-lg">
              {studioConfig.about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0 ? 'font-editorial text-2xl italic font-medium text-[#160D0A]' : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Design Philosophy */}
            <div className="mt-8 border-t border-[#35231D]/20 pt-6">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#F15A24] uppercase">
                {studioConfig.about.philosophyTitle}
              </p>
              <p className="mt-2 font-editorial text-xl italic leading-relaxed text-[#160D0A] sm:text-2xl">
                “{studioConfig.about.philosophyText}”
              </p>
            </div>

            {/* Working Principles */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#35231D]/20 pt-7 sm:grid-cols-3">
              {studioConfig.about.principles.map((principle) => (
                <div key={principle.label}>
                  <span className="font-mono text-xs font-semibold text-[#F15A24]">
                    {principle.label}
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-[#160D0A]">
                    {principle.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#35231D]">
                    {principle.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#35231D]/20 pt-6 text-xs font-semibold tracking-[0.1em] uppercase">
              <button
                type="button"
                onClick={() => scrollToSectionId('portfolio')}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[#F15A24] transition-colors hover:text-[#160D0A]"
              >
                <span>View Selected Work</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSectionId('services')}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[#35231D] transition-colors hover:text-[#F15A24]"
              >
                <span>Explore Services</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>

        <SectionStepControls
          prevId="portfolio"
          prevLabel="Portfolio"
          nextId="services"
          nextLabel="Services"
          tone="light"
        />
      </div>
    </section>
  );
}
