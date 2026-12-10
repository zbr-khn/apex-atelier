import { BUSINESS_CONFIG } from '../../config/business';
import { SERVICES } from '../../config/services';
import { VEHICLE_ASSETS } from '../../config/vehicleAssets';

export function Footer() {
  const mainServices = SERVICES.slice(0, 8);

  return (
    <footer
      id="contact"
      className="border-t border-white/12 bg-[#08090B] pt-16 pb-12"
    >
      <div className="container-studio">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Studio Branding */}
          <div>
            <span className="font-display text-xl font-bold tracking-[0.24em] text-[#f4f4f2] uppercase">
              {BUSINESS_CONFIG.wordmark}
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#92979f]">
              {BUSINESS_CONFIG.description}
            </p>
            <p className="mt-4 font-mono-tech text-[10px] tracking-[0.14em] text-[#5a5f68] uppercase">
              {BUSINESS_CONFIG.location.note}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-mono-tech text-[11px] tracking-[0.18em] text-[#c9a96e] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#92979f]">
              {[
                { label: '3D Studio Experience', href: '#experience' },
                { label: 'Service Architecture', href: '#services' },
                { label: 'Studio Philosophy', href: '#philosophy' },
                { label: 'Four-Stage Process', href: '#process' },
                { label: 'Editorial Gallery', href: '#gallery' },
                { label: 'Book a Session', href: '#booking' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#f4f4f2]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div>
            <h3 className="font-mono-tech text-[11px] tracking-[0.18em] text-[#c9a96e] uppercase">
              Treatments
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#92979f]">
              {mainServices.map((s) => (
                <li key={s.id}>
                  <a
                    href="#booking"
                    className="transition-colors hover:text-[#f4f4f2]"
                  >
                    {s.index} · {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact, Location & Hours */}
          <div className="space-y-5">
            <div>
              <h3 className="font-mono-tech text-[11px] tracking-[0.18em] text-[#c9a96e] uppercase">
                Studio &amp; Hours
              </h3>
              <p className="mt-3 text-sm text-[#f4f4f2]">
                {BUSINESS_CONFIG.location.street}
              </p>
              <p className="text-sm text-[#92979f]">
                {BUSINESS_CONFIG.location.district} · {BUSINESS_CONFIG.location.city}
              </p>
            </div>

            <div className="space-y-1.5 font-mono-tech text-[11px] text-[#92979f]">
              {BUSINESS_CONFIG.hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-4">
                  <span className="text-[#5a5f68]">{h.label}</span>
                  <span>{h.value}</span>
                </div>
              ))}
            </div>

            <div className="space-y-1 text-sm">
              <a
                href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                className="block text-[#f4f4f2] hover:text-[#c9a96e]"
              >
                {BUSINESS_CONFIG.contact.email}
              </a>
              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="block font-mono-tech text-xs text-[#92979f] hover:text-[#f4f4f2]"
              >
                {BUSINESS_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Asset Attribution */}
        <div className="mt-8 flex flex-col gap-3 text-xs text-[#5a5f68] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>
              © {new Date().getFullYear()} {BUSINESS_CONFIG.name}. All rights reserved.
            </p>
            <a
              href="#privacy"
              className="text-[#92979f] underline-offset-4 hover:text-[#f4f4f2] hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="text-[#92979f] underline-offset-4 hover:text-[#f4f4f2] hover:underline"
            >
              Terms &amp; Conditions
            </a>
          </div>
          <p className="font-mono-tech text-[10px]">
            3D Asset Credit: {VEHICLE_ASSETS.automotive.attribution}
          </p>
        </div>
      </div>
    </footer>
  );
}
