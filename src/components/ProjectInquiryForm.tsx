import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Linkedin,
  Loader2,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { studioConfig } from '../config/studioConfig';
import { ScrollReveal } from './ScrollReveal';
import { SectionStepControls } from './SectionNavButtons';

interface ProjectInquiryFormProps {
  presetWebsiteType: string | null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ProjectInquiryForm({ presetWebsiteType }: ProjectInquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [country, setCountry] = useState<string>(studioConfig.contact.countries[0]);
  const [websiteType, setWebsiteType] = useState<string>(
    presetWebsiteType || studioConfig.contact.websiteTypes[0],
  );
  const [currency, setCurrency] = useState<'PKR' | 'USD'>('USD');
  const [estimatedBudget, setEstimatedBudget] = useState<string>(
    studioConfig.contact.budgetPresets.USD[0],
  );
  const [projectDescription, setProjectDescription] = useState('');
  const [consentRequired, setConsentRequired] = useState(false);
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    inquiryId: string;
    submittedAt: string;
  } | null>(null);

  const formStartedAtRef = useRef<number>(Date.now());
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (presetWebsiteType) {
      setWebsiteType(presetWebsiteType);
      setSubmittedRecord(null);
    }
  }, [presetWebsiteType]);

  const handleCountryChange = (nextCountry: string) => {
    setErrorMessage(null);
    setCountry(nextCountry);
    const nextCurrency: 'PKR' | 'USD' = nextCountry === 'Pakistan' ? 'PKR' : 'USD';
    setCurrency(nextCurrency);
    setEstimatedBudget(studioConfig.contact.budgetPresets[nextCurrency][0]);
  };

  const handleCurrencyChange = (nextCurrency: 'PKR' | 'USD') => {
    setErrorMessage(null);
    setCurrency(nextCurrency);
    setEstimatedBudget(studioConfig.contact.budgetPresets[nextCurrency][0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (fullName.trim().length < 2) {
      setErrorMessage('Please enter your full name so Maira knows who is reaching out.');
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!projectDescription.trim() || projectDescription.trim().length < 8) {
      setErrorMessage('Please share a brief overview of your project details.');
      return;
    }
    if (!consentRequired) {
      setErrorMessage('Please confirm consent so Webflown may respond to your inquiry.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          businessName: businessName.trim(),
          country,
          websiteType,
          currency,
          estimatedBudget,
          projectDescription: projectDescription.trim(),
          consentRequired,
          website_trap: websiteTrap,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
        inquiryId?: string;
        submittedAt?: string;
      };

      if (!response.ok || !data.success) {
        setErrorMessage(
          data.error ||
            'Unable to submit your inquiry right now. Please email or message on WhatsApp directly.',
        );
        return;
      }

      setSubmittedRecord({
        inquiryId: data.inquiryId || 'Received',
        submittedAt: data.submittedAt || new Date().toISOString(),
      });
    } catch {
      setErrorMessage(
        'Network error while sending your message. Please reach out directly via email or WhatsApp.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRecord(null);
    setFullName('');
    setEmail('');
    setBusinessName('');
    setProjectDescription('');
    setConsentRequired(false);
    setErrorMessage(null);
    formStartedAtRef.current = Date.now();
  };

  const inputClass =
    'mt-2 w-full rounded-lg border border-[#35231D] bg-[#160D0A] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#D7AD83]/45 transition-colors focus:border-[#F15A24] focus:outline-none';
  const labelClass = 'block font-mono text-[11px] font-medium tracking-[0.14em] text-[#D7AD83] uppercase';

  return (
    <section
      id="contact"
      className="border-b border-[#35231D] bg-[#160D0A] py-20 text-[#F5EFE7] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <ScrollReveal direction="left" className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
                {studioConfig.contact.sectionLabel}
              </p>

              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#FFFFFF] sm:text-4xl lg:text-[2.85rem]">
                {studioConfig.contact.heading}
              </h2>

              <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-[#D7AD83]">
                {studioConfig.contact.text}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => nameInputRef.current?.focus()}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-[#F15A24] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#d84c1a]"
                >
                  <span>{studioConfig.contact.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={studioConfig.brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#35231D] bg-[#24130F] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F5EFE7] transition-colors hover:border-[#F15A24]"
                >
                  <span>{studioConfig.contact.whatsappCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-10 space-y-3 border-t border-[#35231D] pt-8">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#F15A24] uppercase">
                Direct Contact
              </p>

              <a
                href={`mailto:${studioConfig.brand.email}`}
                className="flex items-center gap-3.5 rounded-xl border border-[#35231D] bg-[#24130F] p-4 transition-colors hover:border-[#F15A24]/70"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#F15A24]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-[0.12em] text-[#D7AD83] uppercase">
                    Email
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-[#FFFFFF]">
                    {studioConfig.brand.email}
                  </p>
                </div>
              </a>

              <a
                href={studioConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-[#35231D] bg-[#24130F] p-4 transition-colors hover:border-[#F15A24]/70"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-[#F15A24]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-[#D7AD83] uppercase">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-[#FFFFFF]">
                    {studioConfig.brand.whatsappDisplay}
                  </p>
                </div>
              </a>

              {studioConfig.brand.socials.linkedin && (
                <a
                  href={studioConfig.brand.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-[#35231D] bg-[#24130F] p-4 transition-colors hover:border-[#F15A24]/70"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-[#F15A24]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.12em] text-[#D7AD83] uppercase">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#FFFFFF]">
                      Maira Jabeen · Webflown
                    </p>
                  </div>
                </a>
              )}
            </div>
          </ScrollReveal>

          {/* Right Column: Validated Inquiry Form */}
          <ScrollReveal direction="right" delay={75} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#35231D] bg-[#24130F] p-6 sm:p-8 lg:p-10">
              {submittedRecord ? (
                <div role="status" aria-live="polite" className="py-8">
                  <CheckCircle2 className="h-10 w-10 text-[#F15A24]" aria-hidden="true" />
                  <h3 className="mt-6 font-display text-3xl font-bold text-[#FFFFFF]">
                    Inquiry received.
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D7AD83]">
                    Thank you for reaching out to {studioConfig.brand.businessName}.{' '}
                    {studioConfig.brand.founderName} will review your project brief and reply
                    directly via email or WhatsApp.
                  </p>

                  <div className="mt-8 rounded-xl border border-[#35231D] bg-[#160D0A] p-5 text-xs text-[#D7AD83]">
                    <p>
                      Reference ID:{' '}
                      <span className="font-mono text-[#FFFFFF]">{submittedRecord.inquiryId}</span>
                    </p>
                    <p className="mt-1">
                      Website Type: <span className="text-[#FFFFFF]">{websiteType}</span>
                    </p>
                    <p className="mt-1">
                      Country &amp; Budget:{' '}
                      <span className="text-[#FFFFFF]">
                        {country} · {estimatedBudget}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-[#35231D] bg-[#160D0A] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:border-[#F15A24]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website_trap">Leave this field empty</label>
                    <input
                      id="website_trap"
                      name="website_trap"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteTrap}
                      onChange={(e) => setWebsiteTrap(e.target.value)}
                    />
                  </div>

                  <div className="border-b border-[#35231D] pb-4">
                    <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#F15A24] uppercase">
                      Project Brief
                    </p>
                    <p className="mt-1 text-sm text-[#D7AD83]">
                      Share key details for a custom scope recommendation.
                    </p>
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-lg border border-red-400/40 bg-red-950/35 p-4 text-sm text-red-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className={labelClass}>
                        Full Name <span className="text-[#F15A24]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="fullName"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => {
                          setErrorMessage(null);
                          setFullName(e.target.value);
                        }}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email Address <span className="text-[#F15A24]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => {
                          setErrorMessage(null);
                          setEmail(e.target.value);
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="businessName" className={labelClass}>
                        Business Name (Optional)
                      </label>
                      <input
                        id="businessName"
                        type="text"
                        placeholder="Your company or brand"
                        value={businessName}
                        onChange={(e) => {
                          setErrorMessage(null);
                          setBusinessName(e.target.value);
                        }}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="country" className={labelClass}>
                        Country
                      </label>
                      <select
                        id="country"
                        value={country}
                        onChange={(e) => handleCountryChange(e.target.value)}
                        className={inputClass}
                      >
                        {studioConfig.contact.countries.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="websiteType" className={labelClass}>
                        Type of Website
                      </label>
                      <select
                        id="websiteType"
                        value={websiteType}
                        onChange={(e) => {
                          setErrorMessage(null);
                          setWebsiteType(e.target.value);
                        }}
                        className={inputClass}
                      >
                        {studioConfig.contact.websiteTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <label htmlFor="estimatedBudget" className={labelClass}>
                          Estimated Budget
                        </label>
                        <div className="inline-flex rounded border border-[#35231D] bg-[#160D0A] p-0.5 text-[10px] font-mono">
                          {(['PKR', 'USD'] as const).map((curr) => (
                            <button
                              key={curr}
                              type="button"
                              onClick={() => handleCurrencyChange(curr)}
                              className={`cursor-pointer rounded px-2 py-0.5 font-semibold transition-colors ${
                                currency === curr
                                  ? 'bg-[#F15A24] text-[#FFFFFF]'
                                  : 'text-[#D7AD83] hover:text-[#FFFFFF]'
                              }`}
                            >
                              {curr}
                            </button>
                          ))}
                        </div>
                      </div>
                      <select
                        id="estimatedBudget"
                        value={estimatedBudget}
                        onChange={(e) => {
                          setErrorMessage(null);
                          setEstimatedBudget(e.target.value);
                        }}
                        className={inputClass}
                      >
                        {studioConfig.contact.budgetPresets[currency].map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="projectDescription" className={labelClass}>
                      Project Details <span className="text-[#F15A24]">*</span>
                    </label>
                    <textarea
                      id="projectDescription"
                      rows={4}
                      required
                      placeholder="Tell me about your business, key pages or goals, and any timeline expectations..."
                      value={projectDescription}
                      onChange={(e) => {
                        setErrorMessage(null);
                        setProjectDescription(e.target.value);
                      }}
                      className={inputClass}
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#35231D] bg-[#160D0A]/75 p-4 text-sm text-[#D7AD83]">
                    <input
                      type="checkbox"
                      checked={consentRequired}
                      onChange={(e) => {
                        setErrorMessage(null);
                        setConsentRequired(e.target.checked);
                      }}
                      className="mt-1 h-4 w-4 accent-[#F15A24]"
                      required
                    />
                    <span>
                      {studioConfig.contact.consentText}{' '}
                      <span className="text-[#F15A24]">*</span>
                    </span>
                  </label>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#F15A24] px-6 py-3 text-sm font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#d84c1a] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Project Inquiry'}</span>
                      {isSubmitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>

        <SectionStepControls
          prevId="faqs"
          prevLabel="FAQs"
          nextId="home"
          nextLabel="Home"
          isReturnTop
        />
      </div>
    </section>
  );
}
