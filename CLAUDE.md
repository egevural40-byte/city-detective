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
- `public/assets/art/` — Studio 3D WebP mascot & charm renders; `.glb` models in `public/assets/charms/`

## Strict Token-Saving Rules
1. **Check `docs/PROJECT_MAP.md` first** before searching the repo.
2. **Never read `/src/data/*.json` wholesale** unless explicitly editing game content; use targeted grep/line ranges.
3. **Keep React components under 150 lines**; `TactileButton.tsx` under 90. Extract visuals, helpers, or sub-views.
4. Keep styling in Tailwind utility classes and design tokens in `tailwind.config.js` / `src/index.css`.
5. Keep Three.js imports **strictly** inside `src/components/charms/CharmModel3D.tsx` (lazy-loaded).

## Design Tokens (Sunlit Travel Journal Light Mode)
- Canvas `#F6F4EF` (alabaster), White `#FFFFFF` cards, Paper `#FFFDF7`, Ink `#1E293B`
- Accents:
  - Emerald `#22C55E` / `#16A34A`
  - Gold `#F59E0B` / `#D97706`
  - Sky-Teal `#0EA5E9` / `#0284C7`
  - Coral `#EF4444` / `#DC2626`
- Shadows: `shadow-card`, `shadow-card-sm`, `shadow-dock`
- Fonts: `Fredoka` (display), `Nunito` (body), `JetBrains Mono` (passport codes, coords, timers)
- Surfaces: `.tactile-card`, `.tactile-card-gold`, `.tactile-pill` (bold 2px border + shadow).
- Motion: Framer Motion springs (`stiffness: 420, damping: 22`) for pops, bounces, and card nudges.

## Verification
- `npx tsc --noEmit` — Must pass with zero errors
- `npm run build` — Must build cleanly with Three.js split into a separate lazy chunk
- Never commit mock billing secrets or leave `console.error` when `.glb` files are absent
