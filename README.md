# APEX ATELIER | Immersive 3D Automotive Detailing Studio

**Live Demo:** https://apex-atelier-sepia.vercel.app/

## About This Project

Apex Atelier is a client-side interactive 3D automotive detailing and surface protection studio website. Instead of a static service-card page, visitors explore a real-time WebGL sports car inside a lit studio bay to inspect detailing treatments directly on the vehicle's geometry.

### What Was Built (and What Is Simulated)
- **Real-Time 3D Studio & Vehicle Inspection**: Renders a Draco-compressed Ferrari 458 Italia (`ferrari.glb`) with procedural HDRI studio strip lighting, pre-baked contact AO shadow, slow idle camera orbit, and 7 3D-anchored service hotspots with far-side surface-normal occlusion.
- **Spherical Camera Choreography & Cast Wrap Preview**: Clicking any hotspot flies the camera along a spherical arc to that component without clipping through the body. Clicking anywhere on the 3D scene (or pressing `Escape` / Close) pulls the camera back smoothly. Selecting **06 · Cast Wrap** lets visitors preview 5 physical PBR paint/vinyl finishes live on the car body (`Body_Color` material).
- **Interactive Editorial Sections**: Includes a crawlable service ledger, four-stage process breakdown, interactive Before & After optical comparison slider (using aligned studio photography + procedural surface-defect overlays), a draggable `CardSwap` gallery stack, studio standards, Privacy Policy (`#privacy`), Terms & Conditions (`#terms`), and a WebGL fallback view (`ExperienceFallback.tsx`).
- **Booking Inquiry Form (Client-Side Only)**: There is no backend server or database connected (`bookingEndpointConfigured: false`). The form sanitizes inputs against XSS, enforces a 15-second submission cooldown, validates required fields, and formats a ready-to-send inquiry dossier for the visitor's own Email or WhatsApp client.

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
