import { useEffect, useState } from 'react';

export interface AdaptiveQuality {
  webglSupported: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isCoarsePointer: boolean;
  dpr: [number, number];
  enablePostprocessing: boolean;
  envResolution: number;
  shadowMapSize: number;
}

function checkWebGL(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function useAdaptiveQuality(): AdaptiveQuality {
  const [quality, setQuality] = useState<AdaptiveQuality>(() => {
    if (typeof window === 'undefined') {
      return {
        webglSupported: true,
        isMobile: false,
        isTablet: false,
        isCoarsePointer: false,
        dpr: [1, 2],
        enablePostprocessing: true,
        envResolution: 256,
        shadowMapSize: 1024,
      };
    }

    const width = window.innerWidth;
    const isMobile = width < 768;
    const isTablet = width >= 768 && width < 1024;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    return {
      webglSupported: checkWebGL(),
      isMobile,
      isTablet,
      isCoarsePointer,
      dpr: isMobile ? [1, 1.25] : [1, 1.5],
      enablePostprocessing: false,
      envResolution: isMobile ? 128 : 256,
      shadowMapSize: isMobile ? 512 : 1024,
    };
  });

  useEffect(() => {
    const onResize = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

      setQuality((prev) => ({
        ...prev,
        isMobile,
        isTablet,
        isCoarsePointer,
        dpr: isMobile ? [1, 1.25] : [1, 1.5],
        enablePostprocessing: false,
        envResolution: isMobile ? 128 : 256,
        shadowMapSize: isMobile ? 512 : 1024,
      }));
    };

    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return quality;
}
