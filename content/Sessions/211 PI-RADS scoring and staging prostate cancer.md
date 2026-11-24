---
type: session
n: 211
date: 2027-10-07
day: Thu
id: M090
system: GU
topics: ["PI-RADS", "Staging prostate cancer"]
parts: [B199, B200]
minutes: 13
knowledge: "[[GU - MRI of the prostate]]"
done: false
tags: [radiology/session, radiology/gu]
---

# GU: PI-RADS scoring and staging prostate cancer

⏱ about 13 minutes · Session 211 of 398 · Thu Oct 7, 2027 · Full notes: [[GU - MRI of the prostate#5. PI-RADS|PI-RADS]] · [[GU - MRI of the prostate#6. Staging prostate cancer|Staging prostate cancer]]

> When you finish, tick **done** in the properties at the top. It feeds the [[Core Curriculum Home|session log]].

---

## Unknown case (about 1 min)

A man with biopsy-proven prostate cancer has a staging MRI with an endorectal coil. Two axial T2 images, mid-gland (left) and slightly lower (right):

![[CR p284 fig1.jpg|520]]

Before you open the answer, decide:
1. What has happened to the normally bright peripheral zone?
2. Is the tumor still inside the gland on the right image?
3. What would you check next to finish the T stage?
4. Is this a surgical case?

> [!success]- Answer (tap to open)
> **Locally advanced prostate cancer, T3b N1.**
> 1. A **T2-dark tumor has replaced almost all of it** (yellow arrows); only a sliver of normal bright peripheral zone is left on the right (red arrows).
> 2. **No.** On the right image the tumor breaks out of the gland on the left side (arrows), and it engulfed the left seminal vesicle.
> 3. **The seminal vesicles and the nodes.** Higher up, both seminal vesicles have dark tumor in their medial parts (left, arrows), which makes it **T3b**; enlarged regional nodes (right, arrows) make it **N1**:
>
> ![[CR p284 fig2.jpg|420]]
>
> 4. **No.** Disease outside the gland is usually treated with **radiation and androgen deprivation**.
>
> *Images: Core Radiology 2e, p. 284*
>
> [See a full case on Radiopaedia](https://radiopaedia.org/cases/74007)

---

## The one idea (about 1 min)

Prostate MRI answers two questions in turn. **First, how likely is this lesion to be significant cancer?** That's PI-RADS, scored from MRI findings alone, with **one sequence in charge in each zone**. **Second, is the cancer still inside the gland?** That's the T2 vs T3 question, and it decides between surgery and radiation. Any extraprostatic extension answers both at once: it makes the lesion a PI-RADS 5 and the stage at least T3.

> [!tip] Crack the Core
> **"T for T":** the **transition** zone is scored on **T2**. The peripheral zone is scored on diffusion.

---

## PI-RADS (about 4 min)

**PI-RADS v2.1** scores how likely a lesion is to be **clinically significant cancer**, from 1 (highly unlikely) to 5 (highly likely). It uses **MRI findings only**, never PSA or history.

- **Peripheral zone:** **DWI/ADC** leads; measure the lesion on ADC.
- **Transition zone:** **T2** leads; measure the lesion on T2.
- **DCE** only matters as a tie-breaker in the peripheral zone.

### The adjustment rules, the part people forget

- **Peripheral zone:** DWI 3 plus **positive DCE** becomes **4**.
- **Transition zone:** T2 score **2** with **DWI 4 or 5** becomes **3**; T2 score **3** with **DWI 5** becomes **4**.
- **Any extraprostatic extension** makes it a **5**, in either zone. Check the margin in three planes and look hard at the **neurovascular bundles** behind and to the sides, where they touch the peripheral zone.

**Remember:** DCE is the tie-breaker in the **peripheral zone only**. A positive DCE doesn't upgrade a transition zone lesion.

### What PI-RADS does and doesn't do

- Scores track **Gleason 3+4 and higher**. Gleason 3+3 (grade group 1) usually has nothing to see on MRI.
- It does **not** cover recurrence after treatment, progression on active surveillance, or staging outside the gland.

---

## Staging prostate cancer (about 3 min)

Staging is where PI-RADS stops. **T2** cancer is confined to the gland and can be removed with **radical prostatectomy**. **T3** has gone through the capsule (**T3a**) or into a **seminal vesicle** (**T3b**), and is usually treated **without surgery**. **T4** is fixed to or growing into neighbors such as the bladder or rectum.

> [!tip] Crack the Core
> A tumor that **touches the capsule without bulging it** is still **T2**. A **bulging capsule or frank extension** makes it **T3a**. Urologists especially want to hear about the seminal vesicles and the neurovascular bundles.

### N and M

- **N** covers the regional chain: the internal and external iliac, hypogastric, sacral and other pelvic nodes.
- **M** covers bone, other organs, and nodes beyond that chain (common iliac, aortic, inguinal, supraclavicular).
- **CT or PET/CT** is used more than MRI for nodes. With a high PSA or a suspicion of spread, a **bone scan** looks for **blastic** metastases.

---

## Lookalikes (about 4 min)

### Scoring side by side

Cover the right column and give the score from the middle column.

| Image | Finding | Score and why |
| --- | --- | --- |
| — | PZ: **linear or wedge-shaped** ADC darkening | **2.** Not a focal nodule. |
| — | PZ: **focal, mild to moderate** ADC darkening, DCE negative | **3.** Equivocal. |
| — | PZ: same as above but **DCE positive** | **4.** DCE upgrades a peripheral zone 3 to a 4. |
| — | PZ: focal, **marked** restriction, **under 1.5 cm** | **4.** |
| — | PZ or TZ: same as a 4 but **1.5 cm or more**, or **extraprostatic extension** | **5.** |
| — | TZ: round, **completely encapsulated** nodule | **1.** Typical BPH. |
| — | TZ: mostly encapsulated, or circumscribed without a capsule | **2.** |
| — | TZ: **heterogeneous** with blurred margins | **3.** |
| — | TZ: homogeneous, moderately dark, **"erased charcoal"** or lens-shaped, under 1.5 cm | **4.** |

### Confined or not?

Cover the right two columns and stage each one.

| Image | Stage | What gives it away |
| --- | --- | --- |
| ![[CR p283 fig1.jpg\|240]] | **T2a** | Small dark focus in the left posterior peripheral zone (arrows), **capsule intact**, under half of one lobe. |
| ![[CR p283 fig2.jpg\|240]] | **T2a, same patient** | Dark on ADC (left, arrow) and bright early on dynamic contrast (right, arrow). For a small tumor, these sequences add confidence. |
| — | **T3a** | Capsule **bulged or broken**, seminal vesicles normal. |
| — | **T3b** | Through the capsule **and into a seminal vesicle**, which turns dark on T2 (the unknown). |
| — | **T4** | Fixed to or invading the **bladder or rectum**. |

*Images: Core Radiology 2e, p. 283.*

Note how the two staging examples differ: in the small T2a tumor, DWI and DCE help; in the bulky T3b tumor, the T2 anatomy already tells the whole story.

---

## Check yourself (about 2 min)

> [!question]- A 1.2 cm round peripheral zone focus is markedly dark on ADC and bright on high b-value DWI, with no extension. Score?
> **PI-RADS 4.** Marked restriction under 1.5 cm in the peripheral zone.

> [!question]- A transition zone lesion is smudgy, lens-shaped and dark on T2, and measures 2 cm. Score?
> **PI-RADS 5.** An "erased charcoal" lesion that is 1.5 cm or larger.

> [!question]- A peripheral zone lesion has mild to moderate ADC darkening and positive DCE. Score?
> **PI-RADS 4.** DWI gives a 3, and positive DCE bumps it up one.

> [!question]- A T2-dark peripheral zone tumor breaks through the capsule, and the seminal vesicle on that side is dark on T2. Stage?
> **T3b.** Seminal vesicle invasion.

> [!question]- A tumor abuts the capsule but the outline is smooth and not bulging. T2 or T3?
> **T2.** Contact alone isn't extension; a bulge or break would make it T3a.

> [!question]- Are enlarged common iliac nodes N1 or M1?
> **M1.** Common iliac nodes are non-regional; regional nodes are pelvic, hypogastric, sacral and internal or external iliac.

---

Want more? Read the full [[GU - MRI of the prostate#5. PI-RADS|PI-RADS]] and [[GU - MRI of the prostate#6. Staging prostate cancer|staging]] sections, or try the [[GU - MRI of the prostate#7. Practice cases|practice cases]].
