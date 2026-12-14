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
    <main className="min-h-[80vh] border-b border-[#35231D] bg-[#160D0A] pt-32 pb-24 text-[#F5EFE7]">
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
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#35231D] bg-[#24130F] px-4 py-2 text-xs font-medium tracking-wide text-[#D7AD83] transition-colors hover:border-[#F15A24] hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(nextPath, nextPath === '/' ? 'contact' : undefined)}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#35231D] bg-[#24130F] px-4 py-2 text-xs font-medium tracking-wide text-[#FFFFFF] transition-colors hover:border-[#F15A24]"
          >
            <span>{nextLabel}</span>
            <ArrowRight className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-10 font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
          {studioConfig.brand.wordmark} · Legal
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-[#FFFFFF] sm:text-5xl">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h1>
        <p className="mt-4 text-sm text-[#D7AD83]">Effective Date: January 1, 2026</p>

        <div className="mt-12 space-y-10 border-t border-[#35231D] pt-10 text-sm leading-relaxed text-[#D7AD83] sm:text-base">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  1. Information Collected
                </h2>
                <p className="mt-3">
                  When you submit a project inquiry on {studioConfig.brand.businessName}, only the
                  details you voluntarily enter—such as your full name, email address, business
                  name, country, website type, estimated budget range, and project notes—are
                  collected.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  2. How Information Is Used
                </h2>
                <p className="mt-3">
                  Submitted details are used solely to review your scope requirements, prepare
                  project proposals, and respond directly to your inquiry.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  3. Data Handling &amp; Confidentiality
                </h2>
                <p className="mt-3">
                  Inquiry records are handled securely. When configured by{' '}
                  {studioConfig.brand.businessName}, notifications may be forwarded through trusted
                  server-side email providers. Personal information is never sold or rented.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  4. Requests &amp; Contact
                </h2>
                <p className="mt-3">
                  You may request access to, correction of, or deletion of your submitted inquiry data
                  at any time by writing to{' '}
                  <a
                    href={`mailto:${studioConfig.brand.email}`}
                    className="text-[#F15A24] underline underline-offset-4"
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
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  1. Studio Services &amp; Scope
                </h2>
                <p className="mt-3">
                  {studioConfig.brand.businessName}, founded by {studioConfig.brand.founderName},
                  provides web design, landing page design, website redesign, e-commerce design,
                  maintenance, and SEO-friendly structure services. Deliverables, milestones, and
                  pricing are confirmed in writing before work starts.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  2. Client Responsibilities
                </h2>
                <p className="mt-3">
                  Clients are responsible for sharing accurate business information, authorized
                  brand materials, and timely review feedback needed to complete agreed milestones.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  3. Revisions &amp; Approval
                </h2>
                <p className="mt-3">
                  Agreed revision rounds are included as outlined in each written project proposal.
                  Requests outside confirmed scope or following launch approval may be quoted
                  separately.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  4. Intellectual Property
                </h2>
                <p className="mt-3">
                  Upon final settlement of agreed fees, rights to custom deliverables created
                  specifically for the client transfer according to the written project agreement.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">5. Contact</h2>
                <p className="mt-3">
                  Questions regarding these terms may be directed to{' '}
                  <a
                    href={`mailto:${studioConfig.brand.email}`}
                    className="text-[#F15A24] underline underline-offset-4"
                  >
                    {studioConfig.brand.email}
                  </a>
                  .
                </p>
              </section>
            </>
          )}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#35231D] pt-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#35231D] bg-[#24130F] px-4 py-2 text-xs font-medium tracking-wide text-[#D7AD83] transition-colors hover:border-[#F15A24] hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(nextPath, nextPath === '/' ? 'contact' : undefined)}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#35231D] bg-[#24130F] px-4 py-2 text-xs font-medium tracking-wide text-[#FFFFFF] transition-colors hover:border-[#F15A24]"
          >
            <span>{nextLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
