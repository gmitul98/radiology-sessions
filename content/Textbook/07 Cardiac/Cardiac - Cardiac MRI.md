---
title: "7.3 Cardiac MRI"
type: knowledge
system: Cardiac
section: Cardiac MRI
sources:
  - "Core Radiology 2e, pp. 514–520 (real images)"
  - "Crack the Core Vol 1, pp. 121–124, 137–141 (diagrams)"
dxit: "[[DXIT/DXIT - Cardiac]]"
tags: [radiology/knowledge, radiology/cardiac]
chapter: 59
cssclasses: [textbook, sys-cardiac]
---
*Chapter 7 · Cardiac — section 3 of 9*

← [[Cardiac - Plain film imaging of heart disease|7.2 Plain film imaging of heart disease]] · [[Textbook/index|Contents]] · [[Textbook/07 Cardiac/index|Chapter 7]] · [[Cardiac - Cardiac MRI - Questions|Practice questions]] · [[Cardiac - Ischemic heart disease|7.4 Ischemic heart disease]] →

[[Core Curriculum Home|Curriculum home]] · DXIT: [[DXIT/DXIT - Cardiac]] · Index: [[Catalog/CR 07 - Cardiac Imaging#Cardiac MRI|Core Rad]] · [[Catalog/CTC1 - Cardiac|CTC]] · Questions: [[Cardiac - Cardiac MRI - Questions|Question bank (23)]]

> [!summary] If you remember nothing else
> - **SSFP = bright-blood cine** (wall motion, volumes, valves). **Double IR = dark blood** (anatomy); **triple IR** adds fat suppression.
> - **Delayed enhancement uses an inversion pulse that nulls normal myocardium (TI ~300–400 ms). Any late gadolinium enhancement (LGE) is abnormal: "bright is dead."**
> - **Ischemic LGE always starts at the subendocardium and follows a coronary territory.** Anything that spares the subendocardium or ignores vascular territories is non-ischemic.
> - **Non-ischemic patterns:** midwall = dilated CM, HCM (RV insertion points), myocarditis, sarcoid, Chagas; subepicardial = myocarditis, sarcoid; diffuse circumferential subendocardial = **amyloid**.
> - **VENC must be set ~20–25% above the expected peak velocity.** Too low = aliasing; too high = noise.
> - **Myocardial tagging:** grid lines deform in contracting myocardium but not in a mass.

> [!contents] In this chapter
> - [[#1. Coronary artery aneurysm|1. Coronary artery aneurysm]]
> - [[#2. Pulse sequences|2. Pulse sequences]]
> - [[#3. Perfusion, delayed enhancement, flow, and tagging|3. Perfusion, delayed enhancement, flow, and tagging]]
> - [[#4. Reconstruction axes|4. Reconstruction axes]]
> - [[#5. Delayed enhancement – ischemic patterns|5. Delayed enhancement – ischemic patterns]]
> - [[#6. Delayed enhancement – non-ischemic patterns|6. Delayed enhancement – non-ischemic patterns]]
> - [[#7. Summary of LGE patterns|7. Summary of LGE patterns]]
> - [[#8. Practice cases|8. Practice cases]]

---

## 1. Coronary artery aneurysm
*Core Rad p. 514 · CTC p. 122*

A coronary artery aneurysm is a focal dilation of a coronary artery, defined by CTC as a diameter **more than 1.5 times the normal lumen**. It is rare. The **most common cause in the United States (and in adults) is atherosclerosis**; **worldwide, and in children, it is Kawasaki disease**. Other causes are other vasculitides and iatrogenic injury from catheterization. Aneurysms can be incidental or can present with angina or acute coronary syndrome, and management depends on the clinical picture.

> [!figure|panels] Figure 59.1
> ![[CR p514 fig2.jpg|520]] ![[CR p514 fig1.jpg|520]]
>
> Coronary artery aneurysm: oblique 3D reformatted image (top image) and axial CT image (bottom image, with the edge of the 3D image at left) show an aneurysm (arrows) at the bifurcation of the LAD and first diagonal branch in a patient with a history of Kawasaki disease. <span class="fig-src">Core Radiology, p. 514</span>

> [!pearl] Pearl · Crack the Core
> **Kawasaki aneurysms spontaneously resolve in about 50%.** If you see massively dilated coronaries, also think of a **coronary fistula** (usually the RCA draining into a right heart chamber), which is associated with aneurysms.

---

## 2. Pulse sequences
*Core Rad pp. 514–515 · CTC pp. 137–138*

Cardiac MRI gives high-resolution, dynamic pictures of the heart.

### Spin echo and gradient echo
- **Spin echo (SE):** longer acquisition but high spatial resolution, excellent contrast, and **little metal artifact**. One slice per breath hold. **Used for anatomy.**
- **Spoiled gradient recalled echo (GRE):** faster but **more sensitive to metal artifact**. Used for **quantitative measurements, perfusion, and angiography**.

### Balanced steady-state free precession (SSFP)
SSFP is the family of **"bright blood"** gradient echo sequences. It has high temporal resolution and excellent contrast between myocardium and blood pool. ECG-triggered segmented SSFP is collected over several heartbeats to build a **cine**, used for **wall motion, valve function, and volumes**. It can be done before or after contrast.

> [!figure] Figure 59.2
> ![[CR p514 fig3.jpg|520]]
>
> SSFP: bright-blood cine frame in a four-chamber view. Blood pool is bright and myocardium is dark gray. <span class="fig-src">Core Radiology, p. 514</span>

### Inversion recovery (IR)
An inversion pulse **nulls normal myocardium** so that disease stands out. The right inversion time (TI) is picked from a series of scout images. Normal myocardium is nulled at a **TI of roughly 300–400 ms** and looks black. The ideal TI depends on contrast volume, relaxivity, excretion rate, and field strength.

- **Double IR** (with fast SE) is a **dark-blood** technique: blood is black, myocardium gray.
- **Triple IR** adds a third inversion pulse for **fat suppression**.

> [!figure] Figure 59.3
> ![[CR p515 fig1.jpg|520]]
>
> Lipomatous hypertrophy of the interatrial septum (yellow arrows) on double IR T1, double IR T2, and triple IR T2 (left to right). Fat in the interatrial septum and lateral chest wall (red arrow) is suppressed on triple IR compared with double IR. Fat suppression is incomplete anterior to the heart on the triple IR T2-weighted image. <span class="fig-src">Core Radiology, p. 515</span>

### Phase-sensitive inversion recovery (PSIR)
PSIR acquires a reference phase image in the heartbeat after the magnitude image and uses it to map the true signal recovery to grayscale. This separates normal from abnormal myocardium over a **much wider range of inversion times**, so a slightly wrong TI matters less. Example: a pericardial effusion is **black on PSIR but bright on the magnitude image**.

> [!figure] Figure 59.4
> ![[CR p515 fig3.jpg|520]]
>
> Magnitude IR (left image) vs phase-sensitive IR (right image) in short axis. PSIR gives cleaner, more uniform nulling of normal myocardium. <span class="fig-src">Core Radiology, p. 515</span>

### Safety and when to use MRI vs echo
> [!pearl] Pearl · Crack the Core
> **Probable cardiac MRI contraindications:** ICDs and pacemakers, cochlear implants, intracranial shrapnel. **Coronary stents are usually safe.** Aortic valve replacements and mitral annuloplasty rings are also MRI safe.

> [!pearl|margin] Pearl · Crack the Core
> **Diastolic dysfunction → echo; systolic dysfunction → cardiac MRI.**

- **VENC planes:** a flow void on one side of a valve suggests stenosis or regurgitation; use planes **orthogonal** to the valve to see the jet and a plane **through** the valve to see leaflet morphology *(CTC p. 124)*.
- CTC draws the aliased pixels as **white** in a black jet; Core Radiology's example shows **black** pixels in a white jet. Either way the wrong-color center is aliasing *(CTC p. 124)*.

---

## 3. Perfusion, delayed enhancement, flow, and tagging
*Core Rad pp. 515–516 · CTC pp. 124, 138, 141*

### Dynamic first-pass perfusion
First-pass contrast-enhanced perfusion images are acquired **at rest and with vasodilator stress**. Normal myocardium enhances evenly; underperfused myocardium is relatively dark. Perfusion can be quantified. For **cardiac masses**, malignant lesions generally have **more avid first-pass perfusion**, benign lesions milder perfusion.

> [!pearl] Pearl · Crack the Core
> Coronary arteries autoregulate, so even an 85% stenosis can be silent at rest. Under stress a 45% stenosis can become significant. **Dobutamine (inotrope) is used for wall motion; adenosine (vasodilator) is used for perfusion.**

### Delayed contrast-enhanced MRI (DE-MR)
DE-MR uses a **T1-weighted single inversion recovery gradient echo** (or SSFP if signal is too low, typically at 1.5 T). In first-pass perfusion, enhancement is normal; in delayed imaging **any late gadolinium enhancement (LGE) is abnormal**. LGE means gadolinium is washing out slowly from an **expanded extracellular space** (fewer myocytes relative to extracellular space). The usual cause is **fibrosis from cell death**, but many non-ischemic diseases do it too, and **the pattern tells you the cause**.

> [!pearl] Pearl · Crack the Core
> **Delayed enhancement works for two reasons:** acute infarcts and inflammation have a bigger volume of contrast distribution, and scar washes out more slowly. Normal tissue takes up contrast early (1–3 min) and washes out by 5–20 min. **"Bright is dead."**

A typical exam runs about 40 minutes in this order:

> [!figure] Figure 59.5
> ![[CTC1 p138 d1 crop.jpg|520]]
>
> Typical cardiac MRI sequence timeline (minutes): cine (5) → morphology (10) → contrast injection with adenosine and stress perfusion (15) → miscellaneous such as velocity encoding and coronary MRA (25) → rest perfusion (30) → delay (35) → delayed enhancement (40). <span class="fig-src">Crack the Core, p. 138</span>

### Phase contrast imaging (VENC)
Phase contrast, or **velocity-encoded gradient echo (VENC)**, measures flow **perpendicular to the imaging plane** using the phase shift of moving spins relative to stationary tissue. The cine shows **forward flow white, reverse flow black, stationary tissue gray**. Signal intensity reflects velocity, so you can measure regurgitation through a valve or the gradient across a shunt. The VENC must be set for the expected velocity range; **velocities above it alias**.

> [!figure|panels] Figure 59.6
> ![[CR p516 fig2.jpg|520]] ![[CR p516 fig1.jpg|520]]
>
> VENC imaging with aliasing: the velocity encoding parameter was set too low in the top image, so faster flow is misrepresented as black pixels (aliasing) within the pulmonary artery (arrow). VENC was corrected in the bottom image. <span class="fig-src">Core Radiology, p. 516</span>

> [!pearl] Pearl · Crack the Core
> **Set VENC 20–25% above the expected maximum velocity.** Too low gives **aliasing**; fix it by raising the peak velocity setting. Too high makes the image so noisy that the peak can't be measured accurately.

### Myocardial tagging
RF pulses lay **tag lines** across the image. **Grid tags** deform as the myocardium contracts, which allows strain analysis or shows whether a segment is involved by a mass. **Line tags** placed across a myocardium–mass or pericardial interface test for **adherence or invasion**.

> [!figure|panels] Figure 59.7
> ![[CR p516 fig3.jpg|520]] ![[CR p516 fig4.jpg|520]]
>
> Myocardial tagging: grid lines deform during systole (bottom image, yellow arrows) compared with diastole (top image), showing myocardial contraction. Like the grid over the anterior chest wall, the grid over the distal septal mass keeps its shape (red arrow), separating contractile myocardium from a non-contractile mass. <span class="fig-src">Core Radiology, p. 516</span>

---

## 4. Reconstruction axes
*Core Rad p. 517 · CTC p. 121*

From the three-plane localizers, the standard cardiac planes are prescribed:

- **Short axis (SA):** perpendicular to the true long axis of the LV (a line from the center of the mitral valve to the apex).
- **2-chamber (2CH) = vertical long axis (VLA):** vertical plane orthogonal to the SA; bisects the **anterior and inferior** walls. Used for ventricular function.
- **3-chamber (3CH) = LV outflow view:** shows the **LVOT, left atrium, mitral and aortic valves**, anteroseptal and posterolateral walls.
- **4-chamber (4CH) = horizontal long axis (HLA):** perpendicular to the SA through the widest part of the RV. Used for **chamber volumes and the mitral and tricuspid valves**.
- **Oblique sagittal:** parallel to the aorta (**"candy-cane" view**).

> [!figure|panels] Figure 59.8
> ![[CR p517 fig2.jpg|520]] ![[CR p517 fig1.jpg|520]]
>
> The four common reconstruction axes: 2-chamber/vertical long axis (2CH or VLA), 3-chamber (3CH), 4-chamber/horizontal long axis (4CH or HLA), and short axis (SA) on MRI (top image), with a 3D volume-rendered heart (bottom image). The asterisk marks the LVOT. The white line on the SA view is the true axial slice; the colored dotted lines on the SA view (solid lines on the 3D rendering) show how the axes relate. <span class="fig-src">Core Radiology, p. 517</span>

> [!figure] Figure 59.9
> ![[CTC1 p121 d1.jpg|520]]
>
> Vascular perfusion territories on 2-chamber, 3-chamber, short-axis, and 4-chamber views: **LAD** = anterior wall, anterior septum, and apex; **LCx** = lateral wall; **RCA** = inferior wall and inferior septum. <span class="fig-src">Crack the Core, p. 121</span>

> [!pearl|margin] Pearl · Crack the Core
> Name the artery for any wall segment on any of the standard views.

---

## 5. Delayed enhancement – ischemic patterns
*Core Rad pp. 517–518 · CTC pp. 137, 141*

After infarction, LGE **starts at the subendocardium and extends toward the epicardium in a vascular distribution**. The subendocardium is the most vulnerable layer, so **ischemic LGE always involves the subendocardial surface** and should fit a coronary territory. A chronic, remodeled infarct still shows LGE.

> [!figure] Figure 59.10
> ![[CTC1 p141 d2 crop.jpg|520]]
>
> LGE pattern cartoons: subendocardial infarct and transmural infarct (both in a coronary territory, top row) vs midwall patterns (bottom row) that do not start at the endocardium. <span class="fig-src">Crack the Core, p. 141</span>

> [!pearl] Pearl · Crack the Core
> Ischemic = starts subendocardial, spreads toward the epicardium, **in a coronary territory**. Non-ischemic = usually **midwall**, patchy or multifocal, **not in a coronary territory**.

### Circumferential subendocardial LGE (ischemic type)
Diffuse subendocardial LGE in every LV segment is a rare finding in **chronic cocaine users**, thought to reflect **microvascular ischemia from cocaine-induced vasoconstriction**. Subepicardial and mesocardial patterns have also been described with cocaine.

> [!figure] Figure 59.11
> ![[CR p518 fig1.jpg|520]]
>
> Circumferential subendocardial delayed enhancement due to cocaine abuse with myocardial necrosis: delayed contrast-enhanced short-axis MRI shows diffuse subendocardial LGE (arrow) in every LV segment, with a severely dilated LV. Chronic microvascular ischemia causes necrosis that progresses to fibrosis, seen as LGE. <span class="fig-src">Core Radiology, p. 518</span>

### Transmural LGE
Ischemic LGE may stay subendocardial or extend across the full wall. **Transmural LGE = nonviable scar from a prior transmural infarct.** Cine images usually show hypokinesis in the same region.

> [!figure] Figure 59.12
> ![[CR p518 fig2.jpg|520]]
>
> Transmural delayed enhancement due to infarct: delayed contrast-enhanced short-axis MRI shows transmural LGE (arrows) through the full thickness of the anterior wall, septum, and inferior wall, consistent with transmural infarction in the LAD territory. *(Inferior-wall involvement fits the LAD only with a "wraparound" LAD supplying the inferior apex.)* <span class="fig-src">Core Radiology, p. 518</span>

---

## 6. Delayed enhancement – non-ischemic patterns
*Core Rad pp. 518–519 · CTC pp. 140–141*

LGE that **does not follow a vascular territory is not ischemic**.

### Mesocardial (midwall) LGE
- **Dilated cardiomyopathy:** diffuse mesocardial LGE is the typical pattern (covered further in the non-ischemic myocardial disease note).
- **Sarcoidosis:** mesocardial or subepicardial LGE, **nodular or patchy**.
- **Chagas disease** (*Trypanosoma cruzi*): rare; travel history to South America, especially Brazil. Epicardial or mesocardial LGE at the **apex**, seen even before symptoms. **Apical predilection is unique to Chagas myocarditis.**
- **Hypertrophic cardiomyopathy:** mesocardial LGE, especially at the **RV septal insertion points** and in the most hypertrophied segments.

> [!figure] Figure 59.13
> ![[CR p518 fig3.jpg|520]]
>
> Mesocardial delayed enhancement due to dilated cardiomyopathy: delayed contrast-enhanced short-axis MRI shows diffuse mesocardial LGE (arrows), a typical pattern in dilated cardiomyopathy. <span class="fig-src">Core Radiology, p. 518</span>

### Subepicardial LGE
- **Myocarditis:** inflammation of the myocardium. **Viral infection is the most common cause**, then autoimmune disease and drug toxicity. Subepicardial LGE plus wall motion abnormalities in the same region.
- **Sarcoidosis:** mesocardial or subepicardial, nodular or patchy.
- **Chagas:** epicardial or mesocardial.

> [!figure] Figure 59.14
> ![[CR p519 fig1.jpg|520]]
>
> Subepicardial delayed enhancement due to myocarditis: delayed contrast-enhanced short-axis MRI shows subepicardial LGE (arrows) in the inferior LV wall. The LV is mildly dilated. <span class="fig-src">Core Radiology, p. 519</span>

> [!pearl|margin] Pearl · Crack the Core
> **Myocarditis** (often Coxsackie virus) gives LGE in a non-vascular distribution that **prefers the lateral free wall**, **epicardial or midwall, NOT subendocardial**.

> [!figure] Figure 59.15
> ![[CTC1 p141 d1 crop.jpg|520]]
>
> Myocarditis: short-axis delayed image with a thin rim of subepicardial enhancement along the inferolateral wall (arrow), sparing the subendocardium. <span class="fig-src">Crack the Core, p. 141</span>

> [!figure] Figure 59.16
> ![[CR p519 fig2.jpg|520]]
>
> Delayed enhancement due to sarcoidosis: PSIR image shows multifocal LGE (arrows) with all patterns (subepicardial, mesocardial, and transmural) in sarcoidosis. <span class="fig-src">Core Radiology, p. 519</span>

> [!pitfall] Pitfall · Crack the Core
> **Cardiac sarcoid:** in about 5% of sarcoid patients and raises the risk of death. T2, early, and late gadolinium signal are all increased. It **often involves the septum**; the RV and papillary muscles are rarely affected. Focal edema can thicken the wall and **mimic HCM**.

### Circumferential subendocardial LGE (non-ischemic)
- **Amyloidosis:** extracellular protein deposition thickens both ventricles and gives **diffuse subendocardial LGE**.
- **Cardiac transplant:** circumferential subendocardial LGE that correlates with fibrosis.
- **Hypereosinophilic syndrome (Loeffler endocarditis):** endomyocardial fibrosis with subendocardial LGE that can be circumferential. It **favors the apex** and comes with **biventricular thrombi**. CTC: a **long TI** helps show the thrombus *(CTC p. 140)*.

> [!pearl] Pearl · Crack the Core
> **Amyloid buzzword: "difficult to suppress the myocardium."** Gadolinium builds up in the amyloid-filled myocardium, so on the TI scout the **myocardium nulls at the same time as or before the blood pool**. At the usual TI the blood pool can look darker than the myocardium. CTC phrases this as "a long TI is needed (about 350 ms vs ~200 ms)," with the TI so long the blood pool can look darker than myocardium. *The two descriptions conflict on TI direction (early myocardial nulling vs "long TI"); for the exam, know the buzzword "difficult to suppress the myocardium."* CTC adds that amyloid LGE **can also be transmural** *(CTC pp. 140–141)*.

> [!figure] Figure 59.17
> ![[CTC1 p141 d4 crop.jpg|520]]
>
> More LGE cartoons: epicardial enhancement (left; myocarditis, sarcoid) and midwall blotches at the RV insertion points (right; HCM). <span class="fig-src">Crack the Core, p. 141</span>

---

## 7. Summary of LGE patterns
*Core Rad p. 520 · CTC p. 141*

<div class="tbl-cap"><b>Table 59.1</b></div>

| Pattern | Ischemic causes | Non-ischemic causes |
| --- | --- | --- |
| **Subendocardial** (territorial) | Subendocardial infarct | — |
| **Transmural** | Transmural infarct | Severe myocarditis, sarcoidosis |
| **Circumferential subendocardial** | Chronic cocaine use | **Amyloidosis**, systemic sclerosis, cardiac transplant, hypereosinophilic syndrome |
| **Mesocardial (midwall)** | — | **Dilated CM**, myocarditis, sarcoidosis, Chagas, **HCM**, RV pressure overload (pulmonary hypertension) at the insertion points |
| **Subepicardial** | — | **Myocarditis**, sarcoidosis, Chagas |

### Lookalikes, ischemic vs non-ischemic LGE

<div class="tbl-cap"><b>Table 59.2</b></div>

| | Ischemic | Non-ischemic |
| --- | --- | --- |
| Starting layer | **Always subendocardium** | Midwall or subepicardium (subendocardium spared) |
| Distribution | **One coronary territory** | Patchy, multifocal, non-territorial |
| Classic examples | Infarct | DCM, HCM, myocarditis, sarcoid, amyloid, Chagas |
| Clue | Wall thinning, akinesis in the same territory | Lateral free wall (myocarditis), RV insertion points (HCM), apex (Chagas) |

> [!pearl] Pearl · Crack the Core
> **Takotsubo cardiomyopathy has NO delayed enhancement**, despite looking like an MI clinically. **Constrictive pericarditis also has no abnormal myocardial LGE**, which helps separate it from restrictive cardiomyopathy.

## Core Review points

### Sequences and physics
- **Double IR** exists to null flowing blood ([[Cardiac - Cardiac MRI - Questions#Question 1|CR Q 1]])
- **bSSFP** contrast ≈ T2/T1, so a bright lesion on cine isn't characterized; gradient echo → **metal artifact** ([[Cardiac - Cardiac MRI - Questions#Question 3|CR Q 3]])
- bSSFP steady state: **TR shorter than tissue T2**, so transverse magnetization persists between pulses ([[Cardiac - Cardiac MRI - Questions#Question 8|CR Q 8]])
- **SPAMM tagging** is the reference method for **strain and torsion** ([[Cardiac - Cardiac MRI - Questions#Question 20|CR Q 20]])
- **T2\*** quantifies myocardial iron; ferritin and liver iron don't predict it, and cardiac iron clears more slowly ([[Cardiac - Cardiac MRI - Questions#Question 19|CR Q 19]])
- **Curved planar reformat** can create a **pseudostenosis** from a bad centerline or motion ([[Cardiac - Cardiac MRI - Questions#Question 4|CR Q 4]])
- Ideal CTA bolus = **immediate plateau** of peak enhancement for the whole scan ([[Cardiac - Cardiac MRI - Questions#Question 6|CR Q 6]])

### Phase contrast
- Phase contrast uses a **bipolar gradient**; phase ∝ velocity. Used for **stenosis peak velocity** and **regurgitant fraction** ([[Cardiac - Cardiac MRI - Questions#Question 2|CR Q 2]])
- Output = **magnitude image + phase (velocity) map**; aliasing when phase shift passes **180°** → raise VENC ([[Cardiac - Cardiac MRI - Questions#Question 9|CR Q 9]]) ([[Cardiac - Cardiac MRI - Questions#Question 10|CR Q 10]])

### Delayed enhancement and TI
- **TI too short** → infarct dark, myocardium bright; **too long** → both bright ([[Cardiac - Cardiac MRI - Questions#Question 5|CR Q 5]])
- Later after gadolinium, myocardial T1 lengthens → **increase TI** ([[Cardiac - Cardiac MRI - Questions#Question 14|CR Q 14]])
- LGE mechanism: **ruptured myocyte membranes** let gadolinium into and trap it in cells ([[Cardiac - Cardiac MRI - Questions#Question 7|CR Q 7]])
- **Amyloid:** poor myocardial nulling plus diffuse subendocardial/transmural LGE ([[Cardiac - Cardiac MRI - Questions#Question 22|CR Q 22]])

### Function and planes
- **LV mass = (epicardial − endocardial volume) × 1.05 g/mL** ([[Cardiac - Cardiac MRI - Questions#Question 11|CR Q 11]])
- LV dilated **>5.5 cm**; DCM may show midwall, subendocardial, or no LGE ([[Cardiac - Cardiac MRI - Questions#Question 12|CR Q 12]])
- **Short axis** is prescribed parallel to the mitral valve, perpendicular to the septum ([[Cardiac - Cardiac MRI - Questions#Question 13|CR Q 13]])
- **4-chamber** view best shows the **mitral and tricuspid valves** ([[Cardiac - Cardiac MRI - Questions#Question 23|CR Q 23]])
- **Adenosine** stress dose: **140 μg/kg/min** ([[Cardiac - Cardiac MRI - Questions#Question 15|CR Q 15]])

### Inflammatory and infiltrative disease
- **Myocarditis:** subepicardial LGE after viral illness; most recover except **giant-cell**. **Lake Louise:** T2 edema, early enhancement, LGE — **2 of 3** ([[Cardiac - Cardiac MRI - Questions#Question 16|CR Q 16]]) ([[Cardiac - Cardiac MRI - Questions#Question 18|CR Q 18]])
- **Loeffler endomyocarditis:** eosinophilia, biventricular subendocardial LGE, normal nulling elsewhere, **apical thrombi** ([[Cardiac - Cardiac MRI - Questions#Question 17|CR Q 17]])
- **Chagas:** conduction abnormalities precede DCM; megacolon/megaesophagus extracardiac ([[Cardiac - Cardiac MRI - Questions#Question 21|CR Q 21]])

---

## 8. Practice cases

> [!question]- Short-axis delayed image: enhancement along the lateral wall epicardium, sparing the subendocardium, in a young patient after a viral illness.
> **Myocarditis.** Subepicardial or midwall LGE in a non-coronary distribution, classically the lateral free wall.

> [!question]- On a VENC image, the center of the pulmonary artery jet is the wrong color. What happened and how do you fix it?
> **Aliasing** from a VENC set too low. Raise the velocity encoding to about 20–25% above the expected peak velocity.

> [!question]- Delayed images show enhancement starting at the subendocardium of the anterior wall and septum, extending through the full thickness.
> **Transmural infarct in the LAD territory.** Nonviable scar, unlikely to recover after revascularization.

> [!question]- The technologist can't null the myocardium; the blood pool looks darker than the myocardium and LGE is diffuse and subendocardial in a thick-walled heart.
> **Cardiac amyloidosis.** The myocardium nulls with or before the blood pool; diffuse circumferential subendocardial LGE.

> [!question]- A man from rural Brazil has apical aneurysm-like dysfunction with midwall and epicardial LGE at the apex.
> **Chagas cardiomyopathy.** Apical predilection is its distinctive feature.

> [!question]- Patchy midwall LGE where the RV attaches to the septum in a patient with a 2 cm septum.
> **Hypertrophic cardiomyopathy.** LGE at the RV insertion points and in the most hypertrophied segments.

> [!question]- On tagged cine images, the grid over a septal mass doesn't deform while the rest of the myocardium does.
> The mass is **non-contractile tissue**, not myocardium (e.g., a tumor rather than focal hypertrophy).

---

← [[Cardiac - Plain film imaging of heart disease|7.2 Plain film imaging of heart disease]] · [[Textbook/index|Contents]] · [[Textbook/07 Cardiac/index|Chapter 7]] · [[Cardiac - Cardiac MRI - Questions|Practice questions]] · [[Cardiac - Ischemic heart disease|7.4 Ischemic heart disease]] →
