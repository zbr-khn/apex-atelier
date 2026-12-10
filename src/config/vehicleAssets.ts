export type VehicleType = 'automotive';

export interface VehicleAssetConfig {
  id: VehicleType;
  label: string;
  modelName: string;
  path: string;
  aoTexturePath: string;
  dracoPath: string;
  license: string;
  attribution: string;
}

export const VEHICLE_ASSETS: Record<VehicleType, VehicleAssetConfig> = {
  automotive: {
    id: 'automotive',
    label: 'Automotive',
    modelName: 'Ferrari 458 Italia (Studio Spec)',
    path: '/models/ferrari.glb',
    aoTexturePath: '/models/ferrari_ao.png',
    dracoPath: '/draco/',
    license: 'CC BY 4.0',
    attribution:
      'Ferrari 458 Italia 3D model by vicent091036, licensed under CC BY 4.0 (sourced from the Three.js official examples).',
  },
};

export interface WrapSwatch {
  id: string;
  name: string;
  finish: string;
  color: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
}

export const WRAP_SWATCHES: WrapSwatch[] = [
  {
    id: 'obsidian',
    name: 'Gloss Obsidian',
    finish: 'Deep Metallic',
    color: '#101319',
    metalness: 0.45,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  },
  {
    id: 'satin-graphite',
    name: 'Satin Graphite',
    finish: 'Satin Cast',
    color: '#464d59',
    metalness: 0.38,
    roughness: 0.42,
    clearcoat: 0.18,
    clearcoatRoughness: 0.45,
  },
  {
    id: 'metallic-silver',
    name: 'Metallic Silver',
    finish: 'Liquid Alloy',
    color: '#b8c1ce',
    metalness: 0.62,
    roughness: 0.18,
    clearcoat: 0.92,
    clearcoatRoughness: 0.08,
  },
  {
    id: 'deep-emerald',
    name: 'Deep Emerald',
    finish: 'British Racing',
    color: '#11523d',
    metalness: 0.42,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  },
  {
    id: 'matte-titanium',
    name: 'Matte Titanium',
    finish: 'Stealth Cast',
    color: '#6b727d',
    metalness: 0.35,
    roughness: 0.58,
    clearcoat: 0.06,
    clearcoatRoughness: 0.65,
  },
];
