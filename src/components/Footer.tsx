import { ArrowLeft, ArrowUp, ArrowUpRight } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { StudioLogo } from './StudioLogo';

interface FooterProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0E0908] pt-16 pb-20 sm:pb-14">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#33211C] pb-12 md:grid-cols-12">
          {/* Brand Identity with Official Webflown Logo */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <StudioLogo variant="full" size={64} />
              <div>
                <p className="font-sans text-xl font-bold tracking-tight text-[#FFF8F2]">
                  Web<span className="text-[#FF551A]">flown</span>
                </p>
                <p className="mt-1 text-xs text-[#CBB5A8]">
                  Founded by {studioConfig.brand.founderName} ·{' '}
                  {studioConfig.brand.professionalTitle}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBB5A8]">
              {studioConfig.brand.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.18em] text-[#FFA03A]">NAVIGATION</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBB5A8]">
              {studioConfig.footer.links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/', item.href.replace('#', ''));
                    }}
                    className="transition-colors hover:text-[#FFF8F2]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels & Social Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.18em] text-[#FFA03A]">CONNECT</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBB5A8]">
              <li>
                <a
                  href={`mailto:${studioConfig.brand.email}`}
                  className="transition-colors hover:text-[#FFF8F2]"
                >
                  {studioConfig.brand.email}
                </a>
              </li>
              <li>
                <a
                  href={studioConfig.brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-[#FFF8F2]"
                >
                  WhatsApp: {studioConfig.brand.whatsappDisplay}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              {studioConfig.brand.socials.linkedin && (
                <li>
                  <a
                    href={studioConfig.brand.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FFF8F2]"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
              {studioConfig.brand.socials.instagram && (
                <li>
                  <a
                    href={studioConfig.brand.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FFF8F2]"
                  >
                    Instagram
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
              {studioConfig.brand.socials.github && (
                <li>
                  <a
                    href={studioConfig.brand.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FFF8F2]"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal, Back/Top & Copyright */}
        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[#CBB5A8] sm:flex-row sm:items-center">
          <p>
            &copy; {studioConfig.brand.copyrightYear} {studioConfig.brand.businessName}. All rights
            reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy');
              }}
              className="transition-colors hover:text-[#FFF8F2]"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms-of-service');
              }}
              className="transition-colors hover:text-[#FFF8F2]"
            >
              Terms of Service
            </a>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex cursor-pointer items-center gap-1 text-[#CBB5A8] transition-colors hover:text-[#FFA03A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex cursor-pointer items-center gap-1 text-[#FFA03A] transition-colors hover:text-[#FFF8F2]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
