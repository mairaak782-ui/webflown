import { ArrowUpRight, Briefcase, LayoutTemplate, MousePointerClick, RefreshCw } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { SectionStepControls } from './SectionNavButtons';

interface ServicesSectionProps {
  onSelectService: (websiteType: string) => void;
}

const SERVICE_ICONS = [Briefcase, MousePointerClick, LayoutTemplate, RefreshCw];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-[#33211C] bg-[#0E0908] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
              {studioConfig.services.sectionLabel}
            </p>
            <h2 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] text-[#FFF8F2] sm:text-4xl lg:text-[2.85rem]">
              {studioConfig.services.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#CBB5A8] sm:text-base">
            {studioConfig.services.introduction}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {studioConfig.services.items.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#33211C] bg-[#18100E] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF551A]/70 sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#33211C] pb-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#33211C] bg-[#0E0908] text-[#FFA03A] transition-colors group-hover:border-[#FF551A]/55 group-hover:text-[#FF551A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs tracking-[0.18em] text-[#FFA03A]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-editorial text-2xl font-medium text-[#FFF8F2] sm:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#CBB5A8] sm:text-base">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.inquiryPresetType)}
                    className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#FFA03A] uppercase transition-colors hover:text-[#FFF8F2]"
                  >
                    Start This Project
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <SectionStepControls
          prevId="about"
          prevLabel="About"
          nextId="portfolio"
          nextLabel="Portfolio"
        />
      </div>
    </section>
  );
}
