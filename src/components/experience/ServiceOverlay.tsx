import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import type { ServiceConfig } from '../../config/services';
import { WRAP_SWATCHES } from '../../config/vehicleAssets';
import { StudioButton } from '../ui/StudioButton';

interface ServiceOverlayProps {
  service: ServiceConfig | null;
  selectedWrapId: string;
  onSelectWrap: (id: string) => void;
  onBookService: (serviceId: string) => void;
  onDismiss: () => void;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  isMobile: boolean;
}

export function ServiceOverlay({
  service,
  selectedWrapId,
  onSelectWrap,
  onBookService,
  onDismiss,
  onPointerEnter,
  onPointerLeave,
  isMobile,
}: ServiceOverlayProps) {
  return (
    <AnimatePresence mode="wait">
      {service && (
        <motion.aside
          key={service.id}
          role="dialog"
          aria-label={`${service.name} details`}
          onPointerEnter={onPointerEnter}
          onPointerLeave={onPointerLeave}
          initial={
            isMobile
              ? { opacity: 0, y: 36 }
              : { opacity: 0, x: service.panelPlacement === 'left' ? -20 : 20 }
          }
          animate={isMobile ? { opacity: 1, y: 0 } : { opacity: 1, x: 0 }}
          exit={
            isMobile
              ? { opacity: 0, y: 24 }
              : { opacity: 0, x: service.panelPlacement === 'left' ? -16 : 16 }
          }
          transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
          className={
            isMobile
              ? 'fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0a0c10]/96 px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]'
              : `absolute top-1/2 z-30 w-[370px] -translate-y-1/2 border border-white/12 bg-[#0a0c10]/94 p-6 ${
                  service.panelPlacement === 'left'
                    ? 'left-6 lg:left-12'
                    : 'right-6 lg:right-12'
                }`
          }
        >
          {/* Top bar: Index + Category + Close */}
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#c9a96e] uppercase">
              {service.index} / {service.category}
            </span>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Close service details"
              className="btn-tactile flex h-11 w-11 -mr-2 items-center justify-center border border-transparent text-[#92979f] hover:border-white/15 hover:text-[#f4f4f2]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Masked vertical reveal title */}
          <div className="mt-1 overflow-hidden">
            <motion.h3
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
              className="font-display text-3xl font-bold tracking-[0.02em] text-[#f4f4f2] uppercase sm:text-4xl"
            >
              {service.name}
            </motion.h3>
          </div>

          <div className="my-3.5 h-px w-full bg-white/12" />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="text-sm leading-relaxed text-[#92979f]"
          >
            {service.description}
          </motion.p>

          {/* Key benefits */}
          <ul className="mt-4 space-y-1.5 border-l border-[#c9a96e]/40 pl-3">
            {service.benefits.map((benefit) => (
              <li
                key={benefit}
                className="font-mono-tech text-[11px] tracking-[0.08em] text-[#f4f4f2]/90 uppercase"
              >
                {benefit}
              </li>
            ))}
          </ul>

          {/* Wrap Swatch Selector for Service 06 */}
          {service.visualEffect === 'wrap-swatches' && (
            <div className="mt-4 border-t border-white/10 pt-3.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#92979f] uppercase">
                  Cast Finish Preview
                </span>
                <span className="font-mono-tech text-[10px] text-[#c9a96e]">
                  {WRAP_SWATCHES.find((w) => w.id === selectedWrapId)?.name}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                {WRAP_SWATCHES.map((swatch) => {
                  const active = swatch.id === selectedWrapId;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => onSelectWrap(swatch.id)}
                      aria-label={`Preview ${swatch.name}`}
                      aria-pressed={active}
                      className="btn-tactile relative h-8 w-8 cursor-pointer border transition-transform"
                      style={{
                        backgroundColor: swatch.color,
                        borderColor: active
                          ? '#c9a96e'
                          : 'rgba(255,255,255,0.2)',
                        transform: active ? 'scale(1.08)' : 'scale(1)',
                      }}
                    />
                  );
                })}
              </div>
              <p className="mt-2 font-mono-tech text-[10px] text-[#5a5f68]">
                Illustrative digital preview; physical swatches inspected in studio.
              </p>
            </div>
          )}

          {/* Footer Spec & CTA */}
          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#5a5f68] uppercase">
              {service.durationSpec}
            </span>

            <StudioButton
              variant="accent"
              onClick={() => onBookService(service.id)}
              className="min-h-[44px] gap-2 px-4 py-2 font-mono-tech text-[11px] tracking-[0.14em] text-[#f4f4f2] uppercase"
            >
              Reserve Bay
              <ArrowRight className="h-3.5 w-3.5 text-[#c9a96e]" />
            </StudioButton>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
