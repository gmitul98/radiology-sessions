---
type: session
n: 200
date: 2027-09-22
day: Wed
id: M394
system: Physics
topics: ["Radiography, detectors and image quality", "Mammography"]
parts: [B650, B651]
minutes: 10
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: Radiography detectors, image quality, mammography

Session 200 of 398 · Wed Sep 22, 2027 · ~10 min · Notes: [[Physics - Physics quick review#3. Radiography, detectors and image quality|Radiography and detectors]] · [[Physics - Physics quick review#4. Mammography|Mammography physics]]

> Tick **done** in the properties when finished ([[Core Curriculum Home|session log]]).

---

## Radiography, detectors, image quality

**Scatter and grids**
- Scatter:primary ~5–10:1; scatter ↓ contrast; ↑kV → ↑scatter (Compton)
- ~70% of primary transmitted by grid
- No grid: extremities; often off in peds

| | Grid ratio | Bucky factor |
| --- | --- | --- |
| Definition | Strip height ÷ gap width | Incident ÷ transmitted |
| Radiography | 8–12 | 5–10 |
| Mammography | ~5 | ~2 |
| Higher = | Better cleanup | More dose |

**Beam quality**
- Hard beam = low-energy photons filtered (skin dose without image benefit)
- HVL (mm Al) halves intensity; ↑ with energy
- Mammo ~0.3; radiography ~3 (CR: >2.5 at 80 kVp; FDA new ~2.9); CT ~8–9

**Film**
- OD = log₁₀(incident/transmitted); OD 1 = 10%, 2 = 1%, 3 = 0.1%
- Ideal OD ~1.5 (~5 µGy); base + fog ~0.2
- H&D: toe, linear, shoulder; gamma = max slope; latitude = usable exposure range
- Steep (high contrast, narrow latitude) = mammo; shallow (wide latitude) = chest

**Contrast and blur**
- Contrast: enough photons first; ↓scatter; ↑kV ↓contrast (AEC)
- Collimation ↓ scatter **and** dose
- Blur (no effect on contrast): **focal spot**, **motion**, **receptor thickness**

---

## Mammography

| | Mammo | Radiography |
| --- | --- | --- |
| kV | ~25 | 60–120 |
| Target/filter | Mo or Rh (W + Rh/Ag digital) | W, Al |
| Focal spot | 0.3 contact, 0.1 mag | ~0.6–1.2 |
| Exposure | ~1 s, ~100 mAs | ~50 ms, ~20 mAs |
| Detector kerma | ~200 µGy | ~5 µGy |
| Grid | 5:1, Bucky ~2 | 8–12:1, Bucky 5–10 |
| HVL | 0.3 mm Al | 3 mm Al |
| Heel effect | Cathode to chest wall | Incidental |

- Contrast: low kV, compression, high-gamma film; resolution: thin single screen, small focal spot, compression; noise ↓ with more photons
- **Mo** (K-edge 20 keV): characteristic 17, 19 keV; Mo filter removes low-energy and above-K-edge photons; mean ~17 keV
- **Rh** filter → thicker/denser; Rh/Rh → thicker still
- Compression: uniform thickness, ↓scatter, ↓dose, ↓overlap, ↓motion/focal blur
- Digital: pixel ~80 µm; smallest visible calc ~150 µm; ~24 MB/image; 5 MP monitors
- **Mag** = SID/SOD (65/35 ≈ 1.85); no grid (air gap); 0.1 mm spot; ~70 mAs

> [!tip] Crack the Core
> Grid always except mag (air gap); failed moving grid → fine horizontal lines

> [!tip] Crack the Core
> Phantom 4.2 cm, 50% glandular, <3 mGy/image with grid; no patient limit; ~2 mGy/view, ~8 mGy 4-view; average breast ~6 cm, 15–20% glandular

- CR: 3 mGy "per view per breast"; CTC: phantom only; dense breast may exceed
- Other federal dose rule: fluoroscopy limit

> [!tip] Crack the Core
> MQSA: 3 mo training, 60 h education, 240 exams in last 2 yr (6-mo window); lay letter within 30 d; interpreting physician responsible for QC; FDA enforces

> [!tip] Crack the Core
> Phantom pass: ≥4 fibers, 3 speck groups, 3 masses; 13 lp/mm anode–cathode, 11 lp/mm L–R

> [!tip] Crack the Core
> Audit: recall 5–7% (<10%), 3–8 cancers/1000, PPV1 ~4%; yearly

| QA (screen-film, CTC) | Frequency |
| --- | --- |
| Processor QC, darkroom | Daily |
| Viewbox, phantom | Weekly |
| Repeat analysis | Quarterly |
| Compression, fog, screen-film contrast | Semi-annual |

---

## Lookalikes: detectors

| Image | Dx | Discriminator |
| --- | --- | --- |
| — | **Xenon chamber** | Measures, not imaging |
| — | **CR (BaFBr)** | Cassette; red laser → blue light; 10,000:1 range |
| — | **CsI (indirect)** | X-ray → light → charge; light spread blur |
| — | **a-Se (direct)** | Direct charge, sharpest; K-edge ~13 keV; digital mammo |

## Lookalikes: mammo image quality

| Image | Dx | Discriminator |
| --- | --- | --- |
| ![[CTC2 p463 d2.jpg\|240]] | **Grid lines** | Fine parallel lines |
| ![[CTC2 p463 d1.jpg\|240]] | **Motion blur** | Thick fuzzy Cooper ligaments, normal skin; inferior MLO |
| — | **Edema** | Thick ligaments + thick skin |

*CTC2 p463*

---

## Check yourself

> [!question]- Sharpest detector, why?
> Amorphous selenium; direct conversion, no light spread

> [!question]- Three blur causes?
> Focal spot, motion, receptor thickness

> [!question]- Grid raises 40 → 200 mAs. Bucky factor?
> 5

> [!question]- Why no grid on mag views?
> Air gap removes scatter

> [!question]- Dense breast 3.5 mGy/view. Violation?
> No; limit is for phantom

> [!question]- When rhodium filter?
> Thicker/denser breasts
