# APEX ATELIER | Immersive 3D Automotive Detailing Studio

**Live Demo:** https://apex-atelier-sepia.vercel.app/

A luxury automotive detailing and surface protection website built around a real-time interactive 3D studio experience.

## Tech Stack

- **React 19 + TypeScript + Vite**
- **Three.js + React Three Fiber + Drei + Postprocessing**
- **GSAP** (smooth camera position, target, and FOV choreography)
- **Motion for React** (UI overlays & masked editorial reveals)
- **Tailwind CSS v4 + Custom Design Tokens**
- **Lucide React**

## Getting Started

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Architecture

- `src/config/services.ts` — Centralized service definitions, 3D anchor coordinates, surface normals (used for far-side occlusion), camera presets, and visual effects.
- `src/config/cameraPresets.ts` — Desktop and mobile overview camera framing.
- `src/config/vehicleAssets.ts` — 3D asset paths, licenses, and Cast Wrap swatch presets.
- `src/config/business.ts` — Studio name, location, hours, phone, WhatsApp, and email configuration.
- `src/hooks/useExperienceState.ts` — Interaction state machine (`IDLE`, `HOVER_INTENT`, `FOCUSING`, `SERVICE_ACTIVE`, `RETURNING`, `MANUAL_EXPLORATION`).
- `src/components/experience/` — WebGL studio scene, lighting, floor, vehicle models, 3D hotspots, connector line, and overlays.
- `src/components/sections/` — Service ledger, studio philosophy, four-stage process, interactive before/after comparison, gallery, standards, and booking inquiry form.

## Replacing 3D Models

1. Place a Draco-compressed `.glb` file in `public/models/` (local Draco decoders are bundled in `public/draco/`).
2. Update `src/config/vehicleAssets.ts` with the new path, license, and attribution.
3. In `VehicleModel.tsx`, ensure the model's bounding box is normalized (centered on X/Z, `min.y = 0`) and verify material names (`body`, `glass`, `detail`) for wrap swatch transitions.
4. For the Superbike (`MotorcycleModel.tsx`), swap the procedural assembly for a `useGLTF` loader pointing to your licensed `.glb` asset.

## Recalibrating Hotspots & Camera Presets

Open `src/config/services.ts`:
- `anchorPosition`: `[x, y, z]` local 3D coordinate on the normalized vehicle mesh.
- `surfaceNormal`: `[nx, ny, nz]` outward surface direction used to fade out far-side hotspots.
- `camera.position`, `camera.target`, `camera.fov`: Destination camera framing when the hotspot is hovered/selected.

## Asset Attribution & Licensing

- **Automotive 3D Model (`public/models/ferrari.glb` & `ferrari_ao.png`)**: Ferrari 458 Italia 3D model by `vicent091036`, licensed under **CC BY 4.0** (sourced from the Three.js official repository).
- **Superbike 3D Model**: Original procedural multi-part Three.js engineering study (`MotorcycleModel.tsx`), MIT.
- **Studio Photography (`public/images/*.jpg`)**: Bespoke AI-generated studio photography assets included in `public/images/`.

## Outstanding Integrations / Notes

- **Booking Backend**: `BUSINESS_CONFIG.contact.bookingEndpointConfigured` is set to `false`. The booking form validates all fields and prepares an inquiry dossier with direct Email and WhatsApp dispatch links rather than simulating a fake server submission.
- **Business Details**: Update studio address, phone, WhatsApp, and email in `src/config/business.ts` before deploying to production.
