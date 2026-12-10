import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageSquare, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { SERVICES } from '../../config/services';
import { StudioButton } from '../ui/StudioButton';

interface BookingProps {
  preselectedServiceId: string | null;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  vehicleModel: string;
  serviceId: string;
  preferredDate: string;
  notes: string;
}

/** Strip HTML angle brackets, control characters, and enforce bounded length */
function sanitizeText(value: string, maxLen: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

const SUBMIT_COOLDOWN_MS = 15_000;

export function Booking({ preselectedServiceId }: BookingProps) {
  const coreServices = SERVICES;

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    vehicleModel: '',
    serviceId: coreServices[0].id,
    preferredDate: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [cooldownError, setCooldownError] = useState<string | null>(null);
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number>(0);
  const [status, setStatus] = useState<'idle' | 'preparing' | 'ready'>('idle');

  useEffect(() => {
    if (preselectedServiceId) {
      const matched = SERVICES.find((s) => s.id === preselectedServiceId);
      if (matched) {
        setForm((prev) => ({
          ...prev,
          serviceId: matched.id,
        }));
      }
    }
  }, [preselectedServiceId]);

  const validate = (): FormState | null => {
    const clean: FormState = {
      name: sanitizeText(form.name, 80),
      phone: sanitizeText(form.phone, 24),
      email: sanitizeText(form.email, 120),
      vehicleModel: sanitizeText(form.vehicleModel, 80),
      serviceId: form.serviceId,
      preferredDate: form.preferredDate,
      notes: sanitizeText(form.notes, 500),
    };

    const next: Partial<Record<keyof FormState, string>> = {};
    if (!clean.name) next.name = 'Please enter your name.';
    if (!clean.phone || !/^[+\d\s().-]{7,24}$/.test(clean.phone)) {
      next.phone = 'Please enter a valid contact number.';
    }
    if (!clean.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!clean.vehicleModel) {
      next.vehicleModel = 'Please specify your vehicle make and model.';
    }
    if (!clean.preferredDate) {
      next.preferredDate = 'Please select a preferred date.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return null;
    setForm(clean);
    return clean;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCooldownError(null);
    const now = Date.now();
    if (lastSubmittedAt && now - lastSubmittedAt < SUBMIT_COOLDOWN_MS) {
      const waitSec = Math.ceil(
        (SUBMIT_COOLDOWN_MS - (now - lastSubmittedAt)) / 1000
      );
      setCooldownError(
        `Please wait ${waitSec}s before preparing another inquiry.`
      );
      return;
    }

    const clean = validate();
    if (!clean) return;
    setStatus('preparing');
    setLastSubmittedAt(now);
    window.setTimeout(() => {
      setStatus('ready');
    }, 350);
  };

  const selectedService =
    coreServices.find((s) => s.id === form.serviceId) ?? coreServices[0];

  const summaryText = encodeURIComponent(
    `Apex Atelier Booking Inquiry\n` +
      `Name: ${form.name}\n` +
      `Phone: ${form.phone}\n` +
      `Email: ${form.email}\n` +
      `Vehicle: ${form.vehicleModel}\n` +
      `Service: ${selectedService.name}\n` +
      `Preferred Date: ${form.preferredDate}\n` +
      `Notes: ${form.notes || 'None'}`
  );

  return (
    <section
      id="booking"
      className="border-t border-white/10 bg-[#08090B] py-20 sm:py-28"
    >
      <div className="container-studio grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column */}
        <div className="lg:col-span-5">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#c9a96e] uppercase">
            07 / Private Appointment
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[0.95] font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-5xl lg:text-6xl">
            YOUR VEHICLE DESERVES MORE.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#92979f]">
            Reserve a dedicated studio bay. Share your vehicle specification and
            preferred treatment to receive a tailored inspection schedule.
          </p>

          <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
            <a
              href={BUSINESS_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile flex min-h-[48px] items-center justify-between border border-white/15 bg-[#101216] px-4 font-mono-tech text-xs tracking-[0.14em] text-[#f4f4f2] uppercase hover:border-[#c9a96e]"
            >
              <span className="flex items-center gap-3">
                <MessageSquare className="h-4 w-4 text-[#c9a96e]" />
                WhatsApp Concierge
              </span>
              <span className="text-[#92979f]">Direct</span>
            </a>

            <a
              href={BUSINESS_CONFIG.contact.phoneHref}
              className="btn-tactile flex min-h-[48px] items-center justify-between border border-white/15 bg-[#101216] px-4 font-mono-tech text-xs tracking-[0.14em] text-[#f4f4f2] uppercase hover:border-[#c9a96e]"
            >
              <span className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#c9a96e]" />
                {BUSINESS_CONFIG.contact.phoneDisplay}
              </span>
              <span className="text-[#92979f]">Call</span>
            </a>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="border border-white/12 bg-[#101216] p-6 sm:p-8 lg:col-span-7">
          {status === 'ready' ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3 border-b border-white/10 pb-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5fa87c]" />
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#f4f4f2] uppercase">
                    Inquiry Dossier Prepared
                  </h3>
                  <p className="mt-1 text-sm text-[#92979f]">
                    No automated backend endpoint is currently connected in{' '}
                    <code className="font-mono-tech text-xs text-[#f4f4f2]">
                      src/config/business.ts
                    </code>
                    . Dispatch your validated specification directly via email or
                    WhatsApp below.
                  </p>
                </div>
              </div>

              <dl className="grid gap-3 font-mono-tech text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-[#5a5f68] uppercase">Client</dt>
                  <dd className="mt-0.5 text-[#f4f4f2]">{form.name}</dd>
                </div>
                <div>
                  <dt className="text-[#5a5f68] uppercase">Vehicle</dt>
                  <dd className="mt-0.5 text-[#f4f4f2]">
                    {form.vehicleModel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5a5f68] uppercase">Treatment</dt>
                  <dd className="mt-0.5 text-[#c9a96e]">{selectedService.name}</dd>
                </div>
                <div>
                  <dt className="text-[#5a5f68] uppercase">Preferred Date</dt>
                  <dd className="mt-0.5 text-[#f4f4f2]">{form.preferredDate}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-2">
                <StudioButton
                  variant="accent"
                  href={`mailto:${BUSINESS_CONFIG.contact.email}?subject=${encodeURIComponent(
                    `Studio Booking: ${form.vehicleModel}`
                  )}&body=${summaryText}`}
                  className="min-h-[44px] gap-2 px-5 font-mono-tech text-xs tracking-[0.14em] text-[#f4f4f2] uppercase"
                >
                  <Mail className="h-4 w-4 text-[#c9a96e]" />
                  Send via Email
                </StudioButton>
                <StudioButton
                  href={`${BUSINESS_CONFIG.contact.whatsappHref}?text=${summaryText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] gap-2 px-5 font-mono-tech text-xs tracking-[0.14em] text-[#f4f4f2] uppercase"
                >
                  <MessageSquare className="h-4 w-4" />
                  Send via WhatsApp
                </StudioButton>
                <StudioButton
                  onClick={() => setStatus('idle')}
                  className="min-h-[44px] px-4 font-mono-tech text-xs tracking-[0.14em] text-[#92979f] uppercase hover:text-[#f4f4f2]"
                >
                  Edit Details
                </StudioButton>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#92979f] uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="mt-2 h-12 w-full border border-white/15 bg-[#08090B] px-3.5 text-base text-[#f4f4f2] placeholder-[#5a5f68] focus:border-[#c9a96e] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 font-mono-tech text-[11px] text-[#d46a6a]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#92979f] uppercase"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 555 019 2834"
                    className="mt-2 h-12 w-full border border-white/15 bg-[#08090B] px-3.5 text-base text-[#f4f4f2] placeholder-[#5a5f68] focus:border-[#c9a96e] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 font-mono-tech text-[11px] text-[#d46a6a]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#92979f] uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="owner@domain.com"
                    className="mt-2 h-12 w-full border border-white/15 bg-[#08090B] px-3.5 text-base text-[#f4f4f2] placeholder-[#5a5f68] focus:border-[#c9a96e] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 font-mono-tech text-[11px] text-[#d46a6a]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-vehicle"
                    className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#92979f] uppercase"
                  >
                    Vehicle Make &amp; Model *
                  </label>
                  <input
                    id="booking-vehicle"
                    type="text"
                    value={form.vehicleModel}
                    onChange={(e) =>
                      setForm({ ...form, vehicleModel: e.target.value })
                    }
                    placeholder="2024 Porsche 911 GT3 RS"
                    className="mt-2 h-12 w-full border border-white/15 bg-[#08090B] px-3.5 text-base text-[#f4f4f2] placeholder-[#5a5f68] focus:border-[#c9a96e] focus:outline-none"
                  />
                  {errors.vehicleModel && (
                    <p className="mt-1 font-mono-tech text-[11px] text-[#d46a6a]">
                      {errors.vehicleModel}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#92979f] uppercase"
                  >
                    Preferred Service
                  </label>
                  <select
                    id="booking-service"
                    value={form.serviceId}
                    onChange={(e) =>
                      setForm({ ...form, serviceId: e.target.value })
                    }
                    className="mt-2 h-12 w-full border border-white/15 bg-[#08090B] px-3 text-base text-[#f4f4f2] focus:border-[#c9a96e] focus:outline-none"
                  >
                    {coreServices.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.index} · {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#92979f] uppercase"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) =>
                      setForm({ ...form, preferredDate: e.target.value })
                    }
                    className="mt-2 h-12 w-full border border-white/15 bg-[#08090B] px-3 text-base text-[#f4f4f2] focus:border-[#c9a96e] focus:outline-none"
                  />
                  {errors.preferredDate && (
                    <p className="mt-1 font-mono-tech text-[11px] text-[#d46a6a]">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#92979f] uppercase"
                >
                  Additional Requirements
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Paint condition, track-day PPF coverage, or enclosed transport request..."
                  className="mt-2 w-full border border-white/15 bg-[#08090B] p-3.5 text-base text-[#f4f4f2] placeholder-[#5a5f68] focus:border-[#c9a96e] focus:outline-none"
                />
              </div>

              {cooldownError && (
                <p
                  role="alert"
                  className="font-mono-tech text-[11px] text-[#d46a6a]"
                >
                  {cooldownError}
                </p>
              )}

              <StudioButton
                type="submit"
                variant="accent"
                disabled={status === 'preparing'}
                wrapperClassName="w-full"
                className="min-h-[50px] w-full font-mono-tech text-xs tracking-[0.18em] text-[#f4f4f2] uppercase disabled:opacity-60"
              >
                {status === 'preparing'
                  ? 'Validating Specification...'
                  : 'Prepare Studio Inquiry'}
              </StudioButton>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
