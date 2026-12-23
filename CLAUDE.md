# CLAUDE.md — City Detective

Offline-first, mobile-first geography, culture-trap & passport-detective game (English UI, Google Play target, zero paid backend).

## Stack
- React 18 + TypeScript + Vite 6 + Tailwind CSS 3
- Framer Motion (tactile spring juice), `lucide-react` (utility icons)
- `d3-geo` + `topojson-client` + `world-atlas` (offline SVG world map & silhouettes)
- `three` + `@react-three/fiber` v8 + `@react-three/drei` v9 (lazy-loaded **only** inside Charm 3D Inspector)
- Web Audio API synthesizer (`src/services/soundService.ts`, legacy alias `audioService.ts`) — zero external MP3s

## Architecture
- `src/data/*.json` — All game content (questions, countries, charms, ranks, hints, mascot lines, journey nodes). **Never hardcode content in React components.**
- `src/services/*.ts` — Isolated logic layers:
  - `storageService.ts` — LocalStorage + `CloudSaveAdapter` stub (Google Play Games Saved Games ready)
  - `billingService.ts` — Mock instant-unlock store (`// TODO: Replace with Google Play Billing / RevenueCat before production release`)
  - `adService.ts` — Mock rewarded video / interstitial countdown flow
  - `heartsService.ts` — 5-heart passive regen (25 min/heart)
  - `streakService.ts` — Daily streak, Streak Freeze, mascot mood (`idle` | `happy` | `suspicious` | `angry`)
  - `gameEngine.ts` — Case builder, Haversine pin-drop scoring, XP/rank, charm drops
  - `soundService.ts` — Synthesized SFX with persisted mute flag (`audioService.ts` re-exports legacy names)
- `src/context/GameContext.tsx` — Thin state provider connecting services to UI (incl. journey node progress)
- `src/components/` — Organized by domain: `ui/`, `layout/`, `modals/`, `home/`, `map/`, `game/`, `passport/`, `charms/`, `shop/`
- `public/assets/charms/` — Optional free AI `.glb` models (`<id>.glb`); missing files fall back gracefully to CSS/Framer Motion 3D foil cards

## Strict Token-Saving Rules
1. **Check `docs/PROJECT_MAP.md` first** before searching the repo.
2. **Never read `/src/data/*.json` wholesale** unless explicitly editing game content; use targeted grep/line ranges.
3. **Keep React components under 150 lines**; `TactileButton.tsx` under 90. Extract visuals, helpers, or sub-views.
4. Keep styling in Tailwind utility classes and design tokens in `tailwind.config.js` / `src/index.css`.
5. Keep Three.js imports **strictly** inside `src/components/charms/CharmModel3D.tsx` (lazy-loaded).

## Design Tokens (Duolingo-Grade Tactile Midnight Explorer)
- Base `#0E172A` (`navy.950`), surface `#16223B` (`navy.900`), elevated `#1E2E4D` (`navy.800`), highlight `#2A3F66` (`navy.700`)
- Accents with matching 3D bottom lips (`border-b-4`, `active:translate-y-1 active:border-b-0`):
  - Emerald `#22C55E` / dark `#15803D` / light `#4ADE80`
  - Gold `#F59E0B` / dark `#B45309` / light `#FCD34D`
  - Coral `#EF4444` / dark `#B91C1C` / light `#FCA5A5`
  - Teal `#06B6D4` / dark `#0E7490` / light `#67E8F9`
- Fonts: `Fredoka` (display), `Nunito` (body), `JetBrains Mono` (passport codes, coords, timers)
- Surfaces: `.tactile-card`, `.tactile-card-gold`, `.tactile-pill` (bold 2px border + `border-b-4` depth). `.glass-card` / `.glass-card-gold` are upgraded aliases kept for Wave 2 compatibility.
- Motion: Framer Motion springs (`stiffness: 420, damping: 22`) for pops, bounces, and card nudges.

## Verification
- `npx tsc --noEmit` — Must pass with zero errors
- `npm run build` — Must build cleanly with Three.js split into a separate lazy chunk
- Never commit mock billing secrets or leave `console.error` when `.glb` files are absent
