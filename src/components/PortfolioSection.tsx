import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  FileText,
  Globe,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { studioConfig, type PortfolioProject } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { scrollToSectionId, SectionStepControls } from './SectionNavButtons';

interface PortfolioSectionProps {
  onSelectService?: (websiteType: string) => void;
}

function CaseStudyModal({
  project,
  onClose,
  onRequestSimilar,
}: {
  project: PortfolioProject;
  onClose: () => void;
  onRequestSimilar: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#160D0A]/85 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#35231D] bg-[#24130F] text-[#F5EFE7] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#35231D] bg-[#24130F]/95 px-6 py-4 sm:px-8">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#D7AD83] uppercase">
              Case Study · {project.domainLabel}
            </p>
            <h3
              id="case-study-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#FFFFFF] sm:text-2xl"
            >
              {project.projectName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#35231D] bg-[#160D0A] text-[#F5EFE7] transition-colors hover:border-[#F15A24]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-[#35231D] bg-[#160D0A] p-5">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#F15A24] uppercase">
                Services Delivered
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#F5EFE7]">
                {project.servicesDelivered.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#35231D] bg-[#160D0A] p-5">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#D7AD83] uppercase">
                Technologies &amp; Focus
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#F5EFE7]">
                {project.technologiesUsed.map((tech) => (
                  <li key={tech} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D7AD83]"
                    />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-5 text-sm leading-relaxed text-[#F5EFE7]/90 sm:text-base">
            <div>
              <h4 className="font-display text-lg font-semibold text-[#FFFFFF]">Overview</h4>
              <p className="mt-1.5 text-[#D7AD83]">{project.caseStudy.overview}</p>
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-[#FFFFFF]">Challenge</h4>
              <p className="mt-1.5 text-[#D7AD83]">{project.caseStudy.challenge}</p>
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-[#FFFFFF]">Approach</h4>
              <p className="mt-1.5 text-[#D7AD83]">{project.caseStudy.approach}</p>
            </div>
          </div>

          <div className="rounded-xl border border-[#35231D] bg-[#160D0A] p-5">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#F15A24] uppercase">
              Delivered Scope Notes
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#F5EFE7]">
              {project.caseStudy.outcomeNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#35231D] pt-6">
            <a
              href={project.liveWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#35231D] bg-[#160D0A] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:border-[#F15A24]"
            >
              <span>{studioConfig.portfolio.liveCtaLabel}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onRequestSimilar}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#F15A24] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#d84c1a]"
            >
              <span>Start a Similar Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedProjectCard({
  project,
  onOpenCaseStudy,
}: {
  project: PortfolioProject;
  onOpenCaseStudy: (project: PortfolioProject) => void;
}) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [previewFailed, setPreviewFailed] = useState(false);

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#35231D] bg-[#24130F] transition-colors duration-300 hover:border-[#D7AD83]/45">
      {/* Top Bar with Category & Viewport Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#35231D] bg-[#160D0A]/65 px-6 py-4 sm:px-8">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#D7AD83]">
          <span className="font-mono font-medium tracking-[0.14em] text-[#F15A24] uppercase">
            {project.projectCategory}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono lowercase text-[#F5EFE7]/85">{project.domainLabel}</span>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-[#35231D] bg-[#160D0A] p-1">
          <button
            type="button"
            onClick={() => setViewportMode('desktop')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              viewportMode === 'desktop'
                ? 'bg-[#24130F] text-[#FFFFFF]'
                : 'text-[#D7AD83] hover:text-[#FFFFFF]'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setViewportMode('mobile')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              viewportMode === 'mobile'
                ? 'bg-[#24130F] text-[#FFFFFF]'
                : 'text-[#D7AD83] hover:text-[#FFFFFF]'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      {/* Interactive Desktop / Mobile Website Preview Stage */}
      <div className="border-b border-[#35231D] bg-[#160D0A] p-5 sm:p-8 lg:p-10">
        {viewportMode === 'desktop' ? (
          <div className="mx-auto max-w-full overflow-hidden rounded-xl border border-[#35231D] bg-[#160D0A] shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-[1.008]">
            <div className="flex items-center justify-between gap-3 border-b border-[#35231D] bg-[#24130F] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#35231D]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#35231D]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F15A24]/85" />
              </div>

              <a
                href={project.liveWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 truncate rounded border border-[#35231D] bg-[#160D0A] px-3 py-1 font-mono text-[11px] text-[#D7AD83] transition-colors hover:border-[#F15A24] hover:text-[#FFFFFF]"
              >
                <Globe className="h-3 w-3 shrink-0 text-[#F15A24]" aria-hidden="true" />
                <span className="truncate">{project.liveWebsiteUrl}</span>
              </a>

              <a
                href={project.liveWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.projectName} live website`}
                className="text-[#D7AD83] transition-colors hover:text-[#F15A24]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div key="desktop" className="animate-panel-enter relative aspect-[12/5] w-full overflow-hidden bg-[#0E0908]">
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
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.018]"
                  />
                </picture>
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#24130F] p-8">
                  <p className="font-display text-2xl text-[#FFFFFF]">{project.projectName}</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div key="mobile" className="animate-panel-enter mx-auto max-w-[350px] rounded-[26px] border-[3px] border-[#35231D] bg-[#160D0A] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-[#35231D]" aria-hidden="true" />
            <div className="overflow-hidden rounded-[18px] border border-[#35231D] bg-[#24130F]">
              <div className="flex items-center justify-between border-b border-[#35231D] bg-[#160D0A] px-3 py-2">
                <span className="truncate font-mono text-[10px] text-[#D7AD83]">
                  {project.domainLabel}
                </span>
                <a
                  href={project.liveWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.projectName} on mobile`}
                  className="text-[#F15A24]"
                >
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0908]">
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
                  <div className="flex h-full w-full items-center justify-center bg-[#24130F] p-4">
                    <p className="font-display text-xl text-[#FFFFFF]">{project.projectName}</p>
                  </div>
                )}
              </div>

              <div className="space-y-3 border-t border-[#35231D] bg-[#160D0A] p-4">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#D7AD83]">
                  RESPONSIVE VIEWPORT · EN / اردو
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-[#F5EFE7]">
                  <div className="rounded border border-[#35231D] bg-[#24130F] px-2.5 py-2">
                    Lifting &amp; Shifting
                  </div>
                  <div className="rounded border border-[#35231D] bg-[#24130F] px-2.5 py-2">
                    Scrap Rates
                  </div>
                </div>
                <a
                  href={project.liveWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#F15A24] px-4 py-2 text-xs font-semibold text-[#FFFFFF]"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Project Summary, Services Delivered, Technologies Used & Action Buttons */}
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-bold text-[#FFFFFF] sm:text-3xl">
              {project.projectName}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F5EFE7]/85 sm:text-base">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href={project.liveWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F15A24] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#d84c1a]"
              >
                <span>{studioConfig.portfolio.liveCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onOpenCaseStudy(project)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#D7AD83]/35 bg-[#160D0A] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F5EFE7] transition-colors hover:border-[#F15A24] hover:text-[#FFFFFF]"
              >
                <FileText className="h-3.5 w-3.5 text-[#D7AD83]" aria-hidden="true" />
                <span>{studioConfig.portfolio.caseStudyCtaLabel}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 rounded-xl border border-[#35231D] bg-[#160D0A] p-5 sm:grid-cols-2 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#F15A24] uppercase">
                Services Delivered
              </p>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#F5EFE7]/90">
                {project.servicesDelivered.map((service) => (
                  <li key={service} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F15A24]"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#D7AD83] uppercase">
                Technologies
              </p>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#D7AD83]">
                {project.technologiesUsed.map((tech) => (
                  <li key={tech} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D7AD83]"
                    />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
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

  return (
    <div className="mt-14 rounded-2xl border border-[#35231D] bg-[#24130F] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col justify-between gap-6 border-b border-[#35231D] pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#D7AD83] uppercase">
            SHOWCASE ARCHIVE
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#FFFFFF] sm:text-3xl">
            {studioConfig.portfolio.carouselHeading}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#D7AD83]">
            {studioConfig.portfolio.carouselSubheading}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)}
            aria-label="Previous preview"
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#35231D] bg-[#160D0A] px-3.5 py-2 text-xs font-medium text-[#F5EFE7] transition-colors hover:border-[#F15A24]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#D7AD83]" aria-hidden="true" />
            <span>Back</span>
          </button>

          <span className="font-mono text-xs text-[#D7AD83] tabular-nums">
            0{activeIndex + 1} / 0{slides.length}
          </span>

          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
            aria-label="Next preview"
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#F15A24] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#d84c1a]"
          >
            <span>Forward</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div key={currentSlide.id} className="animate-panel-enter mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="overflow-hidden rounded-xl border border-[#35231D] bg-[#160D0A] lg:col-span-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#160D0A]">
            {!failedImages[currentSlide.id] ? (
              currentSlide.id === 'slide-decent-disposal' ? (
                <div className="flex h-full w-full items-center justify-center bg-[#160D0A] p-4 sm:p-6">
                  <div className="w-full overflow-hidden rounded-lg border border-[#35231D] bg-[#24130F]">
                    <div className="flex items-center justify-between border-b border-[#35231D] bg-[#160D0A] px-3 py-1.5">
                      <span className="font-mono text-[10px] text-[#D7AD83]">
                        decentdisposal.pk
                      </span>
                    </div>
                    <div className="relative aspect-[12/5] w-full overflow-hidden bg-[#0E0908]">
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
              <div className="flex h-full w-full items-center justify-center bg-[#160D0A] p-8">
                <p className="font-display text-xl text-[#FFFFFF]">{currentSlide.title}</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-4">
          <div>
            <p
              className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${
                currentSlide.isPlaceholder ? 'text-[#D7AD83]' : 'text-[#F15A24]'
              }`}
            >
              {currentSlide.statusLabel}
            </p>
            <h4 className="mt-2.5 font-display text-2xl font-bold text-[#FFFFFF]">
              {currentSlide.title}
            </h4>
            <p className="mt-1.5 font-mono text-xs text-[#D7AD83]/85">{currentSlide.category}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#F5EFE7]/85">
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
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#F15A24] px-4 py-2 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#d84c1a]"
            >
              <span>Request Similar Style</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {currentSlide.liveUrl && (
              <a
                href={currentSlide.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#35231D] bg-[#160D0A] px-4 py-2 text-xs font-medium text-[#F5EFE7] transition-colors hover:border-[#F15A24]"
              >
                <span>View Live</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#D7AD83]" aria-hidden="true" />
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
              className={`flex cursor-pointer items-center gap-3 rounded-lg border p-2.5 text-left transition-colors ${
                isActive
                  ? 'border-[#F15A24] bg-[#160D0A]'
                  : 'border-[#35231D] bg-[#160D0A]/55 hover:border-[#D7AD83]/50'
              }`}
            >
              <div className="h-10 w-14 shrink-0 overflow-hidden rounded bg-[#24130F]">
                {!failedImages[slide.id] ? (
                  <picture className="h-full w-full">
                    {slide.imageWebp && <source srcSet={slide.imageWebp} type="image/webp" />}
                    <img
                      src={slide.image}
                      alt=""
                      aria-hidden="true"
                      width={112}
                      height={80}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </picture>
                ) : null}
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] text-[#F15A24]">0{idx + 1}</p>
                <p className="truncate text-xs font-medium text-[#FFFFFF]">
                  {slide.title}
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
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<PortfolioProject | null>(null);

  return (
    <section
      id="portfolio"
      className="border-b border-[#35231D] bg-[#160D0A] py-20 text-[#F5EFE7] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <ScrollReveal direction="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
                {studioConfig.portfolio.sectionLabel}
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#FFFFFF] sm:text-4xl lg:text-[2.75rem]">
                {studioConfig.portfolio.heading}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#D7AD83] sm:text-base">
              {studioConfig.portfolio.supportingText}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 space-y-10">
          {studioConfig.portfolio.projects.map((project) => (
            <ScrollReveal key={project.id} direction="up" delay={60}>
              <FeaturedProjectCard
                project={project}
                onOpenCaseStudy={(item) => setSelectedCaseStudy(item)}
              />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={90}>
          <WebsiteShowcaseCarousel onSelectService={onSelectService} />
        </ScrollReveal>

        <SectionStepControls
          prevId="intro"
          prevLabel="Philosophy"
          nextId="about"
          nextLabel="About"
        />
      </div>

      {selectedCaseStudy && (
        <CaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
          onRequestSimilar={() => {
            setSelectedCaseStudy(null);
            if (onSelectService) {
              onSelectService('Business Website Development');
            } else {
              scrollToSectionId('contact');
            }
          }}
        />
      )}
    </section>
  );
}
