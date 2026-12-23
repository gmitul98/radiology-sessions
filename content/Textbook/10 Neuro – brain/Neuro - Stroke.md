---
title: "10.3 Stroke"
type: knowledge
system: Neuro
section: Stroke
sources:
  - "Core Radiology 2e, pp. 673–678 (real images)"
  - "Crack the Core Vol 2, pp. 226–229 (diagrams)"
dxit: "[[DXIT/DXIT - Neuro-Brain]]"
tags: [radiology/knowledge, radiology/neuro]
chapter: 86
cssclasses: [textbook, sys-neuro]
---
*Chapter 10 · Neuro – brain — section 3 of 16*

← [[Neuro - Neurovascular anatomy|10.2 Neurovascular anatomy]] · [[Textbook/index|Contents]] · [[Textbook/10 Neuro – brain/index|Chapter 10]] · [[Neuro - Stroke - Questions|Practice questions]] · [[Neuro - Subarachnoid hemorrhage and aneurysms|10.4 Subarachnoid hemorrhage and aneurysms]] →

[[Core Curriculum Home|Curriculum home]] · DXIT: [[DXIT/DXIT - Neuro-Brain]] · Index: [[Catalog/CR 10 - Neuroimaging - Brain#Stroke|Core Rad]] · [[Catalog/CTC2 - Neuro Brain|CTC]] · Questions: [[Neuro - Stroke - Questions|Question bank (3)]]

> [!summary] If you remember nothing else
> - **First job of stroke imaging: exclude hemorrhage before tPA.** Noncontrast CT (or MRI with GRE) does this.
> - **DWI is the most sensitive test for hyperacute infarct** (minutes) and the **gold standard for core size**. **DWI-positive, FLAIR-negative = under ~4.5 hours old.**
> - **Core:** markedly low CBF *and* low CBV. **Penumbra:** mildly low CBF with **normal or high CBV** and **long MTT/Tmax** (Tmax >6 s). Penumbra can be saved; core can't.
> - **LVO (intracranial ICA or M1) 6–24 hours out** → CTA/CT perfusion for thrombectomy (DAWN, DEFUSE 3).
> - **Early CT signs:** insular ribbon, obscured lentiform nucleus, **hyperdense MCA** (specific, but seen in only ~1/3).
> - **Mass effect peaks at 3–5 days; gyriform enhancement runs ~6 days to 6 weeks.** They don't overlap, so **enhancement + significant mass effect = not a simple infarct**.
> - **Late subacute: DWI can stay bright from T2 shine-through, but ADC is normal or bright.**

> [!contents] In this chapter
> - [[#1. Who is a candidate for treatment|1. Who is a candidate for treatment]]
> - [[#2. Perfusion imaging|2. Perfusion imaging]]
> - [[#3. Noncontrast CT signs|3. Noncontrast CT signs]]
> - [[#4. MRI of acute stroke|4. MRI of acute stroke]]
> - [[#5. Evolution of infarction|5. Evolution of infarction]]
> - [[#6. Stroke patterns worth recognizing (CTC)|6. Stroke patterns worth recognizing (CTC)]]
> - [[#7. Practice cases|7. Practice cases]]

---

## 1. Who is a candidate for treatment
*Core Rad p. 673 · CTC p. 229*

Stroke is about **80% ischemic and 20% hemorrhagic**; it is a clinical diagnosis that imaging supports and helps separate from mimics such as tumor *(CTC p. 226)*.

The goal of stroke imaging is to find the patients who will benefit from **restoring perfusion**. IV or intra-arterial thrombolysis, most often with **tPA (alteplase)**, improves outcomes in the right patients, but can cause **fatal hemorrhage** in the wrong ones. Exact tPA exclusions vary between institutions.

Key points from the **2019 AHA/ASA guidelines**:
- **Every suspected acute stroke gets emergency brain imaging before thrombolysis, to exclude intracerebral hemorrhage.** Noncontrast CT and MRI with gradient echo both do this well.
- In many patients the diagnosis can be made from the **clinical picture plus a noncontrast head CT** alone.
- When the **last known normal is unclear**, MRI can find a **DWI-positive, FLAIR-negative** lesion, which suggests the stroke is recent enough for IV tPA (**within 4.5 hours** of symptom recognition).
- For **mechanical thrombectomy in the late window (≥6 hours)**, advanced imaging is recommended: **CTA with CT perfusion**, or **MRA with DWI** (± MR perfusion).
- For thrombectomy candidates, imaging the **extracranial carotid and vertebral arteries** is reasonable for eligibility and procedure planning.

Extra exclusions some institutions add for IV tPA (not part of the AHA guidelines):
- An infarct **larger than 1/3 of the MCA territory**
- A **"T" occlusion** (distal ICA plus proximal MCA and ACA)
- **No penumbra**, or a penumbra smaller than about 20% of the abnormally perfused region

> [!pearl] Pearl · Crack the Core
> **ASPECTS** (Alberta Stroke Program Early CT Score) replaced the "1/3 MCA territory" rule in many places. Start at **10** and subtract 1 for each region with **acute** ischemia (caudate, lentiform, insula, internal capsule, and the cortical MCA regions). **MCA territory only, acute changes only. A score of 8 or more predicts a better outcome; 7 or less may contraindicate tPA** depending on local policy.

---

## 2. Perfusion imaging
*Core Rad pp. 673–674 · CTC p. 229*

### When to do it
**CT or MR perfusion is recommended 6–24 hours after last known normal** in patients with a suspected **large vessel occlusion (LVO)** in the anterior circulation who might get thrombectomy.
- **LVO = thrombus in the intracranial ICA or M1.** Some trials also included the ACA and/or M2.
- **DWI is the gold standard for core size**; perfusion parameters estimate core and penumbra.
- **Infarct core:** hypoperfused tissue with low CBF that won't recover even if reperfused.
- **Ischemic penumbra:** tissue "at risk" that can recover if flow is restored.

### The trials
Two randomized trials, **DAWN** and **DEFUSE 3**, showed benefit from thrombectomy for anterior circulation LVO **beyond 6 hours**, and made perfusion imaging routine.

<div class="tbl-cap"><b>Table 86.1</b></div>

| | DAWN | DEFUSE 3 |
| --- | --- | --- |
| Window | **6–24 hours** | **6–16 hours** |
| Selection | **Clinical-core mismatch:** age-adjusted NIHSS vs core size (CTP or DWI) | **Perfusion-core mismatch** plus a maximum core size |
| Result | Better functional outcome | Better functional outcome at 90 days |

### The parameters
- **CBV (cerebral blood volume):** blood volume per unit of brain, mL/100 g.
- **CBF (cerebral blood flow):** blood volume flowing through a unit of brain per minute, mL/100 g/min.
- **MTT (mean transit time):** average time (seconds) for the bolus to cross a voxel.
- **Tmax or TTP:** time from scan start to peak contrast in a voxel. **Delay time (DT)** and **time to drain (TTD)** are similar measures.
- They are linked by the **central volume principle: CBF = CBV / MTT.**

When an artery closes, living but threatened tissue (penumbra) dilates its arterioles and recruits capillaries, so **CBV holds steady or rises** even though flow falls. Dead tissue (core) can't autoregulate, so **CBV falls along with CBF**.

> [!figure] Figure 86.1
> ![[CTC2 p229 d1.jpg|520]]
>
> Penumbra vs core: the penumbra has decreased CBF, increased CBV, and increased MTT (it is still trying to autoregulate); the infarct core has markedly decreased CBF and decreased CBV ("dead tissue can't autoregulate"). <span class="fig-src">Crack the Core, p. 229</span>

<div class="tbl-cap"><b>Table 86.2</b></div>

| | Infarct core | Ischemic penumbra |
| --- | --- | --- |
| CBF | **Markedly decreased** | Mildly decreased |
| CBV | **Decreased (matched)** | **Normal or increased (mismatched)** |
| MTT / Tmax | Increased | **Increased** |
| Automated software threshold | **CBF <30–45%** of normal (varies by vendor) | **Tmax >6 s** (or DT >3 s) |
| Salvageable? | No | **Yes** |

Thresholds differ between vendors, are still evolving, and apply to the **anterior circulation only**; perfusion in posterior circulation stroke is still being studied.

> [!figure|panels] Figure 86.2
> ![[CR p674 fig3.jpg|520]] ![[CR p674 fig1.jpg|520]] ![[CR p674 fig2.jpg|520]]
>
> CT perfusion in an acute left frontal infarct. Top image: CBF map; a focal region in the left frontal lobe (yellow arrow) has markedly decreased CBF, and the larger boxed area in the left ACA and MCA territories has mildly reduced CBF. Middle image: CBV map; the same focal region has matched, markedly reduced CBV (yellow arrow), the infarct core, while CBV in the boxed area is preserved to increased. Bottom image: time-to-drain map (TTD, similar to Tmax), prolonged (red/yellow) throughout the boxed area. The boxed region with reduced CBF, increased CBV, and prolonged TTD is the penumbra. <span class="fig-src">Core Radiology, p. 674</span>

> [!pearl|margin] Pearl · Crack the Core
> **TTP is "the opposite of CBF":** less flow means a longer time to reach peak contrast. **MTT = CBV ÷ CBF.** Perfusion separates salvageable penumbra from dead core.

---

## 3. Noncontrast CT signs
*Core Rad p. 675 · CTC p. 227*

Noncontrast CT is usually the first test, mainly to **exclude hemorrhage**. It is **relatively insensitive** to hyperacute infarction compared with MRI. The earliest findings are subtle loss of gray-white differentiation in the **insula or basal ganglia**, which are fed by end arteries.

### Insular ribbon sign
**Loss of gray-white differentiation in the insular cortex.** Use narrow "stroke windows" (**W 40 / L 40**) to see the gray-white junction best.

> [!figure] Figure 86.3
> ![[CR p675 fig1.jpg|520]]
>
> Insular ribbon sign in an acute right MCA infarct: axial noncontrast CT shows subtle loss of gray-white differentiation in the right insular cortex (yellow arrows). The normal left side keeps its gray-white differentiation. <span class="fig-src">Core Radiology, p. 675</span>

### Obscured lentiform nucleus
The border between the **lentiform nucleus** (putamen and globus pallidus) and the **posterior limb of the internal capsule** fades as the basal ganglia swell.

### Hyperdense artery sign
**Thrombus seen directly** as a dense vessel, most often the **MCA**. It is **specific** for ischemia but **insensitive (about 1/3 of cases)**, and some authors link it to a worse prognosis.

> [!figure] Figure 86.4
> ![[CR p675 fig2.jpg|520]]
>
> Hyperdense artery sign (same patient as above): axial noncontrast CT shows hyperattenuating thrombus in the right proximal middle cerebral artery (arrows). <span class="fig-src">Core Radiology, p. 675</span>

> [!pearl] Pearl · Crack the Core
> **Early CT stroke signs:** **dense MCA** (thrombus in M1 and/or M2), **insular ribbon** (cytotoxic edema in the insula), and **loss of gray-white differentiation** in the basal ganglia/internal capsule and subcortical regions.

<div class="tbl-cap"><b>Table 86.3</b></div>

| | Hyperdense MCA | Insular ribbon / lentiform obscuration |
| --- | --- | --- |
| What it shows | The clot itself | Cytotoxic edema in the brain |
| Sensitivity | Low (~1/3) | Low, but better on stroke windows |
| Specificity | High | Moderate |
| MRI equivalent | **Blooming on GRE/SWI** ("susceptibility vessel sign") | Restricted diffusion |

---

## 4. MRI of acute stroke
*Core Rad p. 676 · CTC p. 228*

**DWI picks up acute infarction within minutes** and is **more sensitive than FLAIR** for hyperacute stroke. FLAIR changes lag behind and look smaller than the DWI abnormality early on.

> [!figure] Figure 86.5
> ![[CR p676 fig1.jpg|520]]
>
> Acute right MCA infarct. Left image: axial FLAIR MRI shows geographic T2 prolongation in the right MCA territory (arrows) involving the right frontal and temporal lobes and right basal ganglia; it is less extensive than the infarct seen on DWI. Right image: DWI shows a large region of hyperintensity in the right MCA territory involving the frontal operculum, insula, temporal operculum, putamen, and caudate. The ADC map (not shown) was dark, consistent with reduced diffusivity. <span class="fig-src">Core Radiology, p. 676</span>

> [!figure] Figure 86.6
> ![[CR p676 fig2.jpg|520]]
>
> Same patient. Left image: gradient echo axial image shows blooming artifact (red arrow) in the right proximal MCA, which is intraluminal thrombus, the MRI correlate of the CT hyperdense artery sign. Right image: axial oblique MIP from a time-of-flight MRA shows complete occlusion of the right MCA (red arrow), with marked venous contamination on the left. <span class="fig-src">Core Radiology, p. 676</span>

> [!pearl|margin] Pearl · Crack the Core
> **Restricted diffusion without FLAIR signal = hyperacute (under ~6 hours).** Acute infarcts are DWI-bright from about 30 minutes to about 2 weeks. *(For tPA selection, Core Rad/AHA treat DWI-FLAIR mismatch as a marker of ≤4.5 hours.)*

- CTC's simple MRI timeline: **0–6 h** DWI bright, T1 and T2 iso, FLAIR not bright; **6–24 h** T1 dark, T2/FLAIR bright; **1 day–1 week** T1 dark with possible **bright cortical necrosis** *(CTC p. 228)*.

> [!pearl] Pearl · Crack the Core
> **Not everything that restricts is a stroke:** bacterial abscess, CJD (cortical), herpes, epidermoid, hypercellular tumors (classically lymphoma), acute MS plaques, oxyhemoglobin, post-ictal states, and artifacts (susceptibility, T2 shine-through).

---

## 5. Evolution of infarction
*Core Rad pp. 677–678 · CTC pp. 227–228*

<div class="tbl-cap"><b>Table 86.4</b></div>

| Stage | Time | DWI | ADC | T2/FLAIR | Mass effect / enhancement |
| --- | --- | --- | --- | --- | --- |
| **Hyperacute** | 0–6 h | Bright | **Dark** | Normal or subtly bright | Little; perfusion shows core ± penumbra |
| **Acute** | 6–72 h | Bright | Dark | Bright, mostly **gray matter** | Mass effect increasing; possible arterial enhancement |
| **Early subacute** | 1.5–5 days | Bright | Less dark, may normalize | Bright in **gray and white matter** | **Mass effect peaks (3–5 days)** |
| **Late subacute** | 5 days–2 weeks | Mildly bright (**T2 shine-through**) | Normal or **bright** | Bright | Mass effect resolving; **gyriform enhancement** (6 days–6 weeks) |
| **Chronic** | Beyond ~2 weeks | Normal | **Bright** (increased diffusivity) | Bright; cystic encephalomalacia | No mass effect; volume loss |

> [!pearl|margin] Pearl · Crack the Core
> **Enhancement + significant mass effect at the same time = think of something other than infarct** (like tumor). In a subacute infarct the enhancement shows up as the mass effect is going away.

### Hyperacute infarct (0–6 hours)
- Within minutes of critical ischemia the **Na/K-ATPase pump fails**. Sodium and water enter the cells (**cytotoxic edema**), and calcium entry triggers cascades that lyse cells.
- **DWI is by far the most sensitive** test: DWI bright, ADC dark, within minutes.
- Diffusion is reduced for two reasons: (1) **water shifts from extracellular to intracellular**, and (2) **viscosity rises** from cell lysis and extracellular protein.
- **FLAIR may be normal.** Subtle FLAIR signal appears in **fewer than 2/3** of cases in the first 6 hours.
- Perfusion: **low CBV in the core**, with or without a surrounding region of low CBF (the penumbra).

### Acute infarct (6–72 hours)
- **Vasogenic edema and mass effect increase.** Damaged endothelium leaks, which raises the **risk of hemorrhage**.
- More sulcal effacement and mass effect, peaking at about **3–5 days**.
- **FLAIR/T2 bright, usually confined to gray matter.** DWI still restricted.
- Some **arterial enhancement** from increased collateral flow.
- Perfusion: the **core grows and the penumbra shrinks**.

### Early subacute infarct (1.5–5 days)
- Flow returns through **leptomeningeal collaterals** and **new vessels**, which have an incomplete BBB, so vasogenic edema and mass effect keep growing to a **peak at 3–5 days** *(Core Rad's figure and CTC p. 227 say 3–5 days; Core Rad's text says 3–4)*.
- **T2 bright in both gray and white matter** (the acute stage is mostly gray matter).
- **ADC becomes less dark** and may normalize if edema is extensive, but **DWI usually stays bright from T2 shine-through**.
- Perfusion: the core keeps expanding into the penumbra.

### Late subacute infarct (5 days–2 weeks)
- **Edema resolves and mass effect decreases.**
- **Gyriform enhancement** is the key finding and can be mistaken for tumor, but a subacute infarct has **no mass effect**. Enhancement lasts from about **6 days to 6 weeks**; the **"2-2-2" rule**: starts at 2 days, peaks at 2 weeks, gone by 2 months.
- DWI may stay bright (**T2 shine-through**), while **ADC is normal or bright**.

> [!pearl] Pearl · Crack the Core
> **Subacute infarct is unique in that it enhances but has no mass effect.** CTC's version of the timing is the **rule of 3s**: enhancement starts at **3 days**, peaks at **3 weeks**, gone by **3 months** (Core Rad: "2-2-2" rule).

> [!pearl|margin] Pearl · Crack the Core
> **Fogging:** around **2–3 weeks** (about day 10 on T2 MRI), edema resolves and the infarct can look **almost normal** on CT or T2. Contrast brings it back into view.

### Chronic infarct
- Macrophages clear the dead tissue, leaving **cystic encephalomalacia and gliosis**.
- **Wallerian degeneration:** when an infarct involves the **corticospinal tract**, the tract degenerates downstream. It first shows as mild T2 hyperintensity along the tract in the subacute phase, then **atrophy of the ipsilateral cerebral peduncle and ventral pons** in the chronic phase.
- **DWI has usually normalized.**
- **Cortical laminar necrosis** sometimes develops instead of encephalomalacia: lipid-laden macrophages deposit in the cortex and it becomes **bright on both T1 and T2**.

<div class="tbl-cap"><b>Table 86.5</b></div>

| | Cortical laminar necrosis | Hemorrhagic transformation |
| --- | --- | --- |
| T1 | Bright, gyriform | Bright (methemoglobin) |
| GRE/SWI | **No blooming** | **Blooms** |
| CT | No hyperdensity | Hyperdense |

### Hemorrhagic transformation (CTC)
- Happens in about **half** of infarcts, typically **6 hours to 4 days** after onset (within 24 hours of tPA when it follows treatment).
- About **90% are petechial** (tiny specks in the gray matter) and **10% are frank hematomas**.
- Higher risk: **anticoagulation, tPA, large embolic strokes, venous infarcts**.

> [!pearl] Pearl · Crack the Core
> **Predictors of hemorrhage after tPA:** multiple strokes, **proximal MCA occlusion**, infarct **larger than 1/3 of the MCA territory**, **more than 6 hours since onset** (delayed recanalization), and **absent collaterals**.

---

## 6. Stroke patterns worth recognizing (CTC)
*CTC pp. 226–228*

From Crack the Core (territories are covered in the Neurovascular anatomy note).

### Watershed infarcts
Infarcts at the **border zones** between territories (ACA–MCA, MCA–PCA, and the deep white matter between superficial and deep MCA branches). Classic causes: **severe hypotension** (shock, cardiac arrest) or **severe carotid stenosis**.

> [!pearl|margin] Pearl · Crack the Core
> **Watershed infarcts in a child = moyamoya** (idiopathic progressive narrowing of the supraclinoid ICAs).

### Cardioembolic infarcts
**Multiple small foci of restricted diffusion scattered across several territories in both hemispheres.** The history is usually **atrial fibrillation or endocarditis**.

### Venous infarcts
Infarcts from **dural venous sinus or deep cerebral vein thrombosis**. They **don't follow an arterial territory**, have **heterogeneous** diffusion restriction, and are **more likely to bleed**. The **superior sagittal sinus** is the most common site of thrombosis. Clues: a **dense sinus** on noncontrast CT or an **empty delta** sign on contrast CT. Risk factors: dehydration in infants, mastoiditis in older children, coagulopathies (protein C/S deficiency) and oral contraceptives in adults.
- With superior sagittal sinus thrombosis an infarct follows about **75%** of the time *(CTC p. 228)*.
- Late sequelae of chronic venous thrombosis: **dural AVF** and **raised CSF pressure** *(CTC p. 228)*.

<div class="tbl-cap"><b>Table 86.6</b></div>

| | Arterial infarct | Venous infarct |
| --- | --- | --- |
| Distribution | **Arterial territory**, wedge to the cortex | **Doesn't fit a territory**; often bilateral parasagittal or temporal |
| Edema | **Cytotoxic** | **Vasogenic + cytotoxic** |
| Hemorrhage | Less common | **Common** |
| Clue | Dense artery, occluded vessel on CTA | Dense sinus, **empty delta sign** |

<div class="tbl-cap"><b>Table 86.7</b></div>

| | Watershed | Cardioembolic | Lacunar / perforator |
| --- | --- | --- | --- |
| Pattern | Border zones, often a chain of white matter lesions | Scattered foci in multiple territories, both sides | Single small deep infarct |
| Mechanism | Low flow (hypotension, carotid stenosis) | Emboli (A-fib, endocarditis) | Small vessel disease |

---

## Core Review points

### Moyamoya
- **Child with recurrent TIAs** and a "puff of smoke" of collaterals = **moyamoya**; **bimodal age** (early childhood, middle age); children infarct, adults bleed. ([[Neuro - Stroke - Questions#Question 2|CR Q 2]], [[Neuro - Stroke - Questions#Question 3|CR Q 3]])

---

## 7. Practice cases
> [!question]- A patient woke up with left hemiparesis; last seen normal 9 hours ago. MRI shows a right MCA lesion that is bright on DWI and dark on ADC but invisible on FLAIR.
> **DWI-FLAIR mismatch**: the infarct is likely under ~4.5 hours old, so the patient may be a candidate for IV tPA despite the unknown onset.

> [!question]- Noncontrast CT: dense right M1 and subtle loss of the right insular gray-white differentiation. Next step?
> **Acute right MCA infarct** (hyperdense artery and insular ribbon signs). Exclude hemorrhage (done), then **CTA ± CT perfusion** for LVO and thrombectomy eligibility.

> [!question]- CT perfusion: a small area with markedly low CBF and low CBV, surrounded by a large area of mildly low CBF, high CBV, and Tmax >6 s.
> **Small core with a large penumbra** (favorable mismatch). Good candidate for thrombectomy if there is an LVO.

> [!question]- Ten days after a stroke, MRI shows gyriform enhancement in the left MCA territory without mass effect. DWI is still bright.
> **Late subacute infarct.** DWI brightness is **T2 shine-through**; ADC will be normal or bright. Gyriform enhancement without mass effect is not tumor.

> [!question]- An enhancing cortical lesion with marked mass effect, presumed to be a 1-week-old infarct.
> **Be suspicious.** Mass effect (peak 3–5 days) and enhancement (6 days–6 weeks) shouldn't peak together; consider tumor or another cause.

> [!question]- Months after a large left MCA infarct, the left cerebral peduncle and left ventral pons are small.
> **Wallerian degeneration** of the corticospinal tract.

> [!question]- Gyriform T1-bright cortex in an old infarct with no blooming on SWI.
> **Cortical laminar necrosis**, not hemorrhage.

> [!question]- Scattered tiny DWI-bright foci in the right MCA, left MCA, and left PCA territories in a patient with atrial fibrillation.
> **Cardioembolic infarcts.** Multiple territories in both hemispheres point to a central (cardiac) source.

---

← [[Neuro - Neurovascular anatomy|10.2 Neurovascular anatomy]] · [[Textbook/index|Contents]] · [[Textbook/10 Neuro – brain/index|Chapter 10]] · [[Neuro - Stroke - Questions|Practice questions]] · [[Neuro - Subarachnoid hemorrhage and aneurysms|10.4 Subarachnoid hemorrhage and aneurysms]] →
