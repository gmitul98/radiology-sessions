---
type: session
n: 332
date: 2028-04-03
day: Mon
id: M397
system: Physics
topics: ["Nuclear medicine", "Radiation biology"]
parts: [B656, B657]
minutes: 15
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: Nuclear medicine physics and radiation biology

⏱ about 15 minutes · Session 332 of 398 · Mon Apr 3, 2028 · Full notes: [[Physics - Physics quick review#9. Nuclear medicine|Nuclear medicine physics]] · [[Physics - Physics quick review#10. Radiation biology|Radiation biology]]

> When you finish, tick **done** in the properties at the top. It feeds the [[Core Curriculum Home|session log]].

---

## The one idea (about 1 min)

Two sorting rules cover most of these questions. **Decay:** a nucleus decays to get back to the **band of stability**, so the neutron–proton imbalance tells you the decay mode and where the tracer was made. **Effects:** every radiation effect is either **deterministic** (a threshold, then worse **severity** with dose) or **stochastic** (no threshold, a higher **probability** with dose).

> [!tip] Crack the Core
> **"GIIT"** names the electron-capture tracers: **Ga-67, In-111, I-123, Tl-201**, all made in cyclotrons. The photons you image with thallium are really the **69 to 81 keV X-rays of its daughter, mercury-201**.

---

## Nuclear medicine physics (about 5 min)

- **Too many neutrons → beta-minus decay.** Neutron-rich tracers come from **reactors** (I-131, Sr-89, Y-90, Sm-153).
- **Too many protons → positron emission or electron capture.** Proton-rich tracers come from **cyclotrons** (F-18, N-13, and the electron-capture group).
- **Tc-99m** just sheds extra energy as a gamma ray (**isomeric transition**) and comes from a **Mo-99 generator**.

### Decay modes

| Decay | What changes |
| --- | --- |
| **Alpha** | Throws off a helium nucleus: **mass number down 4, Z down 2**. Heavy nuclei (Ra-223, radon). |
| **Beta-minus** | **Neutron becomes proton**: Z up 1, A unchanged. |
| **Beta-plus (positron)** | **Proton becomes neutron**: Z down 1. Gives the **511 keV** annihilation pair. |
| **Electron capture** | Nucleus grabs a K-shell electron; **Z down 1**. The vacancy yields a characteristic X-ray or Auger electron. |
| **Isomeric transition** | **No change in A or Z**, just a gamma ray. Tc-99m. |

### Formulas to own

- **λ = 0.693 / T½** and **A = A₀ e^(−λt)**.
- **Effective half-life: 1/Te = 1/Tp + 1/Tb.** Te is always **shorter than either**. Tp 6 h and Tb 3 h give **2 h**.
- **Cumulative activity = 1.44 × f × A₀ × Te.**

### Critical organs

![[CTC1 p568 d1.jpg|520]]

The **critical organ** gets the highest dose and limits how much you can give; it isn't always the target. A shortcut: pick where the tracer **lingers longest**. Pertechnetate hits the **stomach**, HIDA the **gallbladder wall**, gallium the **distal colon**, MAG3 the **bladder**, DMSA the **renal cortex**. *Crack the Core Vol 1, p. 568.*

### Quality control in one glance

- **Dose calibrator:** constancy **daily** (Cs-137), linearity **quarterly** (decaying Tc-99m), accuracy **yearly**.
- **Gamma camera uniformity:** **daily** with a **Co-57** sheet.
- **Mo-99 breakthrough:** no more than **0.15 µCi per mCi** of Tc-99m.

---

## Radiation biology (about 5 min)

- **Deterministic (tissue reactions):** skin erythema, hair loss, cataract, sterility, acute radiation syndrome.
- **Stochastic:** the linear no-threshold assumption. **Cancer** and hereditary effects, after a latent period of **years**.

Most of the damage comes from **free radicals** made when radiation ionizes water.

> [!tip] Crack the Core
> The NRC limits, in rem: **5 rem** whole body per year, **50 rem** to skin, extremity or any organ, **0.5 rem** to the embryo or fetus over the pregnancy, **100 mrem** per year for the public, and at most **2 mrem in an hour** in an unrestricted area.

### Acute radiation syndrome (whole body)

- **3 to 4 Gy (LD50/60):** **marrow** failure.
- **About 10 Gy:** **gut** syndrome; the small bowel lining is lost.
- **About 100 Gy:** **cerebrovascular** syndrome, death within days.

### The fetus (significant exposures only)

- **Weeks 0 to 2:** **all or nothing**.
- **Weeks 2 to 8:** **malformations** (organogenesis).
- **Weeks 8 to 15:** **intellectual disability** (about 40% per Sv), small head.
- **Weeks 15 to 25:** intellectual disability at a lower rate (about 10% per Sv).

### Classic exposure stories

Ankylosing spondylitis treated with X-rays → **leukemia**. Repeated TB fluoroscopy → **breast cancer**. Marshall Islands fallout → **thyroid tumors**. Uranium miners → **lung cancer**. Radium dial painters → **bone sarcoma**.

### Cancer numbers

Solid tumors follow the **linear no-threshold** model with latency up to ~25 years; **leukemia** is **linear-quadratic** with latency of **5 to 7 years**. Hereditary **doubling dose** is about **1 Gy**.

---

## Lookalikes, deterministic thresholds (about 2 min)

Cover the right two columns and recall the threshold.

| Image | Effect | What gives it away |
| --- | --- | --- |
| — | **Fall in lymphocytes** | **0.5 Gy**; the earliest lab sign. |
| — | **Transient skin erythema** | **2 Gy**; within hours to a couple of days. |
| — | **Cataract** | **2 Gy** to the eye, **posterior** lens; high-LET radiation is far worse. (ICRP has lowered its threshold to about 0.5 Gy since 2011.) |
| — | **Temporary hair loss** | **3 Gy**, at about 3 weeks. **Permanent** at **7 Gy**. |
| — | **Main erythema** | **6 Gy**, at about 10 to 14 days. |
| — | **Moist desquamation** | **15 Gy**, starting around 4 weeks. Above 20 Gy, ulceration and necrosis. |

---

## Check yourself (about 2 min)

> [!question]- A tracer has a physical half-life of 6 hours and a biologic half-life of 3 hours. What is the effective half-life?
> **2 hours**: (6 × 3) / (6 + 3).

> [!question]- Constancy, linearity and accuracy are tests of which device?
> **The dose calibrator**, not the gamma camera.

> [!question]- Which organ gets the highest dose from a MAG3 renal scan?
> **The bladder**, because the tracer sits there longest.

> [!question]- Does doubling the dose make a radiation-induced cancer more aggressive?
> **No.** Cancer is stochastic: dose changes the probability, not the severity.

> [!question]- A fluoroscopy patient develops redness at the beam site the next day. Roughly what skin dose?
> **At least about 2 Gy**, the threshold for transient erythema.

> [!question]- A woman at 10 weeks receives a significant radiation dose. What is the main fetal risk?
> **Intellectual disability** (with small head size), the dominant risk from 8 to 15 weeks.

---

Want more? Read the full [[Physics - Physics quick review#9. Nuclear medicine|nuclear medicine]] and [[Physics - Physics quick review#10. Radiation biology|radiation biology]] sections, then go on to [[Physics - Physics quick review#11. Radiation protection and dose limits|dose limits]].
