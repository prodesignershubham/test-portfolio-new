# Interactive Scene Technical Asset Audit & Requirement Document

**Source Illustrations:** `1024×576` (16:9), elevated isometric / three-quarter architectural perspective.  
**Art Style:** Detailed anime/cel-shaded character & prop rendering over painterly studio-quality background art with dappled foliage shadows and water caustics.  
**Asset Root:** `public/assets/scene/` (registry at `public/assets/scene/manifest.json`)

---

## 1. Key Technical Findings from Day/Night Analysis

1. **Pixel-Locked Base Geometry:** Structural diff analysis (`masks/day-night-diff-mask.png`) confirms that the house architecture, tatami room furniture, engawa deck, boulders, potted plants, 5 koi fish, 2 turtles, phone, Polaroid camera, closed notebook, and tablet are **100% pixel-aligned** between Day and Night.
2. **State Transitions Between Day & Night:**
   - **Developer:** Sitting meditating on engawa (`Day`) → Sleeping on futon inside tatami room (`Night`).
   - **Shark-Hoodie Cat:** Sitting upright on engawa (`Day`) → Curled up sleeping beside futon (`Night`).
   - **Iced Tea Glass:** Filled with amber iced tea (`Day`) → Empty clear glass (`Night`).
   - **Journal + Pen:** Open white pages (`Day`) → Closed dark cover (`Night`).
   - **Tatami Andon Lantern:** Unlit (`Day`) → Warm glowing amber light (`Night`).
   - **Atmosphere:** Warm sunlit dappled shadows (`Day`) → Cool moonlit shadows, glowing fireflies, and specular stream highlights (`Night`).
3. **Watermark:** Both source images contain a 4-point star watermark in the bottom-right corner (`x: 956..1006, y: 514..564`) over ferns/moss. Requires clean-plate inpainting.

---

## 2. Asset Categorization & Inventory

### A. Available (Ready in `public/assets/scene/`)
| Asset Name | Path | Dimensions | Format | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `scene-day-master` | `masters/scene-day-master.png` | `1024×576` | PNG (24-bit) | Lossless master plate (Day, full source resolution) |
| `scene-night-master` | `masters/scene-night-master.png` | `1024×576` | PNG (24-bit) | Lossless master plate (Night, full source resolution) |
| `reference-crops` (23 crops) | `crops/{characters,props,wildlife,environment}/*.png` | Exact `1:1` bounds | PNG (24-bit) | Pixel-exact reference crops for segmentation & external generation |

### B. Can Be Generated Programmatically (Completed & Verified)
| Asset Name | Path | Dimensions | Format | Technical Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `water-mask` | `masks/water-mask.png` | `1024×576` | PNG (Grayscale) | Isolates stream & cascade surface from boulders/deck |
| `water-flow-map` | `maps/water-flow-map.png` | `1024×576` | PNG (RG-Vector) | Directional UV advection along stream spine + cascade speed boost |
| `caustics-tile` | `maps/caustics-tile.png` | `512×512` | PNG (Seamless) | Periodic Voronoi `F2-F1` caustic network for additive water shimmer |
| `perlin-noise-tile` | `maps/perlin-noise-tile.png` | `512×512` | PNG (Seamless RGB) | 3-channel fBm noise for foliage wind sway, water ripples & firefly drift |
| `depth-map` | `masks/depth-map.png` | `1024×576` | PNG (Grayscale) | Smoothed 2.5D depth planes for subtle mouse-parallax displacement |
| `collision-hit-mask-day` | `masks/collision-hit-mask-day.png` | `1024×576` | PNG (Indexed RGB) | O(1) pixel-accurate hover/click hit-testing (Day state) |
| `collision-hit-mask-night` | `masks/collision-hit-mask-night.png` | `1024×576` | PNG (Indexed RGB) | O(1) pixel-accurate hover/click hit-testing (Night state) |
| `night-emissive-mask` | `masks/night-emissive-mask.png` | `1024×576` | PNG (RGB) | Isolates tatami lantern, fireflies & cascade highlights (watermark excluded) |
| `day-night-diff-mask` | `masks/day-night-diff-mask.png` | `1024×576` | PNG (Grayscale) | Normalized structural/state delta between Day and Night |

