---
title: "15.4 Physics quick review"
type: knowledge
system: Physics
section: Physics quick review
sources:
  - "Core Radiology 2e, pp. 1202–1221"
  - "Crack the Core Vol 1, pp. 124, 329, 359, 511, 514, 518, 524, 550, 552, 563, 568–569 (tips, diagrams)"
  - "Crack the Core Vol 2, pp. 109, 126, 340, 407, 461, 463, 490, 517–518, 579–580 (tips, diagrams)"
dxit: "[[DXIT/DXIT - Physics]]"
tags: [radiology/knowledge, radiology/physics]
chapter: 144
cssclasses: [textbook, sys-physics]
---
*Chapter 15 · Physics & contrast — section 4 of 4*

← [[Physics - Gadolinium-based contrast media|15.3 Gadolinium-based contrast media]] · [[Textbook/index|Contents]] · [[Textbook/15 Physics & contrast/index|Chapter 15]] · [[Physics - Physics quick review - Questions|Practice questions]] · [[Strategy - Exam approach and gamesmanship|16.1 Exam approach and gamesmanship]] →

[[Core Curriculum Home|Curriculum home]] · DXIT: [[DXIT/DXIT - Physics]] · Index: [[Catalog/CR 15 - Imaging Physics#Physics quick review|Core Rad]] · Questions: [[Physics - Physics quick review - Questions|Question bank (92)]]

> [!summary] If you remember nothing else
> - **Units:** Gy = absorbed dose (J/kg); Sv = equivalent and effective dose (Gy × WR × WT). **1 Gy = 100 rad, 1 Sv = 100 rem, 1 Ci = 3.7 × 10¹⁰ Bq.**
> - **Photoelectric effect ∝ Z³/E³** (contrast, dominates at low keV). **Compton** dominates above ~25 keV in soft tissue and causes scatter.
> - **CTDIvol = CTDIw / pitch; DLP = CTDIvol × scan length.** Effective dose ≈ DLP × body-region factor (chest ~0.019, abdomen ~0.017 mSv/mGy·cm).
> - **Federal dose rules:** fluoroscopy entrance air kerma **≤100 mGy/min (200 in high-level mode)**; mammography phantom **AGD ≤3 mGy** per view.
> - **Dose limits:** worker **50 mSv/yr**, lens 150, skin and extremities 500; **public 1 mSv/yr**; **pregnant worker's fetus 5 mSv (0.5 mSv/month)**. Background ≈ **3 mSv/yr**, more than half from **radon** (Core Rad: ~55%).
> - **MRI:** **5 gauss line** marks the controlled area; quench releases helium (displaces O₂). **SNR ∝ voxel volume × √NEX / √bandwidth.** T1 = short TR/short TE; T2 = long TR/long TE.
> - **Ultrasound:** attenuation ≈ **0.5 dB/cm/MHz**; **axial resolution = ½ spatial pulse length** (doesn't change with depth); lateral resolution worsens with depth.
> - **Electron capture: Ga-67, In-111, I-123, Tl-201** ("GIIT"). **Effective half-life: 1/Te = 1/Tp + 1/Tb.**

> [!contents] In this chapter
> - [[#1. Radiation quantities and units|1. Radiation quantities and units]]
> - [[#2. X-ray production and interactions with matter|2. X-ray production and interactions with matter]]
> - [[#3. Radiography, detectors and image quality|3. Radiography, detectors and image quality]]
> - [[#4. Mammography|4. Mammography]]
> - [[#5. Fluoroscopy|5. Fluoroscopy]]
> - [[#6. CT|6. CT]]
> - [[#7. MRI|7. MRI]]
> - [[#8. Ultrasound|8. Ultrasound]]
> - [[#9. Nuclear medicine|9. Nuclear medicine]]
> - [[#10. Radiation biology|10. Radiation biology]]
> - [[#11. Radiation protection and dose limits|11. Radiation protection and dose limits]]
> - [[#12. Statistics|12. Statistics]]
> - [[#13. Practice cases|13. Practice cases]]

---

## 1. Radiation quantities and units
*Core Rad p. 1202*

### From the beam to the patient
From air to whole-person risk:

- **Exposure:** the charge of electrons freed per unit mass of **air**, in **coulombs per kilogram (C/kg)**. The old unit is the roentgen.
- **Air kerma** (kinetic energy released per unit mass): the energy transferred from photons to electrons in air, in **gray (Gy = J/kg)**. It describes the intensity of the incident beam.
- **Absorbed dose:** energy deposited per unit mass of **tissue**, also in **Gy**. Air kerma is converted to absorbed dose with a factor that depends on the **kV** and the **atomic number (Z)** of the tissue. **Bone absorbs much more than soft tissue** for the same air kerma (Core Rad's example: roughly 40 vs 11 units, about 4 times more).
- **Equivalent dose:** absorbed dose × **radiation weighting factor (WR)**, in **sievert (Sv)**. WR reflects the **linear energy transfer (LET)**. **X-rays, gamma rays, and electrons: WR = 1. Alpha particles (high LET): WR = 20.**
- **Effective dose:** the sum over all exposed organs of absorbed dose × WR × **tissue weighting factor (WT)**, in **Sv**. It estimates the whole-body risk of a nonuniform exposure. WT ranges from **0.12 for sensitive organs** (bone marrow, colon, lung, breast, stomach) down to **0.01 for less sensitive tissues** (bone surface, brain, skin).

<div class="tbl-cap"><b>Table 144.1</b></div>

| Quantity | What it measures | SI unit | Old unit | Conversion |
| --- | --- | --- | --- | --- |
| **Exposure** | Ionization in air | C/kg | roentgen (R) | 1 R = 2.58 × 10⁻⁴ C/kg |
| **Air kerma** | Energy transferred to air | **Gy** (J/kg) | — | — |
| **Absorbed dose** | Energy deposited in tissue | **Gy** | **rad** | **1 Gy = 100 rad; 1 rad = 10 mGy** |
| **Equivalent dose** | Absorbed dose × WR | **Sv** | **rem** | **1 Sv = 100 rem; 1 rem = 10 mSv** |
| **Effective dose** | Σ (dose × WR × WT), whole-body risk | **Sv** | rem | same |
| **Activity** | Decays per second | **becquerel (Bq)** = 1 decay/s | **curie (Ci)** | **1 Ci = 3.7 × 10¹⁰ Bq** (1 mCi = 37 MBq) |

SI units are used almost everywhere. **The exception is the curie**, which nuclear medicine still uses for doses (typically in millicuries).

---

## 2. X-ray production and interactions with matter
*Core Rad pp. 1203–1205*

### The X-ray tube
Electrons are accelerated from the cathode and hit a **target on the anode**. For radiography and CT, the target is **tungsten (W, Z = 74)**.
- **About 99% of the electrons' energy becomes heat; only about 1% becomes X-rays.**
- **~90% of X-rays are bremsstrahlung** ("braking radiation"): the electron is slowed by the electric field of a nucleus and gives off a photon. This makes a continuous spectrum. **The maximum photon energy (keV) equals the tube kV; the average is about one-third of the maximum.**
- **~10% are characteristic X-rays.** An incoming electron knocks out a **K-shell electron**, an outer-shell electron drops in to fill the hole, and the energy difference leaves as a photon of a specific energy.
- **No characteristic X-rays are produced if the kV is below the K-shell binding energy.** For tungsten the **K-edge is ~70 keV** (69.5 keV), so its K characteristic X-rays fall below 70 keV.

<div class="tbl-cap"><b>Table 144.2</b></div>

| | Bremsstrahlung | Characteristic radiation |
| --- | --- | --- |
| Share of output | **~90%** | ~10% |
| Mechanism | Electron decelerated by the nuclear field | Inner-shell (K) electron ejected, outer electron fills the hole |
| Spectrum | **Continuous**, max = kVp, mean ≈ ⅓ max | **Discrete lines** specific to the target |
| Requirement | Any kV | kV must exceed the **K-shell binding energy** |

### How kV changes the output
- **X-ray output ∝ kV².**
- Raising kV shifts the whole spectrum to higher energy and adds photons. **A 15% increase in kV roughly doubles the photons reaching the detector** (the "15% rule").
- **With automatic exposure control, raising kV lowers patient dose and lowers image contrast.**

### Heel effect
**Fewer X-rays come out on the anode side** of the beam because photons produced deep in the target are attenuated by the anode itself on the way out. **The anode angle is the main factor** (typical ~15°): **a smaller anode angle gives a stronger heel effect.** Mammography uses this on purpose by putting the cathode (stronger) side toward the chest wall.

### Photon interactions with tissue

<div class="tbl-cap"><b>Table 144.3</b></div>

| Interaction | Mechanism | Depends on | Dominates | Effect on image and dose |
| --- | --- | --- | --- | --- |
| **Coherent (Rayleigh) scatter** | Photon changes direction with **no energy exchange** | Low energy | **<5%** of interactions | No patient dose; minor |
| **Photoelectric effect** | Photon fully absorbed; **inner-shell electron ejected**; vacancy filled → characteristic X-ray or Auger electron | **∝ Z³ / E³** | **<25 keV in soft tissue, <40 keV in bone** | **Creates contrast** (bone vs soft tissue, iodine); all energy deposited locally → **dose** |
| **Compton scatter** | Photon ejects an **outer-shell electron** and continues with **lower energy, longer wavelength**, in any direction | **Electron density** (∝ density/E per Core Rad) | **>25 keV in soft tissue, >40 keV in bone** | **Scatter → degrades contrast**; source of staff dose |

Energy from an ejected electron is absorbed locally because energetic electrons don't travel far. They do a lot of damage on the way: **a 30 keV electron causes about 1,000 ionizations** (roughly 30 eV per ionization).

### Attenuation
- **N = N₀ × e^(−µt)**, where N₀ is the number of incoming photons, N the number transmitted through thickness t, and **µ the linear attenuation coefficient** (cm⁻¹). The **fraction transmitted is e^(−µt)**.
- If µ is small (<0.1/cm), µ is approximately the fraction of photons that interact per cm. For larger µ, use the formula. Example: **µ = 0.5/cm through 1 cm → e^(−0.5) = 61% transmitted.**
- **Mass attenuation coefficient = µ/ρ.** Dividing out density makes it **independent of density** (water and ice have the same mass attenuation coefficient).

---

## 3. Radiography, detectors and image quality
*Core Rad pp. 1205–1206, 1211*

### Scatter and grids
- In radiography the **scatter-to-primary ratio is about 5–10:1**. **Scatter lowers contrast.**
- **Higher kV → more scatter** (Compton dominates).
- **Grid ratio = height of the lead strips / width of the gap** between them. Typical radiography grids are **8:1 to 12:1**.
- **About 70% of the primary beam gets through** the grid.
- **Bucky factor = incident / transmitted radiation**, i.e., the factor by which the grid **raises patient dose**. Typical **5–10** (e.g., mAs goes from 40 to 200).
- **Grids are not used for extremities** (thin parts with high-Z bone make little scatter) and are often removed in **pediatrics** to save dose.

<div class="tbl-cap"><b>Table 144.4</b></div>

| | Grid ratio | Bucky factor |
| --- | --- | --- |
| Definition | **Strip height ÷ gap width** (geometry) | **Incident ÷ transmitted radiation** (dose penalty) |
| Typical radiography | **8–12** | **5–10** |
| Typical mammography | **~5:1** | **~2** |
| Higher value means | Better scatter cleanup | More patient dose |

### Beam quality and half-value layer
- A **"high-quality" (hard) beam** has had its low-energy photons filtered out. Those photons would only be absorbed in the skin and add dose without helping the image.
- **Half-value layer (HVL)** = thickness of material that cuts beam intensity by **50%**. It is measured in **aluminum**. **HVL rises with photon energy.**

<div class="tbl-cap"><b>Table 144.5</b></div>

| Modality | Typical HVL |
| --- | --- |
| **Mammography** | **~0.3 mm Al** |
| **Radiography** | **~3 mm Al** (Core Rad: state rules require **HVL >2.5 mm Al at 80 kVp**) |
| **CT** | **~8–9 mm Al** |

### Film optical density and the characteristic curve
Film is mostly historical.
- **Optical density (OD) = log₁₀(incident light / transmitted light).** OD 1 = 10% of light gets through; OD 2 = 1%; OD 3 = 0.1%.
- A film "looks right" at an **average OD of ~1.5**, which takes about **5 µGy** at the screen-film.
- The **characteristic (H&D) curve** plots OD against log(exposure): a low-exposure **toe**, a steep **linear region**, and a high-exposure **shoulder**. **Base + fog** (darkening with no exposure) is about **0.2 OD**.
- **Gamma** is the steepest slope; **average gradient** is the average slope.
- **Latitude** = the range of exposures that give a usable density.

<div class="tbl-cap"><b>Table 144.6</b></div>

| | High-latitude film | High-contrast (low-latitude) film |
| --- | --- | --- |
| Curve | Shallow slope | **Steep slope** |
| Best for | Body parts with a **wide range of transmission** | Tissues with **low subject contrast** |
| Example | **Chest radiograph** | **Mammography** |

### Digital detectors

<div class="tbl-cap"><b>Table 144.7</b></div>

| Detector | Material | How it works | Pros | Cons and use |
| --- | --- | --- | --- | --- |
| **Ionization chamber** | High-pressure **xenon** (K-edge 35 keV) | Gas ionization | Accurate | **Measures radiation, not used for imaging** |
| **Photostimulable phosphor (CR)** | **Barium fluorohalide (BaFBr)** in a cassette | Stores the X-ray energy; read out with a **red laser**, emits **blue light** | **Huge dynamic range, 10,000:1** (vs 40:1 for screen-film); works from <0.1 to 1,000 µGy | Cassette-based computed radiography |
| **Scintillator (indirect DR)** | **Cesium iodide (CsI)** | X-ray → **light** → charge | K-edge ~30s keV, **absorbs X-rays well** | **Light spreads → blur**. CsI is also the input phosphor of image intensifiers |
| **Photoconductor (direct DR)** | **Amorphous selenium (Se)** | X-ray → **charge directly** | **No light spread → very sharp** | **K-edge ~13 keV → poor absorber at radiography energies**; used in **digital mammography** |

All of these except the xenon chamber are **solid-state**. CsI and selenium systems don't need a cassette.

### Contrast, blur, and resolution
- **The most important step for contrast is getting enough photons to the detector** (adequate film density).
- **Less scatter → more contrast.** **Collimation** cuts scatter *and* dose.
- **Higher kV → less contrast** (with automatic exposure control).
- **Only three things cause blur, and none of them affect contrast:**
  1. **Focal spot blur** (bigger focal spot → more blur)
  2. **Motion blur** (longer exposure time → more blur)
  3. **Receptor blur** (thicker, faster screens → more blur)

---

## 4. Mammography
*Core Rad pp. 1207–1208 · CTC Vol 2 pp. 461, 463, 517–518*

### How mammography differs from radiography
Breast tissue has very **low subject contrast** (fat, glandular tissue, and tumor attenuate almost the same). The technique maximizes **contrast** and **detection of tiny calcifications**.

<div class="tbl-cap"><b>Table 144.8</b></div>

| | Mammography (contact) | General radiography |
| --- | --- | --- |
| **kV** | **~25 kV** (lower → more photoelectric → more contrast) | 60–120 kV |
| **Target / filter** | **Molybdenum or rhodium** (W with Rh/Ag on many digital units) | Tungsten, Al filter |
| **Focal spot** | **0.3 mm** (contact), **0.1 mm** (magnification) | ~0.6–1.2 mm |
| **Tube current** | 100 mA (contact), 25 mA (mag) | Higher |
| **Exposure time** | **~1 s** | ~50 ms (abdomen) |
| **mAs** | **~100 mAs** | ~20 mAs (abdomen) |
| **Detector air kerma** | **~200 µGy** (less noise) | ~5 µGy |
| **Grid** | **5:1**, Bucky factor ~2 (photoelectric > Compton, less scatter) | 8–12:1, Bucky 5–10 |
| **HVL** | **0.3 mm Al** | 3 mm Al |
| **Film / display** | Single-emulsion, high-gradient film; viewbox **≥3,000 cd/m²** | Double-emulsion |
| **Heel effect** | Used on purpose: **cathode toward the chest wall** | Incidental |

**Summary of how mammography gets its image quality:**
- **Contrast** goes up with **low kV**, **compression**, and **high-gamma film**.
- **Resolution** goes up with a **single thin screen**, a **small focal spot**, and **compression**.
- **Noise (mottle)** goes down because many more photons reach the detector (200 vs 5 µGy).

### Targets and filters
- A **molybdenum (Mo) target** (K-edge 20 keV) makes **characteristic X-rays at 17 and 19 keV**, right where breast contrast is best.
- A **Mo filter** removes the **lowest-energy photons** (dose without image benefit) and the **higher-energy photons above its K-edge** (which reduce contrast), while letting the characteristic X-rays through.
- The **average energy is ~17 keV**. The usual "average ≈ ⅓ to ½ of max" rule doesn't apply because the characteristic X-rays dominate.
- **Rhodium (Rh) filter** shifts the spectrum higher, for **thicker or denser breasts**. **Rh target + Rh filter** is for even thicker breasts.

### Compression
<div class="tbl-cap"><b>Table 144.9</b></div>

| Benefits of compression | Downsides |
| --- | --- |
| More uniform thickness and density; better penetration | Uncomfortable |
| **Less scatter** → more contrast | |
| **Lower dose** | |
| Less tissue overlap | |
| **Less motion and focal-spot blur** (part closer to detector) | |

### Digital mammography
- **Pixel size ~80 µm**; the smallest visible microcalcifications are about **150 µm**.
- About 3,000 × 4,000 pixels = **24 MB per image** at 2 bytes/pixel. Reading requires **5-megapixel monitors**.

### Magnification mammography
- **Magnification = SID / SOD** (source-to-image distance ÷ source-to-object distance). Typical **SID 65 cm and SOD 35 cm → magnification ≈ 1.85**. The object-to-image distance (OID) is 30 cm.
- Moving the tube farther away (↑SID) makes the exposure too long; moving it closer (↓SID) adds too much focal-spot blur.
- **No grid**, because the **air gap** between breast and detector lets scatter miss the detector.
- **0.1 mm focal spot**, 25 mA, about 3 s, **~70 mAs** (less than the 100 mAs of contact views because there's no grid).

> [!pearl|margin] Pearl · Crack the Core
> **Mammography always uses a grid except on magnification views**, where the air gap does the job. A moving grid that fails shows up as fine **horizontal grid lines**.

> [!figure] Figure 144.1
> ![[CTC2 p463 d2.jpg|520]]
>
> Grid-line artifact: three examples of fine parallel lines across the mammogram from a grid that didn't move properly. <span class="fig-src">Crack the Core, p. 463</span>

**Blur** comes from patient motion or inadequate compression (typically the inferior breast on the MLO), or an exposure that was too long. Check **Cooper ligaments**: they should be thin, crisp white lines. If they look thick and fuzzy but the skin is normal, it's blur; if the skin is thick too, think edema.

> [!figure] Figure 144.2
> ![[CTC2 p463 d1.jpg|520]]
>
> Motion blur on mammography: Cooper ligaments look too thick and fuzzy (arrows) while the skin is normal thickness. <span class="fig-src">Crack the Core, p. 463</span>

### MQSA and dose
- **Interpreting physicians must have read 240 mammograms within a 6-month period** during the last 2 years of residency.
- A **quality control program** is required.
- **Phantom testing is weekly.** The phantom's **average glandular dose (AGD) must be <3 mGy per view with a grid** (<1 mGy without a grid).
- A typical AGD is **~1.5–1.8 mGy per view** (digital slightly lower).
- Core Rad calls the **3 mGy AGD** a federal limit "per view per breast," and notes that the only other federal dose regulation is the **fluoroscopy limit of 100 or 200 mGy/min**.

*CTC's version is more precise: the 3 mGy limit applies to the standard phantom, not to individual patients. A large or dense breast can legitimately exceed 3 mGy per view.*

> [!pearl] Pearl · Crack the Core
> **The dose phantom is 4.2 cm thick and 50% glandular, and must be <3 mGy per image (with grid). There is no patient dose limit.** Typical doses are about **2 mGy per view, ~8 mGy for a 4-view screening exam**. The average compressed breast is about 6 cm and 15–20% glandular.

> [!pearl] Pearl · Crack the Core
> **MQSA numbers:** **3 months** of formal mammography training, **60 hours** of documented education, **240 exams** in the last 2 years of training. The patient's **lay-language result letter is due within 30 days**. The **interpreting physician is ultimately responsible** for the QC program, and the **FDA** enforces MQSA.

> [!pearl|margin] Pearl · Crack the Core
> **Phantom image passes with at least 4 fibers, 3 speck (microcalcification) groups, and 3 masses.** Required resolution is **13 lp/mm** in the anode–cathode direction and **11 lp/mm** left to right.

> [!pearl] Pearl · Crack the Core
> **Medical audit targets:** recall rate **5–7%** (should be <10%), **3–8 cancers per 1,000** screens, and a **PPV1 of about 4%** (any screen that isn't BI-RADS 1 or 2). The audit is required **once a year**.

<div class="tbl-cap"><b>Table 144.10</b></div>

| QA task (screen-film era, per CTC) | Frequency |
| --- | --- |
| Processor QC, darkroom cleanliness | **Daily** |
| Viewbox conditions, **phantom evaluation** | **Weekly** |
| Repeat analysis | **Quarterly** |
| Compression test, darkroom fog, screen-film contrast | **Semi-annually** |

---

## 5. Fluoroscopy
*Core Rad p. 1209*

### Technique
- **Continuous fluoro runs at ~1–5 mA** (typically 3 mA), giving only **~0.01 µGy per frame** at the detector, about **500 times fewer photons** than a chest radiograph (5 µGy).
- **Federal limit: 100 mGy/min entrance air kerma** (10 R/min). **High-level mode** (with audible and visual alarms) allows **200 mGy/min** for large patients.
- Typical **skin dose rate is 10–30 mGy/min**. At the maximum high-level rate, **2 Gy (the threshold for skin erythema) can be reached in 10 minutes.** **Large patients are at higher risk** of skin injury.

### Electronic magnification
When you **halve the field of view** (e.g., 10 cm → 5 cm), the smaller area is spread over the whole output phosphor, so the image is **4 times dimmer**. Automatic exposure control compensates by **raising skin dose about 4 times**. Going from 10 cm to 7 cm doubles entrance air kerma. **Magnification always costs dose.**

### What raises and lowers dose

<div class="tbl-cap"><b>Table 144.11</b></div>

| Change | Effect on patient dose | Why |
| --- | --- | --- |
| **Increase source-to-skin distance** | ↓ | Inverse-square law |
| **Add filtration** | ↓ | Removes low-energy photons that would only be absorbed |
| **Remove the grid** (peds) | ↓ | No Bucky factor, at the cost of more scatter |
| **Dose spreading** (move the beam) | ↓ peak skin dose | Spreads entrance dose over more skin |
| **Collimate** | ↓ | Less tissue irradiated, less scatter |
| **Pulsed fluoro, last-image hold** | ↓ | Fewer frames |
| **Electronic magnification** | **↑** (up to ×4 when FOV halves) | AEC compensates for dimmer image |
| **Large patient** | **↑** | AEC raises output |

---

## 6. CT
*Core Rad pp. 1209–1210 · CTC Vol 1 p. 359, Vol 2 p. 407*

### How CT makes an image
A **fan beam rotates** around the patient, and a reconstruction algorithm calculates the **linear attenuation coefficient of every pixel**.

### Hounsfield units
**HU = 1000 × (µ_tissue − µ_water) / µ_water.** Water = 0, air = −1000.
- **10 HU = 1% difference** in attenuation.
- **Gray and white matter differ by only ~0.5%** in contrast, which is why CT's contrast resolution matters.
- A material with **twice the attenuation of water is +1000 HU**.

> [!pearl] Pearl · Crack the Core
> **Pseudoenhancement:** an increase of **<10 HU** between unenhanced and enhanced scans is within the technical limits of CT and **doesn't count as enhancement**. It is a problem mainly in small cysts (it becomes rare once a cyst is >1.5 cm).

### CT dosimetry
- **CTDI (CT dose index):** average dose in a phantom from **one axial rotation** (no table motion), including scatter. Measured in **16 cm (head)** and **32 cm (body)** phantoms. **The 16 cm phantom always reads higher.**
- **CTDIw = ⅔ CTDI(periphery) + ⅓ CTDI(center).**
- **CTDIvol = CTDIw / pitch.** **Pitch <1 overlaps (more dose); pitch >1 leaves gaps (less dose).** CTDIvol doesn't depend on scan length.
- **DLP = CTDIvol × scan length** (mGy·cm). **DLP is the best CT number for estimating risk**, because it accounts for how much of the patient was scanned.
- **Effective dose (mSv) ≈ DLP × region-specific conversion factor.**
- **CTDIvol reference values:** adult head **75 mGy** (16 cm phantom), adult abdomen **25 mGy** (32 cm), pediatric abdomen **20 mGy** (16 cm) *(Core Rad p. 1210)*.

<div class="tbl-cap"><b>Table 144.12</b></div>

| Quantity | Formula | Unit | What it tells you |
| --- | --- | --- | --- |
| **CTDIw** | ⅔ peripheral + ⅓ central | mGy | Average dose in one slice |
| **CTDIvol** | **CTDIw / pitch** | mGy | Average dose in the scanned volume; **independent of length** |
| **DLP** | **CTDIvol × length** | mGy·cm | Total dose delivered; **best for risk** |
| **Effective dose** | **DLP × k** | mSv | Whole-body risk estimate |

<div class="tbl-cap"><b>Table 144.13</b></div>

| Region | k (mSv per mGy·cm, Core Rad) |
| --- | --- |
| **Head** | **0.0023** |
| Neck | 0.0054 |
| **Chest** | **0.019** |
| **Abdomen** | **0.017** |
| Pelvis | 0.017 |
| Legs | 0.0008 |


**Worked example:** abdominal CT with DLP 900 mGy·cm → 900 × 0.017 ≈ **15 mSv**.

### Typical effective doses

<div class="tbl-cap"><b>Table 144.14</b></div>

| Exam | Effective dose (mSv) |
| --- | --- |
| Knee radiograph | **0.005** |
| **PA + lateral chest** | **0.1** |
| Cervical spine radiograph | 0.2 |
| **Mammography** | **0.4** |
| Pelvis radiograph | 0.6 |
| Abdomen radiograph | 0.7 |
| Lumbar spine radiograph | 1.5 |
| **Head CT** | **2** |
| Neck CT | 3 |
| Peripheral angiography | 5 |
| Pelvis CT | 6 |
| Upper GI series | 6 |
| **Chest CT** | **7** |
| Diagnostic cardiac cath | 7 |
| **Abdomen CT** | **8** |
| Barium enema | 8 |
| Cerebral angiography | 1–10 |
| **TIPS** | **~100** |

### CT artifacts

> [!nextstep] Next step · Crack the Core
> **Beam hardening from Lipiodol** after chemoembolization can hide residual enhancing tumor around the treated lesion, so look carefully at the margins on follow-up CT.

---

## 7. MRI
*Core Rad pp. 1214–1216 · CTC Vol 1 p. 124, Vol 2 pp. 109, 126*

### MRI safety

**Pregnancy.** No controlled studies exist, but **MRI can be done at any stage of pregnancy. Gadolinium is avoided throughout pregnancy** (see [[Physics - Gadolinium-based contrast media]]).

**Quench.** A quench is the **loss of superconductivity** in the magnet coils. The liquid **helium boils off**; if it vents into the room it **displaces oxygen**, so **evacuate the room immediately**.

**Fringe field.** The stray field outside the magnet. **The 5 gauss line** marks the boundary of the controlled-access area; the general public must stay outside it.

**FDA-regulated parameters ("significant risk" thresholds, per Core Rad):**
- **Static field >4 T** (Core Rad). *Current FDA guidance: >8 T for adults and children over 1 month, >4 T for neonates.*
- **Time-varying (gradient) fields** strong enough to cause severe discomfort or painful nerve stimulation
- **RF power deposition** that raises **core temperature by 1 °C**
- **Acoustic noise >140 dB**


**SAR (specific absorption rate).** The **RF power absorbed per kilogram** of tissue (W/kg). SAR increases with the **number of RF pulses per unit time**, **flip angle**, field strength, and patient size, and depends on the RF waveform and coil. Fast spin echo with many 180° pulses is SAR-heavy.

**Noise.** The banging comes from the **gradient coils vibrating** as they are switched rapidly.

**Focal heating and burns:**
- **Conductive loops** heat up: **crossed arms or legs**, ECG leads, and unconnected surface coil cables touching the skin.
- **Metallic objects** absorb RF energy and get hot.
- **Rapidly changing gradient fields** can cause **peripheral nerve stimulation**, muscle twitching, and discomfort.

<div class="tbl-cap"><b>Table 144.16</b></div>

| Hazard | Source | Prevention |
| --- | --- | --- |
| **Projectile** | Static field (B₀) | Screening, zones, 5 gauss line |
| **Burns, heating** | **RF field (SAR)**, conductive loops | Pads, no skin-to-skin loops, check leads |
| **Nerve stimulation** | **Gradient switching (dB/dt)** | Gradient limits |
| **Acoustic injury** | **Gradient coil vibration** | Earplugs and headphones |
| **Asphyxia** | **Quench** (helium) | Vent pipe, oxygen monitor, evacuate |

> [!pearl] Pearl · Crack the Core
> **An aortic valve replacement and a mitral annuloplasty ring (the incomplete metal ring) are MRI safe** *(CTC Vol 1 p. 124)*. A valve on the scout is not a reason to cancel the MRI.

### Signal-to-noise ratio
**SNR ∝ voxel volume × √(NEX) / √(bandwidth) × f(field strength) × tissue signal**
- **Voxel volume** (FOV, matrix, slice thickness): **smaller voxels lose SNR in proportion** to their volume.
- **NEX (number of excitations):** scan time rises linearly; **SNR rises only with the square root**.
- **Receiver bandwidth:** a **wider bandwidth** speeds acquisition and **reduces chemical shift artifact** but **adds noise → lowers SNR**.
- **Field strength:** higher B₀ gives more SNR.

<div class="tbl-cap"><b>Table 144.17</b></div>

| Change | SNR | Scan time | Other effect |
| --- | --- | --- | --- |
| **Double NEX** | ↑ by √2 (~41%) | ×2 | — |
| **Halve slice thickness** | ↓ by half | — | Better through-plane resolution |
| **Increase matrix (same FOV)** | ↓ | ↑ (phase steps) | Better resolution |
| **Increase FOV** | ↑ | — | Worse resolution |
| **Widen bandwidth** | ↓ | ↓ | **Less chemical shift** |
| **Higher field strength** | ↑ | — | More SAR, more susceptibility and chemical shift |

### T1 and T2
- **T1 (longitudinal relaxation):** how fast magnetization regrows along B₀. **T1 contrast is controlled by TR.** **Short T1 = bright on T1.** **Fat and subacute blood** (methemoglobin) have short T1 and are **bright on T1**.
- **T2 (transverse relaxation):** how fast the spins lose phase coherence. **T2 contrast is controlled by TE.** **Long T2 = bright on T2.** **Water** has a long T2 and is **bright on T2**.
- Disease shows up because it **prolongs or shortens** T1 or T2.

<div class="tbl-cap"><b>Table 144.18</b></div>

| Weighting | TR | TE | Bright | Notes |
| --- | --- | --- | --- | --- |
| **T1** | **Short** | **Short** | **Fat, subacute blood, gadolinium**, melanin, protein | Short TR lets short-T1 tissues recover first |
| **T2** | **Long** | **Long** | **Water** (fluid, edema) | Long TE lets short-T2 tissues fade |
| **Proton density** | **Long** | **Short** | Tissue with more protons | **Highest SNR, least contrast** |

### MRI artifacts

> [!pearl|margin] Pearl · Crack the Core
> **Chemical shift at the fat–fluid interface.** CTC's example: lipoma arborescens shown on gradient echo with chemical shift artifact outlining the fatty fronds in a joint effusion.

> [!pitfall] Pitfall · Crack the Core
> **Don't put air in a joint before MRI.** Air bubbles cause **susceptibility (blooming) artifact** that can hide pathology, which is why an MR arthrogram needle position is confirmed with a small amount of contrast, not air.

> [!pearl|margin] Pearl · Crack the Core
> **Phase-contrast velocity aliasing:** if the **VENC is set too low**, fast flow wraps around and shows up as aliasing. Fix it by **raising the VENC** above the expected peak velocity. Set it **too high** and the image is too noisy for an accurate peak measurement *(CTC Vol 1 p. 124)*.

---

## 8. Ultrasound
*Core Rad pp. 1217–1218 · CTC Vol 1 p. 329, Vol 2 pp. 340, 490*

### Basic acoustics
- **v = f × λ** (velocity = frequency × wavelength). In soft tissue v ≈ **1,540 m/s**.
- **Decibels** compare two intensities: **dB = 10 log(I / I_ref)**. **−3 dB = half the intensity**; −10 dB = one-tenth.
- **Attenuation in tissue ≈ 0.5 dB per cm per MHz.** Example: a **4 MHz** beam traveling **10 cm** loses **20 dB**. That's why **higher frequency = better resolution but less penetration**.
- **Refraction** is bending of the beam at an interface between tissues with different sound speeds, described by **Snell's law**. It misplaces structures sideways.
- **Transducer crystal thickness = λ/2.** Lower frequency (longer λ) needs a **thicker** crystal.

### Resolution

<div class="tbl-cap"><b>Table 144.20</b></div>

| | Axial | Lateral | Elevational |
| --- | --- | --- | --- |
| Direction | Along the beam | Side to side in the image plane | Perpendicular to the image plane ("slice thickness") |
| Determined by | **Spatial pulse length** (SPL ≈ 2λ): **axial resolution = SPL / 2** | **Beam width**: focusing, number of lines per frame | Beam thickness |
| Improved by | **Higher frequency**, more **damping** (shorter pulse) | **Focusing**, more lines per frame | Focusing, 1.5D/2D arrays |
| Change with depth | **Doesn't change** | **Worse with depth** | **Worse with depth** |
| Typical | Best of the three | **~4 times worse than axial** | ~Same as lateral |

Axial resolution examples: **2 MHz → SPL ~2 mm, resolution ~1 mm; 4 MHz → ~0.5 mm; 8 MHz → ~0.25 mm.**

### Near field and far field
- **Near field length = r² / λ** (r = transducer radius). **Doubling the radius → 4 times longer near field. Doubling λ** (halving frequency) **→ half the near field.**
- The **near field (Fresnel zone)** is where the beam is narrow and converging.
- The **far field (Fraunhofer zone)** is where the beam **diverges**.

*Core Rad says imaging is "impossible" in the far field; imaging does continue there, with lateral resolution degrading as the beam spreads (corrected).*

### Pulse repetition frequency (PRF)
- **PRF** = pulses per second. A higher PRF leaves **less listening time** between pulses, which **limits the maximum depth**.
- **PRF = frame rate × lines per frame.**
- A typical **PRF of ~4 kHz** gives **250 µs** between pulses, enough for about **19 cm** of depth (1,540 m/s × 250 µs ÷ 2 for the round trip).

> [!pearl] Pearl · Crack the Core
> **Doppler aliasing** shows up in the **high-velocity jet** at a significant stenosis. It happens when flow velocity exceeds what the PRF can sample (the Nyquist limit); raising the scale (PRF) or lowering the transducer frequency fixes it.

### Bioeffects and safety
- **Thermal index (TI):** the predicted **maximum temperature rise** from ultrasound absorption. **If TI >1.0, do a risk-benefit analysis.**
- **Mechanical index (MI):** the likelihood of **cavitation**, based on **peak rarefactional pressure and frequency** (higher pressure and lower frequency → higher MI). **If MI >0.5, do a risk-benefit analysis.**
- **Cavitation** = gas or vapor bubbles formed by the sound energy. It is more likely at **high pressure and low frequency**.
  - **Stable cavitation:** microbubbles pulsate regularly.
  - **Transient (inertial) cavitation:** violent growth and collapse, more damaging.
- **No biologic effects have been seen below a spatial-peak temporal-average intensity of 1 W/cm².**

<div class="tbl-cap"><b>Table 144.21</b></div>

| Affects acoustic output (TI, MI) | Does NOT affect acoustic output |
| --- | --- |
| **Transmit power** | **Time-gain compensation (TGC)** |
| **Frequency** | **Grayscale mapping** |
| **Frame rate** | (both are receive-side processing; overall receiver gain also doesn't change output) |

### Ultrasound artifacts

> [!pearl|margin] Pearl · Crack the Core
> **Comet-tail artifact from the gallbladder wall is highly specific for adenomyomatosis.** Cholesterol crystals in the Rokitansky-Aschoff sinuses create the artifact.

> [!pearl] Pearl · Crack the Core
> **Harmonic imaging reduces superficial reverberation**, which can make a not-quite-simple cyst look simple. **Spatial compounding** can do the opposite kind of harm: it can wash out subtle posterior shadowing (for example, behind an invasive lobular carcinoma).

---

## 9. Nuclear medicine
*Core Rad pp. 1219–1221 · CTC Vol 1 pp. 511, 514, 518, 524, 550, 552, 563, 568–569 · CTC Vol 2 pp. 579–580*

### Nuclide notation
An atom is written with **A** (mass number) top left, **Z** (protons) bottom left, and **N** (neutrons) bottom right. **A = N + Z.**

<div class="tbl-cap"><b>Table 144.23</b></div>

| Term | Same | Example | Memory hook |
| --- | --- | --- | --- |
| **Isotopes** | Number of **protons** (Z) | I-123, I-131 | iso-to**P**es |
| **Isotones** | Number of **neutrons** (N) | — | iso-to**N**es |
| **Isobars** | **Mass number** (A) | I-131 and Xe-131 | iso-b**A**rs |
| **Isomers** | Same A and Z, different energy state | Tc-99m and Tc-99 | "m" = metastable |

### Decay and stability
Stable light nuclei have about **equal neutrons and protons**. As Z rises, stable nuclei need **slightly more neutrons** than protons (the band of stability curves up).
- **Too many neutrons → beta-minus decay.** Neutron-rich isotopes are made in **reactors**.
- **Too many protons → beta-plus (positron) decay or electron capture.** Proton-rich isotopes are made in **cyclotrons**.

<div class="tbl-cap"><b>Table 144.24</b></div>

| Decay | What happens | Change in A | Change in Z | Change in N | Who does it |
| --- | --- | --- | --- | --- | --- |
| **Alpha** | Emits a helium nucleus (2p + 2n) | **−4** | **−2** | −2 | Heavy nuclei (Ra-223, radon) |
| **Beta-minus (β⁻)** | **Neutron → proton** + electron | 0 | **+1** | −1 | **Neutron excess**, reactor products (I-131, Sr-89, Y-90, Sm-153) |
| **Beta-plus (β⁺)** | **Proton → neutron** + positron | 0 | **−1** | +1 | **Proton excess**, cyclotron products (F-18, N-13); Rb-82 comes from a Sr-82 generator |
| **Electron capture** | Nucleus captures a K-shell electron; **proton → neutron**; vacancy filled → **characteristic X-ray or Auger electron** | 0 | **−1** | +1 | **Proton excess**; competes with β⁺ (**Ga-67, In-111, I-123, Tl-201**) |
| **Isomeric transition** | Excited nucleus releases a gamma ray | 0 | 0 | 0 | **Tc-99m** |

> [!pearl] Pearl · Crack the Core
> **"GIIT" = the electron capture tracers:** **G**allium-67, **I**ndium-111, **I**odine-123, **T**hallium-201. All are **cyclotron-produced**. Thallium's imaging photons are actually the **69–81 keV characteristic X-rays of its daughter, mercury-201**.

### Activity and half-life
- **A(t) = A₀ × e^(−λt)**, where the **decay constant λ = 0.693 / T½**.
- **Cumulative activity** = the total number of decays over time = the area under the decay curve. **Ã = 1.44 × f × A₀ × Te** (f = fractional uptake, assumed 1 if not given; Te = effective half-life).
- **Effective half-life** combines physical decay and biologic clearance: **1/Te = 1/Tp + 1/Tb**, or **Te = (Tp × Tb) / (Tp + Tb)**. **Te is always shorter than either one.**

<div class="tbl-cap"><b>Table 144.25</b></div>

| Quantity | Formula | Remember |
| --- | --- | --- |
| Decay constant | **λ = 0.693 / T½** | ln 2 = 0.693 |
| Activity | **A = A₀ e^(−λt)** | After 1 half-life 50%, 2 → 25%, 3 → 12.5% |
| Cumulative activity | **1.44 × f × A₀ × Te** | 1.44 = 1/0.693 ("average life") |
| Effective half-life | **1/Te = 1/Tp + 1/Tb** | Like resistors in parallel |
| System resolution | **R = √(Ri² + Rc²)** | Intrinsic + collimator, added in quadrature |

### Radionuclides to know

> [!figure] Figure 144.3
> ![[CTC1 p569 d1.jpg|520]]
>
> Half-lives of therapy agents (Sr-89 50.5 days, 14 days in bone; Sm-153 46 h; Ra-223 11 days; Y-90 64 h) and cardiac PET agents (Rb-82 75 s; N-13 10 min). F-18 is 511 keV with a 110-minute half-life. <span class="fig-src">Crack the Core, p. 569</span>

<div class="tbl-cap"><b>Table 144.26</b></div>

| Tracer | Main photon energy (keV) | Physical half-life | Decay | Made in |
| --- | --- | --- | --- | --- |
| **Tc-99m** | **140** | **6 h** | Isomeric transition | Mo-99 generator |
| **I-123** | **159** | **13 h** | **Electron capture** | Cyclotron |
| **Xe-133** | **81** | 125 h (5.3 days); biologic ~30 s | β⁻ | Reactor |
| **Tl-201** | **69–81** (Hg X-rays); 135, 167 | **73 h** | **Electron capture** | Cyclotron |
| **In-111** | **173, 247** | **67 h** | **Electron capture** | Cyclotron |
| **Ga-67** | **93, 184, 300, 393** | **78 h** | **Electron capture** | Cyclotron |
| **I-131** | **364** (plus β⁻) | **8 days** | β⁻ | Reactor |
| **F-18** | **511** (annihilation) | **110 min** | β⁺ | Cyclotron |

> [!pearl] Pearl · Crack the Core
> **I-131 is a high-energy (364 keV) beta emitter with an 8-day half-life**: cheap and ideal for therapy, but it makes poor images. **I-123** (159 keV, 13 hours, electron capture) is the imaging agent of choice.

### Critical organ

> [!figure] Figure 144.4
> ![[CTC1 p568 d1.jpg|520]]
>
> Critical organs by tracer: liver (In-ProstaScint, I-131 MIBG, IV sulfur colloid), spleen (octreotide, damaged RBCs, In-WBC), stomach (pertechnetate), gallbladder wall (HIDA), renal cortex (thallium, DMSA), proximal colon (oral sulfur colloid, sestamibi), distal colon (gallium), bladder (MAG3, I-123 MIBG, MDP). <span class="fig-src">Crack the Core, p. 568</span>

> [!pearl] Pearl · Crack the Core
> **Critical organ vs target organ:** the **target organ** is where you want the tracer to go; the **critical organ** is the one that gets the **highest radiation dose** and limits how much you can give. Usually the organ where the tracer **spends the most time** (gallium → colon, MAG3/DTPA → bladder, DMSA → kidney).

### Quality control

<div class="tbl-cap"><b>Table 144.27</b></div>

| What's tested | Test | Frequency | Source |
| --- | --- | --- | --- |
| **Dose calibrator constancy** | Same reading every day | **Daily** ("constantly") | **Cs-137** (30-year half-life) |
| **Dose calibrator linearity** | Accurate across a range of activities | **Quarterly** | **Tc-99m** decaying over time |
| **Dose calibrator accuracy** | Reads true activity | **Annually** | Calibrated reference sources |
| **Gamma camera uniformity** | Flat response across the crystal | **Daily** | **Co-57** sheet source (or Tc-99m point source) |

**Constancy, linearity, and accuracy test the dose calibrator, not the camera.** (Geometry testing of the dose calibrator is done at installation and after repairs.)

> [!pearl] Pearl · Crack the Core
> **Radiopharmaceutical purity limits:** **Mo-99 breakthrough ≤0.15 µCi per mCi of Tc-99m** at the time of administration; **aluminum <10 µg/mL** (chemical purity, tested with **pH/colorimetric paper**); **free pertechnetate** (radiochemical purity) is tested with **thin-layer chromatography** and comes from too little stannous ion or air in the vial.

> [!pearl|margin] Pearl · Crack the Core
> **Major spill thresholds:** **>100 mCi** of Tc-99m or Tl-201; **>10 mCi** of In-111 or Ga-67; **>1 mCi** of I-131. A **Geiger-Müller counter** maxes out at roughly **100 mR/h**.

> [!pearl] Pearl · Crack the Core
> **I-131 patient release:** a patient can go home if retained activity is **≤33 mCi** or the dose rate is **≤7 mR/h at 1 meter**. Precautions for a few days afterward include sleeping alone, distance from others, and good bathroom hygiene; **no breastfeeding** for this child and **no pregnancy for 6–12 months**.

> [!pitfall] Pitfall · Crack the Core
> **PET-CT misregistration:** if the PET and CT don't line up (patient moved or breathed), focal ureteral activity can be mapped onto a lymph node. **Check the non-attenuation-corrected images** and keep the time between the PET and CT short.

> [!pearl] Pearl · Crack the Core
> **Soft-tissue attenuation on myocardial perfusion:** breast tissue makes a fixed **anterior wall** defect, and the diaphragm makes a fixed **inferior wall** defect. If wall motion is normal there, call it artifact (or repeat prone).

---

## 10. Radiation biology
*Core Rad pp. 1212–1213*

### DNA damage
**Free radicals** (mostly from ionizing water) cause **most of the biologic damage** from radiation.

<div class="tbl-cap"><b>Table 144.28</b></div>

| Syndrome | Hypersensitive to |
| --- | --- |
| **Xeroderma pigmentosum** | **UV light** (defective nucleotide excision repair) |
| **Ataxia-telangiectasia** | **X-rays** (ionizing radiation) |

### Deterministic vs stochastic effects

<div class="tbl-cap"><b>Table 144.29</b></div>

| | Deterministic (tissue reactions) | Stochastic |
| --- | --- | --- |
| Threshold | **Yes** | **No** (linear no-threshold assumption) |
| What dose changes | **Severity** | **Probability** |
| Examples | Skin erythema, epilation, cataract, sterility, acute radiation syndrome | **Cancer**, hereditary effects |
| Timing | Days to months (cataracts years) | Latent period of **years** |

### Deterministic thresholds

<div class="tbl-cap"><b>Table 144.30</b></div>

| Effect | Threshold dose | Timing and notes |
| --- | --- | --- |
| **Drop in lymphocyte count** | **≥0.5 Gy** | Earliest lab marker |
| **Temporary male sterility** | **>0.15 Gy** | — |
| **Transient skin erythema** | **2 Gy** | Hours to 1–2 days (may take 10–14 days) |
| **Cataract** | **2 Gy** to the eye | **Posterior** lens; **high-LET** (neutrons, alpha) much more effective |
| **Temporary epilation** | **3 Gy** | ~3 weeks |
| **Permanent female sterility**, early menopause | **>3.5 Gy** | — |
| **Robust (main) erythema** | **6 Gy** | ~10–14 days |
| **Permanent epilation** | **7 Gy** | — |
| **Moist desquamation** | **15 Gy** | Begins ~4 weeks |
| **Vascular damage**, ulceration, necrosis | **>20 Gy** | Ulceration and depigmentation are late effects (dermal damage) |


### Acute radiation syndrome (whole-body dose)
**LD50/X** = the dose that kills 50% of a population within X days.

<div class="tbl-cap"><b>Table 144.31</b></div>

| Whole-body dose | LD | Cause of death |
| --- | --- | --- |
| **3–4 Gy** | **LD50/60** | **Hematopoietic** (marrow failure) |
| **~10 Gy** | **LD50/5** (days) | **Gastrointestinal** (gut lining denuded; **small bowel most sensitive**) |
| **~100 Gy** | **LD50/2** | **Cerebrovascular** (neurovascular) syndrome |

### Hereditary effects
- **Doubling dose** = dose that doubles the spontaneous mutation rate in a population: **about 1 Gy**.
- Individual risk of a hereditary effect is about **0.2% per Sv**. Example: 100 mSv to the gonads → 0.2% × 0.1 = **0.02%**.

### Stochastic effects and cancer
- **Random, with no threshold**, appearing after a **latent period of years**. Risk depends on **dose, dose rate, and tissue type**.
- Hard to measure, because cancer is common, background radiation is everywhere, and most people exposed to medical radiation have no ill effects.
- **Solid tumors: linear no-threshold (LNT) model**, latency up to **~25 years**.
- **Leukemia: linear-quadratic model**, latency **5–7 years**.
- **Cancer risk (acute, from atomic bomb survivors): about 8% per Gy** (e.g., 3 Gy → ~24%; Core Rad's worked example pairs 24% with 4 Gy, an arithmetic slip). **Leukemia: about 1% per Sv** acute. **Chronic, low dose-rate exposure (radiation workers): about 4% per Gy.**
- Core Rad calls the **thyroid** the most radiosensitive tissue in the body.


### Classic exposure histories

<div class="tbl-cap"><b>Table 144.32</b></div>

| Exposed group | Cancer |
| --- | --- |
| **Ankylosing spondylitis** treated with X-rays | **Leukemia** |
| **Fluoroscopy for tuberculosis** (repeated) | **Breast cancer** |
| **Marshall Islands** (nuclear testing fallout) | **Thyroid tumors** |
| **Uranium miners** (radon) | **Lung cancer** |
| **Radium dial painters** (licked brushes) | **Bone sarcoma**, nasopharyngeal (paranasal sinus) carcinoma |

### Radiation and the fetus
These effects apply to **significant exposures** (Core Rad's example: ~2 Gy); they are not expected at diagnostic doses.

<div class="tbl-cap"><b>Table 144.33</b></div>

| Gestational age | Main risk |
| --- | --- |
| **Weeks 0–2** (pre-implantation) | **"All or nothing"**: either loss of the pregnancy or no effect |
| **Weeks 2–8** (organogenesis; Core Rad says 2–6) | **Congenital malformations**, neonatal death |
| **Weeks 8–15** | **Intellectual disability (~40% per Sv)**, small head size, childhood cancer |
| **Weeks 15–25** | Intellectual disability (~10% per Sv), childhood cancer |

---

## 11. Radiation protection and dose limits
*Core Rad pp. 1213–1214 · CTC Vol 2 pp. 579–580*

### Dose limits

<div class="tbl-cap"><b>Table 144.34</b></div>

| Who | Annual limit |
| --- | --- |
| **Occupational, whole body (effective dose)** | **50 mSv (5 rem)** |
| **Lens of the eye** | **150 mSv** |
| **Skin, extremities, any single organ** | **500 mSv (50 rem)** |
| **Embryo/fetus of a declared pregnant worker** | **5 mSv over the pregnancy (0.5 rem); 0.5 mSv per month** |
| **General public** | **1 mSv (100 mrem)** |
| **Unrestricted area** | ≤**0.02 mSv (2 mrem) in any hour** |

- The public limit (1 mSv/year) is actually **lower than the 5 mSv allowed for the fetus of a radiation worker**.
- A **lead apron cuts the externally measured dose about 20-fold**, and the mother's tissues roughly halve the fetal dose again.


> [!pearl] Pearl · Crack the Core
> **NRC numbers in rem:** **5 rem** total body per year, **50 rem** to skin, extremity, or any organ, **0.5 rem** to the embryo/fetus over the whole pregnancy, **100 mrem** per year to the public, and no more than **2 mrem per hour** in an unrestricted area.

### Background radiation
- Average background is about **3 mSv per year** (excluding medical), varying with location.
- Using a doubling dose of ~1 Gy, 3 mSv/year adds about **0.3%** to the baseline mutation rate.
- **Radon is about 55% of background** (Core Rad). It is an **alpha emitter** with a half-life of about **3–4 days** (3.8 days), and its parent is **radium** (half-life 1,600 years). Its effective dose is high because **WR = 20** (alpha) and only the lung is irradiated (WT ~0.1). Radon is blamed for roughly **20,000 deaths per year** (in the US).


### Ways to lower dose
- **Time:** less fluoro time, pulsed fluoro.
- **Distance:** inverse-square law (double the distance → ¼ the dose).
- **Shielding:** lead aprons, thyroid shields, ceiling-mounted shields.
- **Technique:** collimate, filter, avoid magnification, keep the detector close to the patient and the tube far away.

---

## 12. Statistics
*Core Rad p. 1211 · CTC Vol 2 p. 461*

### The 2 × 2 table

<div class="tbl-cap"><b>Table 144.35</b></div>

| | Disease present | Disease absent |
| --- | --- | --- |
| **Test positive** | True positive (TP) | False positive (FP) |
| **Test negative** | False negative (FN) | True negative (TN) |

<div class="tbl-cap"><b>Table 144.36</b></div>

| Measure | Formula | Question it answers | Depends on prevalence? |
| --- | --- | --- | --- |
| **Sensitivity** | **TP / (TP + FN)** | Of people with disease, how many test positive? | No |
| **Specificity** | **TN / (TN + FP)** | Of people without disease, how many test negative? | No |
| **PPV** | **TP / (TP + FP)** | If the test is positive, how likely is disease? | **Yes** (rises with prevalence) |
| **NPV** | **TN / (TN + FN)** | If the test is negative, how likely is no disease? | **Yes** (falls with prevalence) |

### ROC curve
A **receiver operating characteristic (ROC) curve** plots **true-positive fraction (sensitivity)** against **false-positive fraction (1 − specificity)** as the decision threshold changes.
- **Lowering the threshold** (calling more cases positive) moves the point **up and to the right**: **sensitivity rises, but so does the false-positive rate**.
- A better test bows toward the upper left corner; the area under the curve (AUC) summarizes overall performance (0.5 = coin flip, 1.0 = perfect).

> [!pearl] Pearl · Crack the Core
> **Screening mammography PPV1** (anything other than BI-RADS 1 or 2 on a screen) should be **about 4%**, with **3–8 cancers found per 1,000 screens**.

---

## Core Review points

### Radiography
- Focal-spot blur rises with object-to-detector distance and falls with source-to-object distance; a longer SID sharpens edges. ([[Physics - Physics quick review - Questions#Question 12|CR Q 12]]) ([[Physics - Physics quick review - Questions#Question 14|CR Q 14]])
- Entrance exposure ∝ kV² × mAs; raising kV while cutting mAs lowers dose. ([[Physics - Physics quick review - Questions#Question 13|CR Q 13]])
- Heel effect: put the thicker part on the cathode side; intensity can vary ~45% across the field. ([[Physics - Physics quick review - Questions#Question 18|CR Q 18]])
- As energy rises, bone and soft-tissue attenuation both fall and their difference narrows (basis of dual-energy subtraction). ([[Physics - Physics quick review - Questions#Question 16|CR Q 16]])
- Nyquist: sample at twice the spatial frequency; 4 lp/mm needs 0.125 mm pixels. ([[Physics - Physics quick review - Questions#Question 39|CR Q 39]])
- Radiation-induced sarcoma typically follows therapeutic doses of ~50–60 Gy. ([[Physics - Physics quick review - Questions#Question 20|CR Q 20]])

### Fluoroscopy
- Fewer pulses per second lowers dose, but halving frame rate (30 → 15) saves only ~25%. ([[Physics - Physics quick review - Questions#Question 46|CR Q 46]]) ([[Physics - Physics quick review - Questions#Question 67|CR Q 67]])
- Removing the grid cuts dose by about one-third to one-half. ([[Physics - Physics quick review - Questions#Question 66|CR Q 66]])
- Routine fluoro skin rates of 10–50 mGy/min reach 0.6–3 Gy in an hour; most skin injuries follow interventional procedures. ([[Physics - Physics quick review - Questions#Question 68|CR Q 68]])

### CT
- **Lower kVp**: iodine attenuation ↑ (nearer its 33 keV K-edge), noise ↑, dose ↓, pseudoenhancement ↓; the strongest dose lever. ([[Physics - Physics quick review - Questions#Question 21|CR Q 21]]) ([[Physics - Physics quick review - Questions#Question 25|CR Q 25]]) ([[Physics - Physics quick review - Questions#Question 37|CR Q 37]]) ([[Physics - Physics quick review - Questions#Question 58|CR Q 58]])
- With filtered back projection, noise ∝ 1/√mAs: quadruple mAs to halve noise. ([[Physics - Physics quick review - Questions#Question 78|CR Q 78]]) ([[Physics - Physics quick review - Questions#Question 79|CR Q 79]])
- Effective mAs = mA × rotation time ÷ pitch. ([[Physics - Physics quick review - Questions#Question 80|CR Q 80]])
- Kernel choice trades resolution against noise, never dose; iterative reconstruction mainly lowers noise. ([[Physics - Physics quick review - Questions#Question 35|CR Q 35]]) ([[Physics - Physics quick review - Questions#Question 81|CR Q 81]])
- CTDIvol is scanner output in a phantom, not patient dose; SSDE = CTDIvol × size factor; effective dose isn't on the exam card. ([[Physics - Physics quick review - Questions#Question 31|CR Q 31]]) ([[Physics - Physics quick review - Questions#Question 33|CR Q 33]]) ([[Physics - Physics quick review - Questions#Question 34|CR Q 34]])
- Metal artifact: raise kVp, reconstruct thicker slices, or use monochromatic dual-energy images (less beam hardening). ([[Physics - Physics quick review - Questions#Question 15|CR Q 15]]) ([[Physics - Physics quick review - Questions#Question 17|CR Q 17]]) ([[Physics - Physics quick review - Questions#Question 19|CR Q 19]]) ([[Physics - Physics quick review - Questions#Question 71|CR Q 71]])
- Dual-energy material separation (e.g., stone composition) exploits element-specific K-edges at two kVp settings. ([[Physics - Physics quick review - Questions#Question 29|CR Q 29]])
- Streaks across the abdomen from arms at the sides = photon starvation; raise the arms. ([[Physics - Physics quick review - Questions#Question 69|CR Q 69]])
- Concentric rings = miscalibrated or failed detector element. ([[Physics - Physics quick review - Questions#Question 70|CR Q 70]])
- Gas-bubble motion artifact in a contrast-filled stomach arises from both acquisition and reconstruction. ([[Physics - Physics quick review - Questions#Question 64|CR Q 64]])
- MIP displays the brightest voxel; dense calcium or stents can hide the lumen. ([[Physics - Physics quick review - Questions#Question 84|CR Q 84]])

### MRI parameters and artifacts
- Wider receiver bandwidth reduces metal susceptibility artifact. ([[Physics - Physics quick review - Questions#Question 1|CR Q 1]]) ([[Physics - Physics quick review - Questions#Question 10|CR Q 10]])
- A receive coil farther from the anatomy lowers SNR. ([[Physics - Physics quick review - Questions#Question 2|CR Q 2]])
- Wraparound: phase oversampling for 2D, slice oversampling for 3D slabs. ([[Physics - Physics quick review - Questions#Question 3|CR Q 3]]) ([[Physics - Physics quick review - Questions#Question 74|CR Q 74]])
- Thin slices with usable SNR → 3D acquisition; motion-prone patients → radial (PROPELLER/BLADE) sampling. ([[Physics - Physics quick review - Questions#Question 4|CR Q 4]]) ([[Physics - Physics quick review - Questions#Question 5|CR Q 5]])
- Gibbs (truncation) artifact: regularly spaced parallel bands next to sharp interfaces. ([[Physics - Physics quick review - Questions#Question 6|CR Q 6]])
- Scan time = TR × phase steps × NEX ÷ ETL; frequency steps cost no time; parallel imaging drops phase steps using coil geometry. ([[Physics - Physics quick review - Questions#Question 7|CR Q 7]]) ([[Physics - Physics quick review - Questions#Question 47|CR Q 47]]) ([[Physics - Physics quick review - Questions#Question 88|CR Q 88]]) ([[Physics - Physics quick review - Questions#Question 89|CR Q 89]])
- Voxel = (FOV ÷ phase steps) × (FOV ÷ frequency steps) × slice thickness. ([[Physics - Physics quick review - Questions#Question 55|CR Q 55]])
- Fat–water shift 3.5 ppm ≈ 220 Hz at 1.5 T (440 Hz at 3 T). Type 1 chemical shift appears only in the frequency direction; type 2 (India ink) on opposed-phase GRE. ([[Physics - Physics quick review - Questions#Question 23|CR Q 23]]) ([[Physics - Physics quick review - Questions#Question 26|CR Q 26]]) ([[Physics - Physics quick review - Questions#Question 49|CR Q 49]]) ([[Physics - Physics quick review - Questions#Question 50|CR Q 50]]) ([[Physics - Physics quick review - Questions#Question 72|CR Q 72]])
- GRE: no 180° pulse, more T2* and residual transverse magnetization; T1-weighted GRE = short TE, flip angle >45°. ([[Physics - Physics quick review - Questions#Question 27|CR Q 27]]) ([[Physics - Physics quick review - Questions#Question 40|CR Q 40]])
- STIR nulls fat as its inverted magnetization crosses zero; never use it after gadolinium (unpredictable T1 shortening). ([[Physics - Physics quick review - Questions#Question 28|CR Q 28]]) ([[Physics - Physics quick review - Questions#Question 51|CR Q 51]])
- Spin echo: 180° at TE/2; fast flow is dark (misses one pulse). GRE slab-edge vessels are bright from inflow (time-of-flight). ([[Physics - Physics quick review - Questions#Question 52|CR Q 52]]) ([[Physics - Physics quick review - Questions#Question 53|CR Q 53]]) ([[Physics - Physics quick review - Questions#Question 54|CR Q 54]])
- Motion ghosts run in the phase direction: swap the phase axis or use respiratory navigators. ([[Physics - Physics quick review - Questions#Question 56|CR Q 56]]) ([[Physics - Physics quick review - Questions#Question 73|CR Q 73]]) ([[Physics - Physics quick review - Questions#Question 76|CR Q 76]])
- Patchy fat saturation = field inhomogeneity; zipper = RF leak; bSSFP edge bands = moiré; central signal loss at 3 T = dielectric effect. ([[Physics - Physics quick review - Questions#Question 57|CR Q 57]]) ([[Physics - Physics quick review - Questions#Question 62|CR Q 62]]) ([[Physics - Physics quick review - Questions#Question 75|CR Q 75]]) ([[Physics - Physics quick review - Questions#Question 77|CR Q 77]])
- b-value reflects diffusion gradient amplitude, duration, and spacing; bipolar gradients drive DWI (EPI) and phase contrast. ([[Physics - Physics quick review - Questions#Question 44|CR Q 44]]) ([[Physics - Physics quick review - Questions#Question 61|CR Q 61]])
- USPIO: macrophages carry iron into normal nodes → susceptibility signal loss; replaced nodes stay bright. ([[Physics - Physics quick review - Questions#Question 22|CR Q 22]])

### MRI safety
- Whole-body SAR limit 4 W/kg (over 15 min); SAR roughly quadruples when field strength or flip angle doubles. ([[Physics - Physics quick review - Questions#Question 38|CR Q 38]]) ([[Physics - Physics quick review - Questions#Question 85|CR Q 85]])
- Zones: I public, II screening, III control room, IV magnet. Cardiac arrest → move the patient out before CPR. ([[Physics - Physics quick review - Questions#Question 59|CR Q 59]]) ([[Physics - Physics quick review - Questions#Question 60|CR Q 60]]) ([[Physics - Physics quick review - Questions#Question 87|CR Q 87]])
- MR conditional = safe only under specified scan conditions. Old metallic tattoo ink can heat. ([[Physics - Physics quick review - Questions#Question 9|CR Q 9]]) ([[Physics - Physics quick review - Questions#Question 90|CR Q 90]])

### Ultrasound
- Doppler shift rises toward the probe; power Doppler is direction-independent, slow-flow sensitive, and doesn't alias. ([[Physics - Physics quick review - Questions#Question 32|CR Q 32]]) ([[Physics - Physics quick review - Questions#Question 45|CR Q 45]])
- "Dirty" shadowing behind gas is reverberation; posterior enhancement reflects low attenuation plus attenuation-correction (TGC) artifact. ([[Physics - Physics quick review - Questions#Question 42|CR Q 42]]) ([[Physics - Physics quick review - Questions#Question 48|CR Q 48]])
- Bernoulli equation reflects conservation of energy. ([[Physics - Physics quick review - Questions#Question 92|CR Q 92]])

---

## 13. Practice cases

> [!question]- The fluoroscopist switches from a 10 cm to a 5 cm field of view on an image intensifier. What happens to patient skin dose?
> **It rises about 4 times.** The smaller field is spread over the same output phosphor (4 times dimmer), and automatic exposure control compensates.

> [!question]- A CT abdomen has CTDIvol 15 mGy over a 40 cm scan length. Estimate the DLP and effective dose.
> **DLP = 15 × 40 = 600 mGy·cm. Effective dose ≈ 600 × 0.017 ≈ 10 mSv.**

> [!question]- A radiotracer has a physical half-life of 6 hours and a biologic half-life of 3 hours. What is the effective half-life?
> **2 hours.** Te = (6 × 3) / (6 + 3) = 18/9.

> [!question]- On a T1-weighted MRI, a pelvic mass is bright and becomes dark with fat suppression. What is in it?
> **Fat** (short T1). If it stayed bright with fat suppression, think subacute blood or protein instead.

> [!question]- Widening the receiver bandwidth on an MRI sequence. Effect on SNR and chemical shift artifact?
> **SNR goes down** (more noise accepted) and **chemical shift artifact goes down**; scan time also gets shorter.

> [!question]- A 4 MHz transducer images an organ 10 cm deep. How much attenuation for the beam traveling that distance?
> **About 20 dB** (0.5 dB/cm/MHz × 4 MHz × 10 cm).

> [!question]- A pregnant radiology technologist declares her pregnancy. What is her fetal dose limit?
> **5 mSv over the pregnancy, 0.5 mSv per month.**

> [!question]- Which radionuclides decay by electron capture, and where are they made?
> **Ga-67, In-111, I-123, Tl-201 ("GIIT").** All are cyclotron-produced (proton-rich).

---

← [[Physics - Gadolinium-based contrast media|15.3 Gadolinium-based contrast media]] · [[Textbook/index|Contents]] · [[Textbook/15 Physics & contrast/index|Chapter 15]] · [[Physics - Physics quick review - Questions|Practice questions]] · [[Strategy - Exam approach and gamesmanship|16.1 Exam approach and gamesmanship]] →
