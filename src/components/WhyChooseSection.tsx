import { studioConfig } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { SectionStepControls } from './SectionNavButtons';

export function WhyChooseSection() {
  return (
    <section
      id="why-webflown"
      className="border-b border-[#35231D] bg-[#160D0A] py-20 text-[#F5EFE7] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal direction="left" className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
              {studioConfig.whyWorkWithMe.sectionLabel}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#FFFFFF] sm:text-4xl lg:text-[2.75rem]">
              {studioConfig.whyWorkWithMe.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#D7AD83]">
              {studioConfig.whyWorkWithMe.subheading}
            </p>
          </ScrollReveal>

          {/* Editorial Numbered Stack */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#35231D] border-y border-[#35231D]">
              {studioConfig.whyWorkWithMe.benefits.map((benefit, idx) => (
                <ScrollReveal key={benefit.number} direction="up" delay={idx * 65}>
                  <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <div className="flex items-baseline gap-4 sm:col-span-5">
                      <span className="font-mono text-xs font-semibold text-[#F15A24]">
                        {benefit.number}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#FFFFFF] sm:text-xl">
                        {benefit.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#D7AD83] sm:col-span-7 sm:text-base">
                      {benefit.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        <SectionStepControls
          prevId="ai-craft"
          prevLabel="AI Craft"
          nextId="process"
          nextLabel="Process"
        />
      </div>
    </section>
  );
}
