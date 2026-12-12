import { ArrowLeft, ArrowRight } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onBackHome: () => void;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function LegalPage({ type, onBackHome, onNavigate }: LegalPageProps) {
  const isPrivacy = type === 'privacy';
  const nextPath = isPrivacy ? '/terms-of-service' : '/';
  const nextLabel = isPrivacy ? 'Forward: Terms of Service' : 'Forward: Contact';

  return (
    <main className="min-h-[80vh] border-b border-[#33211C] bg-[#0E0908] pt-32 pb-24">
      <div className="mx-auto max-w-[880px] px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              if (window.history.length > 1) {
                window.history.back();
              } else {
                onBackHome();
              }
            }}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#33211C] bg-[#18100E] px-4 py-2 text-xs font-medium tracking-wide text-[#FFA03A] transition-colors hover:border-[#FF551A] hover:text-[#FFF8F2]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(nextPath, nextPath === '/' ? 'contact' : undefined)}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#33211C] bg-[#18100E] px-4 py-2 text-xs font-medium tracking-wide text-[#FFF8F2] transition-colors hover:border-[#FF551A] hover:text-[#FFA03A]"
          >
            <span>{nextLabel}</span>
            <ArrowRight className="h-4 w-4 text-[#FF551A]" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-10 text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
          {studioConfig.brand.wordmark.toUpperCase()} · LEGAL
        </p>
        <h1 className="mt-4 font-editorial text-4xl font-medium text-[#FFF8F2] sm:text-5xl">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h1>
        <p className="mt-4 text-sm text-[#CBB5A8]">Effective Date: January 1, 2026</p>

        <div className="mt-12 space-y-10 border-t border-[#33211C] pt-10 text-sm leading-relaxed text-[#CBB5A8] sm:text-base">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="font-editorial text-2xl font-medium text-[#FFF8F2]">
                  1. Information We Collect
                </h2>
                <p className="mt-3">
                  When you submit a project inquiry on {studioConfig.brand.businessName}, we collect
                  only the details you voluntarily provide, such as your full name, email address,
                  business name, website type, and project description.
                </p>
              </section>

              <section>
                <h2 className="font-editorial text-2xl font-medium text-[#FFF8F2]">
                  2. How We Use Your Information
                </h2>
                <p className="mt-3">
                  Project inquiry information is used solely to review your requirements, prepare
                  project discussions, and respond directly to your request.
                </p>
              </section>

              <section>
                <h2 className="font-editorial text-2xl font-medium text-[#FFF8F2]">
                  3. Data Storage &amp; Protection
                </h2>
                <p className="mt-3">
                  Submitted records are handled securely. When configured by{' '}
                  {studioConfig.brand.businessName}, inquiry notifications may be forwarded through
                  trusted server-side email providers under protected credentials. We never sell or
                  rent your personal information.
                </p>
              </section>

              <section>
                <h2 className="font-editorial text-2xl font-medium text-[#FFF8F2]">
                  4. Your Rights &amp; Contact
                </h2>
                <p className="mt-3">
                  You may request access to, correction of, or deletion of your inquiry data at any
                  time by emailing{' '}
                  <a
                    href={`mailto:${studioConfig.brand.email}`}
                    className="text-[#FFA03A] underline underline-offset-4"
                  >
                    {studioConfig.brand.email}
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="font-editorial text-2xl font-medium text-[#FFF8F2]">
                  1. Studio Services &amp; Project Scope
                </h2>
                <p className="mt-3">
                  {studioConfig.brand.businessName}, founded by {studioConfig.brand.founderName},
                  provides website design, landing page design, portfolio development, and website
                  redesign services. Specific deliverables, timelines, and pricing are agreed upon
                  in writing before work begins.
                </p>
              </section>

              <section>
                <h2 className="font-editorial text-2xl font-medium text-[#FFF8F2]">
                  2. Client Responsibilities
                </h2>
                <p className="mt-3">
                  Clients are responsible for providing accurate business information, timely
                  feedback, and authorized content required to complete agreed deliverables.
                </p>
              </section>

              <section>
                <h2 className="font-editorial text-2xl font-medium text-[#FFF8F2]">
                  3. Revisions &amp; Approval
                </h2>
                <p className="mt-3">
                  Agreed revision rounds are included as specified in the project proposal. Requests
                  outside the confirmed scope or after final launch approval may be quoted
                  separately.
                </p>
              </section>

              <section>
                <h2 className="font-editorial text-2xl font-medium text-[#FFF8F2]">
                  4. Intellectual Property
                </h2>
                <p className="mt-3">
                  Upon final settlement of agreed project fees, rights to the delivered custom
                  website assets created specifically for the client transfer as defined in the
                  project agreement. {studioConfig.brand.businessName} reserves the right to
                  showcase completed public work in its portfolio unless agreed otherwise in
                  writing.
                </p>
              </section>

              <section>
                <h2 className="font-editorial text-2xl font-medium text-[#FFF8F2]">5. Contact</h2>
                <p className="mt-3">
                  Questions regarding these terms may be sent to{' '}
                  <a
                    href={`mailto:${studioConfig.brand.email}`}
                    className="text-[#FFA03A] underline underline-offset-4"
                  >
                    {studioConfig.brand.email}
                  </a>
                  .
                </p>
              </section>
            </>
          )}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#33211C] pt-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#33211C] bg-[#18100E] px-4 py-2 text-xs font-medium tracking-wide text-[#CBB5A8] transition-colors hover:border-[#FF551A] hover:text-[#FFF8F2]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FFA03A]" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(nextPath, nextPath === '/' ? 'contact' : undefined)}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#33211C] bg-[#18100E] px-4 py-2 text-xs font-medium tracking-wide text-[#FFF8F2] transition-colors hover:border-[#FF551A] hover:text-[#FFA03A]"
          >
            <span>{nextLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#FF551A]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
