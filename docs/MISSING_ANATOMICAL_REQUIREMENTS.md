# Batch 02 — Missing Anatomical Parts, Cleanup & Expression Requirements

**Coordinate Basis:** `1024×576` (elevated 3/4 isometric perspective, top-left origin).  
**Art Style:** Anime/cel-shaded character rendering with warm golden dappled sunlight (`Day`) and cool moonlit + warm interior bounce (`Night`).

---

## 1. Provisional Cutouts Requiring Alpha Edge Cleanup (Manual / SAM2)
Because Batch 01 clean-plate candidates redrew dappled leaf shadows and futon folds around the silhouettes, programmatic background subtraction left minor background fringes on:
1. `character-day-cutout.png` — Dappled shadow perimeter behind hair, left shoulder, and right knee (`152×218`).
2. `cat-day-cutout.png` — Sunlit wood & foliage fringe on left side of hood/body (`64×100`).
3. `character-night-cutout.png` — Blanket-to-futon fold boundary (`126×112`).

---

## 2. Hidden / Occluded Anatomical Parts (Cannot Be Extracted)

| Entity | Missing Part | Reason Hidden | Required Dimensions | Perspective & Lighting | Visual Requirement |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `character-day` | **Neck & Collarbone Patch** | Occluded by chin/jawline | `64×64` RGBA | Elevated 3/4, warm golden skin shading | Skin-tone neck cylinder + t-shirt crew collar + gold chain continuity so `head_neck` can tilt `±5°` without tearing |
| `character-day` | **Occluded Shin / Foot Tips** | Occluded by `prop_polaroid` & `prop_tablet` | `128×96` RGBA | Elevated 3/4, bare feet + dark charcoal pants | Complete cross-legged left/right ankles & toes so character can be layered cleanly above or behind props |
| `character-day` | **Under-Arm Torso Sides** | Occluded by `arm_left` & `arm_right` | `128×128` RGBA | Elevated 3/4, white crew-neck t-shirt | Clean t-shirt side seams & folds behind upper arms if arms swing `> 4°` |
| `character-night` | **Left Cheek / Ear & Pillow Contact** | Buried in futon pillow | `96×96` RGBA | Elevated 3/4, cool moonlit room shading | Required only if `head_sleeping` lifts or turns awake |
| `cat-day` | **Full Extended Tail** | Curled behind right haunch | `64×64` RGBA | Elevated 3/4, black fur with soft rim light | Full curved black cat tail tip-to-base for wide interactive tail wag (`±15°`) |
| `cat-day` | **Raised Front Paw** | Sitting pose has both paws down | `48×48` RGBA | Elevated 3/4, black leg + white paw | Playful raised right paw sprite for click/pet interaction |

---

## 3. Missing Facial Expressions & Interactive States

| Entity | State Name | Purpose | Required Dimensions | Perspective & Style | Visual Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `character-day` | `expr-eyes-open-smile` | Hover / click greeting | `116×136` (2× `head_neck`) RGBA | Elevated 3/4, warm golden dappled sun | Identical short dark hair, beard, skin tone, and head angle; warm brown eyes open looking slightly toward viewer with gentle smile |
| `character-day` | `expr-half-blink` | Natural blink / waking transition | `116×136` (2×) RGBA | Elevated 3/4 | Half-lidded relaxed eyes |
| `cat-day` | `expr-purr-happy` | Pet / click reaction | `116×104` (2× `head_hoodie`) RGBA | Elevated 3/4, blue shark hood | Happy closed `^_^` / curved eyes with subtle blush |
| `cat-day` | `expr-meow-open` | Click / meow reaction | `116×104` (2×) RGBA | Elevated 3/4, blue shark hood | Wide golden eyes, tiny open pink mouth meowing |
| `cat-night` | `expr-sleepy-peek` | Hover wake-up peek | `72×84` (2× `head_hoodie_sleeping`) RGBA | Elevated 3/4, cool moonlight | One eye slightly cracked open peeking out of shark hood |
