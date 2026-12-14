import { ArrowLeft, ArrowUp, ArrowUpRight } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { StudioLogo } from './StudioLogo';

interface FooterProps {
  onNavigate: (path: string, sectionId?: string) => void;
  onSelectService?: (websiteType: string) => void;
}

export function Footer({ onNavigate, onSelectService }: FooterProps) {
  return (
    <footer className="bg-[#160D0A] pt-16 pb-20 text-[#F5EFE7] sm:pb-14">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#35231D] pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3.5">
              <StudioLogo variant="full" size={56} />
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-[#FFFFFF]">
                  Web<span className="text-[#F15A24]">flown</span>
                </p>
                <p className="mt-0.5 text-xs text-[#D7AD83]">
                  {studioConfig.brand.founderName} · {studioConfig.brand.professionalTitle}
                </p>
              </div>
            </div>
            <p className="mt-5 font-editorial text-xl italic text-[#F5EFE7]">
              {studioConfig.brand.footerTagline}
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#D7AD83]/85">
              {studioConfig.brand.location}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#F15A24] uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D7AD83]">
              {studioConfig.footer.navigationLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/', item.href.replace('#', ''));
                    }}
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#F15A24] uppercase">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D7AD83]">
              {studioConfig.footer.serviceLinks.map((item) => (
                <li key={item.preset}>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onSelectService) {
                        onSelectService(item.preset);
                      } else {
                        onNavigate('/', 'contact');
                      }
                    }}
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Links */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#F15A24] uppercase">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D7AD83]">
              <li>
                <a
                  href={`mailto:${studioConfig.brand.email}`}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {studioConfig.brand.email}
                </a>
              </li>
              <li>
                <a
                  href={studioConfig.brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-[#FFFFFF]"
                >
                  <span>WhatsApp: {studioConfig.brand.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
                </a>
              </li>
              {studioConfig.brand.socials.linkedin && (
                <li>
                  <a
                    href={studioConfig.brand.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
                  </a>
                </li>
              )}
              {studioConfig.brand.socials.instagram && (
                <li>
                  <a
                    href={studioConfig.brand.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
                  </a>
                </li>
              )}
              {studioConfig.brand.socials.github && (
                <li>
                  <a
                    href={studioConfig.brand.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back / Top */}
        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[#D7AD83]/85 sm:flex-row sm:items-center">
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
              className="transition-colors hover:text-[#FFFFFF]"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms-of-service');
              }}
              className="transition-colors hover:text-[#FFFFFF]"
            >
              Terms of Service
            </a>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex cursor-pointer items-center gap-1 text-[#D7AD83] transition-colors hover:text-[#FFFFFF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex cursor-pointer items-center gap-1 text-[#F15A24] transition-colors hover:text-[#FFFFFF]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
