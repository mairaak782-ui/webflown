import { studioConfig } from '../config/studioConfig';
import { SectionStepControls } from './SectionNavButtons';

export function WhyChooseSection() {
  return (
    <section id="why-webflown" className="border-b border-[#33211C] bg-[#18100E] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
              {studioConfig.whyWorkWithMe.sectionLabel}
            </p>
            <h2 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] text-[#FFF8F2] sm:text-4xl lg:text-[2.85rem]">
              {studioConfig.whyWorkWithMe.heading}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#CBB5A8]">
              At {studioConfig.brand.businessName}, every project receives dedicated attention
              directly from {studioConfig.brand.founderName} — combining clear structure, visual
              refinement, and practical functionality built around your business.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {studioConfig.whyWorkWithMe.benefits.map((benefit) => (
                <div
                  key={benefit.number}
                  className="rounded-2xl border border-[#33211C] bg-[#0E0908] p-6 transition-colors duration-200 hover:border-[#FF551A]/60"
                >
                  <span className="font-mono text-xs tracking-[0.18em] text-[#FFA03A]">
                    {benefit.number}
                  </span>
                  <p className="mt-3 font-editorial text-xl font-medium leading-snug text-[#FFF8F2]">
                    {benefit.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <SectionStepControls
          prevId="skills"
          prevLabel="Skills"
          nextId="process"
          nextLabel="Process"
        />
      </div>
    </section>
  );
}
