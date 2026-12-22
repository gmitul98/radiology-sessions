---
type: session
n: 155
date: 2027-07-20
day: Tue
id: M393
system: Physics
topics: ["Radiation quantities and units", "X-ray production and interactions with matter"]
parts: [B648, B649]
minutes: 9
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: Radiation units, X-ray production, photon interactions

Session 155 of 398 · Tue Jul 20, 2027 · ~9 min · Notes: [[Physics - Physics quick review#1. Radiation quantities and units|Quantities and units]] · [[Physics - Physics quick review#2. X-ray production and interactions with matter|X-ray production]]

> Tick **done** in the properties when finished ([[Core Curriculum Home|session log]]).

---

## Radiation quantities

Air → tissue → whole-body risk; each step adds one correction.

1. **Exposure**: charge freed per kg **air**; C/kg (old: roentgen)
2. **Air kerma**: energy photons → electrons in air; **Gy** (J/kg); describes incident beam
3. **Absorbed dose**: energy in **tissue**; **Gy**; depends on kV + tissue Z; bone ~**4×** soft tissue at same air kerma
4. **Equivalent dose** = absorbed dose × **WR**; **Sv**; WR from LET: X-ray/gamma/electron = **1**, alpha = **20**
5. **Effective dose** = Σ dose × WR × **WT** over organs; **Sv**; whole-body risk of nonuniform exposure
   - WT **0.12**: marrow, colon, lung, breast, stomach
   - WT **0.01**: bone surface, brain, skin

- X-rays: 1 Gy = 1 Sv; alpha: 1 Gy = 20 Sv
- SI everywhere except **curie** (nucs doses in mCi)

| Unit | Quantity | Conversion |
| --- | --- | --- |
| **Gy** (J/kg) | Air kerma, absorbed dose | 1 Gy = 100 rad; 1 rad = 10 mGy |
| **Sv** | Equivalent, effective dose | 1 Sv = 100 rem; 1 rem = 10 mSv |
| **C/kg** | Exposure | 1 R = 2.58 × 10⁻⁴ C/kg |
| **Bq** | Activity (1 decay/s) | — |
| **Ci** | Activity (old) | 1 Ci = 3.7 × 10¹⁰ Bq; 1 mCi = 37 MBq |

> [!tip] Crack the Core
> Major spill: **>100 mCi** Tc-99m or Tl-201; **>10 mCi** In-111 or Ga-67; **>1 mCi** I-131

---

## X-ray production

- Target: **tungsten**, Z 74
- **~99% heat**, ~1% X-rays

| | Bremsstrahlung | Characteristic |
| --- | --- | --- |
| Share | **~90%** | ~10% |
| Mechanism | Electron decelerated by nuclear field | K-shell electron ejected; outer electron fills; gap → photon |
| Spectrum | **Continuous**; max keV = kVp; mean ≈ ⅓ max | **Discrete lines** of target |
| Needs | Any kV | kV > **K-shell binding energy** (W ~70 keV) |

**kV and output**
- Output ∝ **kV²**
- **+15% kV ≈ 2×** photons at detector
- With AEC: ↑kV → ↓dose, ↓contrast

**Heel effect**
- Anode side weaker (self-attenuation of deep photons)
- Main factor = anode angle; **smaller angle → stronger heel**
- Mammo: **cathode toward chest wall**

---

## Photon interactions in tissue

| Interaction | Mechanism | Depends on | Dominates | Effect |
| --- | --- | --- | --- | --- |
| **Coherent (Rayleigh)** | Direction change, **no energy loss** | Low energy | <5% | No patient dose |
| **Photoelectric** | Total absorption; **inner-shell** e⁻ ejected | **Z³/E³** | <25 keV soft tissue, <40 keV bone | **Contrast** + local **dose** |
| **Compton** | **Outer-shell** e⁻ ejected; photon continues, lower energy | **Electron density** | >25 keV soft tissue, >40 keV bone | **Scatter**, ↓contrast; **staff dose** |

- Ejected electron energy deposited locally; 30 keV electron ≈ **1,000 ionizations**

> [!tip] Crack the Core
> **Lipiodol** after chemoembolization → beam hardening on follow-up CT → can hide residual enhancing tumor; scrutinize margins

**Attenuation**
- **N = N₀ e^(−µt)**; transmitted fraction = e^(−µt)
- µ 0.5/cm × 1 cm → **61%** transmitted
- **µ/ρ** = mass attenuation coefficient; density-independent (water = ice)

---

## Lookalikes: Gy vs Sv vs Ci

| Image | Unit | Discriminator |
| --- | --- | --- |
| — | **Gy** | Energy/mass; air kerma, absorbed dose; old = rad (×100) |
| — | **Sv** | Gy × WR (± WT); equivalent/effective; old = rem (×100) |
| — | **C/kg** | Exposure, air ionization; old = R |
| — | **Bq** | 1 decay/s |
| — | **Ci** | Old activity unit, still in nucs; 1 mCi = 37 MBq |

## Lookalikes: photon interactions

| Image | Interaction | Discriminator |
| --- | --- | --- |
| — | **Rayleigh** | No energy given up; <5%; no dose |
| — | **Photoelectric** | Fully absorbed; inner shell; Z³/E³; low energy; makes contrast |
| — | **Compton** | Outer shell; photon continues weaker; electron density; staff dose |

---

## Check yourself

> [!question]- 0.5 Gy of alpha. Equivalent dose?
> 10 Sv (WR 20)

> [!question]- 5 rem in mSv?
> 50 mSv

> [!question]- 20 mCi in MBq?
> 740 MBq

> [!question]- Why high iodine/bone contrast at low kV?
> Photoelectric ∝ Z³/E³

> [!question]- Tungsten target at 60 kVp. K characteristic X-rays?
> No; below ~70 keV K-shell binding energy

> [!question]- Main source of scatter reaching staff?
> Compton