### C. Can Be Extracted (Hard-Edge Props — Requires Clean Surface Behind for Pickup)
These props have crisp silhouettes and can be cleanly extracted as transparent PNGs, **but** interactive pickup/lift requires inpainted engawa wood planks underneath (`bg-engawa-props-clean-day` / `bg-engawa-props-clean-night`):
1. **`prop-phone`** (`382, 348, 32×26`) — Smartphone on engawa.
2. **`prop-polaroid`** (`412, 344, 48×44`) — Blue/white instant camera on engawa.
3. **`prop-notebook-closed`** (`410, 390, 58×46`) — Dark notebook with elastic strap.
4. **`prop-tablet`** (`506, 344, 62×44`) — Digital tablet on engawa.
5. **`tatami-lantern-lit` / `tatami-lantern-unlit`** (`76, 176, 44×58`) — Paper *andon* lantern.

### D. Requires Manual Refinement (Segmentation, Multi-Part Rigging & Edge Cleanup)
Because these elements overlap dappled leaf shadows, fine foliage, translucent glass, or semi-transparent water caustics, they require SAM2 / manual pen-tool masking, edge decontamination, and multi-layer separation for rigging/animation:
1. **`character-day-rig-layers`** (`422, 152, 152×218`) — Transparent layered cutout of meditating developer split into: `head` (with neck pivot), `torso` (breathing mesh), `left_arm`, `right_arm`, and `legs_base` so 2D skeletal/mesh breathing and head micro-sway do not tear limbs.
2. **`character-night-rig-layers`** (`356, 174, 126×112`) — Transparent layered cutout of sleeping developer split into: `head_pillow` and `torso_blanket` (for gentle breathing deformation).
3. **`cat-shark-day-rig-layers`** (`562, 236, 64×100`) — Transparent layered cutout of sitting cat split into: `body_sitting`, `head_hoodie`, `left_ear`, `right_ear`, `tail`, and `dorsal_fin` for 2D puppet rigging (ear twitch, tail wag, bounce).
4. **`cat-shark-night-rig-layers`** (`412, 236, 66×46`) — Transparent cutout of curled sleeping cat (`body_curled` + `ears`).
5. **`prop-glass-shell-and-liquid`** (`378, 392, 32×48`) — Separate **empty clear glass shell** (semi-transparent alpha with specular highlights) and **amber iced-tea liquid fill** (cropped/masked internal volume) so liquid level and slosh/ripple can animate independently.
6. **`prop-journal-states`** (`454, 374, 58×44`) — Clean transparent cutouts of `journal-open` (Day), `journal-closed` (Night), and `pen-separate` so the pen lifts/rests cleanly during book opening.
7. **`shoji-sliding-door`** (`205, 95, 165×270`) — Isolated transparent/semi-translucent sliding wooden lattice shoji door panel (Day & Night lighting variants) for horizontal slide interaction.
8. **`prop-bonsai-alpha`** (`176, 354, 102×118`) — Transparent PNG of bonsai tree & tray (fine leaf cluster edges for wind sway).
9. **`turtle-1-alpha`** (`710, 478, 58×44`) & **`turtle-2-alpha`** (`468, 530, 38×36`) — Transparent cutouts (body + head) for head-bob / shell-tuck interaction.
10. **`overhead-maple-canopy-alpha`** (`340, 0, 684×175`) — Layered foreground maple branch & leaves for independent wind sway and foreground parallax.

### E. Requires External Image Generation (Clean Plates, Occluded Surfaces, Procedural Fish & Visual States)
Programmatic tools cannot reliably hallucinate occluded wood planks, hidden tatami room interiors behind sliding doors, streambed pebbles beneath painted koi, or new poses while preserving the exact brushstroke style.

---

