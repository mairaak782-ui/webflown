import { studioConfig } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { SectionStepControls } from './SectionNavButtons';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[#35231D] bg-[#24130F] py-20 text-[#F5EFE7] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <ScrollReveal direction="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
                {studioConfig.process.sectionLabel}
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#FFFFFF] sm:text-4xl lg:text-[2.75rem]">
                {studioConfig.process.heading}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#D7AD83] sm:text-base">
              {studioConfig.process.subheading}
            </p>
          </div>
        </ScrollReveal>

        {/* Horizontal 4-Step Editorial Timeline */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-6 left-6 hidden h-px bg-[#35231D] lg:block"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {studioConfig.process.steps.map((step, idx) => (
              <ScrollReveal key={step.number} direction="up" delay={idx * 70} className="h-full">
                <div className="group relative flex h-full flex-col rounded-xl border border-[#35231D] bg-[#160D0A] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F15A24]/70">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#35231D] bg-[#24130F] font-mono text-xs font-semibold text-[#F15A24]">
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#35231D] transition-colors group-hover:bg-[#F15A24]"
                    />
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[#FFFFFF]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#D7AD83]">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <SectionStepControls
          prevId="why-webflown"
          prevLabel="Why Webflown"
          nextId="testimonials"
          nextLabel="Testimonials"
        />
      </div>
    </section>
  );
}
