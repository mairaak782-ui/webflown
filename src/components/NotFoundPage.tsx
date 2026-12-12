import { ArrowLeft, ArrowRight } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';

interface NotFoundPageProps {
  onBackHome: () => void;
  onStartProject: () => void;
}

export function NotFoundPage({ onBackHome, onStartProject }: NotFoundPageProps) {
  return (
    <main className="flex min-h-[82vh] items-center border-b border-[#33211C] bg-[#0E0908] pt-28 pb-20">
      <div className="mx-auto max-w-[780px] px-6 text-center lg:px-10">
        <p className="font-mono text-xs tracking-[0.24em] text-[#FFA03A]">
          ERROR 404 · {studioConfig.brand.wordmark.toUpperCase()}
        </p>
        <h1 className="mt-5 font-editorial text-5xl font-medium text-[#FFF8F2] sm:text-6xl">
          This Page Could Not Be Found.
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[#CBB5A8]">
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
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#33211C] bg-[#18100E] px-6 py-3 text-xs font-semibold tracking-wide text-[#FFF8F2] transition-colors hover:border-[#FF551A]"
          >
            <ArrowLeft className="h-4 w-4 text-[#FFA03A]" aria-hidden="true" />
            Go Back
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#FFF8F2] px-6 py-3 text-xs font-semibold tracking-wide text-[#0E0908] transition-transform hover:scale-[1.02]"
          >
            Home
          </button>

          <button
            type="button"
            onClick={onStartProject}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#33211C] bg-[#18100E] px-6 py-3 text-xs font-semibold tracking-wide text-[#FFF8F2] transition-colors hover:border-[#FF551A]"
          >
            Forward: {studioConfig.hero.primaryCta}
            <ArrowRight className="h-4 w-4 text-[#FF551A]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
