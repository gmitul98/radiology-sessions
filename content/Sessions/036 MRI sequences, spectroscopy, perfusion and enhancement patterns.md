---
type: session
n: 36
date: 2027-01-28
day: Thu
id: M227
system: Neuro
topics: ["MRI sequences in neuroradiology", "MR spectroscopy and perfusion", "Patterns of enhancement"]
parts: [B488, B489, B490]
minutes: 19
knowledge: "[[Neuro - Neuroimaging fundamentals]]"
done: false
tags: [radiology/session, radiology/neuro]
---

# Neuro: MRI sequences, spectroscopy, perfusion and enhancement patterns

⏱ about 19 minutes · Session 36 of 398 · Thu Jan 28, 2027 · Full notes: [[Neuro - Neuroimaging fundamentals#5. MRI sequences in neuroradiology|MRI sequences]] · [[Neuro - Neuroimaging fundamentals#6. MR spectroscopy and perfusion|MRS and perfusion]] · [[Neuro - Neuroimaging fundamentals#7. Patterns of enhancement|Patterns of enhancement]]

> When you finish, tick **done** in the properties at the top. It feeds the [[Core Curriculum Home|session log]].

---

## Unknown case

### Case 1

An adult with new seizures has a FLAIR-bright cerebral mass. Single-voxel MR spectroscopy from the lesion:

![[CR p660 fig1.jpg|520]]

Before you open the answer, decide:
1. Which way does the line across the three main peaks slope?
2. Which peak is too tall, and which is too short?
3. What does this pattern suggest?

> [!success]- Answer (tap to open)
> **Abnormal spectrum of a glioma** (this one an oligoastrocytoma).
> 1. **Downward.** Hunter's angle (yellow line) has flipped. Normally it climbs from left to right like a plane taking off.
> 2. **Choline** (3.2 ppm) is the tallest peak, from high membrane turnover, and **NAA** (2.0 ppm) is reduced because neurons are being replaced.
> 3. **Tumor.** High choline with low NAA is the classic neoplastic pattern. Compare a normal spectrum, where NAA towers over the others:
>
> ![[CR p660 fig2.jpg|420]]
>
> *Images: Core Radiology 2e, p. 660*

### Case 2

A 38-year-old has had a headache for three weeks that eases when she lies flat. Axial post-contrast T1:

![[CR p664 fig1.jpg|520]]

Before you open the answer, decide:
1. Which layer is enhancing, and does it dip into the sulci?
2. What is the diagnosis?
3. Name three other findings you would look for.

> [!success]- Answer (tap to open)
> **Intracranial hypotension.**
> 1. **The dura (pachymeninges).** The enhancement is smooth and linear along the inner table and falx (arrows) and **does not follow the sulci**.
> 2. A **postural headache** with diffuse smooth dural enhancement means low CSF pressure, usually from a spontaneous or iatrogenic **leak**. Dural enhancement on MRI reflects **dural edema**.
> 3. **Enlarged pituitary, distended venous sinuses, sagging cerebellar tonsils**, and sometimes subdural blood from stretched veins.
>
> *Image: Core Radiology 2e, p. 664*
>
> [See a full case on Radiopaedia](https://radiopaedia.org/cases/intracranial-hypotension-29)

---

## The one idea (about 1 min)

Each MR tool answers a different question about a lesion. **Signal on T1, T2, DWI and GRE** tells you what it's made of, and the useful lesions are the **exceptions** to "dark on T1, bright on T2." **Spectroscopy reads chemistry; perfusion reads blood supply.** **Enhancement** tells you the blood-brain barrier is broken, and its **shape** narrows the list. Put together, they let you name a ring-enhancing mass, separate tumor from abscess, and tell recurrence from radiation necrosis.

---

## MRI sequences (about 4 min)

Most lesions are **dark on T1 and bright on T2**, because they hold extra water. Each exception has a short list:

- **Bright on T1:** **fat, melanin, methemoglobin, protein**, and minerals (gadolinium, manganese, copper, iron, rarely dispersed calcium). Slow flow can also look bright.
- **Dark on T2:** most stages of **blood**, **calcium**, **fibrous tissue**, **very cellular tumors** (lymphoma, medulloblastoma: a high nucleus-to-cytoplasm ratio leaves little free water), and **dried-out sinus secretions**. Fast flow is a dark flow void.

A quick orientation trick: CSF is dark on both T1 and FLAIR. On **T1, white matter is brighter than gray**; on **FLAIR, white matter is darker than gray**. **Proton density** has the highest SNR and helps find MS plaques in the spinal cord.

> [!tip] Crack the Core
> **T1-bright masses:** fat (dermoid, lipoma), melanin (melanoma), blood (hemorrhagic metastasis, pituitary apoplexy), and cholesterol or protein (colloid cyst). A cholesterol granuloma is bright because of methemoglobin.

### Is it really restricted diffusion?

DWI is a **T2-weighted** sequence, so anything very T2 bright can glow on DWI even when water moves normally. The **ADC map** settles it, because it carries no T2 weighting.

| Image | Diagnosis | What gives it away |
| --- | --- | --- |
| — | **True restriction** | **DWI bright, ADC dark.** Acute infarct, abscess. |
| — | **T2 shine-through** | **DWI bright, ADC iso or bright.** Subacute infarct or any very T2-bright lesion. |
| ![[CR p662 fig1.jpg\|240]] | **Facilitated diffusion** | **ADC bright** (arrow), DWI iso or dark. Here a late subacute infarct; also vasogenic tumor edema. |

> [!tip] Crack the Core
> When a question says "**it restricts**": supratentorial, think **abscess or lymphoma**; at the CP angle, **epidermoid**; in the medial temporal lobes, **herpes encephalitis**.

### Dark dots on GRE or SWI, where are they?

GRE has no 180° refocusing pulse, so iron and calcium **bloom** and look larger than they are. SWI is more sensitive, and its phase images separate blood (paramagnetic) from calcium (diamagnetic).

| Image | Diagnosis | What gives it away |
| --- | --- | --- |
| — | **Hypertensive microangiopathy** | **Deep**: basal ganglia, thalami, pons, cerebellum. Hypertensive adult. |
| — | **Amyloid angiopathy** | **Lobar**, cortical and subcortical, deep gray matter spared. Older normotensive patient. |
| — | **Diffuse axonal injury** | **Gray-white junction, corpus callosum**, brainstem. Trauma history. |

Others on the list: familial cavernous malformations, radiation vasculopathy, hemorrhagic metastases, fat embolism, after cardiac surgery.

---

## MR spectroscopy and perfusion (about 3 min)

When signal alone can't settle it, chemistry and blood flow help. On MRS the main peaks fall in **alphabetical order from left to right**: choline 3.2, creatine 3.0, NAA 2.0. Most disease **raises choline, lowers NAA**, and tips Hunter's angle down. On perfusion, **aggressive tumors have high relative CBV**.

> [!tip] Crack the Core
> **Lactate and lipid both sit near 1.3 ppm.** An intermediate TE of about 144 ms **turns the lactate doublet upside down**, which separates them. Some lactate is normal in the first hours of life.

### Perfusion in one line each

- **DSC:** gadolinium bolus causes a brief **T2\* signal drop**; the commonest method.
- **DCE:** gadolinium **shortens T1**, so signal rises.
- **ASL:** **no contrast**; blood is labeled magnetically at the neck.
- After treating a high-grade glioma, **high CBV favors recurrence** over pseudoprogression.

> [!tip] Crack the Core
> **Toxo or lymphoma in AIDS?** Toxo is cold on thallium and PET, has low CBV and doesn't restrict. Lymphoma is hot on both, usually has higher CBV, and restricts.

---

## Patterns of enhancement (about 4 min)

Brain enhancement means the **blood-brain barrier is broken**, except in the few places that never had one (**choroid plexus, pituitary, pineal, tuber cinereum, area postrema**). The **shape** of the enhancement narrows the list: heterogeneous, ring, incomplete ring, gyriform, ependymal, dural or leptomeningeal.

> [!tip] Crack the Core
> Four patterns, four default answers: **heterogeneous = tumor**, **complete ring = abscess** (or tumor), **incomplete ring = demyelination**, **gyriform = subacute stroke**.

### Ring enhancement, MAGIC DR

**M**etastasis, **A**bscess, **G**lioma, **I**nfarct, **C**ontusion, **D**emyelination, **R**adiation necrosis. The top two are high-grade tumor and abscess, and this is where all the tools above come together:
- **Abscess:** smooth thin ring, T2-dark rim, **center restricts**, low CBV.
- **High-grade glioma:** thick shaggy ring, **high CBV**, abnormal MRS **beyond** the rim. With lymphoma, the tumor most likely to **cross the corpus callosum** (infarcts almost never do; the callosum has a rich blood supply).
- **Demyelination:** **open "C" ring**, little mass effect.

> [!tip] Crack the Core
> The abscess wall is **thinnest on the ventricular side**, where blood supply is poorest. That is why abscesses rupture into the ventricle, an ominous event.

Basal leptomeningeal enhancement with hydrocephalus is **TB meningitis** (sarcoid looks the same).

---

## Lookalikes (about 4 min)

Cover the right two columns and name the pattern or disease, then check.

### Where is the enhancement?

| Image | Diagnosis | What gives it away |
| --- | --- | --- |
| ![[CR p661 fig1.jpg\|240]] | **Ependymal (periventricular)** | Smooth line along the ventricle wall (arrows). Tumor (lymphoma, metastases), ventriculitis, demyelination, radiation. This one was melanoma. |
| ![[CR p662 fig2.jpg\|240]] | **Gyriform, subacute infarct** | Enhancement along the cortex (arrow) with **no real mass effect**; typical from about 6 days to 6 weeks. |
| ![[CR p663 fig1.jpg\|240]] | **Ring enhancement** | Three patients: bilobed ring (cysticercosis), thick irregular ring crossing the splenium (GBM, arrow), ring against the falx (breast metastasis). |
| ![[CR p664 fig1.jpg\|240]] | **Pachymeningeal (dural)** | Hugs the inner table and falx, **stays out of the sulci**. Intracranial hypotension, post-op, meningioma tail, dural mets. |
| ![[CR p665 fig1.jpg\|240]] | **Leptomeningeal** | Coats the cerebellar folia, **following the surface into every fissure**. Meningitis or tumor spread (here lymphoma). |

### Peaks that point to one answer

| Image | Diagnosis | What gives it away |
| --- | --- | --- |
| ![[CTC2 p187 d1.jpg\|240]] | **Normal brain** | Choline < creatine < NAA, rising left to right. |
| ![[CR p660 fig1.jpg\|240]] | **Glioma** | High choline, low NAA, angle tipped down. Choline also high in the edema **around** an infiltrating glioma. |
| — | **Canavan disease** | **Very high NAA.** The one disease that raises it. |
| — | **Mitochondrial disease (Leigh)** | **High lactate** doublet at 1.3 ppm. |
| — | **Radiation necrosis** | **High lipid and lactate**, with choline, NAA and creatine all low. Low CBV. |
| — | **Meningioma or metastasis** | Little or no NAA (not neuronal). **Alanine** points to meningioma. |

*Images: Core Radiology 2e, pp. 660–665; Crack the Core Vol 2, p. 187.*

---

## Check yourself (about 4 min)

> [!question]- A lesion is bright on DWI and also bright on ADC. Is diffusion restricted?
> **No.** That is T2 shine-through. True restriction has to be dark on ADC.

> [!question]- Which sequence has the highest SNR and helps find MS plaques in the spinal cord?
> **Proton density.**

> [!question]- Why can lymphoma be dark on T2 when most tumors are bright?
> **It is highly cellular** with a high nucleus-to-cytoplasm ratio, so there is little free water.

> [!question]- A child with macrocephaly and white matter disease has a markedly elevated NAA peak. Diagnosis?
> **Canavan disease.**

> [!question]- How do you tell a lactate peak from lipid at 1.3 ppm?
> **Repeat at an intermediate TE (~144 ms).** Lactate's doublet inverts; lipid does not.

> [!question]- An enhancing area after glioma radiation has high CBV and high choline. Recurrence or radiation necrosis?
> **Recurrence.** Radiation necrosis has low CBV, low choline and a lipid-lactate peak.

> [!question]- A smooth thin ring with a T2-dark rim and a center that is bright on DWI and dark on ADC. Diagnosis?
> **Pyogenic abscess.** Central pus restricts; a necrotic tumor usually does not.

> [!question]- Basal leptomeningeal enhancement plus hydrocephalus. Best answer?
> **TB meningitis** (sarcoid looks the same; pick sarcoid if TB isn't offered).

> [!question]- An enhancing lesion crosses the corpus callosum. Which two tumors come first?
> **Glioblastoma and lymphoma.** Infarcts almost never cross, because the callosum has a rich blood supply.

Want more? Read the full [[Neuro - Neuroimaging fundamentals#5. MRI sequences in neuroradiology|MRI sequences]], [[Neuro - Neuroimaging fundamentals#6. MR spectroscopy and perfusion|MRS and perfusion]] and [[Neuro - Neuroimaging fundamentals#7. Patterns of enhancement|enhancement]] sections, or try the [[Neuro - Neuroimaging fundamentals#8. Practice cases|practice cases]].
