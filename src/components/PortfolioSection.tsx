import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Globe,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';
import { studioConfig, type PortfolioProject } from '../config/studioConfig';
import { scrollToSectionId, SectionStepControls } from './SectionNavButtons';

interface PortfolioSectionProps {
  onSelectService?: (websiteType: string) => void;
}

function ClientCaseStudyCard({ project }: { project: PortfolioProject }) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [previewFailed, setPreviewFailed] = useState(false);

  return (
    <article className="overflow-hidden rounded-2xl border border-[#33211C] bg-[#0E0908]">
      {/* Top Bar with Viewport Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#33211C] bg-[#18100E] px-6 py-4 sm:px-8">
        <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.16em] text-[#CBB5A8]">
          <span className="font-medium text-[#FFA03A]">SATISFIED CLIENT CASE STUDY</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono lowercase text-[#FFF8F2]/85">{project.domainLabel}</span>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-[#33211C] bg-[#0E0908] p-1">
          <button
            type="button"
            onClick={() => setViewportMode('desktop')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              viewportMode === 'desktop'
                ? 'bg-[#18100E] text-[#FFF8F2]'
                : 'text-[#CBB5A8] hover:text-[#FFF8F2]'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            Desktop
          </button>
          <button
            type="button"
            onClick={() => setViewportMode('mobile')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              viewportMode === 'mobile'
                ? 'bg-[#18100E] text-[#FFF8F2]'
                : 'text-[#CBB5A8] hover:text-[#FFF8F2]'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            Mobile
          </button>
        </div>
      </div>

      {/* Browser Mockup Showing Authentic Decent Disposal Screenshot */}
      <div className="border-b border-[#33211C] bg-[#0E0908] bg-[radial-gradient(ellipse_at_top,rgba(255,85,26,0.12),transparent_68%)] p-5 sm:p-8 lg:p-10">
        {viewportMode === 'desktop' ? (
          <div className="mx-auto max-w-full overflow-hidden rounded-xl border border-[#33211C] bg-[#140D0B] shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
            <div className="flex items-center justify-between gap-3 border-b border-[#33211C] bg-[#140D0B] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#33211C]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#33211C]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF551A]/85" />
              </div>

              <a
                href={project.liveWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 truncate rounded border border-[#33211C] bg-[#0E0908] px-3 py-1 font-mono text-[11px] text-[#CBB5A8] transition-colors hover:border-[#FF551A] hover:text-[#FFF8F2]"
              >
                <Globe className="h-3 w-3 shrink-0 text-[#FFA03A]" aria-hidden="true" />
                <span className="truncate">{project.liveWebsiteUrl}</span>
              </a>

              <a
                href={project.liveWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.projectName} live website`}
                className="text-[#CBB5A8] transition-colors hover:text-[#FFA03A]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* 12:5 frames 100% of the wide header, headline, forklift & WhatsApp CTA cleanly */}
            <div className="relative aspect-[12/5] w-full overflow-hidden bg-[#08090B]">
              {!previewFailed ? (
                <>
                  <picture className="h-full w-full">
                    {project.previewWebp && (
                      <source srcSet={project.previewWebp} type="image/webp" />
                    )}
                    <img
                      src={project.previewImage}
                      alt={project.previewImageAlt}
                      width={1343}
                      height={642}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setPreviewFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  </picture>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0E0908]/40 to-transparent ring-1 ring-inset ring-[#FFF8F2]/5"
                  />
                </>
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#18100E] to-[#0E0908] p-8">
                  <p className="font-editorial text-2xl text-[#FFF8F2]">{project.projectName}</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Realistic Mobile Phone Viewport Preview */
          <div className="mx-auto max-w-[360px] rounded-[28px] border-[3px] border-[#33211C] bg-[#0B0B0D] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-[#33211C]" aria-hidden="true" />
            <div className="overflow-hidden rounded-[18px] border border-[#33211C]/70 bg-[#0E0D11]">
              <div className="flex items-center justify-between border-b border-[#33211C]/70 bg-[#140D0B] px-3 py-2">
                <span className="truncate font-mono text-[10px] text-[#CBB5A8]">
                  {project.domainLabel}
                </span>
                <a
                  href={project.liveWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.projectName} on mobile`}
                  className="text-[#FFA03A]"
                >
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090B]">
                {!previewFailed ? (
                  <picture className="h-full w-full">
                    {project.previewWebp && (
                      <source srcSet={project.previewWebp} type="image/webp" />
                    )}
                    <img
                      src={project.previewImage}
                      alt={project.previewImageAlt}
                      width={1343}
                      height={642}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setPreviewFailed(true)}
                      className="h-full w-full origin-top-left scale-[1.06] object-cover object-[12%_top]"
                    />
                  </picture>
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#18100E] p-4">
                    <p className="font-editorial text-xl text-[#FFF8F2]">{project.projectName}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2.5 border-t border-[#33211C]/70 bg-[#120C0A] p-4">
                <p className="text-[10px] font-medium tracking-[0.16em] text-[#FFA03A]">
                  MOBILE EXPERIENCE · EN / اردو
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-[#FFF8F2]">
                  <div className="rounded-lg border border-[#33211C] bg-[#18100E] px-2.5 py-2">
                    Lifting &amp; Shifting
                  </div>
                  <div className="rounded-lg border border-[#33211C] bg-[#18100E] px-2.5 py-2">
                    Scrap Rates
                  </div>
                </div>
                <a
                  href={project.liveWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full bg-[#FF551A] px-4 py-2 text-xs font-semibold text-[#FFF8F2]"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Client Success Story & Business Growth Details */}
      <div className="bg-[#18100E] p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#33211C] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#FFA03A]">
              CLIENT GROWTH STORY · {project.projectName.toUpperCase()}
            </p>
            <h3 className="mt-3 font-editorial text-3xl font-medium leading-tight text-[#FFF8F2] sm:text-4xl">
              {project.storyHeadline}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#CBB5A8]">{project.description}</p>
          </div>

          <a
            href={project.liveWebsiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#FFF8F2] py-2 pr-2.5 pl-6 text-xs font-semibold tracking-wide text-[#0E0908] transition-transform duration-200 hover:scale-[1.02]"
          >
            <span>{studioConfig.portfolio.ctaLabel}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF551A] text-[#FFF8F2]">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-sm leading-relaxed text-[#CBB5A8] sm:text-base lg:col-span-7">
            {project.storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="space-y-6 rounded-2xl border border-[#33211C] bg-[#0E0908] p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#FFA03A]">
                BUSINESS IMPACT
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#FFF8F2]">
                {project.clientImpactHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FF551A]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#33211C] pt-5">
              <p className="text-xs font-medium tracking-[0.16em] text-[#FFA03A]">
                DELIVERED SCOPE
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#CBB5A8]">
                {project.deliverables.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function WebsiteShowcaseCarousel({
  onSelectService,
}: {
  onSelectService?: (websiteType: string) => void;
}) {
  const slides = studioConfig.portfolio.showcaseCarousel;
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentSlide = slides[activeIndex] || slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="mt-16 rounded-2xl border border-[#33211C] bg-[#0E0908] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col justify-between gap-6 border-b border-[#33211C] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-[#FFA03A]">
            WEBSITE GALLERY CAROUSEL
          </p>
          <h3 className="mt-3 font-editorial text-2xl font-medium text-[#FFF8F2] sm:text-3xl">
            {studioConfig.portfolio.carouselHeading}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBB5A8]">
            {studioConfig.portfolio.carouselSubheading}
          </p>
        </div>

        {/* Carousel Back / Counter / Forward Controls */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous website preview"
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-[#33211C] bg-[#18100E] px-4 py-2 text-xs font-medium text-[#FFF8F2] transition-colors hover:border-[#FF551A]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FFA03A]" aria-hidden="true" />
            <span>Back</span>
          </button>

          <span className="font-mono text-xs text-[#CBB5A8] tabular-nums">
            0{activeIndex + 1} / 0{slides.length}
          </span>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next website preview"
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full bg-[#FF551A] px-4 py-2 text-xs font-semibold text-[#FFF8F2] transition-colors hover:bg-[#FFA03A] hover:text-[#0E0908]"
          >
            <span>Forward</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Carousel Stage */}
      <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="overflow-hidden rounded-xl border border-[#33211C] bg-[#18100E] lg:col-span-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111111]">
            {!failedImages[currentSlide.id] ? (
              currentSlide.id === 'slide-decent-disposal' ? (
                <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(255,85,26,0.16),transparent_65%)] bg-[#0E0908] p-3 sm:p-6">
                  <div className="w-full overflow-hidden rounded-lg border border-[#33211C] bg-[#140D0B] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                    <div className="flex items-center justify-between border-b border-[#33211C] bg-[#140D0B] px-3 py-1.5">
                      <div className="flex items-center gap-1" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-[#33211C]" />
                        <span className="h-2 w-2 rounded-full bg-[#33211C]" />
                        <span className="h-2 w-2 rounded-full bg-[#FF551A]/85" />
                      </div>
                      <span className="font-mono text-[10px] text-[#CBB5A8]">
                        decentdisposal.pk
                      </span>
                      <span className="w-6" aria-hidden="true" />
                    </div>
                    <div className="relative aspect-[12/5] w-full overflow-hidden bg-[#08090B]">
                      <picture className="h-full w-full">
                        {currentSlide.imageWebp && (
                          <source srcSet={currentSlide.imageWebp} type="image/webp" />
                        )}
                        <img
                          key={currentSlide.id}
                          src={currentSlide.image}
                          alt={currentSlide.imageAlt}
                          width={1343}
                          height={642}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [currentSlide.id]: true }))
                          }
                          className="h-full w-full object-cover object-top"
                        />
                      </picture>
                    </div>
                  </div>
                </div>
              ) : (
                <img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [currentSlide.id]: true }))
                  }
                  className="h-full w-full object-cover object-top"
                />
              )
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#18100E] p-8">
                <p className="font-editorial text-2xl text-[#FFF8F2]">{currentSlide.title}</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-4">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#FFA03A]">
              {currentSlide.badge}
            </p>
            <h4 className="mt-3 font-editorial text-2xl font-medium text-[#FFF8F2] sm:text-3xl">
              {currentSlide.title}
            </h4>
            <p className="mt-2 text-xs font-medium tracking-wide text-[#CBB5A8]/85">
              {currentSlide.category}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#CBB5A8]">
              {currentSlide.description}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (onSelectService) {
                  onSelectService(currentSlide.presetService);
                } else {
                  scrollToSectionId('contact');
                }
              }}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#FFF8F2] py-2 pr-2.5 pl-5 text-xs font-semibold tracking-wide text-[#0E0908] transition-transform hover:scale-[1.02]"
            >
              <span>Build Similar Website</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF551A] text-[#FFF8F2]">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>

            {currentSlide.liveUrl && (
              <a
                href={currentSlide.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#33211C] bg-[#18100E] px-4 py-2 text-xs font-medium text-[#FFF8F2] transition-colors hover:border-[#FF551A]"
              >
                Visit Live
                <ExternalLink className="h-3.5 w-3.5 text-[#FFA03A]" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group flex cursor-pointer items-center gap-3 rounded-xl border p-2.5 text-left transition-all ${
                isActive
                  ? 'border-[#FF551A] bg-[#18100E]'
                  : 'border-[#33211C] bg-[#120C0A] hover:border-[#FFA03A]/60'
              }`}
            >
              <div className="h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-[#0E0908]">
                {!failedImages[slide.id] ? (
                  <picture className="h-full w-full">
                    {slide.imageWebp && <source srcSet={slide.imageWebp} type="image/webp" />}
                    <img
                      src={slide.image}
                      alt=""
                      aria-hidden="true"
                      width={128}
                      height={72}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={
                        slide.id === 'slide-decent-disposal'
                          ? 'h-full w-full origin-top-left scale-[1.1] object-cover object-[14%_top]'
                          : 'h-full w-full object-cover object-top'
                      }
                    />
                  </picture>
                ) : null}
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] text-[#FFA03A]">0{idx + 1}</p>
                <p className="truncate text-xs font-medium text-[#FFF8F2]">
                  {slide.title.split('—')[0].trim()}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PortfolioSection({ onSelectService }: PortfolioSectionProps) {
  return (
    <section id="portfolio" className="border-b border-[#33211C] bg-[#18100E] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
            {studioConfig.portfolio.sectionLabel}
          </p>
          <h2 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] text-[#FFF8F2] sm:text-4xl lg:text-[2.85rem]">
            {studioConfig.portfolio.heading}
          </h2>
        </div>

        <div className="mt-14 space-y-12">
          {studioConfig.portfolio.projects.map((project) => (
            <ClientCaseStudyCard key={project.id} project={project} />
          ))}
        </div>

        <WebsiteShowcaseCarousel onSelectService={onSelectService} />

        <SectionStepControls
          prevId="services"
          prevLabel="Services"
          nextId="skills"
          nextLabel="Skills"
        />
      </div>
    </section>
  );
}
