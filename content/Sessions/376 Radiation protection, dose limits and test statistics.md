---
type: session
n: 376
date: 2028-06-05
day: Mon
id: M398
system: Physics
topics: ["Radiation protection and dose limits", "Statistics"]
parts: [B658, B659]
minutes: 8
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: Radiation protection, dose limits, test statistics

Session 376 of 398 · Mon Jun 5, 2028 · ~8 min · Notes: [[Physics - Physics quick review#11. Radiation protection and dose limits|Dose limits]] · [[Physics - Physics quick review#12. Statistics|Statistics]]

> Tick **done** in the properties when finished ([[Core Curriculum Home|session log]]).

---

## Dose limits

| Who | Annual limit |
| --- | --- |
| Occupational whole body | **50 mSv (5 rem)** |
| Lens of eye | **150 mSv** |
| Skin, extremity, any organ | **500 mSv (50 rem)** |
| Fetus, declared pregnant worker | **5 mSv (0.5 rem)** per pregnancy; 0.5 mSv/month |
| General public | **1 mSv (100 mrem)** |
| Unrestricted area | ≤0.02 mSv (2 mrem) in any hour |

- Public limit (1 mSv) lower than worker's fetus (5 mSv)
- Lead apron → ~20× lower measured dose; maternal tissue ~halves fetal dose again

> [!tip] Crack the Core
> NRC in rem: 5 total body, 50 skin/extremity/organ, 0.5 fetus, 100 mrem public, 2 mrem/h unrestricted

> [!tip] Crack the Core
> I-131 release: ≤33 mCi retained or ≤7 mR/h at 1 m; few days sleep alone, distance, hygiene; stop breastfeeding this child; delay pregnancy

---

## Background radiation

- ~**3 mSv/yr** (excluding medical); location-dependent
- Doubling dose ~1 Gy → 3 mSv/yr adds ~0.3% to baseline mutation rate
- **Radon** ~55% (CR): alpha emitter, T½ 3.8 d, parent radium (T½ 1,600 yr)
- High effective dose: WR = 20, lung only (WT ~0.1); ~20,000 US deaths/yr

---

## Lowering dose

1. **Time**: less fluoro, pulsed
2. **Distance**: 2× distance → ¼ dose
3. **Shielding**: aprons, thyroid shields, ceiling shields
4. **Technique**: collimate, filter, avoid magnification, detector close, tube far

---

## Statistics

| | Disease + | Disease − |
| --- | --- | --- |
| Test + | TP | FP |
| Test − | FN | TN |

| Measure | Formula | Prevalence-dependent |
| --- | --- | --- |
| Sensitivity | TP / (TP + FN) | No |
| Specificity | TN / (TN + FP) | No |
| PPV | TP / (TP + FP) | Yes, ↑ with prevalence |
| NPV | TN / (TN + FN) | Yes, ↓ with prevalence |

**ROC curve**
- y = TPF (sensitivity); x = FPF (1 − specificity)
- Two overlapping distributions; threshold sets the split
- Lower threshold → up and right (↑ sensitivity, ↑ FP)
- Better test bows to upper left; AUC 0.5 = chance, 1.0 = perfect

> [!tip] Crack the Core
> Screening mammo audit: PPV1 (not BI-RADS 1/2) ~4%; 3–8 cancers per 1,000 screens

**Worked example**
- 100 diseased, 90 positive → sensitivity 90%
- 100 healthy, 80 negative → specificity 80%
- PPV = 90 / (90 + 20) ≈ 82%; lower prevalence → lower PPV

---

## Lookalikes: the four measures

| Image | Measure | Discriminator |
| --- | --- | --- |
| — | **Sensitivity** | Disease column; TP / (TP + FN) |
| — | **Specificity** | No-disease column; TN / (TN + FP) |
| — | **PPV** | Positive row; TP / (TP + FP) |
| — | **NPV** | Negative row; TN / (TN + FN) |

## Lookalikes: dose ladder

| Image | Who | Limit |
| --- | --- | --- |
| — | **Public** | 1 mSv |
| — | **Fetus (worker)** | 5 mSv |
| — | **Worker whole body** | 50 mSv |
| — | **Lens** | 150 mSv |
| — | **Extremity/skin/organ** | 500 mSv |

---

## Check yourself

> [!question]- Declared pregnant tech: fetal limit?
> 5 mSv/pregnancy; 0.5 mSv/month

> [!question]- 1 m → 2 m from patient: dose change?
> ¼ (inverse square)

> [!question]- Largest natural background source?
> Radon (alpha, lung)

> [!question]- Same test, higher prevalence: sensitivity, PPV?
> Sensitivity same; PPV ↑

> [!question]- Lower threshold: ROC point moves?
> Up and right

> [!question]- AUC 0.5?
> Chance
