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
| Design Tokens | `tailwind.config.js` | Sunlit Travel Journal palette, fonts, shadows, animations |
| Global CSS | `src/index.css` | Cartographic grid, tactile cards, foil shimmer, shake |
| Domain Types | `src/types/game.ts` | Shared TypeScript interfaces and enums |
| i18n Types | `src/types/i18n.ts` | `LocaleCode`, `SupportedLocale`, `LocalizedQuestionFields` |
| Questions Data | `src/data/questions.json` | 64 questions across 6 units / 4 difficulty tiers |
| UI Locales | `src/data/locales/ui.json` | Localized UI strings for 8 languages (EN/TR/ES/DE/FR/PT/JA/KO) |
| Question Locales | `src/data/locales/questions_*.json` | Lazy-loaded 64-question translations (`tr`, `es`, `de`, `fr`, `pt`, `ja`, `ko`) |
| Countries Data | `src/data/countries.json` | ISO alpha-2 & numeric IDs, coords, passport metadata |
| Charms Data | `src/data/charms.json` | 10 collectible charms across 4 rarities + `.glb` paths |
| Ranks Data | `src/data/ranks.json` | 6 rank tiers from Tourist to Master Detective |
| Hints Data | `src/data/hints.json` | 3-tier hint definitions & Charm costs |
| Journey Nodes | `src/data/journeyNodes.json` | 30 journey case nodes across 6 units |
| Mascot Lines | `src/data/mascotLines.json` | Agent Hoot dialogue per mood & event |
| Persistence Service | `src/services/storageService.ts` | LocalStorage save/load + `CloudSaveAdapter` stub |
| Billing Service | `src/services/billingService.ts` | Mock instant-unlock store (swap for Play Billing/RevenueCat) |
| Ad Service | `src/services/adService.ts` | Mock rewarded/interstitial ad countdown flow |
| Hearts Service | `src/services/heartsService.ts` | 5-heart energy + 25-min passive regen timer |
| Streak Service | `src/services/streakService.ts` | Daily streak, Streak Freeze, mascot mood engine |
| Game Engine | `src/services/gameEngine.ts` | Session builder, Haversine pin-drop, XP/rank, charm drops |
| i18n Service | `src/services/i18nService.ts` | Locale registry, `t()` lookup & lazy question pack loader |
| Confetti Service | `src/services/confettiService.ts` | `canvas-confetti` bursts for combos, victory & chest unlocks |
| Notification Service | `src/services/notificationService.ts` | Owl reminders scheduling & Android widget bridge sync |
| Sound Service | `src/services/soundService.ts` | Web Audio API synthesized SFX, combo chime scaling + mute state |
| Audio Service | `src/services/audioService.ts` | Legacy re-export alias over `soundService.ts` |
| Journey Service | `src/services/journeyService.ts` | Journey node lookups + lock/active/completed status |
| App State Context | `src/context/GameContext.tsx` | Unified state, heart ticker, quests, locale, modals, shop, audio |
| World Map Utils | `src/utils/worldMapData.ts` | Memoized `world-atlas` TopoJSON parser & silhouettes |
| Mascot SVG | `src/components/ui/MascotSvg.tsx` | Flat-vector Agent Hoot owl with 4 animated moods |
| Tactile Button | `src/components/ui/TactileButton.tsx` | Chunky 3D pressable button (6 variants, spring physics) |
| Flag Icons | `src/components/ui/FlagIcon.tsx` | Vector flags utilizing `country-flag-icons` |
| Charm Artwork | `src/components/ui/CharmArtwork.tsx` | Multi-layer SVG artwork for all 10 charms |
| Top HUD | `src/components/layout/TopHud.tsx` | Hearts + timer, Charms, Gold, Streak, Language, Reminders, Audio |
| Bottom Nav | `src/components/layout/BottomNav.tsx` | Thumb-friendly Play / Map / Passport / Shop tabs |
| Ad Modal | `src/components/modals/AdModal.tsx` | Simulated 3s rewarded video countdown |
| Out of Hearts Modal | `src/components/modals/OutOfHeartsModal.tsx` | Wait / Ad / Charms / VIP heart recovery |
| Language Modal | `src/components/modals/LanguageModal.tsx` | 8-language selector modal with flag icons |
| Reminders Modal | `src/components/modals/RemindersModal.tsx` | Owl reminder toggle, time & test notification controls |
| Home / Play Hub | `src/components/home/PlayHub.tsx` | Nudge banner, streak & quest widgets, 6-unit journey path |
| Nudge Banner | `src/components/home/NudgeBanner.tsx` | Agent Hoot unfinished-case resume & daily prompt banner |
| Streak Widget | `src/components/home/StreakWidget.tsx` | 7-day flame strip, rank title & XP progress widget |
| Daily Quests Widget | `src/components/home/DailyQuestsWidget.tsx` | Daily quest targets with live progress bars |
| Journey Path | `src/components/home/JourneyPath.tsx` | Winding 6-unit 30-node path with chests & unit headers |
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
| Android Widget Provider | `android/app/src/main/java/com/citydetective/app/CityDetectiveWidgetProvider.java` | Home screen AppWidget rendering streak, quest & CTA |
| Android Widget Bridge | `android/app/src/main/java/com/citydetective/app/WidgetBridgePlugin.java` | Capacitor plugin syncing JS progress to widget SharedPreferences |
| Android Widget Layout | `android/app/src/main/res/layout/widget_city_detective.xml` | Native home screen widget UI layout |
| Android Widget BG | `android/app/src/main/res/drawable/widget_bg.xml` | Rounded card background drawable for widget |
| Android Widget Button BG | `android/app/src/main/res/drawable/widget_btn_bg.xml` | CTA button background drawable for widget |
| Android Widget Streak BG | `android/app/src/main/res/drawable/widget_streak_bg.xml` | Streak pill background drawable for widget |
| Android Widget Info | `android/app/src/main/res/xml/city_detective_widget_info.xml` | AppWidgetProvider metadata (size, update interval) |
| APK Release Workflow | `.github/workflows/build-apk.yml` | GitHub Actions build & publish `CityDetective-v2.0.0.apk` |
