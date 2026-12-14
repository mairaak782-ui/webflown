import {
  ArrowUpRight,
  Briefcase,
  MousePointerClick,
  RefreshCw,
  Search,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { SectionStepControls } from './SectionNavButtons';

interface ServicesSectionProps {
  onSelectService: (websiteType: string) => void;
}

const SERVICE_ICONS = [
  Briefcase,
  MousePointerClick,
  RefreshCw,
  ShoppingBag,
  Wrench,
  Search,
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-[#35231D] bg-[#24130F] py-20 text-[#F5EFE7] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <ScrollReveal direction="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
                {studioConfig.services.sectionLabel}
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#FFFFFF] sm:text-4xl lg:text-[2.75rem]">
                {studioConfig.services.heading}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#D7AD83] sm:text-base">
              {studioConfig.services.introduction}
            </p>
          </div>
        </ScrollReveal>

        {/* Two-Column Editorial Service Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {studioConfig.services.items.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            return (
              <ScrollReveal key={service.id} direction="up" delay={index * 60} className="h-full">
                <article className="group flex h-full flex-col justify-between rounded-xl border border-[#35231D] bg-[#160D0A] p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#F15A24]/80 hover:shadow-[0_18px_40px_rgba(0,0,0,0.28)] sm:p-9">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#35231D] pb-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#35231D] bg-[#24130F] text-[#D7AD83] transition-colors group-hover:border-[#F15A24]/60 group-hover:text-[#F15A24]">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#F15A24]">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-[#FFFFFF] sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#D7AD83] sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.inquiryPresetType)}
                      className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#F15A24] uppercase transition-colors hover:text-[#FFFFFF]"
                    >
                      <span>Start This Project</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <SectionStepControls
          prevId="about"
          prevLabel="About"
          nextId="ai-craft"
          nextLabel="AI Craft"
        />
      </div>
    </section>
  );
}
