# City Detective — Free AI 3D Charm Prompts & Drop Guide

Drop your generated `.glb` files directly into `public/assets/charms/` using the **exact filenames** below. City Detective automatically detects valid `glTF` binary headers (`glTF` magic bytes) and upgrades the Charm Inspector from the CSS 3D Foil Card to an interactive 360° Three.js studio turntable—**zero code changes required**.

## Shared Style Guide & Optimization Targets
- **Aesthetic:** Stylized collectible enamel/metallic travel charm badge, thick chamfered beveled rim, toy-like tactile proportions, clean studio PBR materials (metallic + subtle satin enamel).
- **Framing:** Single isolated object centered on a plain solid white or neutral gray background. No hands, no stands, no text watermarks, no floor shadow clutter.
- **Mesh Target:** Watertight manifold mesh, **< 15,000 triangles** per model.
- **Texture & File Size Target:** 512px–1024px embedded PBR textures (`baseColor`, `metallicRoughness`, optional `normal`). Final `.glb` **under 1–2 MB**.
- **Orientation:** Front-facing along `+Z`, upright along `+Y`, centered at origin `(0,0,0)`.
- **Free AI Tools:** Tripo AI, Meshy AI, or Hunyuan3D (export as `.glb`).
- **Optional Compression CLI (glTF-Transform):**
  ```bash
  npx @gltf-transform/cli optimize input.glb public/assets/charms/<filename>.glb --texture-compress webp --texture-size 1024
  ```

---

## Common Charms (Silver Enamel)

### 1. Magnifying Glass
- **Target File:** `public/assets/charms/magnifying_glass.glb`
- **Prompt:** `Stylized 3D collectible detective magnifying glass pin badge, brushed silver enamel bezel, clear tinted teal glass lens with subtle rim bevel, dark walnut-navy wrapped handle, tiny brass collar rivet, clean toy-badge proportions, watertight low-poly game asset, PBR metallic and enamel materials, isolated centered on plain white background, no stand, no text`

### 2. Brass Compass
- **Target File:** `public/assets/charms/brass_compass.glb`
- **Prompt:** `Stylized 3D collectible vintage pocket compass charm, brushed silver-brass circular casing with hinged top bail ring, raised cardinal N E S W dial, deep midnight-navy enamel face, crisp warm gold and coral red compass needle, chunky beveled edges, watertight low-poly game asset, PBR studio materials, isolated centered on plain white background, no stand, no text`

### 3. Airplane Ticket
- **Target File:** `public/assets/charms/airplane_ticket.glb`
- **Prompt:** `Stylized 3D collectible boarding pass enamel pin badge, rounded metallic silver rectangular frame with semicircular side ticket notches, cream and passport-teal enamel surface bands, raised miniature airplane silhouette and barcode relief bars, thick chamfered toy-badge profile, watertight low-poly game asset, isolated centered on plain white background, no stand, no readable text`

---

## Rare Charms (Country Icons)

### 4. Tokyo Torii Gate
- **Target File:** `public/assets/charms/tokyo_torii.glb`
- **Prompt:** `Stylized 3D collectible Tokyo Torii gate souvenir charm, vibrant vermilion-coral lacquered enamel pillars with upturned top lintel beams, brushed dark bronze cap trim, tiny gold center plaque, rounded stone pedestal bases fused into one watertight piece, miniature metallic toy-pin proportions, low-poly game asset, PBR enamel and metal, isolated centered on plain white background, no ground plane`

### 5. Paris Croissant & Tower Pin
- **Target File:** `public/assets/charms/paris_croissant_tower.glb`
- **Prompt:** `Stylized 3D collectible Paris enamel pin charm combining a sleek miniature warm-gold Eiffel Tower silhouette layered behind a plump golden-brown glossy croissant at the base, thin champagne-gold metallic border ring connecting both shapes into one watertight solid badge, crisp beveled edges, low-poly game asset, PBR materials, isolated centered on plain white background, no text`

### 6. London Phone Booth
- **Target File:** `public/assets/charms/london_phone_booth.glb`
- **Prompt:** `Stylized 3D collectible classic London red telephone box charm, glossy coral-red enamel body, domed roof with recessed crown emblem, chunky silver-framed grid windows filled with frosted pale teal glass, thick dark-navy beveled plinth fused to base, charming miniature toy-badge proportions, watertight low-poly game asset, PBR glossy enamel and chrome, isolated centered on plain white background, no text`

### 7. Istanbul Galata Emblem
- **Target File:** `public/assets/charms/istanbul_galata.glb`
- **Prompt:** `Stylized 3D collectible Istanbul Galata Tower emblem charm, cylindrical warm limestone-toned enamel tower with tiny arched balcony windows, pointed metallic teal-slate conical roof crowned by a tiny gold finial, crescent navy-blue enamel collar arc wrapping the base, chunky beveled souvenir pin proportions, watertight low-poly game asset, PBR materials, isolated centered on plain white background, no text`

---

## Epic Charms (Metallic Holo)

### 8. Holo Passport Seal
- **Target File:** `public/assets/charms/holo_passport_seal.glb`
- **Prompt:** `Stylized 3D collectible official passport wax-and-metal seal medallion, scalloped iridescent teal-to-violet metallic outer ring, raised midnight-navy inner disk with embossed miniature globe latitude lines and star rivets, beveled double rim, premium sci-fi detective badge aesthetic, watertight low-poly game asset, PBR anisotropic holographic metal finish, isolated centered on plain white background, no text`

### 9. Stealth Agent Badge
- **Target File:** `public/assets/charms/stealth_agent_badge.glb`
- **Prompt:** `Stylized 3D collectible secret agent shield badge charm, angular matte obsidian-navy hexagon shield framed in glowing cyan-teal anodized trim and brushed titanium bevels, central raised stylized owl-eye wing emblem in warm gold, sleek beveled back, premium collectible pin proportions, watertight low-poly game asset, PBR metallic and matte enamel, isolated centered on plain white background, no text`

---

## Legendary Charm (Gold Animated)

### 10. Golden Spinning Globe
- **Target File:** `public/assets/charms/golden_spinning_globe.glb`
- **Prompt:** `Stylized 3D collectible luxury golden armillary globe trophy charm, glossy 24k brushed gold continents embossed on a deep sapphire-navy metallic sphere, intersecting tilted gold meridian orbital rings floating tightly connected via tiny axis pins, gleaming diamond-shaped north star finial at the top, chunky iconic low-poly collectible game asset, PBR polished gold and deep enamel, isolated centered on plain white background, no stand, no text`

---

## Checklist Before Shipping
1. Rename exported files to match the exact filenames above (`magnifying_glass.glb` … `golden_spinning_globe.glb`).
2. Confirm every `.glb` is under 2 MB and centered at the origin.
3. Open **Passport → Charm Vault → Tap Charm** in City Detective; the badge beneath the viewer will flip automatically from `Enamel Foil Preview` to `3D GLB Model Active`.
