---
type: session
n: 244
date: 2027-11-23
day: Tue
id: M395
system: Physics
topics: ["Fluoroscopy", "CT"]
parts: [B652, B653]
minutes: 12
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: Fluoroscopy and CT dose and artifacts

⏱ about 12 minutes · Session 244 of 398 · Tue Nov 23, 2027 · Full notes: [[Physics - Physics quick review#5. Fluoroscopy|Fluoroscopy]] · [[Physics - Physics quick review#6. CT|CT physics]]

> When you finish, tick **done** in the properties at the top. It feeds the [[Core Curriculum Home|session log]].

---

## The one idea (about 1 min)

Both modalities are about **managing dose you can't see**. In fluoroscopy each frame is cheap but the minutes add up, so **skin dose is the thing to manage**. In CT the dose numbers build in a chain (**CTDIw → CTDIvol → DLP → effective dose**), and each step answers a different question. Both sections of the notes are text only, so there's no unknown case today; the tables do the work.

> [!tip] Crack the Core
> Fluoroscopy shares federal dose regulation with only one other thing: the **mammography phantom**, which must stay **under 3 mGy per image with a grid**. Note that this is a phantom rule, and there's **no limit for an individual patient**.

---

## Fluoroscopy (about 4 min)

### The numbers

- Continuous fluoro runs at about **1 to 5 mA**, roughly **0.01 µGy per frame** at the detector, about **500 times fewer photons** than a chest film.
- **Federal cap on entrance air kerma: 100 mGy/min** in normal mode, raised to **200 mGy/min** when high-level mode is switched on (it must sound and show an alarm). These are Core Radiology's rounded figures; the exact FDA values are **88 and 176 mGy/min**.
- Typical skin dose rate is **10 to 30 mGy/min**. At the high-level maximum, the **2 Gy erythema threshold can be reached in about 10 minutes**. **Big patients** are most at risk.

### Why magnification costs dose

Halve the field of view (10 cm to 5 cm) and that small area is spread across the whole output phosphor, so the picture is **4 times dimmer**. The automatic control answers by turning up the input, so **skin dose rises about 4 times**. Going from 10 to 7 cm roughly doubles it.

### What raises and lowers dose

Cover the right column and say which way dose goes.

| Change | Effect on dose |
| --- | --- |
| **Move the tube farther from the skin** | **Down.** Inverse-square law. |
| **Add filtration** | **Down.** Removes soft photons that would only be absorbed in skin. |
| **Take out the grid** (children) | **Down.** No Bucky penalty, at the price of more scatter. |
| **Collimate** | **Down.** Less tissue irradiated and less scatter. |
| **Pulsed fluoro, last-image hold** | **Down.** Fewer frames. |
| **Shift the beam angle during a long case** | **Peak skin dose down.** The entrance dose is spread over more skin. |
| **Electronic magnification** | **Up**, as much as **4 times** when the field of view is halved. |
| **Large patient** | **Up.** Automatic exposure control boosts output. |

---

## CT (about 4 min)

From the fluoro room to the CT scanner, where the dose is a calculated chain.

### The dose chain

1. **CTDIw** = ⅔ peripheral + ⅓ central dose from **one rotation** in a phantom (16 cm head or 32 cm body; the **16 cm phantom always reads higher**).
2. **CTDIvol = CTDIw / pitch.** Pitch under 1 overlaps and adds dose; pitch over 1 leaves gaps and saves dose. It's the average dose in the scanned volume and **ignores scan length**.
3. **DLP = CTDIvol × scan length** (mGy·cm). It counts how much of the patient was covered, so it's **the best CT number for risk**.
4. **Effective dose ≈ DLP × a body-region factor** (Core Radiology: head 0.0023, chest 0.019, abdomen and pelvis 0.017 mSv per mGy·cm).

Worked example: an abdomen with DLP 900 gives 900 × 0.017, about **15 mSv**.

### Hounsfield units in three facts

- **HU = 1000 × (µ tissue − µ water) / µ water.** Water 0, air −1000.
- **10 HU is a 1% attenuation difference.**
- Gray and white matter differ by only about **0.5%**, which is why CT's contrast resolution matters.

> [!tip] Crack the Core
> A rise of **less than 10 HU** between non-contrast and contrast scans sits within CT's technical noise and **doesn't count as enhancement**. This **pseudoenhancement** mainly fools you in small cysts, and gets rare once a cyst passes 1.5 cm.

### Doses worth knowing (mSv)

| Exam | Effective dose |
| --- | --- |
| Chest radiograph (PA and lateral) | **0.1** |
| Mammogram | **0.4** |
| Head CT | **2** |
| Chest CT | **7** |
| Abdomen CT | **8** |
| TIPS | about **100** |

---

## Lookalikes: CT artifacts (about 2 min)

Cover the right column and name the artifact.

| Artifact | What gives it away |
| --- | --- |
| **Beam hardening** | **Dark streaks between dense structures** (posterior fossa) and **cupping**. Dense material filters out the soft photons. |
| **Metal streak** | Bright and dark rays **fanning out from metal**. Photon starvation plus beam hardening. |
| **Photon starvation** | **Horizontal streaky noise** through a wide part like the shoulders. Fix with tube current modulation. |
| **Partial volume** | A voxel holds two tissues: wrong HU, soft edges, fake "enhancement" in a small cyst. Thinner slices help. |
| **Ring** | **Concentric circles** from a miscalibrated or failed detector element on a third-generation scanner. |

---

## Check yourself (about 2 min)

> [!question]- The fluoroscopist switches from a 10 cm to a 5 cm field of view. What happens to skin dose?
> **It rises about 4 times**, because the automatic exposure control makes up for a 4-times dimmer image.

> [!question]- How long at the high-level maximum rate to reach the threshold for skin erythema?
> **About 10 minutes** (200 mGy/min to reach 2 Gy).

> [!question]- Name two changes that cut patient dose without changing the field of view.
> **Any two of:** more tube-to-skin distance, extra filtration, removing the grid, collimating, pulsed fluoro or last-image hold.

> [!question]- A CT abdomen has CTDIvol 15 mGy over 40 cm. Estimate DLP and effective dose.
> **DLP 600 mGy·cm; effective dose about 10 mSv** (600 × 0.017).

> [!question]- Which CT dose number best reflects the patient's overall risk, and why?
> **DLP**, because it includes how much length was scanned; CTDIvol doesn't.

> [!question]- A tiny renal cyst goes from 8 HU to 15 HU after contrast. Enhancing?
> **No.** A 7 HU rise is under the 10 HU threshold, so call it pseudoenhancement.

---

Want more? Read the full [[Physics - Physics quick review#5. Fluoroscopy|fluoroscopy]] and [[Physics - Physics quick review#6. CT|CT]] sections, review [[Physics - Physics quick review#11. Radiation protection and dose limits|radiation protection]], or go on to [[Physics - Physics quick review#7. MRI|MRI]].