## 3. Consolidated External Image-Generation Requirements

| # | Asset Name | Purpose & Interaction | Reference Region (`1024×576`) | Required Dimensions | Format | Perspective | Transparency |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `bg-engawa-clean-day` | **Character Rigging & Object Pickup:** Clean engawa planks without developer, cat, or any desk props (phone, camera, glass, notebooks, tablet) so every object can lift/hover/animate cleanly | `340, 140, 310×320` | `620×640` (2×) or `310×320` | PNG | Elevated 3/4 isometric | Opaque patch (matches `scene-day-master`) |
| 2 | `bg-engawa-props-clean-night` | **Object Pickup (Night):** Clean night engawa planks without desk props (phone, camera, empty glass, notebooks, tablet) | `360, 330, 225×120` | `450×240` (2×) or `225×120` | PNG | Elevated 3/4 isometric | Opaque patch (matches `scene-night-master`) |
| 3 | `bg-tatami-clean-night` | **Character Rigging (Night):** Clean tatami & futon/floor area without sleeping developer or curled cat | `340, 160, 170×150` | `340×300` (2×) or `170×150` | PNG | Elevated 3/4 isometric | Opaque patch (matches `scene-night-master`) |
| 4 | `bg-shoji-interior-day` & `bg-shoji-interior-night` | **Window / Shoji Door Movement:** Occluded tatami room interior (floor, wall, edge of chabudai table/cushion) revealed when the left-center shoji door (`205, 95, 165×270`) slides open | `205, 95, 165×270` | `330×540` (2×) or `165×270` | PNG | Elevated 3/4 isometric | Opaque patch |
| 5 | `prop-journal-half-open` | **Book Opening:** Intermediate half-open sketchbook transition state between `journal-closed` and `journal-open` | `454, 374, 58×44` | `232×176` (4× for crisp UI zoom) | PNG (RGBA) | Elevated 3/4 | **Yes (Transparent)** |
| 6 | `tatami-lamp-light-spill` | **Lamp Lighting:** Isolated warm radial light-spill / illumination map for the tatami room interior (table, cushion, tatami, inner wall) when the *andon* lantern is toggled ON in Day or Night | `50, 100, 210×250` | `420×500` (2×) or `210×250` | PNG (RGBA) | Elevated 3/4 | **Yes (Additive/Soft Alpha)** |
| 7 | `bg-stream-clean-day` & `bg-stream-clean-night` | **Procedural Fish Swimming:** Clean streambed & water with all 5 koi fish removed so procedural fish swim freely along splines | `450, 380, 240×160` | `480×320` (2×) or `240×160` | PNG | Elevated 3/4 isometric | Opaque patch |
| 8 | `koi-neutral-bodies` (5 variants) | **Procedural Fish Swimming:** 5 straight-spine neutral top-down/3-4 koi body assets intended for **procedural skeletal or spline sine-wave deformation** (NO predefined frame-by-frame swim animations) | `crops/wildlife/koi-{1..5}-day.png` | `256×128` per fish | PNG (RGBA) | Top-down 3/4 | **Yes (Transparent)** |
| 9 | `bg-corner-clean-day` & `bg-corner-clean-night` | **Watermark Removal:** Clean bottom-right mossy fern/rock without Gemini watermark | `940, 500, 84×76` | `168×152` (2×) or `84×76` | PNG | Elevated 3/4 isometric | Opaque patch |
| 10 | `character-day-alt-states` | **Character Rigging:** Blinking / eyes-open smiling / subtle wave states for meditating developer | `crops/characters/character-day-sitting.png` | `304×436` (2×) | PNG (RGBA) | Elevated 3/4 | **Yes (Transparent)** |
| 11 | `cat-shark-alt-states` | **Cat Rigging:** Blinking, meowing, and paw-raise reaction sprites for shark-hoodie cat | `crops/characters/cat-shark-day-sitting.png` | `128×200` (2×) | PNG (RGBA) | Elevated 3/4 | **Yes (Transparent)** |

