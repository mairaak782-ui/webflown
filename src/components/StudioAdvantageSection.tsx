import { ArrowUpRight, Check } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { SectionStepControls } from './SectionNavButtons';

interface StudioAdvantageSectionProps {
  onSelectService?: (websiteType: string) => void;
}

export function StudioAdvantageSection({ onSelectService }: StudioAdvantageSectionProps) {
  const { aiCraft } = studioConfig;

  return (
    <section
      id="ai-craft"
      className="border-b border-[#35231D]/15 bg-[#F5EFE7] py-20 text-[#160D0A] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Header Split */}
        <ScrollReveal direction="up">
          <div className="flex flex-col justify-between gap-6 border-b border-[#35231D]/15 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
                {aiCraft.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#160D0A] sm:text-4xl lg:text-[2.75rem]">
                AI-Powered Website{' '}
                <span className="font-editorial italic font-medium text-[#35231D]">
                  Design &amp; Development
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#35231D] sm:text-lg">
                {aiCraft.subheading}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectService?.('Business Website Development')}
              className="group inline-flex min-h-[46px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#160D0A] px-5 py-3 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F15A24]"
            >
              <span>Start Your Project</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </ScrollReveal>

        {/* 3-Card Designer Mockup Showcase Triptych */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {aiCraft.showcases.map((item, idx) => (
            <ScrollReveal key={item.id} direction="up" delay={idx * 80} className="h-full">
              <button
                type="button"
                onClick={() => onSelectService?.(item.presetService)}
                className="group flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#35231D]/15 bg-[#FFFFFF] text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#F15A24]/70 hover:shadow-[0_22px_48px_rgba(22,13,10,0.10)]"
              >
                {/* Device Visual Frame */}
                {item.frameType === 'angled-desktop' && (
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#24130F] via-[#F15A24]/75 to-[#160D0A] p-5">
                    <div className="w-[92%] -rotate-2 overflow-hidden rounded-xl border-[3px] border-[#160D0A] bg-[#160D0A] shadow-[0_20px_45px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.03]">
                      <div className="flex items-center gap-1.5 border-b border-[#35231D] bg-[#24130F] px-3 py-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F15A24]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D7AD83]/45" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D7AD83]/45" />
                      </div>
                      <div className="aspect-[16/9] w-full overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          width={1200}
                          height={675}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {item.frameType === 'layered-mobile' && (
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#ECE4DA] p-5">
                    {/* Desktop Browser Back Layer */}
                    <div className="w-[82%] -translate-x-4 -translate-y-1 overflow-hidden rounded-lg border border-[#35231D]/20 bg-[#FFFFFF] shadow-[0_14px_34px_rgba(22,13,10,0.12)] transition-transform duration-500 ease-out group-hover:-translate-x-5">
                      <div className="flex items-center gap-1 border-b border-[#35231D]/10 bg-[#F5EFE7] px-2.5 py-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#35231D]/30" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#35231D]/30" />
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          width={1200}
                          height={675}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>

                    {/* Mobile Phone Foreground Layer */}
                    <div className="absolute right-5 bottom-3 w-[31%] overflow-hidden rounded-[18px] border-[3px] border-[#160D0A] bg-[#160D0A] p-1 shadow-[0_18px_36px_rgba(22,13,10,0.28)] transition-transform duration-500 ease-out group-hover:translate-y-[-4px]">
                      <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-[#35231D]" />
                      <div className="aspect-[9/14] w-full overflow-hidden rounded-[12px] bg-[#FFFFFF]">
                        <img
                          src={item.image}
                          alt=""
                          aria-hidden="true"
                          width={400}
                          height={620}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {item.frameType === 'dark-duo' && (
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#160D0A] via-[#24130F] to-[#35231D] p-5">
                    {/* Laptop Screen */}
                    <div className="w-[82%] -translate-x-3 overflow-hidden rounded-t-lg border-[2.5px] border-[#35231D] bg-[#160D0A] shadow-[0_18px_40px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          width={1200}
                          height={675}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="h-2 bg-[#35231D]" />
                    </div>

                    {/* Foreground Compact Smartphone */}
                    <div className="absolute right-5 bottom-3 w-[28%] overflow-hidden rounded-[16px] border-[2.5px] border-[#D7AD83]/45 bg-[#160D0A] p-1 shadow-[0_16px_32px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out group-hover:translate-y-[-4px]">
                      <div className="aspect-[9/14] w-full overflow-hidden rounded-[10px]">
                        <img
                          src={item.image}
                          alt=""
                          aria-hidden="true"
                          width={360}
                          height={560}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Clean Card Footer */}
                <div className="flex items-center justify-between gap-3 px-6 py-5">
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#F15A24] uppercase">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-[#160D0A]">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#35231D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F15A24]"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        <p className="mt-4 font-mono text-[11px] text-[#35231D]/75">{aiCraft.note}</p>

        {/* Competitive Advantage 6-Point Studio Grid */}
        <ScrollReveal direction="up" delay={90}>
          <div className="mt-14 rounded-2xl border border-[#35231D]/15 bg-[#FFFFFF] p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#35231D]/15 pb-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#F15A24] uppercase">
                  Studio Standard
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#160D0A]">
                  {aiCraft.advantageHeading}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onSelectService?.('Business Website Development')}
                className="inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-semibold tracking-[0.1em] text-[#F15A24] uppercase transition-colors hover:text-[#160D0A] sm:self-auto"
              >
                <span>Request Custom Quote</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {aiCraft.advantages.map((adv) => (
                <div key={adv.number} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F5EFE7] text-[#F15A24]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-display text-base font-bold text-[#160D0A]">
                      {adv.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#35231D]">
                      {adv.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <SectionStepControls
          prevId="services"
          prevLabel="Services"
          nextId="why-webflown"
          nextLabel="Why Webflown"
          tone="light"
        />
      </div>
    </section>
  );
}
