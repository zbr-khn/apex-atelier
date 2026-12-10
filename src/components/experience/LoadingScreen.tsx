import { useProgress } from '@react-three/drei';
import { BUSINESS_CONFIG } from '../../config/business';

interface LoadingScreenProps {
  isReady: boolean;
}

export function LoadingScreen({ isReady }: LoadingScreenProps) {
  const { progress } = useProgress();
  const pct = Math.min(100, Math.round(progress));

  return (
    <div
      aria-hidden={isReady}
      className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#08090B] transition-opacity duration-700 ${
        isReady ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex w-64 flex-col items-center gap-4">
        <span className="font-display text-xl font-bold tracking-[0.28em] text-[#f4f4f2] uppercase">
          {BUSINESS_CONFIG.wordmark}
        </span>

        <div className="h-[1px] w-full bg-white/12">
          <div
            className="h-full bg-[#c9a96e] transition-all duration-300"
            style={{ width: `${Math.max(8, pct)}%` }}
          />
        </div>

        <div className="flex w-full items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-[#92979f] uppercase">
          <span>Preparing the experience</span>
          <span>{pct}%</span>
        </div>
      </div>
    </div>
  );
}
