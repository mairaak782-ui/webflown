import { studioConfig } from '../config/studioConfig';
import { SectionStepControls } from './SectionNavButtons';

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-[#33211C] bg-[#0E0908] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
            {studioConfig.process.sectionLabel}
          </p>
          <h2 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] text-[#FFF8F2] sm:text-4xl lg:text-[2.85rem]">
            {studioConfig.process.heading}
          </h2>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {studioConfig.process.steps.map((step) => (
            <div
              key={step.number}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#33211C] bg-[#18100E] p-7 transition-colors duration-200 hover:border-[#FF551A]/65"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#33211C] pb-4">
                  <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#FFA03A]">
                    STEP {step.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rotate-45 border border-[#FF551A]/75 transition-colors group-hover:bg-[#FF551A]"
                  />
                </div>

                <h3 className="mt-6 font-editorial text-2xl font-medium text-[#FFF8F2]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#CBB5A8]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <SectionStepControls
          prevId="why-webflown"
          prevLabel="Why Webflown"
          nextId="blog"
          nextLabel="Blog"
        />
      </div>
    </section>
  );
}
