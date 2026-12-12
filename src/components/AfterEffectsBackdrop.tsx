export function AfterEffectsBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#180C08]"
    >
      {/* Rich Sunset Vermilion to Warm Amber Gradient Field (Inspired by Reference Composition) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(75% 75% at 50% 42%, rgba(255, 92, 28, 0.92) 0%, rgba(224, 128, 42, 0.72) 38%, rgba(74, 24, 12, 0.88) 76%, rgba(16, 8, 6, 0.98) 100%)',
        }}
      />

      {/* Smooth Breathing Sunset Glow Aura (GPU-Composited) */}
      <div
        className="animate-sunset-aura absolute -top-[18%] left-[12%] h-[110%] w-[76%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 160, 58, 0.44) 0%, rgba(255, 85, 26, 0.22) 45%, rgba(255, 85, 26, 0) 75%)',
        }}
      />

      {/* Restrained Flowing Sunset Light Curves */}
      <svg
        viewBox="0 0 1600 720"
        preserveAspectRatio="none"
        className="animate-gold-ribbon absolute -left-[6%] top-[6%] h-[92%] w-[116%] opacity-75"
      >
        <defs>
          <linearGradient id="sunset-silk-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFA03A" stopOpacity="0" />
            <stop offset="35%" stopColor="#FFA03A" stopOpacity="0.34" />
            <stop offset="70%" stopColor="#FFF8F2" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FF551A" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M0 360 C 340 220, 640 480, 980 300 C 1240 165, 1420 350, 1600 245"
          fill="none"
          stroke="url(#sunset-silk-1)"
          strokeWidth="1.6"
        />
        <path
          d="M0 415 C 360 280, 670 520, 1020 355 C 1270 235, 1440 395, 1600 305"
          fill="none"
          stroke="url(#sunset-silk-1)"
          strokeWidth="1"
          opacity="0.55"
        />
      </svg>

      {/* Slow Diagonal Frosted Glass Light Sweep */}
      <div
        className="animate-glass-sweep absolute inset-y-0 left-0 w-1/3"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,248,242,0) 0%, rgba(255,248,242,0.09) 50%, rgba(255,248,242,0) 100%)',
        }}
      />

      {/* Edge Contrast Vignette for Crisp Typography Legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#120806]/65 via-transparent to-[#120806]/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E0908]/95 via-transparent to-[#180B07]/35" />
    </div>
  );
}
