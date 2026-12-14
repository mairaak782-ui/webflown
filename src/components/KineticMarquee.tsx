const MARQUEE_ITEMS = [
  'BUSINESS WEBSITE DEVELOPMENT',
  'LANDING PAGE DESIGN',
  'WEBSITE REDESIGN',
  'E-COMMERCE DESIGN',
  'SEO-FRIENDLY ARCHITECTURE',
  'RESPONSIVE EXPERIENCES',
  'PAKISTANI & INTERNATIONAL CLIENTS',
];

export function KineticMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-b border-[#35231D] bg-[#24130F] py-3 select-none"
    >
      <div className="animate-kinetic-marquee flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex shrink-0 items-center whitespace-nowrap px-6 font-mono text-[11px] font-medium tracking-[0.2em] text-[#D7AD83]"
              >
                <span className="mr-6 h-1 w-1 rounded-full bg-[#F15A24]" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
