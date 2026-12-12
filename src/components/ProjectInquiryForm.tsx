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
import { SectionStepControls } from './SectionNavButtons';

interface ProjectInquiryFormProps {
  presetWebsiteType: string | null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ProjectInquiryForm({ presetWebsiteType }: ProjectInquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [websiteType, setWebsiteType] = useState<string>(
    presetWebsiteType || studioConfig.contact.websiteTypes[0],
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
          whatsapp: whatsapp.trim(),
          websiteType,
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
            'Unable to submit your inquiry right now. Please try emailing or messaging on WhatsApp directly.',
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
    setWhatsapp('');
    setProjectDescription('');
    setConsentRequired(false);
    setErrorMessage(null);
    formStartedAtRef.current = Date.now();
  };

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#33211C] bg-[#0E0908] px-4 py-3 text-sm text-[#FFF8F2] placeholder:text-[#CBB5A8]/55 transition-colors focus:border-[#FF551A] focus:outline-none';
  const labelClass = 'block text-xs font-medium tracking-[0.12em] text-[#CBB5A8] uppercase';

  return (
    <section id="contact" className="border-b border-[#33211C] bg-[#18100E] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
                {studioConfig.contact.sectionLabel}
              </p>

              <h2 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] text-[#FFF8F2] sm:text-4xl lg:text-[3rem]">
                {studioConfig.contact.heading}
              </h2>

              <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-[#CBB5A8]">
                {studioConfig.contact.text}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => nameInputRef.current?.focus()}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full bg-[#FFF8F2] py-2 pr-2 pl-5 text-xs font-semibold tracking-wide text-[#0E0908] transition-transform duration-200 hover:scale-[1.02]"
                >
                  <span>{studioConfig.contact.primaryCta}</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF551A] text-[#FFF8F2]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <a
                  href={studioConfig.brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#33211C] bg-[#0E0908] px-5 py-3 text-xs font-semibold tracking-wide text-[#FFF8F2] transition-colors hover:border-[#FF551A] hover:text-[#FFA03A]"
                >
                  WhatsApp Direct
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-10 space-y-3.5 border-t border-[#33211C] pt-8">
              <p className="text-xs font-medium tracking-[0.16em] text-[#FFA03A]">
                DIRECT CHANNELS
              </p>

              <a
                href={`mailto:${studioConfig.brand.email}`}
                className="flex items-center gap-3.5 rounded-2xl border border-[#33211C] bg-[#0E0908] p-4 transition-colors hover:border-[#FF551A]/65"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#FFA03A]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] tracking-[0.12em] text-[#CBB5A8] uppercase">Email</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-[#FFF8F2]">
                    {studioConfig.brand.email}
                  </p>
                </div>
              </a>

              <a
                href={studioConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-[#33211C] bg-[#0E0908] p-4 transition-colors hover:border-[#FF551A]/65"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-[#FFA03A]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] tracking-[0.12em] text-[#CBB5A8] uppercase">WhatsApp</p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-[#FFF8F2]">
                    {studioConfig.brand.whatsappDisplay}
                  </p>
                </div>
              </a>

              {studioConfig.brand.socials.linkedin && (
                <a
                  href={studioConfig.brand.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-[#33211C] bg-[#0E0908] p-4 transition-colors hover:border-[#FF551A]/65"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-[#FFA03A]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] tracking-[0.12em] text-[#CBB5A8] uppercase">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#FFF8F2]">
                      Connect with Maira Jabeen
                    </p>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#33211C] bg-[#0E0908] p-6 sm:p-8 lg:p-10">
              {submittedRecord ? (
                <div role="status" aria-live="polite" className="py-8">
                  <CheckCircle2 className="h-10 w-10 text-[#FFA03A]" aria-hidden="true" />
                  <h3 className="mt-6 font-editorial text-3xl font-medium text-[#FFF8F2]">
                    Thank you for reaching out.
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBB5A8]">
                    Your project details have been received by {studioConfig.brand.businessName}.{' '}
                    {studioConfig.brand.founderName} will review your inquiry and respond personally
                    via email or WhatsApp.
                  </p>

                  <div className="mt-8 rounded-xl border border-[#33211C] bg-[#18100E] p-5 text-xs text-[#CBB5A8]">
                    <p>
                      Reference ID:{' '}
                      <span className="font-mono text-[#FFF8F2]">{submittedRecord.inquiryId}</span>
                    </p>
                    <p className="mt-1">
                      Website Type: <span className="text-[#FFF8F2]">{websiteType}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-[#33211C] bg-[#18100E] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#FFF8F2] transition-colors hover:border-[#FF551A]"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot field for spam bots */}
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

                  <div className="border-b border-[#33211C] pb-5">
                    <p className="text-xs font-medium tracking-[0.18em] text-[#FFA03A]">
                      PROJECT INQUIRY
                    </p>
                    <p className="mt-1.5 text-sm text-[#CBB5A8]">
                      Share a few details about what you&apos;d like to build.
                    </p>
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-red-400/40 bg-red-950/30 p-4 text-sm text-red-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className={labelClass}>
                        Full Name <span className="text-[#FF551A]">*</span>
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
                        Email Address <span className="text-[#FF551A]">*</span>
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

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="businessName" className={labelClass}>
                        Business Name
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
                      <label htmlFor="whatsapp" className={labelClass}>
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="whatsapp"
                        type="tel"
                        placeholder="+92 3XX XXXXXXX"
                        value={whatsapp}
                        onChange={(e) => {
                          setErrorMessage(null);
                          setWhatsapp(e.target.value);
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>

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
                    <label htmlFor="projectDescription" className={labelClass}>
                      Project Details <span className="text-[#FF551A]">*</span>
                    </label>
                    <textarea
                      id="projectDescription"
                      rows={5}
                      required
                      placeholder="Tell me about your business, goals, and what you need for your website..."
                      value={projectDescription}
                      onChange={(e) => {
                        setErrorMessage(null);
                        setProjectDescription(e.target.value);
                      }}
                      className={inputClass}
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#33211C] bg-[#18100E]/75 p-4 text-sm text-[#CBB5A8]">
                    <input
                      type="checkbox"
                      checked={consentRequired}
                      onChange={(e) => {
                        setErrorMessage(null);
                        setConsentRequired(e.target.checked);
                      }}
                      className="mt-1 h-4 w-4 accent-[#FF551A]"
                      required
                    />
                    <span>
                      {studioConfig.contact.consentText}{' '}
                      <span className="text-[#FF551A]">*</span>
                    </span>
                  </label>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#FFF8F2] py-2 pr-2.5 pl-6 text-xs font-semibold tracking-wide text-[#0E0908] transition-transform duration-200 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      <span>{isSubmitting ? 'SENDING INQUIRY...' : 'SEND PROJECT INQUIRY'}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF551A] text-[#FFF8F2]">
                        {isSubmitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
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
