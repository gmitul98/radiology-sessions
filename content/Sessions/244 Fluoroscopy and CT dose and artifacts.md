---
type: session
n: 244
date: 2027-11-23
day: Tue
id: M395
system: Physics
topics: ["Fluoroscopy", "CT"]
parts: [B652, B653]
minutes: 9
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: Fluoroscopy and CT dose and artifacts

Session 244 of 398 · Tue Nov 23, 2027 · ~9 min · Notes: [[Physics - Physics quick review#5. Fluoroscopy|Fluoroscopy]] · [[Physics - Physics quick review#6. CT|CT physics]]

> Tick **done** in the properties when finished ([[Core Curriculum Home|session log]]).

---

## Fluoroscopy

- Continuous fluoro ~1–5 mA (typ. 3 mA); ~0.01 µGy/frame at detector (~500× fewer photons than CXR)
- Entrance air kerma limit: **100 mGy/min**; high-level mode (audible/visual alarm) **200 mGy/min** (CR rounding; FDA exact 88 / 176)
- Typical skin dose 10–30 mGy/min; at high-level max → **2 Gy erythema in ~10 min**; large patients highest risk
- **Electronic magnification**: halve FOV → image 4× dimmer → AEC raises skin dose ~4×; 10 → 7 cm ≈ 2×

| Change | Dose | Why |
| --- | --- | --- |
| ↑ source-to-skin distance | ↓ | Inverse square |
| Add filtration | ↓ | Removes soft photons |
| Remove grid (peds) | ↓ | No Bucky factor; more scatter |
| Collimate | ↓ | Less tissue, less scatter |
| Pulsed fluoro, last-image hold | ↓ | Fewer frames |
| Dose spreading (move beam) | ↓ peak skin | More skin area |
| Magnification | ↑ (up to 4×) | AEC compensation |
| Large patient | ↑ | AEC raises output |

> [!tip] Crack the Core
> Only other federal dose rule: mammography **phantom** under 3 mGy/image with grid; no individual patient limit

---

## CT

- Rotating fan beam; reconstruct µ per pixel
- **HU = 1000 × (µ − µwater)/µwater**; water 0, air −1000; 10 HU = 1%; GM vs WM ~0.5%; 2× water = +1000

| Quantity | Formula | Unit | Meaning |
| --- | --- | --- | --- |
| CTDIw | ⅔ periphery + ⅓ center | mGy | One rotation, phantom (16 cm head reads higher than 32 cm body) |
| CTDIvol | CTDIw / pitch | mGy | Volume average; length-independent |
| DLP | CTDIvol × length | mGy·cm | Best for risk |
| Effective dose | DLP × k | mSv | Whole-body estimate |

- Pitch under 1 → overlap, more dose; over 1 → gaps, less dose
- k (CR): head 0.0023, neck 0.0054, chest 0.019, abdomen/pelvis 0.017, legs 0.0008
- Other tables (AAPM 96): chest 0.014, abdomen/pelvis 0.015
- Example: DLP 900 × 0.017 ≈ 15 mSv
- ACR CTDIvol reference: adult head 75, adult abdomen 25, peds abdomen 20 mGy

| Exam | mSv |
| --- | --- |
| Knee XR | 0.005 |
| PA + lat CXR | 0.1 |
| Mammogram | 0.4 |
| Head CT | 2 |
| Chest CT | 7 |
| Abdomen CT | 8 |
| TIPS | ~100 |

> [!tip] Crack the Core
> Pseudoenhancement: rise under 10 HU ≠ enhancement; mostly small cysts, rare over 1.5 cm

> [!tip] Crack the Core
> Lipiodol beam hardening after chemoembolization can hide residual tumor at margins

---

## Lookalikes: CT artifacts

| Image | Dx | Discriminator |
| --- | --- | --- |
| — | **Beam hardening** | Dark streaks between dense objects (posterior fossa), cupping; fix: filtration, correction, dual energy |
| — | **Metal streak** | Bright/dark rays from metal; MAR, higher kV, dual energy |
| — | **Photon starvation** | Horizontal streaky noise (shoulders); tube current modulation |
| — | **Partial volume** | Wrong HU, soft edges, fake cyst enhancement; thinner slices |
| — | **Motion** | Blur, doubled edges; breath hold, gating |
| — | **Ring** | Concentric rings; miscalibrated/failed detector (3rd gen) |

---

## Check yourself

> [!question]- FOV 10 → 5 cm: skin dose?
> ~4× higher

> [!question]- Time to erythema threshold at high-level max?
> ~10 min (200 mGy/min → 2 Gy)

> [!question]- Two dose cuts without changing FOV?
> Distance, filtration, grid removal, collimation, pulsed fluoro/last-image hold

> [!question]- CTDIvol 15 mGy over 40 cm abdomen: DLP and E?
> 600 mGy·cm; ~10 mSv

> [!question]- CT dose metric best for risk?
> DLP (includes length)

> [!question]- Small renal cyst 8 → 15 HU. Enhancing?
> No (under 10 HU; pseudoenhancement)
