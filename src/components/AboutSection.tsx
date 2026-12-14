import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { studioConfig } from '../config/studioConfig';
import { scrollToSectionId, SectionStepControls } from './SectionNavButtons';

export function AboutSection() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const personalPhotoUrl = studioConfig.about.founder.personalPhotoUrl;

  return (
    <section id="about" className="border-b border-[#33211C] bg-[#18100E] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Official Webflown Brand Emblem (or Founder Photo when set) */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#33211C] bg-[#111111]">
              <div
                aria-hidden="true"
                className="h-px w-full bg-gradient-to-r from-transparent via-[#FF551A]/80 to-transparent"
              />

              {personalPhotoUrl && !photoFailed ? (
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={personalPhotoUrl}
                    alt={studioConfig.about.founder.personalPhotoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden bg-[#111111] p-7 sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.2em] text-[#FFA03A] uppercase">
                      Studio Identity
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#CBB5A8]">
                      EST. 2026
                    </span>
                  </div>

                  {/* Official Webflown Logo Artwork Replacing Generic Placeholder Sign */}
                  <div className="my-auto flex flex-col items-center justify-center py-4">
                    {!logoFailed ? (
                      <picture>
                        <source srcSet={studioConfig.brand.logoWebp} type="image/webp" />
                        <img
                          src={studioConfig.brand.logoImage}
                          alt="Webflown official brand emblem"
                          width={512}
                          height={512}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => setLogoFailed(true)}
                          className="h-60 w-60 rounded-2xl object-contain sm:h-72 sm:w-72"
                        />
                      </picture>
                    ) : (
                      <p className="font-sans text-4xl font-bold tracking-tight text-[#FFF8F2]">
                        Web<span className="text-[#FF551A]">flown</span>
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#33211C] pt-5">
                    <div>
                      <p className="font-editorial text-xl text-[#FFF8F2]">
                        {studioConfig.about.founder.name}
                      </p>
                      <p className="text-xs text-[#CBB5A8]">
                        {studioConfig.about.founder.role} · {studioConfig.brand.businessName}
                      </p>
                    </div>
                    <span className="text-xs tracking-[0.12em] text-[#FFA03A]">
                      {studioConfig.brand.location}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Editorial About Story & Internal Links */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
              {studioConfig.about.sectionLabel}
            </p>

            <h2 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] text-[#FFF8F2] sm:text-4xl lg:text-[3rem]">
              {studioConfig.about.heading}
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#CBB5A8] sm:text-lg">
              {studioConfig.about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0 ? 'font-editorial text-2xl font-medium text-[#FFF8F2]' : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#33211C] pt-6 text-xs font-semibold tracking-[0.12em] uppercase">
              <button
                type="button"
                onClick={() => scrollToSectionId('portfolio')}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[#FFA03A] transition-colors hover:text-[#FFF8F2]"
              >
                Read Client Success Story
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSectionId('services')}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[#CBB5A8] transition-colors hover:text-[#FFF8F2]"
              >
                Explore Web Design Services
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <SectionStepControls
          prevId="home"
          prevLabel="Home"
          nextId="services"
          nextLabel="Services"
        />
      </div>
    </section>
  );
}
