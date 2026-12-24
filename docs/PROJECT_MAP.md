# City Detective — Project Map

Quick one-line index so future sessions jump straight to the exact file without scanning the repo.

| System / Feature | Exact File Path | Purpose |
| --- | --- | --- |
| Claude Rules | `CLAUDE.md` | Lean rules, conventions, token-saving constraints |
| Claude Permissions | `.claude/settings.json` | Workspace auto-approval configuration |
| Ignore Rules | `.claudeignore` | Keeps node_modules, builds, binaries, lockfiles out of context |
| 3D Charm Prompts | `docs/CHARM_3D_PROMPTS.md` | Ready-to-paste Tripo/Meshy/Hunyuan3D prompts & filenames |
| Studio Art Assets | `public/assets/art/` | High-res 3D WebP mascot & charm renders |
| 3D Drop Folder | `public/assets/charms/` | Drop optional `.glb` charm models here |
| Manifest | `public/assets/charms/manifest.json` | Index of usable `.glb` assets |
| Entry / Fonts | `index.html` | App metadata, mobile viewport, Google Fonts |
| Design Tokens | `tailwind.config.js` | Midnight-Navy palette, fonts, shadows, animations |
| Global CSS | `src/index.css` | Cartographic grid, glass cards, foil shimmer, shake |
| Domain Types | `src/types/game.ts` | Shared TypeScript interfaces and enums |
| Questions Data | `src/data/questions.json` | 40+ questions evenly across 4 difficulty tiers |
| Countries Data | `src/data/countries.json` | ISO alpha-2 & numeric IDs, coords, passport metadata |
| Charms Data | `src/data/charms.json` | 10 collectible charms across 4 rarities + `.glb` paths |
| Ranks Data | `src/data/ranks.json` | 6 rank tiers from Tourist to Master Detective |
| Hints Data | `src/data/hints.json` | 3-tier hint definitions & Charm costs |
| Journey Nodes | `src/data/journeyNodes.json` | 12 journey case nodes across 4 tiers |
| Mascot Lines | `src/data/mascotLines.json` | Agent Hoot dialogue per mood & event |
| Persistence Service | `src/services/storageService.ts` | LocalStorage save/load + `CloudSaveAdapter` stub |
| Billing Service | `src/services/billingService.ts` | Mock instant-unlock store (swap for Play Billing/RevenueCat) |
| Ad Service | `src/services/adService.ts` | Mock rewarded/interstitial ad countdown flow |
| Hearts Service | `src/services/heartsService.ts` | 5-heart energy + 25-min passive regen timer |
| Streak Service | `src/services/streakService.ts` | Daily streak, Streak Freeze, mascot mood engine |
| Game Engine | `src/services/gameEngine.ts` | Session builder, Haversine pin-drop, XP/rank, charm drops |
| Sound Service | `src/services/soundService.ts` | Web Audio API synthesized SFX + mute state (`playClick`, `playNodePop`, etc.) |
| Audio Service | `src/services/audioService.ts` | Legacy re-export alias over `soundService.ts` |
| Journey Service | `src/services/journeyService.ts` | Journey node lookups + lock/active/completed status |
| App State Context | `src/context/GameContext.tsx` | Unified state, heart ticker, modals, shop, audio |
| World Map Utils | `src/utils/worldMapData.ts` | Memoized `world-atlas` TopoJSON parser & silhouettes |
| Mascot SVG | `src/components/ui/MascotSvg.tsx` | Flat-vector Agent Hoot owl with 4 animated moods |
| Tactile Button | `src/components/ui/TactileButton.tsx` | Chunky 3D pressable button (6 variants, spring physics) |
| Flag Icons | `src/components/ui/FlagIcon.tsx` | Vector flags utilizing `country-flag-icons` |
| Charm Artwork | `src/components/ui/CharmArtwork.tsx` | Multi-layer SVG artwork for all 10 charms |
| Top HUD | `src/components/layout/TopHud.tsx` | Hearts + timer, Charms, Gold, Streak, Audio toggle |
| Bottom Nav | `src/components/layout/BottomNav.tsx` | Thumb-friendly Play / Map / Passport / Shop tabs |
| Ad Modal | `src/components/modals/AdModal.tsx` | Simulated 3s rewarded video countdown |
| Out of Hearts Modal | `src/components/modals/OutOfHeartsModal.tsx` | Wait / Ad / Charms / VIP heart recovery |
| Home / Play Hub | `src/components/home/PlayHub.tsx` | Mascot hero, pinned charm, XP bar, journey path |
| Journey Path | `src/components/home/JourneyPath.tsx` | Winding Passport Journey Path with tier banners & connectors |
| Journey Node | `src/components/home/JourneyNode.tsx` | Completed / active / locked 3D case node button |
| Node Preview | `src/components/home/NodePreviewCard.tsx` | Bouncy case preview sheet with START button |
| World Map SVG | `src/components/map/WorldMapSvg.tsx` | Interactive pan/zoom map (`explore`, `country_select`, `pin_drop`) |
| Map Helpers | `src/components/map/mapHelpers.ts` | Coordinate transformations & distance calcs |
| Country Silhouette | `src/components/map/CountrySilhouette.tsx` | Radar-styled country outline with optional rotation |
| Map Explorer Tab | `src/components/map/MapExplorerTab.tsx` | Stamped world progress + country dossier drawer |
| Case Session | `src/components/game/CaseSession.tsx` | 5-question gameplay loop, timer, scoring, particles |
| Case Header | `src/components/game/CaseHeader.tsx` | Progress tracker, Timer, Exit control |
| Option Grid | `src/components/game/OptionGrid.tsx` | Multiple choice selector with hide states |
| Feedback Drawer | `src/components/game/FeedbackDrawer.tsx` | Result sheet with rewards & explanations |
| Particles | `src/components/game/ConfettiBurst.tsx` | Burst animation for successful unlocks |
| Question Visual | `src/components/game/QuestionVisual.tsx` | Renders flag trap, visa cipher, silhouette, or map |
| Hint Bar | `src/components/game/HintBar.tsx` | 50/50, Detective Clue, Second Chance controls |
| Stamp Slam Overlay | `src/components/game/StampSlamOverlay.tsx` | Circular passport ink slam + particle burst |
| Case Summary Modal | `src/components/game/CaseSummaryModal.tsx` | Results, XP gain, rank-up & Charm reveal box |
| Passport Tab | `src/components/passport/PassportTab.tsx` | Segmented switch: Passport Book / Charm Vault |
| Passport Book | `src/components/passport/PassportBook.tsx` | Digital passport header + circular ink stamps grid |
| Charm Vault | `src/components/passport/CharmVault.tsx` | Rarity filter + 10 charm tiles (locked silhouettes) |
| Charm Inspector | `src/components/charms/CharmInspectorModal.tsx` | Safe `.glb` magic-byte probe + dual-mode viewer |
| 3D GLB Viewer | `src/components/charms/CharmModel3D.tsx` | Lazy Three.js/R3F 360° orbit + rim lights |
| 3D Foil Fallback | `src/components/charms/CharmFoilCard.tsx` | Pointer-reactive tilt enamel card + glare shimmer |
| Shop Tab | `src/components/shop/ShopTab.tsx` | VIP Pass, Remove Ads, Gold packs, utility counter |
| Unlock Modal | `src/components/shop/UnlockModal.tsx` | Purchase celebration popup |
| App Root | `src/App.tsx` | Shell composition, tab routing, modal host |
| Main Entry | `src/main.tsx` | React root bootstrap |
| Vite Env Types | `src/vite-env.d.ts` | Client & CSS module type declarations |
