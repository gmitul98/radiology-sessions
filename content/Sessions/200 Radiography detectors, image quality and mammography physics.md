---
type: session
n: 200
date: 2027-09-22
day: Wed
id: M394
system: Physics
topics: ["Radiography, detectors and image quality", "Mammography"]
parts: [B650, B651]
minutes: 14
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: Radiography detectors, image quality and mammography physics

⏱ about 14 minutes · Session 200 of 398 · Wed Sep 22, 2027 · Full notes: [[Physics - Physics quick review#3. Radiography, detectors and image quality|Radiography and detectors]] · [[Physics - Physics quick review#4. Mammography|Mammography physics]]

> When you finish, tick **done** in the properties at the top. It feeds the [[Core Curriculum Home|session log]].

---

These sections are pure physics with no diagnosis to show, so there is no unknown today.

## The one idea (about 1 min)

Keep **contrast** and **blur** in separate boxes, because different things control them. Mammography is the same physics pushed to the limit: fat, gland and tumor attenuate almost identically, so every choice there is made to **wring out contrast** and **see tiny calcifications** while keeping blur down.

- **Contrast** depends first on getting **enough photons** to the detector, then on **cutting scatter**. Scatter outnumbers primary photons 5 to 10 times in radiography, and **higher kV adds scatter**. **Collimation** is the rare move that both improves the image and lowers dose.
- **Blur** has only **three sources**, and none of them touch contrast: a **bigger focal spot**, **motion** during a longer exposure, and a **thicker, faster receptor**.

> [!tip] Crack the Core
> **Mammography always uses a grid, except on magnification views**, where the air gap does the cleanup. A moving grid that stalls leaves fine **horizontal grid lines** across the image.

---

## Radiography, detectors and image quality (about 4 min)

### Grid ratio vs Bucky factor

- **Grid ratio** = lead strip **height divided by gap width**. Typical **8 to 12** for radiography, about **5** for mammography. Higher means better scatter cleanup.
- **Bucky factor** = **incident over transmitted** radiation, the **dose penalty**. Typical **5 to 10** for radiography, about **2** for mammography.
- Grids are left off for **extremities** and often for **children**.

### Beam quality

**Half-value layer** is the aluminum thickness that halves the beam, and it **rises with energy**: about **0.3 mm** for mammography, **3 mm** for radiography, **8 to 9 mm** for CT. Filtering out low-energy photons "hardens" the beam and spares skin dose.

### Film still gets asked

On the H&D curve, a **steep slope** means **high contrast, narrow latitude** (mammography); a **shallow slope** means **wide latitude** (chest radiograph).

The digital detectors are compared side by side in the lookalikes below.

---

## Mammography physics (about 4 min)

Each design choice serves contrast or sharpness:

- **Low kV (~25)** pushes the photoelectric effect, which drives contrast.
- **Molybdenum target** (K-edge 20 keV) emits characteristic X-rays at **17 and 19 keV**, right where breast contrast peaks. A **Mo filter** strips both the useless low-energy photons and those above its K-edge. **Rhodium** shifts the spectrum up for **thicker or denser breasts**.
- **Small focal spot** (0.3 mm contact, **0.1 mm magnification**) for sharpness.
- **Compression** evens out thickness, cuts scatter and dose, reduces overlap, and limits motion and focal-spot blur.
- **Many photons** at the detector (~200 µGy vs ~5 for a radiograph) to keep noise down.

> [!tip] Crack the Core
> The **dose phantom** is 4.2 cm thick and 50% glandular, and it must stay **under 3 mGy per image with a grid**. That's a phantom rule; **there is no patient dose limit**. Expect about **2 mGy per view**, roughly 8 mGy for a 4-view screen.

### Magnification views

- **Magnification = SID / SOD.** With SID 65 cm and SOD 35 cm, about **1.85**.
- **No grid**: the **air gap** lets scatter miss the detector, which is also why mag views use fewer mAs (~70) than contact views (~100).

### MQSA numbers to know

- **240 mammograms** read in a 6-month window during the last 2 years of residency.
- **3 months** of mammography training and **60 hours** of education.
- **Phantom test weekly.** A passing phantom shows at least **4 fibers, 3 speck groups and 3 masses**.
- Patient's plain-language result letter within **30 days**. The **interpreting physician** answers for the QC program; the **FDA** enforces it.

> [!tip] Crack the Core
> Audit targets: recall **5 to 7%** (under 10%), **3 to 8 cancers per 1,000** screens, **PPV1 about 4%**. The audit is done **yearly**.

---

## Lookalikes (about 4 min)

### The digital detectors

The radiography section has no images. Cover the right two columns and name the detector.

| Image | Detector | What gives it away |
| --- | --- | --- |
| — | **Xenon ionization chamber** | High-pressure gas. **Measures** radiation accurately but **isn't used to make images**. |
| — | **Photostimulable phosphor (CR)** | **Barium fluorohalide** plate in a cassette; read with a **red laser**, gives off **blue light**. Enormous dynamic range, **10,000 to 1** vs 40 to 1 for screen-film. |
| — | **Cesium iodide (indirect DR)** | X-ray to **light** to charge. Absorbs well, but the **light spreads and blurs**. Also the input phosphor of image intensifiers. |
| — | **Amorphous selenium (direct DR)** | X-ray to **charge directly**, no light spread, **very sharp**. Its **K-edge is only ~13 keV**, so it absorbs poorly at radiography energies; used in **digital mammography**. |

### Mammography image-quality problems

Cover the right two columns and name the problem.

| Image | Problem | What gives it away |
| --- | --- | --- |
| ![[CTC2 p463 d2.jpg\|240]] | **Grid lines** | Fine, evenly spaced **parallel lines** across the breast. The moving grid didn't move properly. |
| ![[CTC2 p463 d1.jpg\|240]] | **Motion blur** | **Cooper ligaments look thick and fuzzy** (arrows), but the **skin is normal**. Often the inferior breast on the MLO, from weak compression or a long exposure. |
| — | **Breast edema** | Ligaments thickened **and the skin is thick too**. That's a real finding, not blur. |

*Images: Crack the Core Vol 2, p. 463.*

---

## Check yourself (about 2 min)

> [!question]- Which detector gives the sharpest image, and why?
> **Amorphous selenium.** It converts X-rays straight to charge, so there's no light spreading.

> [!question]- Name the three causes of blur.
> **Focal spot size, motion, and receptor thickness.** None of them changes contrast.

> [!question]- A grid raises the technique from 40 to 200 mAs. What is the Bucky factor?
> **5.** It's the factor by which the grid raises patient dose.

> [!question]- Why is a grid left out of magnification views?
> **The air gap between breast and detector already removes scatter**, so a grid would only add dose.

> [!question]- A large, dense breast measures 3.5 mGy per view. Is that a violation?
> **No.** The 3 mGy limit applies to the standard phantom, not to individual patients.

> [!question]- When do you switch to a rhodium filter?
> **For thicker or denser breasts.** It moves the spectrum to higher energy for better penetration.

---

Want more? Read the full [[Physics - Physics quick review#3. Radiography, detectors and image quality|radiography]] and [[Physics - Physics quick review#4. Mammography|mammography]] sections, then go on to [[Physics - Physics quick review#5. Fluoroscopy|fluoroscopy]].
