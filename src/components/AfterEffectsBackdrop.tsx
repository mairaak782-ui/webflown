export function AfterEffectsBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#160D0A]"
    >
      {/* Restrained Dark Espresso Base with Gentle Breathing Burnt-Orange Ambient Light */}
      <div
        className="animate-ambient-breathe absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 68% at 54% 44%, rgba(241, 90, 36, 0.36) 0%, rgba(120, 42, 18, 0.44) 38%, rgba(36, 19, 15, 0.94) 76%, #160D0A 100%)',
        }}
      />

      {/* Soft Champagne Rim Glow Centered Behind Portrait */}
      <div
        className="animate-ambient-breathe absolute -top-[10%] left-[22%] h-[95%] w-[56%] rounded-full"
        style={{
          animationDelay: '1.5s',
          background:
            'radial-gradient(circle, rgba(215, 173, 131, 0.18) 0%, rgba(241, 90, 36, 0.12) 44%, rgba(22, 13, 10, 0) 74%)',
        }}
      />

      {/* Subtle Diagonal Studio Light Sweep (Transform-Only) */}
      <div
        className="animate-ambient-sweep absolute inset-y-0 left-0 w-1/3"
        style={{
          background:
            'linear-gradient(90deg, rgba(245,239,231,0) 0%, rgba(245,239,231,0.05) 50%, rgba(245,239,231,0) 100%)',
        }}
      />

      {/* Contrast Scrims Ensuring Crisp Headline & Card Legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#160D0A]/88 via-[#160D0A]/35 to-[#160D0A]/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#160D0A] via-transparent to-[#160D0A]/45" />
    </div>
  );
}
