---
type: session
n: 332
date: 2028-04-03
day: Mon
id: M397
system: Physics
topics: ["Nuclear medicine", "Radiation biology"]
parts: [B656, B657]
minutes: 11
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: Nuclear medicine physics, radiation biology

Session 332 of 398 · Mon Apr 3, 2028 · ~11 min · Notes: [[Physics - Physics quick review#9. Nuclear medicine|Nuclear medicine physics]] · [[Physics - Physics quick review#10. Radiation biology|Radiation biology]]

> Tick **done** in the properties when finished ([[Core Curriculum Home|session log]]).

---

## Nuclear medicine physics

**Stability**
- Neutron excess → **β⁻**; made in **reactors** (I-131, Sr-89, Y-90, Sm-153)
- Proton excess → **β⁺ or electron capture**; made in **cyclotrons** (F-18, N-13)
- Tc-99m: isomeric transition; Mo-99 generator

| Decay | Change |
| --- | --- |
| **Alpha** | He nucleus out; A −4, Z −2; heavy nuclei (Ra-223, radon) |
| **β⁻** | n → p; Z +1, A same |
| **β⁺** | p → n; Z −1; 511 keV annihilation |
| **Electron capture** | K-shell e⁻ captured; Z −1; characteristic X-ray or Auger e⁻ |
| **Isomeric transition** | A, Z unchanged; gamma only (Tc-99m) |

> [!tip] Crack the Core
> GIIT = electron capture: Ga-67, In-111, I-123, Tl-201 (all cyclotron); Tl-201 imaged photons = 69–81 keV Hg-201 X-rays

**Formulas**
- λ = 0.693 / T½; A = A₀ e^(−λt)
- Effective half-life: 1/Te = 1/Tp + 1/Tb; Te shorter than either (Tp 6 h, Tb 3 h → 2 h)
- Cumulative activity = 1.44 × f × A₀ × Te

**Critical organ**

![[CTC1 p568 d1.jpg|520]]

- Highest dose; limits administered activity; not necessarily target
- Shortcut: where tracer stays longest
- Pertechnetate → stomach; HIDA → gallbladder wall; gallium → distal colon; MAG3 → bladder; DMSA → renal cortex

*CTC1 p568*

**QC**

| Test | Frequency | Source |
| --- | --- | --- |
| Dose calibrator constancy | Daily | Cs-137 |
| Dose calibrator linearity | Quarterly | Decaying Tc-99m |
| Dose calibrator accuracy | Annually | Reference sources |
| Gamma camera uniformity | Daily | Co-57 sheet |

- Mo-99 breakthrough: max 0.15 µCi per mCi Tc-99m

---

## Radiation biology

- Free radicals (ionized water) → most damage

| | Deterministic | Stochastic |
| --- | --- | --- |
| Threshold | Yes | No (LNT) |
| Dose changes | Severity | Probability |
| Examples | Erythema, epilation, cataract, sterility, ARS | Cancer, hereditary |
| Timing | Days–months (cataract years) | Years |

> [!tip] Crack the Core
> NRC: 5 rem whole body/yr; 50 rem skin/extremity/organ; 0.5 rem fetus per pregnancy; 100 mrem/yr public; max 2 mrem/h unrestricted area

**Acute radiation syndrome**
- 3–4 Gy (LD50/60): hematopoietic
- ~10 Gy: GI (small bowel lining lost)
- ~100 Gy: cerebrovascular

**Fetus** (significant exposures only)
- Wk 0–2: all or nothing
- Wk 2–8 (CR: 2–6): malformations
- Wk 8–15: intellectual disability (~40%/Sv), small head
- Wk 15–25: intellectual disability (~10%/Sv)

**Exposure histories**
- Ankylosing spondylitis X-ray therapy → leukemia
- Repeated TB fluoroscopy → breast cancer
- Marshall Islands fallout → thyroid tumors
- Uranium miners → lung cancer
- Radium dial painters → bone sarcoma

**Cancer**
- Solid tumors: LNT, latency up to ~25 y
- Leukemia: linear-quadratic, latency 5–7 y
- Hereditary doubling dose ~1 Gy

---

## Lookalikes: deterministic thresholds

| Image | Effect | Threshold |
| --- | --- | --- |
| — | **Lymphocyte drop** | 0.5 Gy; earliest lab sign |
| — | **Transient erythema** | 2 Gy; hours–2 days |
| — | **Cataract** | 2 Gy; posterior lens; high LET worse |
| — | **Temporary epilation** | 3 Gy, ~3 wk; permanent 7 Gy |
| — | **Main erythema** | 6 Gy, ~10–14 d |
| — | **Moist desquamation** | 15 Gy, ~4 wk; ulceration/necrosis above 20 Gy |

---

## Check yourself

> [!question]- Tp 6 h, Tb 3 h. Te?
> 2 h

> [!question]- Constancy, linearity, accuracy test which device?
> Dose calibrator

> [!question]- MAG3 critical organ?
> Bladder

> [!question]- Higher dose → more aggressive radiation-induced cancer?
> No; stochastic (probability, not severity)

> [!question]- Erythema at fluoro beam site next day. Skin dose?
> At least ~2 Gy

> [!question]- Significant fetal dose at 10 wk. Main risk?
> Intellectual disability, small head
