---
title: "6.11 Tracer chemistry and protocol details"
type: knowledge
system: Nucs
section: Tracer chemistry and protocol details
sources:
  - "Crack the Core Vol 1, pp. 506, 508, 511, 530–531, 548–549 (diagrams)"
dxit: "[[DXIT/DXIT - Nuclear Medicine]]"
tags: [radiology/knowledge, radiology/nucs, radiology/supplement]
chapter: 165
cssclasses: [textbook, sys-nucs]
---
*Chapter 6 · Nuclear medicine — section 11 of 11*

← [[Nucs - PET-CT|6.10 PET-CT]] · [[Textbook/index|Contents]] · [[Textbook/06 Nuclear medicine/index|Chapter 6]] · [[Cardiac - Nuclear cardiology|7.1 Nuclear cardiology]] →

[[Core Curriculum Home|Curriculum home]] · DXIT: [[DXIT/DXIT - Nuclear Medicine]] · Index: [[Catalog/CTC1 - Nuclear Medicine|CTC]]

> [!summary] If you remember nothing else
> - **Gallium-67 is a cyclotron product made from a zinc target and given as gallium citrate.** It rides transferrin in the blood, then grabs **lactoferrin** at the infection site, even lactoferrin left by **dead neutrophils**. That is why it still works in **chronic infection and the spine**, where labeled white cells fail to arrive.
> - **In RBC labeling, tin (stannous ion) reduces pertechnetate, and the reduced Tc-99m binds the beta chain of globin.**
> - **Xe-133 washes out in seconds, so a single-head camera gets one view (posterior).** A dual-head camera gets anterior and posterior at the same time. Tc-99m DTPA aerosol stays put, so it allows many views.
> - **Tc-99m sulfur colloid maps red marrow.** In sickle cell disease it shows **marrow expansion** into the limbs and **cold infarcts**.
> - **Gastric emptying in premenopausal women: scan in the first 10 days of the cycle**, when hormones slow the stomach least.
> - **Ki-67 = the fraction of tumor cells that are dividing.** High Ki-67 means an aggressive tumor that is usually **FDG hot** and, in neuroendocrine tumors, often **loses somatostatin receptors**.

