import { ArrowLeft } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { StudioButton } from '../ui/StudioButton';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onBack: () => void;
}

export function LegalPage({ type, onBack }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <main className="min-h-screen bg-[#08090B] pt-28 pb-24">
      <div className="container-studio max-w-3xl">
        <StudioButton
          onClick={onBack}
          className="min-h-[42px] gap-2 px-4 font-mono-tech text-[11px] tracking-[0.14em] text-[#f4f4f2] uppercase"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#c9a96e]" />
          Return to Studio
        </StudioButton>

        <p className="mt-10 font-mono-tech text-[11px] tracking-[0.2em] text-[#c9a96e] uppercase">
          {isPrivacy ? 'Legal / Privacy Policy' : 'Legal / Terms & Conditions'}
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-5xl">
          {isPrivacy ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'}
        </h1>
        <p className="mt-3 font-mono-tech text-[11px] tracking-[0.12em] text-[#5a5f68] uppercase">
          Effective Date: December 2026 · {BUSINESS_CONFIG.name}
        </p>

        <div className="my-8 h-px w-full bg-white/12" />

        {isPrivacy ? (
          <div className="space-y-6 text-sm leading-relaxed text-[#92979f]">
            <section>
              <h2 className="font-display text-xl font-bold text-[#f4f4f2] uppercase">
                1. Information You Provide
              </h2>
              <p className="mt-2">
                When you prepare a booking inquiry through {BUSINESS_CONFIG.name},
                you may enter your name, phone number, email address, vehicle
                model, preferred service, appointment date, and treatment notes.
                This website operates as a static client-side experience and does
                not store form submissions in a remote database.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#f4f4f2] uppercase">
                2. How Inquiry Data Is Dispatched
              </h2>
              <p className="mt-2">
                Your validated inquiry details are formatted locally in your
                browser so you can choose to send them directly to our studio
                via your own email client or WhatsApp. We do not sell, rent, or
                share personal contact information with third-party data brokers.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#f4f4f2] uppercase">
                3. Cookies &amp; Local Storage
              </h2>
              <p className="mt-2">
                {BUSINESS_CONFIG.name} does not use advertising trackers or
                cross-site tracking cookies. Essential browser resources (such as
                WebGL assets and typography) are loaded strictly to render the
                studio experience.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#f4f4f2] uppercase">
                4. Contact &amp; Data Requests
              </h2>
              <p className="mt-2">
                For questions regarding this privacy policy or any correspondence
                you have sent to our studio, contact{' '}
                <a
                  href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                  className="text-[#c9a96e] underline"
                >
                  {BUSINESS_CONFIG.contact.email}
                </a>
                .
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-6 text-sm leading-relaxed text-[#92979f]">
            <section>
              <h2 className="font-display text-xl font-bold text-[#f4f4f2] uppercase">
                1. Studio Appointments &amp; Inspection
              </h2>
              <p className="mt-2">
                All detailing, paint correction, paint protection film (PPF),
                and ceramic coating bookings are subject to an in-person
                inspection upon vehicle arrival. Ultrasonic clearcoat depth
                readings and lighting diagnostics determine the final treatment
                scope before work commences.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#f4f4f2] uppercase">
                2. Digital Previews &amp; Color Swatches
              </h2>
              <p className="mt-2">
                The interactive 3D vehicle viewer and cast wrap swatches are
                illustrative digital previews designed to demonstrate studio
                services. Final film sheen, metallic flake, and optical finish
                are confirmed using physical manufacturer swatches in our studio.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#f4f4f2] uppercase">
                3. Pre-Existing Paint &amp; Trim Condition
              </h2>
              <p className="mt-2">
                Vehicles with prior aftermarket repaints, compromised clearcoat,
                or brittle trim will be documented during intake. We reserve the
                right to adjust or decline mechanical polishing on panels that
                fall below safe clearcoat thickness thresholds.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#f4f4f2] uppercase">
                4. Intellectual Property &amp; Attribution
              </h2>
              <p className="mt-2">
                All studio copy, interface design, and photography are the
                property of {BUSINESS_CONFIG.name}. The 3D Ferrari 458 Italia
                reference geometry by vicent091036 is used under Creative Commons
                Attribution 4.0 (CC BY 4.0).
              </p>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
