import { ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { studioConfig } from '../config/studioConfig';

interface SectionStepControlsProps {
  prevId?: string;
  prevLabel?: string;
  nextId?: string;
  nextLabel?: string;
  isReturnTop?: boolean;
  tone?: 'dark' | 'light';
}

export function scrollToSectionId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/**
 * Inline Back & Forward Section Controls placed cleanly at section endings
 * to support effortless step-by-step browsing on both dark and warm ivory bands.
 */
export function SectionStepControls({
  prevId,
  prevLabel,
  nextId,
  nextLabel,
  isReturnTop = false,
  tone = 'dark',
}: SectionStepControlsProps) {
  const isLight = tone === 'light';

  return (
    <div
      className={`mt-12 flex flex-wrap items-center justify-between gap-3 border-t pt-6 ${
        isLight ? 'border-[#35231D]/15' : 'border-[#35231D]'
      }`}
    >
      {prevId && prevLabel ? (
        <button
          type="button"
          onClick={() => scrollToSectionId(prevId)}
          className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
            isLight
              ? 'border-[#35231D]/20 bg-[#FFFFFF]/80 text-[#35231D] hover:border-[#F15A24] hover:text-[#160D0A]'
              : 'border-[#35231D] bg-[#24130F]/80 text-[#D7AD83] hover:border-[#F15A24] hover:text-[#FFFFFF]'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
          <span>Back: {prevLabel}</span>
        </button>
      ) : (
        <span />
      )}

      {nextId && nextLabel && (
        <button
          type="button"
          onClick={() => scrollToSectionId(nextId)}
          className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
            isLight
              ? 'border-[#35231D]/25 bg-[#160D0A] text-[#F5EFE7] hover:border-[#F15A24] hover:bg-[#24130F]'
              : 'border-[#35231D] bg-[#24130F] text-[#FFFFFF] hover:border-[#F15A24] hover:text-[#D7AD83]'
          }`}
        >
          <span>{isReturnTop ? 'Top: Home' : `Forward: ${nextLabel}`}</span>
          {isReturnTop ? (
            <ArrowUp className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}

interface FloatingNavigatorProps {
  currentPath: string;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function FloatingNavigator({ currentPath, onNavigate }: FloatingNavigatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (currentPath !== '/') return;

    const sections = studioConfig.sectionOrder
      .map((item, idx) => ({ idx, el: document.getElementById(item.id) }))
      .filter((item): item is { idx: number; el: HTMLElement } => Boolean(item.el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const matched = sections.find((s) => s.el === visible[0].target);
          if (matched) setActiveIndex(matched.idx);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPath]);

  const totalSections = studioConfig.sectionOrder.length;
  const activeSection = studioConfig.sectionOrder[activeIndex] || studioConfig.sectionOrder[0];

  const handleBack = () => {
    if (currentPath !== '/') {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        onNavigate('/', 'home');
      }
      return;
    }

    const prevIdx = Math.max(0, activeIndex - 1);
    const target = studioConfig.sectionOrder[prevIdx];
    if (target) scrollToSectionId(target.id);
  };

  const handleForward = () => {
    if (currentPath !== '/') {
      const nextRoute =
        currentPath === '/privacy-policy'
          ? '/terms-of-service'
          : currentPath === '/terms-of-service'
            ? '/unsubscribe'
            : '/';
      onNavigate(nextRoute, nextRoute === '/' ? 'contact' : undefined);
      return;
    }

    const nextIdx = Math.min(totalSections - 1, activeIndex + 1);
    const target = studioConfig.sectionOrder[nextIdx];
    if (target) scrollToSectionId(target.id);
  };

  const isFirstSection = currentPath === '/' && activeIndex === 0;
  const isLastSection = currentPath === '/' && activeIndex === totalSections - 1;

  return (
    <nav
      aria-label="Section Quick Navigator"
      className="fixed right-3 bottom-3 z-40 flex items-center gap-1 rounded-xl border border-[#35231D] bg-[#160D0A]/95 p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.45)] sm:right-6 sm:bottom-5"
    >
      <button
        type="button"
        onClick={handleBack}
        disabled={isFirstSection}
        aria-label="Go Back"
        className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium text-[#F5EFE7] transition-colors hover:bg-[#24130F] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-[#D7AD83]" aria-hidden="true" />
        <span>Back</span>
      </button>

      <div className="hidden items-center gap-2 border-x border-[#35231D] px-3 sm:flex">
        {currentPath === '/' ? (
          <>
            <span className="font-mono text-[11px] text-[#F15A24] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')}/{String(totalSections).padStart(2, '0')}
            </span>
            <span className="max-w-[115px] truncate text-xs font-medium text-[#F5EFE7]">
              {activeSection.label}
            </span>
          </>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('/', 'home')}
            className="cursor-pointer text-xs font-medium text-[#F5EFE7] hover:text-[#F15A24]"
          >
            Home
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={handleForward}
        disabled={isLastSection}
        aria-label="Go Forward"
        className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#F15A24] px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#d84c1a] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <span>Forward</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </nav>
  );
}
