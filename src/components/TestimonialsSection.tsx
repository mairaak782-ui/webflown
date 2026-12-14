import { ArrowUpRight, Quote } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { scrollToSectionId, SectionStepControls } from './SectionNavButtons';

export function TestimonialsSection() {
  const items = studioConfig.testimonials.items;

  return (
    <section
      id="testimonials"
      className="border-b border-[#35231D]/15 bg-[#F5EFE7] py-20 text-[#160D0A] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <ScrollReveal direction="up">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
              {studioConfig.testimonials.sectionLabel}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#160D0A] sm:text-4xl lg:text-[2.75rem]">
              {studioConfig.testimonials.heading}
            </h2>
          </div>
        </ScrollReveal>

        {items.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {items.map((testimonial) => (
              <blockquote
                key={testimonial.id}
                className="flex flex-col justify-between rounded-xl border border-[#35231D]/15 bg-[#FFFFFF] p-8"
              >
                <div>
                  <Quote className="h-5 w-5 text-[#F15A24]" aria-hidden="true" />
                  <p className="mt-4 font-editorial text-xl italic leading-relaxed text-[#160D0A]">
                    “{testimonial.quote}”
                  </p>
                </div>
                <footer className="mt-6 border-t border-[#35231D]/15 pt-4">
                  <p className="font-display text-sm font-bold text-[#160D0A]">
                    {testimonial.clientName}
                  </p>
                  <p className="text-xs text-[#35231D]">{testimonial.roleOrCompany}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <ScrollReveal direction="up" delay={70}>
            <div className="mt-12 grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#35231D]/15 bg-[#FFFFFF] p-8 lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 text-[#F15A24]">
                  <Quote className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
                    Verified Testimonials Notice
                  </span>
                </div>
                <p className="mt-4 font-editorial text-2xl italic leading-snug text-[#160D0A] sm:text-3xl">
                  Real words, only when genuinely shared.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#35231D] sm:text-base">
                  {studioConfig.testimonials.placeholderNotice}
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#35231D]/15 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <button
                  type="button"
                  onClick={() => scrollToSectionId('portfolio')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-between rounded-lg border border-[#35231D]/20 bg-[#F5EFE7] px-4 py-2.5 text-xs font-semibold text-[#160D0A] transition-colors hover:border-[#F15A24]"
                >
                  <span>Inspect Live Client Site</span>
                  <ArrowUpRight className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSectionId('contact')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-between rounded-lg bg-[#160D0A] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#F15A24]"
                >
                  <span>Start Your Own Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        )}

        <SectionStepControls
          prevId="process"
          prevLabel="Process"
          nextId="blog"
          nextLabel="Blog"
          tone="light"
        />
      </div>
    </section>
  );
}