> [!contents] In this chapter
> - [[#1. Gallium-67: where it comes from and how it finds infection|1. Gallium-67: where it comes from and how it finds infection]]
> - [[#2. Red blood cell labeling chemistry|2. Red blood cell labeling chemistry]]
> - [[#3. Xenon-133 views and camera heads|3. Xenon-133 views and camera heads]]
> - [[#4. Sulfur colloid marrow imaging in sickle cell disease|4. Sulfur colloid marrow imaging in sickle cell disease]]
> - [[#5. Gastric emptying and the menstrual cycle|5. Gastric emptying and the menstrual cycle]]
> - [[#6. Ki-67 in question stems|6. Ki-67 in question stems]]
> - [[#7. Practice cases|7. Practice cases]]

---

## 1. Gallium-67: where it comes from and how it finds infection
*CTC pp. 511, 513*

### Production
Gallium-67 is made in a **cyclotron**. Protons are fired at an **enriched zinc target** (zinc-68), which turns some of the zinc into gallium-67. The gallium is then bound to citrate, so the vial you inject is **Ga-67 citrate**. Like other cyclotron products it is **proton rich** and decays by **electron capture**, with a **78-hour half-life** and four photopeaks (93, 184, 300 and 393 keV). Because so many of its photons are high energy, it needs a medium-energy collimator.

*Correction: the CTC text reads as "Zn-58". No such isotope is used for this; the standard target is enriched zinc-68.*

<div class="tbl-cap"><b>Table 165.1</b> Gallium-67 at a glance</div>

| Property | Value | Why it matters |
| --- | --- | --- |
| Made in | Cyclotron (proton beam on zinc-68) | Proton-rich, so it decays by electron capture |
| Chemical form | Gallium citrate | Dissociates in blood; Ga³⁺ then binds transferrin |
| Half-life | 78 hours | Allows imaging at 24–72 hours |
| Photopeaks | 93, 184, 300, 393 keV | Medium-energy collimator; scatters into lower windows |
| Critical organ | Colon (distal colon in CTC's list) | Gallium is excreted into the bowel |

### How it localizes
In the blood, Ga³⁺ behaves like ferric iron and travels on **transferrin**. At a site of infection or inflammation, leaky capillaries let the transferrin-bound gallium out, and it then moves to proteins that bind iron more tightly: **lactoferrin**, which neutrophils release, and **siderophores** made by bacteria. Gallium also concentrates in rapidly dividing tumor cells through transferrin receptors.

The important point is that **gallium does not need living white cells to travel to the site**. Lactoferrin left behind by neutrophils that have already died still binds it. A labeled-WBC scan, in contrast, only works if the labeled cells can migrate there. This gives gallium two classic advantages:

- **Chronic infection**, where the neutrophil response is weak and much of it is dead cells and debris.
- **Spine infection**, where labeled WBCs often fail to accumulate and the infected vertebra can even look cold (a false negative).

> [!figure] Figure 165.1
> ![[CTC1 p511 d1.jpg|520]]
>
> Normal whole-body gallium-67 scan. The liver is the brightest organ, the marrow-filled skeleton is faintly outlined, and there is mild activity in the head and neck glands. Nothing focal stands out. <span class="fig-src">Crack the Core, p. 511</span>

> [!pearl] Pearl · Crack the Core
> If a question asks why gallium beats labeled WBCs for **vertebral osteomyelitis** or a **long-standing infection**, the answer is the mechanism: gallium binds **lactoferrin and bacterial siderophores**, which are present whether or not neutrophils are still alive and migrating.

> [!pitfall] Pitfall · Crack the Core
> Gallium's uptake is **nonspecific**. Lung uptake can come from infection but also from heart failure, atelectasis, ARDS, drug toxicity or sarcoidosis. Use the pattern (lambda, panda, diffuse, lobar) and the clinical story, as in [[Nucs - Pulmonary#4. Gallium lung imaging (CTC)|Nucs - Pulmonary]].

---

## 2. Red blood cell labeling chemistry
*CTC p. 531*

Pertechnetate (TcO₄⁻) comes off the generator in the **+7 oxidation state**, which will not stick to anything useful. It has to be **reduced** first, and the reducing agent is **stannous ion (tin, Sn²⁺)**. This step is called **"tinning"** the red cells. Tin is given first so that it enters the red cells. When pertechnetate arrives, it also crosses into the cell, gets reduced by the tin, and the reduced technetium binds to the **beta chain of the globin** part of hemoglobin. Because it is now bound inside the cell, it stays in the blood pool.

This is why the three labeling methods differ so much (details in [[Nucs - Gastrointestinal#4. Gastrointestinal bleeding|Nucs - Gastrointestinal]]):

- **In vivo:** tin and pertechnetate both injected into the patient. Much of the pertechnetate never meets a tinned red cell, so binding is lowest (about 60–80%) and free pertechnetate shows up in the stomach, thyroid and salivary glands.
- **Modified in vivo/in vitro:** tin injected, then blood drawn into a syringe with pertechnetate and reinjected. Binding is about 85%.
- **In vitro (kit):** everything happens in a vial; excess tin is oxidized before the cells are returned. Binding is about 98%, so the image is cleanest.

> [!pearl|margin] Pearl · Crack the Core
> **Heparin**, recent **iodinated contrast** and some drugs interfere with labeling. Poor labeling = **free pertechnetate** = stomach, thyroid and salivary activity that can fake a GI bleed.

> [!nextstep] Next step · Crack the Core
> **Gastric activity on a bleeding scan:** look at the **thyroid and salivary glands**. If they are also hot, the gastric activity is free pertechnetate from poor labeling, not a bleed.

---

## 3. Xenon-133 views and camera heads
*CTC p. 508*

Xenon-133 is an inert gas. Its physical half-life is 5.3 days, but its **biologic half-life is only about 30 seconds**, because the patient simply breathes it out. The whole ventilation study (single breath, equilibrium, washout) lasts only a few minutes, and the camera cannot be moved around the patient during that time.

- **Single-head camera:** only **one view**. It is the **posterior** view, because the low-energy (81 keV) photons are attenuated less through the back than through breast tissue in front, and the posterior view shows all lobes reasonably well.
- **Dual-head camera:** both heads acquire at once, so you get **anterior and posterior** views (or two posterior obliques) during the same breath.
- **Tc-99m DTPA aerosol** sticks to the airways and clears slowly (roughly an hour), so you can take **multiple projections** that match the perfusion views. It does not show washout.

Xenon is done **before** the Tc-99m MAA perfusion images because its 81 keV photons would be swamped by downscatter from the 140 keV technetium photons.

<div class="tbl-cap"><b>Table 165.2</b> Ventilation agents and the views they allow</div>

| | Xe-133 gas | Tc-99m DTPA aerosol |
| --- | --- | --- |
| Clearance | Exhaled within seconds to minutes | Slow (about an hour) |
| Views | One (posterior) on a single head; two on a dual head | Multiple, matched to perfusion views |
| Washout phase | Yes, shows air trapping | No |
| Order with MAA | Before perfusion | Before perfusion |

---

## 4. Sulfur colloid marrow imaging in sickle cell disease
*CTC p. 506*

Tc-99m sulfur colloid is cleared by the **reticuloendothelial (RE) system**: mostly liver and spleen, plus about 5% to the **RE cells of red marrow**. Since RE cells sit in active marrow, a whole-body sulfur colloid scan is a **map of red marrow**. Its main modern job is as the partner of a labeled-WBC scan (see [[Nucs - Musculoskeletal#7. Osteomyelitis and musculoskeletal infection|Nucs - Musculoskeletal]]), but CTC also lists marrow mapping in **sickle cell disease**:

- **Marrow expansion.** Chronic hemolysis drives red marrow back into places that are normally yellow in adults, such as the distal femora, tibiae and the bones of the hands and feet. Uptake extends further down the limbs than in a normal adult.
- **Bone infarcts.** An infarcted segment of marrow has no working RE cells, so it is **photopenic**. Old infarcts stay cold.
- **Splenic status.** The spleen is often small or absent on the scan after autoinfarction (functional asplenia).

A cold marrow defect by itself does not tell you whether the cause is infarct or infection, because **infected marrow also turns cold on sulfur colloid** (about a week after the infection starts). Labeled WBC uptake in a sulfur-colloid-cold area points to infection. MRI is the usual first test in practice.

> [!figure] Figure 165.2
> ![[CTC1 p506 d1.jpg|520]] ![[CTC1 p506 d2.jpg|520]]
>
> Paired cartoons of the pelvis and hips. Left: on the sulfur colloid marrow scan the right proximal femur has a gap in marrow activity (arrows). Right: on the In-111 WBC scan the same spot is brighter than the rest of the marrow. White cells where the marrow is missing = infection. <span class="fig-src">Crack the Core, p. 506</span>

> [!pearl] Pearl · Crack the Core
> **Combined WBC + sulfur colloid study is positive for infection when the two don't match:** WBC activity in a place where sulfur colloid shows no marrow. Matching activity on both is just normal or displaced marrow.

---

## 5. Gastric emptying and the menstrual cycle
*CTC p. 530*

Female sex hormones slow gastric emptying, and **progesterone** is the main culprit. Progesterone is low in the **follicular phase** and rises after ovulation. For this reason, the consensus protocol suggests scheduling **premenopausal women in the first 10 days of the cycle** (follicular phase). That way a slow study reflects the stomach, not the luteal phase. CTC is skeptical of how strong the evidence is, but the recommendation does appear in the standard guideline and can be tested.

The other preparation rules (fasting, the egg-white meal, which drugs to stop and for how long) are in [[Nucs - Gastrointestinal#2. Esophageal and gastric motility|Nucs - Gastrointestinal]].

> [!figure] Figure 165.3
> ![[CTC1 p530 d1 crop.jpg|520]]
>
> Two gastric emptying curves of stomach counts over time. The solid-meal curve (left) stays almost flat at first before it falls, which is the lag phase while the stomach grinds the food. The liquid curve (right) falls steeply right away. <span class="fig-src">Crack the Core, p. 530</span>

<div class="tbl-cap"><b>Table 165.3</b> Things that slow emptying and can cause a false-positive "gastroparesis"</div>

| Factor | Mechanism | Fix |
| --- | --- | --- |
| Luteal phase of the cycle | Progesterone relaxes gastric smooth muscle | Scan on days 1–10 |
| Opiates, anticholinergics | Slow motility | Hold for 2 days |
| Hyperglycemia | Slows emptying | Check glucose; ideally below about 200 mg/dL |
| Smoking | Slows emptying | No smoking on the morning of the test |

*Note: the glucose and smoking rows come from the standard consensus protocol, not from CTC.*

---

## 6. Ki-67 in question stems
*CTC pp. 548–549*

**Ki-67** is a nuclear protein found only in cells that are **actively cycling** (G1, S, G2 and mitosis); resting cells (G0) lack it. Pathologists stain for it and report the **Ki-67 index**, the percentage of tumor cells that stain. You never see it on a scan, but it may appear in a question stem, and the meaning is simple: **higher Ki-67 = faster-growing, more aggressive tumor**.

Where it matters most for nuclear medicine is **neuroendocrine tumors (NETs)**. Their WHO grade is based on Ki-67 (and mitotic count):

<div class="tbl-cap"><b>Table 165.4</b> Ki-67 and NET imaging</div>

| NET grade | Ki-67 index | Somatostatin receptors | Best tracer |
| --- | --- | --- | --- |
| G1 (well differentiated) | <3% | Usually high | **Ga-68 DOTATATE** (or In-111 octreotide) |
| G2 (well differentiated) | 3–20% | Usually present | DOTATATE; add FDG if aggressive |
| G3 / neuroendocrine carcinoma | >20% | Often lost | **FDG** |

This is the "**flip-flop**": as a NET dedifferentiates, it loses somatostatin receptors and gains glucose metabolism. It explains the CTC pearl that **a NET that is hot on FDG is usually an aggressive one**, and why low-grade carcinoid can be cold on FDG.

*Note: the WHO grade cut-offs (2019 digestive-system classification) are added from standard references; CTC only defines Ki-67.*

> [!pearl|margin] Pearl · Crack the Core
> **More Ki-67 = more aggressive.** In a PET question, read it as "expect high FDG uptake."

---

## 7. Practice cases
> [!question]- Why does gallium-67 still localize in a chronic vertebral osteomyelitis when an In-111 WBC scan shows a cold vertebra?
> **Gallium binds lactoferrin (and bacterial siderophores) at the site, even from dead neutrophils**, so it doesn't need white cells to migrate. Labeled WBCs often fail to collect in the spine.

> [!question]- How is gallium-67 produced and in what chemical form is it injected?
> **In a cyclotron, by proton bombardment of an enriched zinc-68 target; injected as gallium-67 citrate.** It decays by electron capture.

> [!question]- During RBC labeling, what does the stannous ion do, and where does the technetium end up?
> **Tin reduces pertechnetate; the reduced Tc-99m binds the beta chain of globin** inside the red cell.

> [!question]- A ventilation study on a single-head camera has only one image. Which view, and why only one?
> **Posterior.** Xe-133 is exhaled within seconds, so there is no time to move the camera. A dual-head camera could take anterior and posterior views together, and DTPA aerosol would allow many views.

> [!question]- A sulfur colloid whole-body scan in a young adult shows marrow activity extending into the distal tibiae and feet, an absent spleen, and several cold segments in the femora.
> **Sickle cell disease:** marrow expansion, autosplenectomy and bone infarcts.

> [!question]- A 28-year-old woman's gastric emptying study is mildly delayed. She was scanned on day 22 of her cycle. What should you consider?
> **A false-positive delay from the luteal phase (progesterone).** Repeat in the first 10 days of the cycle before calling gastroparesis.

> [!question]- A pancreatic NET has a Ki-67 index of 35%. Which PET tracer is most likely to show its metastases?
> **FDG.** High-grade NETs lose somatostatin receptors and become glucose avid; DOTATATE may underestimate disease.

---

*Related chapters:* [[Nucs - Whole-body imaging of neoplasm, infection, and inflammation]] · [[Nucs - Pulmonary]] · [[Nucs - Gastrointestinal]] · [[Nucs - Musculoskeletal]] · [[Nucs - PET-CT]]

---

← [[Nucs - PET-CT|6.10 PET-CT]] · [[Textbook/index|Contents]] · [[Textbook/06 Nuclear medicine/index|Chapter 6]] · [[Cardiac - Nuclear cardiology|7.1 Nuclear cardiology]] →
