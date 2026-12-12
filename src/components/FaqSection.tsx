import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { studioConfig } from '../config/studioConfig';
import { scrollToSectionId, SectionStepControls } from './SectionNavButtons';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(studioConfig.faqs.items[0].id);

  return (
    <section id="faqs" className="border-b border-[#33211C] bg-[#0E0908] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
              {studioConfig.faqs.sectionLabel}
            </p>
            <h2 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] text-[#FFF8F2] sm:text-4xl lg:text-[2.85rem]">
              {studioConfig.faqs.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#CBB5A8]">
              {studioConfig.faqs.subheading}
            </p>

            <div className="mt-8 border-t border-[#33211C] pt-6">
              <p className="text-xs font-medium tracking-[0.14em] text-[#CBB5A8] uppercase">
                Quick Internal Navigation
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold tracking-[0.12em] uppercase">
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSectionId('services');
                  }}
                  className="text-[#FFA03A] transition-colors hover:text-[#FFF8F2]"
                >
                  Services
                </a>
                <a
                  href="#portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSectionId('portfolio');
                  }}
                  className="text-[#CBB5A8] transition-colors hover:text-[#FFF8F2]"
                >
                  Client Work
                </a>
                <a
                  href="#blog"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSectionId('blog');
                  }}
                  className="text-[#CBB5A8] transition-colors hover:text-[#FFF8F2]"
                >
                  SEO Guides
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSectionId('contact');
                  }}
                  className="text-[#FF551A] transition-colors hover:text-[#FFF8F2]"
                >
                  Start Inquiry
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-3.5 lg:col-span-7">
            {studioConfig.faqs.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#FF551A]/70 bg-[#18100E]'
                      : 'border-[#33211C] bg-[#18100E]/65 hover:border-[#FFA03A]/50'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-editorial text-xl font-medium text-[#FFF8F2] sm:text-2xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#FFA03A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#33211C] px-6 pt-4 pb-6">
                      <p className="text-sm leading-relaxed text-[#CBB5A8] sm:text-base">
                        {item.answer}
                      </p>

                      {item.relatedLink && (
                        <a
                          href={`#${item.relatedLink.sectionId}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSectionId(item.relatedLink!.sectionId);
                          }}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#FFA03A] uppercase transition-colors hover:text-[#FFF8F2]"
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
          </div>
        </div>

        <SectionStepControls
          prevId="blog"
          prevLabel="Blog"
          nextId="contact"
          nextLabel="Contact"
        />
      </div>
    </section>
  );
}
