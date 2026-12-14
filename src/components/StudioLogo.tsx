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
 * Renders the Webflown ribbon mark cleanly in compact navbar/footer lockups
 * or full square studio emblem mode.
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
        className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#35231D] bg-[#160D0A]"
        style={{ width: size, height: size }}
      >
        {!imgFailed ? (
          <picture className="h-full w-full">
            <source srcSet={studioConfig.brand.logoWebp} type="image/webp" />
            <img
              src={studioConfig.brand.logoImage}
              alt="Webflown studio mark"
              width={size}
              height={size}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          </picture>
        ) : (
          <span className="font-display text-sm font-bold tracking-tight text-[#FFFFFF]">
            Web<span className="text-[#F15A24]">flown</span>
          </span>
        )}
      </div>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap">
      <span
        className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#35231D] bg-[#160D0A]"
        style={{ width: size, height: size }}
      >
        {!imgFailed ? (
          <picture className="h-full w-full">
            <source srcSet={studioConfig.brand.logoSmallWebp} type="image/webp" />
            <img
              src={studioConfig.brand.logoImage}
              alt={showWordmark ? '' : 'Webflown studio mark'}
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
          <span className="font-display text-base font-bold text-[#F15A24]">W</span>
        )}
      </span>

      {showWordmark && (
        <span
          className={
            wordmarkClassName ||
            `font-display text-lg font-bold tracking-tight sm:text-xl ${
              isLight ? 'text-[#160D0A]' : 'text-[#FFFFFF]'
            }`
          }
        >
          Web<span className="text-[#F15A24]">flown</span>
        </span>
      )}
    </span>
  );
}
