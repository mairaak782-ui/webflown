import { ArrowRight } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { scrollToSectionId } from './SectionNavButtons';

export function IntroSection() {
  return (
    <section
      id="intro"
      className="border-b border-[#35231D]/15 bg-[#F5EFE7] py-20 text-[#160D0A] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <ScrollReveal direction="left" className="lg:col-span-6">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
              {studioConfig.intro.sectionLabel}
            </p>

            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#160D0A] sm:text-4xl lg:text-[2.75rem]">
              {studioConfig.intro.heading}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#35231D] sm:text-lg">
              {studioConfig.intro.supportingText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => scrollToSectionId('portfolio')}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#160D0A] underline decoration-[#F15A24] decoration-2 underline-offset-4 transition-colors hover:text-[#F15A24]"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSectionId('services')}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#35231D] transition-colors hover:text-[#F15A24]"
              >
                <span>View All Services</span>
              </button>
            </div>
          </ScrollReveal>

          {/* Right Editorial Two-Pillar Column */}
          <ScrollReveal direction="right" delay={80} className="lg:col-span-6">
            <div className="space-y-8">
              {studioConfig.intro.pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="border-t border-[#35231D]/20 pt-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-semibold text-[#F15A24]">
                      {pillar.number}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#160D0A]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 pl-8 text-sm leading-relaxed text-[#35231D] sm:text-base">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
