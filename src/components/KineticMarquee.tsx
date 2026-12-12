const MARQUEE_ITEMS = [
  'THOUGHTFUL WEBSITES',
  'STRONGER DIGITAL PRESENCE',
  'BUSINESS WEBSITE DEVELOPMENT',
  'LANDING PAGE DESIGN',
  'PORTFOLIO WEBSITES',
  'WEBSITE REDESIGN',
  'SEARCH ENGINE OPTIMIZATION',
  'RESPONSIVE ARCHITECTURE',
];

export function KineticMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-b border-[#33211C] bg-[#18100E] py-3.5 select-none"
    >
      <div className="animate-kinetic-marquee flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex shrink-0 items-center whitespace-nowrap px-6 text-xs font-medium tracking-[0.22em] text-[#CBB5A8]"
              >
                <span className="mr-6 h-1.5 w-1.5 rotate-45 bg-[#FF551A]" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
