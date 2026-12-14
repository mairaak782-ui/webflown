import { useState } from 'react';
import { studioConfig } from '../config/studioConfig';

interface StudioLogoProps {
  size?: number;
  variant?: 'dark' | 'light' | 'full';
  showWordmark?: boolean;
  wordmarkClassName?: string;
}

/**
 * Webflown Brand Logo
 * Displays the official Webflown ribbon mark (/assets/aistudio/image_bf74ee9b.png)
 * cleanly in compact navbar lockups (icon + crisp two-tone Webflown wordmark)
 * or full square emblem showcase mode.
 */
export function StudioLogo({
  size = 38,
  variant = 'dark',
  showWordmark = true,
  wordmarkClassName,
}: StudioLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isLight = variant === 'light';

  if (variant === 'full') {
    return (
      <div
        className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#33211C] bg-[#111111]"
        style={{ width: size, height: size }}
      >
        {!imgFailed ? (
          <picture className="h-full w-full">
            <source srcSet={studioConfig.brand.logoWebp} type="image/webp" />
            <img
              src={studioConfig.brand.logoImage}
              alt="Webflown logo"
              width={size}
              height={size}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          </picture>
        ) : (
          <span className="font-sans text-sm font-bold tracking-tight text-[#FFF8F2]">
            Web<span className="text-[#FF551A]">flown</span>
          </span>
        )}
      </div>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap">
      {/* Compact Ribbon Emblem Cropped Cleanly from Official Logo */}
      <span
        className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#FFF8F2]/15 bg-[#121212]"
        style={{ width: size, height: size }}
      >
        {!imgFailed ? (
          <picture className="h-full w-full">
            <source srcSet={studioConfig.brand.logoSmallWebp} type="image/webp" />
            <img
              src={studioConfig.brand.logoImage}
              alt={showWordmark ? '' : 'Webflown logo'}
              aria-hidden={showWordmark ? true : undefined}
              width={size}
              height={size}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full scale-[1.52] translate-y-[14%] object-cover"
            />
          </picture>
        ) : (
          <span className="font-sans text-base font-extrabold text-[#FF551A]">W</span>
        )}
      </span>

      {showWordmark && (
        <span
          className={
            wordmarkClassName ||
            `font-sans text-lg font-bold tracking-tight sm:text-xl ${
              isLight ? 'text-[#0E0908]' : 'text-[#FFF8F2]'
            }`
          }
        >
          Web<span className="text-[#FF551A]">flown</span>
        </span>
      )}
    </span>
  );
}
