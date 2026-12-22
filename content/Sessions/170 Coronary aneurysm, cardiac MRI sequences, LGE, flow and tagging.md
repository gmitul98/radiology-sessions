---
type: session
n: 170
date: 2027-08-10
day: Tue
id: M170
system: Cardiac
topics: ["Coronary artery aneurysm and pulse sequences", "Perfusion, delayed enhancement, flow, and tagging"]
parts: [B054, B055]
minutes: 10
knowledge: "[[Cardiac - Cardiac MRI]]"
done: false
tags: [radiology/session, radiology/cardiac]
---

# Cardiac: Coronary aneurysm, CMR sequences, LGE, flow, tagging

Session 170 of 398 · Tue Aug 10, 2027 · ~10 min · Notes: [[Cardiac - Cardiac MRI#1. Coronary artery aneurysm|Coronary artery aneurysm]] · [[Cardiac - Cardiac MRI#2. Pulse sequences|Pulse sequences]] · [[Cardiac - Cardiac MRI#3. Perfusion, delayed enhancement, flow, and tagging|Perfusion, LGE, flow, tagging]]

> Tick **done** in the properties when finished ([[Core Curriculum Home|session log]]).

---

## Unknowns

**Case 1.** Oblique 3D coronary CTA reformat.

![[CR p514 fig2.jpg|520]]

Finding and site? Size threshold? Causes in child vs US adult?

> [!success]- Answer
> **Coronary artery aneurysm** (this pt: Kawasaki history)
> - At **LAD / first diagonal bifurcation** (arrow)
> - Definition: **>1.5×** normal lumen
> - Children/worldwide: **Kawasaki**; US adults: **atherosclerosis**; also vasculitis, catheter injury
>
> *CR 2e p514* · [Radiopaedia](https://radiopaedia.org/cases/kawasaki-disease-with-thrombosed-right-and-left-coronary-artery-aneurysms)

**Case 2.** Phase contrast image through main pulmonary artery.

![[CR p516 fig2.jpg|520]]

Sequence? Problem at arrow? Cause? Fix?

> [!success]- Answer
> **Aliasing on VENC**
> - Phase contrast: forward = white, reverse = black, stationary = gray
> - Fast central flow shown as **black** pixels (arrow)
> - **VENC below peak velocity**
> - Fix: raise VENC to **20–25% above expected peak**
>
> *CR 2e p516*

---

## Coronary artery aneurysm

- >1.5× normal lumen; rare
- Kawasaki (children, worldwide); atherosclerosis (US, adults); vasculitis; iatrogenic
- Incidental, angina, or ACS

> [!tip] Crack the Core
> Kawasaki aneurysms regress in ~**50%**. Massive coronary dilation → look for **coronary fistula** (usually RCA → right heart chamber)

---

## Pulse sequences

| Sequence | Look | Use |
| --- | --- | --- |
| **Spin echo** | Slow, sharp, **little metal artifact** | Anatomy |
| **Spoiled GRE** | Fast, **more metal artifact** | Measurements, perfusion, angiography |
| **SSFP** | **Bright blood** | **Cine**: wall motion, valves, volumes |
| **Double IR** | **Dark blood** | Anatomy |
| **Triple IR** | Dark blood + **fat suppression** | Fat characterization |
| **IR** | Nulls normal myocardium (**TI ~300–400 ms**) | Disease stands out |
| **PSIR** | Phase reference keeps signal sign | Wide range of usable TI |

- PSIR: pericardial effusion **black**; magnitude IR: bright

> [!tip] Crack the Core
> Probable contraindications: **ICDs/pacemakers, cochlear implants, intracranial shrapnel**. Usually safe: **coronary stents**, aortic valve replacements, mitral annuloplasty rings

> [!tip] Crack the Core
> **Diastolic dysfunction → echo; systolic → cardiac MRI**

---

## Perfusion, delayed enhancement, flow, tagging

![[CTC1 p138 d1 crop.jpg|520]]

- ~40 min: cine → morphology → contrast + stress perfusion → extras (VENC, coronary MRA) → rest perfusion → delay → delayed enhancement

*CTC1 p138*

**First-pass perfusion**
- Rest + vasodilator stress; underperfused = dark
- Masses: malignant → more avid first pass; benign → milder

> [!tip] Crack the Core
> Autoregulation: 85% stenosis can be silent at rest; stress unmasks ~45%. **Dobutamine** (inotrope) → wall motion; **adenosine** (vasodilator) → perfusion

**Delayed enhancement**
- T1 IR GRE (SSFP if low signal)
- **Any LGE = abnormal**; expanded extracellular space, slow washout
- Usually fibrosis post cell death; non-ischemic causes too → **pattern gives cause**

> [!tip] Crack the Core
> **"Bright is dead."** Normal uptake 1–3 min, washout 5–20 min; acute infarct/inflammation = larger distribution volume; scar = slow washout

**Flow and tagging**
- **VENC**: through-plane flow; set 20–25% above peak; too low → **aliasing**; too high → noisy, peak inaccurate
- **Grid tags** deform with contraction (strain, mass involvement); **line tags** test adherence/invasion

---

## Lookalikes: which sequence?

| Image | Sequence | Discriminator |
| --- | --- | --- |
| ![[CR p514 fig3.jpg\|240]] | **SSFP cine** | 4-chamber; bright blood, dark gray muscle |
| ![[CR p515 fig1.jpg\|240]] | **Double IR T1/T2, triple IR T2** | Dark blood; septal (yellow) + chest wall (red) fat suppressed only on triple IR |
| ![[CR p515 fig3.jpg\|240]] | **Magnitude IR vs PSIR** | PSIR (R) more uniform myocardial nulling |
| — | **Spin echo** | Slow, little metal artifact |
| — | **Spoiled GRE** | Fast, more metal artifact |

*CR 2e pp514–515*

## Lookalikes: flow and tagging

| Image | Technique | Shows |
| --- | --- | --- |
| ![[CR p516 fig1.jpg\|240]] | **VENC, corrected** | PA flow uniformly white |
| ![[CR p516 fig3.jpg\|240]] | **Grid tags, diastole** | Undeformed grid |
| ![[CR p516 fig4.jpg\|240]] | **Grid tags, systole** | Grid bends over muscle (yellow); stays square over septal mass (red) = non-contractile |

*CR 2e p516*

---

## Check yourself

> [!question]- Valve motion + EF. Sequence?
> SSFP cine

> [!question]- Septal fat bright on double IR. Prove fat?
> Triple IR

> [!question]- 6-year-old, coronary segment 2× normal?
> Kawasaki

> [!question]- VENC far above peak velocity?
> Noisy; peak inaccurate (too low → aliasing)

> [!question]- Tagged grid rigid over septal lump?
> Non-contractile mass, not myocardium

> [!question]- Stress agent for perfusion vs wall motion?
> Adenosine; dobutamine
