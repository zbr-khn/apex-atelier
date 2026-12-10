export function StudioPhilosophy() {
  return (
    <section
      id="philosophy"
      className="border-t border-white/10 bg-[#101216] py-20 sm:py-28"
    >
      <div className="container-studio grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-5">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#c9a96e] uppercase">
            02 / Studio Philosophy
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[0.95] font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-5xl lg:text-6xl">
            DETAILING IS NOT CLEANING. IT IS PRESERVATION.
          </h2>
          <div className="my-6 h-px w-16 bg-[#c9a96e]/60" />
          <p className="text-base leading-relaxed text-[#92979f]">
            Modern clearcoats measure thinner than a human hair. Aggressive
            rotary polishing and generic wash bays trade short-term shine for
            permanent structural loss.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#92979f]">
            Inside Apex Atelier, every vehicle enters a climate-controlled,
            high-CRI inspection bay. We map panel thickness ultrasonically,
            level defects at the micron scale, and lock in factory character
            with optically clear elastomeric and nano-quartz barriers.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
            <div>
              <dt className="font-mono-tech text-[10px] tracking-[0.16em] text-[#5a5f68] uppercase">
                Lighting Standard
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold text-[#f4f4f2] uppercase">
                95+ CRI Linear
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] tracking-[0.16em] text-[#5a5f68] uppercase">
                Measurement
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold text-[#f4f4f2] uppercase">
                Ultrasonic Micron
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Studio Photography */}
        <div className="lg:col-span-7">
          <div className="group relative overflow-hidden border border-white/12 bg-[#08090B]">
            <img
              src="/images/philosophy-studio.jpg"
              alt="Technician inspecting dark supercar paint under linear overhead studio lighting"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
