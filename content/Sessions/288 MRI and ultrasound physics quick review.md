---
type: session
n: 288
date: 2028-01-31
day: Mon
id: M396
system: Physics
topics: ["MRI", "Ultrasound"]
parts: [B654, B655]
minutes: 10
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: MRI and ultrasound quick review

Session 288 of 398 · Mon Jan 31, 2028 · ~10 min · Notes: [[Physics - Physics quick review#7. MRI|MRI physics]] · [[Physics - Physics quick review#8. Ultrasound|Ultrasound physics]]

> Tick **done** in the properties when finished ([[Core Curriculum Home|session log]]).

---

## MRI safety

| Hazard | Source | Prevention |
| --- | --- | --- |
| **Projectile** | Static field (B₀) | Screening, zones, **5 gauss line** (public outside) |
| **Burns/heating** | **RF (SAR)**; conductive loops (crossed limbs, leads, cables) | Pads, no skin loops, check leads |
| **Nerve stimulation** | Gradient switching (dB/dt) | Gradient limits |
| **Acoustic injury** | Gradient coil vibration | Ear protection |
| **Asphyxia** | **Quench**: helium boil-off displaces O₂ | Vent, O₂ monitor, **evacuate** |

- **SAR** = RF W/kg; ↑ with RF pulses per time, flip angle, field, patient size; FSE is SAR-heavy
- Metal objects absorb RF and heat
- Pregnancy: MRI **any trimester**; **avoid gadolinium** throughout
- CR significant-risk thresholds: static over 4 T; core temp ↑ 1 °C; noise over 140 dB; painful nerve stimulation
- Current FDA: over 8 T adults/children over 1 mo; over 4 T neonates

> [!tip] Crack the Core
> Prosthetic aortic valve, mitral annuloplasty ring on scout → MR safe (nearly all MR conditional at 1.5/3 T); not a reason to cancel

---

## MRI: SNR and weighting

- **SNR ∝ voxel volume × √NEX / √bandwidth**, ↑ with field

| Change | SNR | Time | Other |
| --- | --- | --- | --- |
| Double NEX | ↑ √2 (~41%) | ×2 | — |
| Halve slice | ↓ half | — | Better through-plane |
| ↑ Matrix (same FOV) | ↓ | ↑ | Better resolution |
| ↑ FOV | ↑ | — | Worse resolution |
| Widen bandwidth | ↓ | ↓ | **Less chemical shift** |
| ↑ Field | ↑ | — | More SAR, susceptibility, chemical shift |

| Weighting | TR | TE | Bright |
| --- | --- | --- | --- |
| T1 | Short | Short | Fat, subacute blood, Gd, melanin, protein |
| T2 | Long | Long | Water |
| PD | Long | Short | Highest SNR, least contrast |

- T1 contrast ← TR; T2 contrast ← TE

> [!tip] Crack the Core
> No air in joint before MRI → susceptibility blooming hides pathology; confirm needle with contrast

> [!tip] Crack the Core
> Phase-contrast VENC too low → velocity aliasing; raise VENC

---

## Ultrasound: acoustics and beam

- v = f × λ; soft tissue ~**1,540 m/s**
- −3 dB = half intensity; −10 dB = one-tenth
- Attenuation ~**0.5 dB/cm/MHz** → 4 MHz × 10 cm = **20 dB**; ↑ frequency = better resolution, less depth
- Crystal thickness = λ/2 → lower frequency = thicker crystal
- Refraction (Snell) misplaces structures sideways
- **Near field = r²/λ**: 2× radius → 4× near field; ½ frequency → ½ near field
- Near field (Fresnel) narrow; far field (Fraunhofer) diverges → lateral resolution worse
- **PRF** ↑ → less listening time → less depth; PRF = frame rate × lines/frame
- ~4 kHz → 250 µs → ~19 cm

> [!tip] Crack the Core
> **Doppler aliasing** = high-velocity stenotic jet above Nyquist; ↑ scale (PRF) or ↓ transducer frequency

---

## Ultrasound: safety and processing

- **TI** = predicted max temperature rise; over 1.0 → risk-benefit
- **MI** = cavitation likelihood; ↑ with peak negative pressure, ↓ frequency; over 0.5 → risk-benefit
- Cavitation: stable (pulsating) vs transient/inertial (collapse, worse)
- No bioeffects below SPTA 1 W/cm²
- Output changed by: **transmit power, frequency, frame rate**
- Not changed: **TGC, grayscale mapping**, receiver gain

> [!tip] Crack the Core
> **Harmonics** ↓ superficial reverberation (cyst can look simple); **spatial compounding** can erase subtle shadowing (e.g., ILC)

> [!tip] Crack the Core
> Gallbladder wall comet tail → **adenomyomatosis**

---

## Lookalikes: MRI artifacts

| Image | Artifact | Discriminator |
| --- | --- | --- |
| — | **Chemical shift type 1** | Bright/dark bands at fat–water edges, **frequency** direction; widen bandwidth |
| — | **Chemical shift type 2 (India ink)** | Black outline on **opposed-phase** GRE; adrenal adenoma, fatty liver |
| — | **Susceptibility** | Blooming void near metal/air/blood; worst on GRE |
| — | **Aliasing** | Wraparound in **phase** direction |
| — | **Gibbs** | Parallel lines at sharp edges; mimics syrinx; bigger matrix |
| — | **Magic angle** | Tendon at ~55° bright on short TE; check long TE |

## Lookalikes: US resolution

| Image | Resolution | Discriminator |
| --- | --- | --- |
| — | **Axial** | SPL/2; ↑ frequency, damping; **constant with depth**; best |
| — | **Lateral** | Beam width; focusing, lines/frame; worse with depth; ~4× axial |
| — | **Elevational** | Beam thickness; 1.5D/2D arrays; worse with depth |

---

## Check yourself

> [!question]- Pelvic mass bright on T1, dark with fat sat?
> Fat (stays bright → subacute blood or protein)

> [!question]- Wider receiver bandwidth: SNR and chemical shift?
> Both ↓; scan shorter

> [!question]- Magnet quench: danger and action?
> Helium displaces O₂; evacuate

> [!question]- 4 MHz beam, 10 cm. Attenuation?
> ~20 dB

> [!question]- Resolution unchanged with depth?
> Axial

> [!question]- ↑ TGC: more acoustic energy to patient?
> No; receive-side only