---

### Ready-to-Use Image-Generation Prompts

1. **`bg-engawa-clean-day` & `bg-engawa-props-clean-night` (Inpainting Prompt)**
   > *Inpaint the masked area where the seated man, cat, and small desk items (phone, camera, glass, notebooks, tablet) were removed. Continue the weathered Japanese wooden engawa veranda planks seamlessly along the exact diagonal perspective, preserving the warm golden-hour dappled maple leaf sunlight (day) / cool moonlit shadows (night), fine wood grain, and anime painterly background style. No characters or objects on the planks.*

2. **`bg-tatami-clean-night` (Inpainting Prompt)**
   > *Inpaint the masked area inside the Japanese tatami room at night. Continue the woven green-gold tatami mat grid lines and dark wooden threshold seamlessly, lit by soft cool moonlight from the doorway and subtle warm ambient bounce from the left room. Painterly anime background art style, no sleeping person or cat.*

3. **`bg-shoji-interior-day` & `bg-shoji-interior-night` (Occluded Interior Prompt)**
   > *Generate the interior of the Japanese tatami room revealed behind the sliding shoji door in the reference image (`205, 95, 165×270`). Continue the woven tatami mats, dark wooden floor trim, lower wooden shelving/wall, and soft interior lighting matching the adjacent open window on the left. Exact elevated 3/4 isometric perspective, painterly anime background style, no sliding door frame.*

4. **`prop-journal-half-open` (Book Opening Intermediate State)**
   > *A small Japanese sketchbook/journal half-open at a 45-degree angle with cream pages lifting, matching the exact style, size, and elevated 3/4 perspective of the open and closed notebooks on the engawa in the reference image. Clean anime cel-shaded prop style, isolated on a transparent background, no pen, no drop shadow.*

5. **`tatami-lamp-light-spill` (Lantern Illumination Layer)**
   > *Isolated warm amber-orange paper lantern light spill and soft radial glow matching the lit tatami room in the nighttime reference (`50, 100, 210×250`), rendered on a transparent/black additive layer without the underlying furniture geometry so it can be blended over the unlit room.*

6. **`bg-stream-clean-day` & `bg-stream-clean-night` (Inpainting Prompt)**
   > *Inpaint the masked koi fish areas in the crystal-clear shallow Japanese stream. Seamlessly continue the submerged river pebbles, moss, and bright turquoise water caustic light patterns (day) / deep moonlit teal water caustics (night). Exact elevated 3/4 perspective, painterly anime background style, no fish.*

7. **`koi-neutral-bodies` (5 Neutral Straight-Spine Koi for Procedural Deformation)**
   > *Five individual Japanese koi fish (1: orange-white kohaku, 2: pale gold yamabuki, 3: orange-white, 4: red-white kohaku, 5: red-white-black sanke) viewed from an elevated top-down 3/4 angle, each oriented horizontally facing right in a completely straight, symmetric neutral body pose (no spine curve or tail bend) designed for procedural skeletal/spline sine-wave deformation in WebGL. Clean anime cel-shaded + painterly illustration style matching the reference, isolated on a transparent background, no water caustics or shadows.*

8. **`bg-corner-clean-day` & `bg-corner-clean-night` (Watermark Removal Inpainting Prompt)**
   > *Remove the four-point star watermark in the bottom-right corner. Seamlessly reconstruct the mossy forest rocks, fern fronds, and shaded stream bank foliage matching the surrounding painterly anime brushwork and lighting.*

9. **`character-day-alt-states` & `cat-shark-alt-states` (Expression/Reaction Sheets)**
   > *Anime character expression sheet matching the exact reference man (short dark hair, neatly trimmed beard, white t-shirt with small red chest logo, thin gold chain): (1) eyes open gentle smile, (2) peaceful blink, (3) slight head tilt. And companion tuxedo cat in blue shark onesie hoodie: (1) happy purr, (2) tiny meow, (3) playful paw raise. Elevated 3/4 perspective, isolated on transparent background.*
