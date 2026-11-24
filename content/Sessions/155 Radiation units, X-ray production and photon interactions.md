---
type: session
n: 155
date: 2027-07-20
day: Tue
id: M393
system: Physics
topics: ["Radiation quantities and units", "X-ray production and interactions with matter"]
parts: [B648, B649]
minutes: 13
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: Radiation units, X-ray production and photon interactions

⏱ about 13 minutes · Session 155 of 398 · Tue Jul 20, 2027 · Full notes: [[Physics - Physics quick review#1. Radiation quantities and units|Quantities and units]] · [[Physics - Physics quick review#2. X-ray production and interactions with matter|X-ray production]]

> When you finish, tick **done** in the properties at the top. It feeds the [[Core Curriculum Home|session log]].

---

## The one idea (about 1 min)

Follow the photon from the tube to the patient. An X-ray tube is mostly a **heater** that turns a sliver of electron energy into photons; those photons then interact with tissue in three ways, and the energy they leave behind is described by a **ladder of quantities** that starts in the air and ends with a whole-body risk estimate. Each rung adds one correction.

> [!tip] Crack the Core
> Activity units show up in spill rules. A **major spill** is more than **100 mCi** of Tc-99m or Tl-201, more than **10 mCi** of In-111 or Ga-67, or more than **1 mCi** of I-131.

---

## Radiation quantities, the ladder (about 3 min)

There are no images in this part of the notes, so learn the rungs in order.

1. **Exposure:** charge freed per kg of **air** (C/kg; old unit the roentgen).
2. **Air kerma:** energy handed from photons to electrons in air (**Gy**, J/kg). Describes the incoming beam.
3. **Absorbed dose:** energy left in **tissue** (**Gy**). Depends on kV and the tissue's Z; **bone absorbs about 4 times more** than soft tissue for the same air kerma.
4. **Equivalent dose:** absorbed dose × **radiation weighting factor (WR)**, in **Sv**. WR reflects linear energy transfer (LET). X-rays, gamma rays and electrons have **WR 1**; **alpha particles have WR 20** because of their high LET.
5. **Effective dose:** add up dose × WR × **tissue weighting factor (WT)** over every exposed organ, in **Sv**. It estimates the whole-body risk of an uneven exposure. WT runs from **0.12** (marrow, colon, lung, breast, stomach) down to **0.01** (bone surface, brain, skin).

### Gy vs Sv in one line

For X-rays, **1 Gy of absorbed dose = 1 Sv of equivalent dose**, because WR is 1. For alpha particles the same 1 Gy is **20 Sv**.

### The one holdout

SI units are used almost everywhere. **The curie is the exception**; tracer doses are still ordered in millicuries.

---

## How the tube makes X-rays (about 3 min)

Now back up to where the photons come from. Electrons slam into a **tungsten anode (Z 74)**; about **99% of their energy becomes heat** and only about **1% becomes X-rays**.

| | Bremsstrahlung | Characteristic X-rays |
| --- | --- | --- |
| Share of output | **About 90%** | About 10% |
| How | Electron braked by the field of a nucleus gives off a photon | Electron knocks out a **K-shell electron**; an outer electron drops in and the energy gap leaves as a photon |
| Spectrum | **Continuous**; **maximum keV = kVp**, **average about a third** of that | **Fixed lines** for the target metal |
| Needs | Any kV | kV above the **K-shell binding energy** (about 70 keV for tungsten) |

### How kV changes the output

- **Output scales with kV².**
- A **15% rise in kV roughly doubles** the photons reaching the detector.
- With automatic exposure control, more kV means **less dose and less contrast**.

### Heel effect

Photons made deep in the target have to cross anode material on the way out, so **the anode side of the beam is weaker**. The anode angle is the main factor: a **smaller anode angle makes the heel effect stronger**. Mammography exploits it by putting the **cathode side at the chest wall**.

---

## What photons do in tissue (about 3 min)

Once the beam reaches the patient, three interactions matter (see the table under Lookalikes). Whatever energy an ejected electron carries is dropped close by, because energetic electrons don't travel far, but they ionize a lot on the way: a **30 keV electron causes about 1,000 ionizations**.

> [!tip] Crack the Core
> After chemoembolization, **Lipiodol causes beam hardening** on follow-up CT. The streaks can hide leftover enhancing tumor, so study the margins of the treated lesion carefully.

### Attenuation in one formula

**N = N₀ × e^(−µt).** The fraction that gets through is e^(−µt).

- Example: µ = 0.5 per cm through 1 cm lets about **61%** through.
- Dividing µ by density gives the **mass attenuation coefficient**, which no longer depends on density: it is the same for water and ice.

---

## Lookalikes (about 3 min)

### Units that look alike

Cover the right two columns and convert.

| Image | Unit | What gives it away |
| --- | --- | --- |
| — | **Gray (Gy)** | Energy per mass, **J/kg**. Used for **air kerma and absorbed dose**. Old unit: **rad**. **1 Gy = 100 rad**, so 1 rad = 10 mGy. |
| — | **Sievert (Sv)** | Gy after weighting for radiation type (and tissue). Used for **equivalent and effective dose**. Old unit: **rem**. **1 Sv = 100 rem**, so 1 rem = 10 mSv. |
| — | **Coulomb per kg** | **Exposure**, ionization in air. **1 R = 2.58 × 10⁻⁴ C/kg.** |
| — | **Becquerel (Bq)** | **Activity**, one decay per second. |
| — | **Curie (Ci)** | Old activity unit, still used in nuclear medicine. **1 Ci = 3.7 × 10¹⁰ Bq**, so **1 mCi = 37 MBq**. |

### Three photon interactions

Cover the right two columns and name the interaction.

| Image | Interaction | What gives it away |
| --- | --- | --- |
| — | **Coherent (Rayleigh) scatter** | Photon changes direction with **no energy given up**. Under 5% of events, no patient dose, minor. |
| — | **Photoelectric effect** | Photon is **completely absorbed** and ejects an **inner-shell** electron. Varies with **Z³/E³**, dominates at low energy (under ~25 keV in soft tissue). It **creates contrast** and deposits **dose**. |
| — | **Compton scatter** | Photon knocks out an **outer-shell** electron and carries on with **less energy** in a new direction. Depends on **electron density**; dominates above ~25 keV in soft tissue. It **degrades contrast** and is the main source of **staff dose**. |

---

## Check yourself (about 2 min)

> [!question]- A tissue receives 0.5 Gy from alpha particles. What is the equivalent dose?
> **10 Sv.** Multiply by WR 20 for alpha radiation.

> [!question]- Convert 5 rem to mSv.
> **50 mSv.** One rem is 10 mSv.

> [!question]- A dose of 20 mCi of a tracer is how many MBq?
> **740 MBq.** Each mCi is 37 MBq.

> [!question]- Why does iodine or bone give so much contrast at low kV?
> **The photoelectric effect rises with Z³ and falls with E³**, so high-Z material at low energy absorbs far more than soft tissue.

> [!question]- A tube runs at 60 kVp with a tungsten target. Will you see tungsten K characteristic X-rays?
> **No.** The kV is below tungsten's K-shell binding energy of about 70 keV.

> [!question]- Which interaction is responsible for most of the scatter that reaches staff?
> **Compton scatter**, which dominates at diagnostic energies in soft tissue.

---

Want more? Read the full [[Physics - Physics quick review#1. Radiation quantities and units|units section]] and [[Physics - Physics quick review#2. X-ray production and interactions with matter|X-ray production section]], then go on to [[Physics - Physics quick review#3. Radiography, detectors and image quality|radiography and detectors]].
