const STANDARDS = [
  {
    code: 'STD - 01',
    title: 'Multi-Spectrum CRI Lighting',
    detail:
      'Calibrated 2700K to 6500K overhead linear arrays reveal micro-marring, sanding marks, and holograms invisible under ambient daylight.',
  },
  {
    code: 'STD - 02',
    title: 'Deionized Zero-TDS Water',
    detail:
      'Multi-stage reverse osmosis and resin deionization eliminate mineral spotting during decontamination and rinse cycles.',
  },
  {
    code: 'STD - 03',
    title: 'Climate & Dust Mitigation',
    detail:
      'Positive-pressure sealed coating and PPF bays regulate humidity and particulate count during curing and film installation.',
  },
  {
    code: 'STD - 04',
    title: 'Non-Silicone Chemistry',
    detail:
      'Every compound, polish, and interior conditioner is body-shop safe and free of temporary fillers that wash away after delivery.',
  },
];

export function StudioStandards() {
  return (
    <section className="border-t border-white/10 bg-[#101216] py-20 sm:py-24">
      <div className="container-studio">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#c9a96e] uppercase">
            06 / Studio Standards
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-5xl">
            BUILT FOR CONSISTENCY
          </h2>
        </div>

        <div className="mt-12 grid gap-px border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {STANDARDS.map((item) => (
            <div
              key={item.code}
              className="flex flex-col justify-between bg-[#101216] p-7"
            >
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#c9a96e] uppercase">
                  {item.code}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#92979f]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
