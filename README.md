# APEX ATELIER | Immersive 3D Automotive Detailing Studio

**Live Demo:** https://apex-atelier-sepia.vercel.app/

## About This Project

Apex Atelier is a solo-built, client-side interactive 3D automotive detailing studio website where visitors inspect detailing services directly on a real-time WebGL Ferrari 458 Italia (`ferrari.glb`) instead of reading a static service grid. I built the entire frontend architecture, procedural HDRI studio lighting, spherical camera choreography, 3D-to-screen hotspot projection system, live PBR cast-wrap material switcher, interactive Before & After comparison slider, and sanitized booking inquiry flow.

The hardest problem solved was eliminating mobile scroll lag, hover-zoom oscillation, and React 19 portal unmount crashes: I replaced `@react-three/drei`'s `<Html>` portals with direct `Vector3.project(camera)` DOM updates in `useFrame`, switched GSAP camera transitions to spherical coordinates so the camera never clips through the car, overrode `OrbitControls` `touch-action` to `pan-y`, and paused the WebGL `frameloop` during active page scrolling.

### What Is Missing / Next Improvements
- **No Backend / Database**: `bookingEndpointConfigured` is `false`; the booking form validates, sanitizes, and prepares a formatted Email/WhatsApp dossier locally rather than persisting appointments to a server.
- **Simulated Before/After Defects**: The comparison slider uses aligned studio photography with procedural defect overlays (wash swirls, water spots, brake dust) rather than real client before/after photo pairs.
- **Next**: Connect a real booking API with live bay availability, add a licensed 3D superbike `.glb` mode, and split the Three.js bundle into smaller lazy-loaded chunks.

## AI Use Declaration

AI assistance (Google Antigravity / Gemini) was used during the development of this project for:
- Structuring the React + TypeScript + Three.js component architecture, camera choreography, and responsive mobile optimizations.
- Drafting studio copy, legal page templates (Privacy Policy and Terms & Conditions), and documentation.
- Generating the 5 dark automotive studio photographs stored in `public/images/`.

All open-source libraries, third-party 3D assets, and UI components used are credited below.

## Tech Stack

- **React 19 + TypeScript + Vite**
- **Three.js + React Three Fiber + Drei** (local Draco WASM decoder in `public/draco/`)
- **GSAP** (spherical camera position, target, and FOV transitions)
- **Motion for React** (UI overlays & masked editorial reveals)
- **Tailwind CSS v4 + Custom Design Tokens**
- **Lucide React**
- **React Bits Components** (`CardSwap` in the gallery and `BorderGlow` on buttons, customized to the studio palette)

## How to Run Locally

Prerequisites: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

To expose the dev server on your local Wi-Fi network for mobile testing:

```bash
npm run dev -- --host
```

Production build & preview:

```bash
npm run build
npm run preview
```

## Project Structure

- `src/config/services.ts` - Centralized service definitions, 3D anchor coordinates, surface normals (used for far-side occlusion), camera presets, and visual effects.
- `src/config/cameraPresets.ts` - Desktop and mobile overview camera framing.
- `src/config/vehicleAssets.ts` - 3D asset paths, licenses, and Cast Wrap swatch presets.
- `src/config/business.ts` - Configurable studio name, location, hours, phone, WhatsApp, and email placeholders.
- `src/hooks/useExperienceState.ts` - Interaction state machine (`IDLE`, `HOVER_INTENT`, `FOCUSING`, `SERVICE_ACTIVE`, `RETURNING`, `MANUAL_EXPLORATION`).
- `src/hooks/useAdaptiveQuality.ts` - WebGL capability check and mobile/desktop DPR & environment resolution scaling.
- `src/components/experience/` - WebGL studio scene, lighting, floor, 3D vehicle model, projected hotspots, connector line, loading screen, and WebGL fallback.
- `src/components/sections/` - Service ledger, studio philosophy, four-stage process, interactive before/after comparison, gallery, standards, booking form, and legal pages.
- `src/components/ui/` - `CardSwap`, `BorderGlow`, and `StudioButton`.

## Replacing the 3D Model & Recalibrating Hotspots

1. Place a Draco-compressed `.glb` file in `public/models/` (local Draco decoders are bundled in `public/draco/`).
2. Update `src/config/vehicleAssets.ts` with the new path, license, and attribution.
3. In `src/components/experience/VehicleModel.tsx`, verify the body material name (`Body_Color`) for wrap swatch transitions.
4. Recalibrate `anchorPosition`, `surfaceNormal`, and `camera` coordinates in `src/config/services.ts`.

## Asset Attribution & Licensing

- **Automotive 3D Model (`public/models/ferrari.glb` & `ferrari_ao.png`)**: Ferrari 458 Italia 3D model by `vicent091036`, licensed under **CC BY 4.0** (sourced from the Three.js official repository).
- **Studio Photography (`public/images/*.jpg`)**: Bespoke AI-generated studio photography assets included in `public/images/`.
