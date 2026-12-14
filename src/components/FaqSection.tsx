import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { studioConfig } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { scrollToSectionId, SectionStepControls } from './SectionNavButtons';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(studioConfig.faqs.items[0].id);

  return (
    <section
      id="faqs"
      className="border-b border-[#35231D]/15 bg-[#F5EFE7] py-20 text-[#160D0A] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal direction="left" className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
              {studioConfig.faqs.sectionLabel}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#160D0A] sm:text-4xl lg:text-[2.75rem]">
              {studioConfig.faqs.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#35231D]">
              {studioConfig.faqs.subheading}
            </p>

            <div className="mt-8 border-t border-[#35231D]/15 pt-6">
              <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#35231D] uppercase">
                Jump To Section
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold tracking-[0.1em] uppercase">
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSectionId('services');
                  }}
                  className="text-[#F15A24] transition-colors hover:text-[#160D0A]"
                >
                  Services
                </a>
                <a
                  href="#portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSectionId('portfolio');
                  }}
                  className="text-[#35231D] transition-colors hover:text-[#F15A24]"
                >
                  Selected Work
                </a>
                <a
                  href="#process"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSectionId('process');
                  }}
                  className="text-[#35231D] transition-colors hover:text-[#F15A24]"
                >
                  Process
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSectionId('contact');
                  }}
                  className="text-[#160D0A] underline decoration-[#F15A24] underline-offset-4 transition-colors hover:text-[#F15A24]"
                >
                  Start Inquiry
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={70} className="space-y-3 lg:col-span-7">
            {studioConfig.faqs.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors ${
                    isOpen
                      ? 'border-[#F15A24] bg-[#FFFFFF]'
                      : 'border-[#35231D]/15 bg-[#FFFFFF]/65 hover:border-[#F15A24]/50'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold text-[#160D0A] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#F15A24] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="accordion-fade-in border-t border-[#35231D]/12 px-6 pt-4 pb-6">
                      <p className="text-sm leading-relaxed text-[#35231D] sm:text-base">
                        {item.answer}
                      </p>

                      {item.relatedLink && (
                        <a
                          href={`#${item.relatedLink.sectionId}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSectionId(item.relatedLink!.sectionId);
                          }}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-[#F15A24] uppercase transition-colors hover:text-[#160D0A]"
                        >
                          <span>{item.relatedLink.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </ScrollReveal>
        </div>

        <SectionStepControls
          prevId="blog"
          prevLabel="Blog"
          nextId="contact"
          nextLabel="Contact"
          tone="light"
        />
      </div>
    </section>
  );
}
