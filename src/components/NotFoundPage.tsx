import { ArrowLeft, ArrowRight } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';

interface NotFoundPageProps {
  onBackHome: () => void;
  onStartProject: () => void;
}

export function NotFoundPage({ onBackHome, onStartProject }: NotFoundPageProps) {
  return (
    <main className="flex min-h-[82vh] items-center border-b border-[#35231D] bg-[#160D0A] pt-28 pb-20 text-[#F5EFE7]">
      <div className="mx-auto max-w-[780px] px-6 text-center lg:px-10">
        <p className="font-mono text-xs tracking-[0.24em] text-[#F15A24] uppercase">
          Error 404 · {studioConfig.brand.wordmark}
        </p>
        <h1 className="mt-5 font-display text-4xl font-bold text-[#FFFFFF] sm:text-5xl">
          This Page Could Not Be Found.
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[#D7AD83]">
          The link you followed may have moved or no longer exists. Go back to the previous page,
          return home, or start a project conversation.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              if (window.history.length > 1) {
                window.history.back();
              } else {
                onBackHome();
              }
            }}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg border border-[#35231D] bg-[#24130F] px-6 py-3 text-xs font-semibold tracking-wide text-[#F5EFE7] transition-colors hover:border-[#F15A24]"
          >
            <ArrowLeft className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
            <span>Go Back</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-[#F15A24] px-6 py-3 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#d84c1a]"
          >
            <span>Return Home</span>
          </button>

          <button
            type="button"
            onClick={onStartProject}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg border border-[#35231D] bg-[#24130F] px-6 py-3 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:border-[#F15A24]"
          >
            <span>Forward: {studioConfig.hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
