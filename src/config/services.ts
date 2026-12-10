import type { CameraPreset } from './cameraPresets';

export type VisualEffectType =
  | 'none'
  | 'water-beading'
  | 'ppf-film'
  | 'paint-correction'
  | 'wrap-swatches';

export type PanelPlacement = 'left' | 'right' | 'top-right' | 'bottom-right';

export interface ServiceConfig {
  id: string;
  index: string;
  name: string;
  shortName: string;
  category: string;
  description: string;
  shortDescription: string;
  benefits: string[];
  icon:
    | 'droplets'
    | 'shield'
    | 'sparkles'
    | 'layers'
    | 'armchair'
    | 'palette'
    | 'disc';
  anchorPosition: [number, number, number];
  surfaceNormal: [number, number, number];
  camera: CameraPreset;
  panelPlacement: PanelPlacement;
  visualEffect: VisualEffectType;
  durationSpec: string;
}

export const SERVICES: ServiceConfig[] = [
  {
    id: 'ceramic-coating',
    index: '01',
    name: 'Ceramic Coating',
    shortName: 'Ceramic',
    category: 'Surface Protection',
    description:
      'Multi-layer 9H nano-quartz ceramic clear coat protection delivering extreme hydrophobicity, chemical resistance, and deep gloss reflection.',
    shortDescription: '9H nano-quartz hydrophobic barrier and optical gloss.',
    benefits: [
      'Hydrophobic surface protection',
      'Chemical & UV resistance',
      'Deep gloss enhancement',
    ],
    icon: 'droplets',
    anchorPosition: [0.28, 0.78, -1.38],
    surfaceNormal: [0.15, 0.94, -0.3],
    camera: {
      position: [1.65, 1.32, -2.55],
      target: [0.18, 0.72, -1.25],
      fov: 32,
    },
    panelPlacement: 'right',
    visualEffect: 'water-beading',
    durationSpec: '48 - 72 HRS CURING',
  },
  {
    id: 'paint-protection-film',
    index: '02',
    name: 'Paint Protection Film',
    shortName: 'PPF',
    category: 'Impact Protection',
    description:
      'Self-healing elastomeric TPU film precision-patterned and wrapped around panels to shield against rock chips, gravel, and road abrasion.',
    shortDescription: 'Self-healing elastomeric TPU armor for high-impact zones.',
    benefits: [
      'Rock chip & impact protection',
      'Heat-activated self-healing film',
      'Precision wrapped panel edges',
    ],
    icon: 'shield',
    anchorPosition: [-0.62, 0.56, -2.02],
    surfaceNormal: [-0.45, 0.35, -0.82],
    camera: {
      position: [-2.15, 0.95, -3.25],
      target: [-0.4, 0.52, -1.8],
      fov: 32,
    },
    panelPlacement: 'right',
    visualEffect: 'ppf-film',
    durationSpec: '72 - 96 HRS INSTALL',
  },
  {
    id: 'paint-correction',
    index: '03',
    name: 'Multi-Stage Paint Correction',
    shortName: 'Correction',
    category: 'Paint Restoration',
    description:
      'Micron-level compounding and dual-action finishing under high-CRI lighting to eliminate holograms, swirl marks, and clearcoat oxidation.',
    shortDescription: 'Micron-level leveling for swirl-free optical clarity.',
    benefits: [
      'Swirl mark & hologram removal',
      'Paint clarity restoration',
      'High-gloss mirror finishing',
    ],
    icon: 'sparkles',
    anchorPosition: [0.92, 0.74, 0.15],
    surfaceNormal: [0.95, 0.25, 0.05],
    camera: {
      position: [2.85, 1.08, -0.75],
      target: [0.75, 0.68, 0.2],
      fov: 30,
    },
    panelPlacement: 'left',
    visualEffect: 'paint-correction',
    durationSpec: '24 - 40 HRS POLISHING',
  },
  {
    id: 'exterior-detailing',
    index: '04',
    name: 'Precision Exterior Detailing',
    shortName: 'Exterior',
    category: 'Exterior Rejuvenation',
    description:
      'Meticulous two-bucket decontamination wash, iron fallout removal, clay bar surface prep, and paint-safe Italian chemistry.',
    shortDescription: 'Surgical decontamination and pH-neutral surface prep.',
    benefits: [
      'Iron & mineral decontamination',
      'Paint-safe pH-neutral chemistry',
      'Precision trim & glass finishing',
    ],
    icon: 'layers',
    anchorPosition: [-0.25, 1.18, 0.48],
    surfaceNormal: [-0.15, 0.96, 0.2],
    camera: {
      position: [-2.65, 2.05, 1.95],
      target: [-0.1, 0.92, 0.35],
      fov: 34,
    },
    panelPlacement: 'right',
    visualEffect: 'none',
    durationSpec: '8 - 12 HRS STUDIO',
  },
  {
    id: 'interior-extraction',
    index: '05',
    name: 'Interior Deep Extraction',
    shortName: 'Interior',
    category: 'Interior Rejuvenation',
    description:
      'High-pressure dry steam sanitization, leather pore extraction, matte UV conditioning, and fabric protection without sticky residues.',
    shortDescription: 'Dry steam sanitization and matte leather preservation.',
    benefits: [
      'Deep dry-steam sanitization',
      'OEM matte leather conditioning',
      'Alcantara & UV fiber protection',
    ],
    icon: 'armchair',
    anchorPosition: [0.68, 0.96, -0.18],
    surfaceNormal: [0.78, 0.58, -0.15],
    camera: {
      position: [2.05, 1.38, -0.88],
      target: [0.1, 0.82, -0.15],
      fov: 34,
    },
    panelPlacement: 'left',
    visualEffect: 'none',
    durationSpec: '10 - 14 HRS CABIN',
  },
  {
    id: 'cast-wrapping',
    index: '06',
    name: 'Vehicle Cast Wrapping',
    shortName: 'Cast Wrap',
    category: 'Automotive Customization',
    description:
      'Premium cast vinyl installation for custom styling or complete color changes with millimeter-tucked edges preserving original paint.',
    shortDescription: 'Bespoke cast vinyl color change with tucked panel edges.',
    benefits: [
      'Custom satin, matte & gloss finishes',
      'Original factory paint preservation',
      'Millimeter-tucked seamless edges',
    ],
    icon: 'palette',
    anchorPosition: [-0.94, 0.78, 0.85],
    surfaceNormal: [-0.92, 0.3, 0.2],
    camera: {
      position: [-3.15, 1.24, 1.45],
      target: [-0.55, 0.72, 0.65],
      fov: 33,
    },
    panelPlacement: 'right',
    visualEffect: 'wrap-swatches',
    durationSpec: '5 - 7 DAYS ATELIER',
  },
  {
    id: 'thermal-wheel-care',
    index: '07',
    name: 'Thermal Alloy & Caliper Care',
    shortName: 'Wheel Care',
    category: 'Wheel Protection',
    description:
      'High-temperature ceramic barrier coating resisting up to 800°C to prevent brake dust pitting and keep forged wheels effortlessly clean.',
    shortDescription: '800°C thermal ceramic barrier for forged alloys and calipers.',
    benefits: [
      '800°C high-temperature resistance',
      'Brake dust & caliper protection',
      'Effortless wheel maintenance',
    ],
    icon: 'disc',
    anchorPosition: [0.89, 0.36, -1.32],
    surfaceNormal: [0.98, 0.1, -0.1],
    camera: {
      position: [2.25, 0.56, -1.78],
      target: [0.82, 0.36, -1.32],
      fov: 28,
    },
    panelPlacement: 'left',
    visualEffect: 'none',
    durationSpec: '12 - 16 HRS WHEELS OFF',
  },
];
