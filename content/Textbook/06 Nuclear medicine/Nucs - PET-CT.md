---
title: "6.10 PET-CT"
type: knowledge
system: Nucs
section: PET-CT
sources:
  - "Core Radiology 2e, pp. 445–451 (real images)"
  - "Crack the Core Vol 1, pp. 492–495, 547–551, 554–556, 568–569 (diagrams)"
dxit: "[[DXIT/DXIT - Nuclear Medicine]]"
tags: [radiology/knowledge, radiology/nucs]
chapter: 47
cssclasses: [textbook, sys-nucs]
---
*Chapter 6 · Nuclear medicine — section 10 of 11*

← [[Nucs - Other non-PET imaging|6.9 Other non-PET imaging]] · [[Textbook/index|Contents]] · [[Textbook/06 Nuclear medicine/index|Chapter 6]] · [[Nucs - Tracer chemistry and protocol details|6.11 Tracer chemistry and protocol details]] →

[[Core Curriculum Home|Curriculum home]] · DXIT: [[DXIT/DXIT - Nuclear Medicine]] · Index: [[Catalog/CR 06 - Nuclear and Molecular Imaging#PET/CT|Core Rad]] · [[Catalog/CTC1 - Nuclear Medicine#9 PET for Cancer|CTC]]

> [!summary] If you remember nothing else
> - **F-18 is cyclotron-made, half-life 110 min; positron annihilation makes two 511 keV photons ~180° apart.** FDG enters via **GLUT 1/3**, is phosphorylated by **hexokinase**, and is trapped as FDG-6-phosphate.
> - **Prep: NPO ≥4 h, glucose <200 mg/dL (ideally <150), rest 60 min after 10–25 mCi.** **Diffuse muscle uptake = insulin was given.** The **bladder is the critical organ**.
> - **CT does attenuation correction; dense metal or contrast can look falsely hot → check the non-attenuation-corrected images.**
> - **FDG-cold tumors:** low-grade/well-differentiated, **mucinous**, lung adenocarcinoma in situ (BAC), **carcinoid**, **RCC**, **HCC** (~half), **prostate**, MALT lymphoma. **FDG-hot non-cancers:** infection, inflammation, **brown fat**, thymus, muscle, ovulating ovaries, **metformin bowel**.
> - **PET-positive mediastinal nodes need mediastinoscopy before surgery is denied.** PET is sensitive but not specific.
> - **Ga-68 DOTATATE (half-life 68 min)** images somatostatin-receptor tumors; well-differentiated NETs are DOTATATE hot, poorly differentiated ones are FDG hot.

> [!contents] In this chapter
> - [[#1. PET physics and FDG|1. PET physics and FDG]]
> - [[#2. Patient preparation, CT, and normal distribution|2. Patient preparation, CT, and normal distribution]]
> - [[#3. Oncologic indications|3. Oncologic indications]]
> - [[#4. Cancers where FDG plays a limited role|4. Cancers where FDG plays a limited role]]
> - [[#5. Other PET tracers|5. Other PET tracers]]
> - [[#6. Nucs toolkit for the exam (CTC)|6. Nucs toolkit for the exam (CTC)]]
> - [[#7. Practice cases|7. Practice cases]]

---

## 1. PET physics and FDG
*Core Rad p. 445 · CTC p. 547*

### How a PET scanner sees a positron
A PET tracer emits a **positron**, which travels a tiny distance in tissue, meets an electron, and **annihilates**. The pair turns into **two 511 keV photons travelling ~180° apart**. A ring of detector crystals around the patient registers the two photons as arriving at the same time (**coincidence detection**), and the computer places the event on the line between the two detectors.

### Fluorine-18 FDG
- **F-18** is a **cyclotron-produced** positron emitter with a **half-life of 110 minutes**. It decays to O-18.
- **FDG (fluorodeoxyglucose)** is a glucose analog. It competes with glucose for transport into cells through the **GLUT 1 and GLUT 3 transporters**.
- Inside the cell **hexokinase** phosphorylates it to **FDG-6-phosphate**, which can't go on into glycolysis and can't leave. It is **trapped**, so tissues that burn a lot of glucose light up.
- Cells with a lot of **glucose-6-phosphatase** (classically hepatocytes and many HCCs) dephosphorylate FDG and let it leak back out.

> [!pearl|margin] Pearl · Crack the Core
> **Mechanism of localization:** FDG = glucose analog, enters by facilitated diffusion (GLUT 1), is **trapped by phosphorylation** and stays put until the F-18 decays.

### SUV (standardized uptake value)
The SUV is a rough number for how much FDG a region takes up:

**SUV ∝ (ROI activity × body weight) / administered activity**

> [!figure] Figure 47.1
> ![[CTC1 p547 d1.jpg|520]]
>
> SUV = FDG concentration at time T divided by (dose / body weight). <span class="fig-src">Crack the Core, p. 547</span>

- SUV varies a lot with the scanner, the **time since injection**, **tracer extravasation** at the injection site, and the **blood glucose and insulin** levels at injection.
- An **SUV above 2.5** has traditionally suggested malignancy, but **SUV alone can never prove or exclude cancer**. Infection and inflammation are hot too.
- **Size threshold for detection is about 6 mm.** Small lesions suffer from **partial volume averaging**, which makes the *average* SUV falsely low. **SUVmax** is the better measure for small lesions.
- An alternative is to compare uptake with background tissue (**liver, cerebellum, or mediastinal blood pool**).

> [!pearl] Pearl · Crack the Core
> CTC uses **SUV >2.0 (some say 2.5)** as abnormal and says lesions **smaller than ~1 cm (some say 7 mm)** are often too small to get a reliable SUV. In general, **the higher the SUV, the more aggressive the tumor**.

> [!pearl|margin] Pearl · Crack the Core
> **Obese patients have higher SUVs**, because fat takes up little glucose while the body-weight term in the formula is large.

---

## 2. Patient preparation, CT, and normal distribution
*Core Rad p. 446 · CTC pp. 547–548*

### The CT half of PET-CT
- Most PET is done as **PET-CT**. The main exception is **children**, where PET may be done alone to avoid the CT dose.
- The CT is usually **low dose** (IV contrast varies by institution). It does two jobs: **anatomic localization** and **attenuation correction**.
- **Very dense oral contrast or metal (joint prostheses, pacemakers)** can cause **artifactual uptake**, because the attenuation correction over-corrects.

> [!nextstep] Next step · Crack the Core
> **Classic question: a pacemaker or hip prosthesis looks hot on PET.** It's an attenuation-correction artifact. **Next step: look at the non-attenuation-corrected (source) images.** Real uptake is still there; artifact disappears.

### Patient preparation
FDG uptake in both normal and abnormal tissue depends on **blood glucose and insulin**.

- **High insulin** drives FDG into **muscle** and lowers sensitivity for mildly avid lesions.
- **NPO for at least 4 hours** so insulin falls to a basal level.
- **Type 1 diabetes:** scan in the morning after an overnight fast. Insulin is not recommended.
- **Type 2 diabetes:** hold regular insulin 2–4 hours before. Short-acting insulin can be used but isn't recommended. No need to hold long-acting insulin or oral agents like **metformin**, though metformin increases bowel uptake.
- **Blood glucose below 200 mg/dL, preferably below 150.** High glucose competes with FDG and lowers uptake in **tumors and the brain**.
- **Dose: 10–25 mCi F-18 FDG IV**, then the patient **rests quietly for 60 minutes** before imaging. Talking makes the **vocal cords** hot; walking makes the **muscles** hot.

> [!pearl|margin] Pearl · Crack the Core
> **PET with diffuse muscle uptake = insulin was given.** Why not just give insulin to lower the glucose? Because it drives the FDG into muscle. High glucose (>150–200) causes **artificially low SUVs**.

> [!pearl|margin] Pearl · Crack the Core
> **Forearm muscle uptake** is the classic picture of the nervous patient squeezing the chair. Make the patient sit quietly after injection.

### Normal FDG distribution

<div class="tbl-cap"><b>Table 47.1</b></div>

| Organ | Normal uptake | Notes |
| --- | --- | --- |
| **Brain** | Intense | Cortex, basal ganglia, cerebellum all visible with proper windowing |
| **Kidneys, ureters, bladder** | Very intense | FDG is excreted in urine; **bladder = critical organ**; hydrate the patient |
| Salivary glands, tonsils, thyroid | Mild–moderate, symmetric | Focal thyroid uptake is abnormal |
| Liver | Moderate, homogeneous | Used as a reference background |
| **Bowel** | Diffuse mild–moderate | **Focal** bowel uptake is suspicious. **Metformin** increases colonic (less so small bowel) uptake |
| **Heart** | Variable | The heart prefers fatty acids, but uses glucose after a meal |
| Muscle | Low | High insulin or recent exercise increases it |
| **Brown fat** | Mild–moderate | Supraclavicular, axillary, mediastinal, paravertebral; worse when cold or after eating |

> [!pearl] Pearl · Crack the Core
> **Variable normal uptake:** muscles, **breast and ovaries** at certain points in the menstrual cycle, **thymus in children (<13)** and after chemotherapy (**thymic rebound**), and **brown fat** in the neck, paraspinal thorax and around the adrenals.

### Brown fat
Brown fat is metabolically active fat that helps infants keep warm; adults keep a little (women more than men). It is classically **symmetric at the base of the neck and shoulders** and in the **thoracic paraspinal fat**. It is worse in **cold rooms and anxious patients**.

How to reduce it:
1. **Keep the room warm.**
2. **Propranolol** (beta blocker) or reserpine; diazepam is less effective.
3. **High-fat, very low-carbohydrate diet** the night before and the morning of the scan.

> [!pearl] Pearl · Crack the Core
> **Hibernoma** is a benign brown-fat tumor, classically at the **shoulder or knee**. It is **very hot on PET**, well circumscribed, with CT density **between fat and muscle**. The main differential is liposarcoma, so these are usually resected.

> [!pearl|margin] Pearl · Crack the Core
> **Metformin** causes intense, diffuse bowel uptake that favors the **colon**. Most people suggest **holding it for 48 hours** before PET.

---

## 3. Oncologic indications
*Core Rad pp. 447–450 · CTC pp. 547–549*

PET is best for **extent of disease and distant metastases**. Local invasion is usually better seen with CT or MRI. PET before biopsy helps choose the best (hottest) site.

### Lung cancer
PET-CT is used for **initial staging** and for **treatment response**.
- It is most useful for **local extension and distant metastases**. About **10%** of patients with a negative CT metastatic workup have metastases on PET.
- PET is **very sensitive but not specific for mediastinal and hilar nodes**. **Mediastinoscopy** is the gold standard, so **a PET-positive mediastinal node must be sampled before curative surgery is denied** on PET alone.

> [!figure|panels] Figure 47.2
> ![[CR p447 fig2.jpg|520]] ![[CR p447 fig1.jpg|520]]
>
> Lung cancer initial staging: fused axial PET/CT (top image) and coronal PET MIP (bottom image) show an intensely FDG-avid right upper lobe mass (blue arrow), the primary bronchogenic carcinoma. There were no enlarged or FDG-avid hilar or mediastinal lymph nodes and no FDG-avid distant metastases. Also note normal FDG biodistribution in the other organs (brain, kidneys, bladder). <span class="fig-src">Core Radiology, p. 447</span>

### Solitary pulmonary nodule (SPN)
- A suspicious SPN is a standard indication for PET-CT.
- **5–8 mm** is about the smallest nodule PET can reliably evaluate.
- **False negatives:** most malignant nodules are avid, but low-grade tumors such as **adenocarcinoma (especially in situ / lepidic)** and **carcinoid** may not be.
- **False positives:** most benign nodules are not avid, but **active granulomatous disease (including TB)** is.
- SUV alone never settles it. In general: **not avid → short-term follow-up is reasonable; avid → biopsy or resection.**

> [!pearl|margin] Pearl · Crack the Core
> **A cold ground-glass nodule can still be cancer** (adenocarcinoma in situ, the old BAC); a **hot ground-glass nodule is more likely infection**.

### Colon cancer
- PET is **limited for the local extent** of colon cancer (poor spatial resolution, normal bowel uptake).
- Its main role is **metastatic disease**. An **isolated liver metastasis can be resected or ablated**, so a common indication is to **look for extrahepatic disease** before that.
- Follow-up PET after treatment is usually delayed **about two months**, because treatment inflammation is FDG avid.

> [!figure|panels] Figure 47.3
> ![[CR p448 fig2.jpg|520]] ![[CR p448 fig1.jpg|520]]
>
> Metastatic rectosigmoid cancer: fused axial PET/CT through the lungs and the pelvis (top image) and a sagittal PET MIP (bottom image) show the intensely FDG-avid primary rectosigmoid cancer (blue arrows) with numerous pulmonary metastases. Note the physiologic intense activity in the renal collecting system, ureters and bladder (green arrows). <span class="fig-src">Core Radiology, p. 448</span>

> [!pearl|margin] Pearl · Crack the Core
> **An isolated hot spot in the colon = colonoscopy.** Villous adenomas and colon cancers over 1 cm can be FDG avid.

### Head and neck cancer
- Used for **initial staging** of squamous cell carcinoma, especially **regional nodes**.
- Specificity for **recurrence after chemoradiation** is limited by altered anatomy and inflammation. Post-treatment scans are usually delayed **about 4 months**.

> [!pitfall] Pitfall · Crack the Core
> **Timing after therapy (CTC):** wait about **2–3 weeks after chemotherapy** and **8–12 weeks after radiation**, to avoid false negatives ("stunning") and inflammatory false positives. Core Radiology gives longer site-specific waits (about 2 months for colon, 4 months for head and neck).

### Thyroid cancer
**Undifferentiated (anaplastic) and medullary thyroid cancers** may not take up radioiodine but can be FDG avid. The classic indication is a **rising thyroglobulin with a negative whole-body radioiodine scan**: the cancer has dedifferentiated, lost iodine avidity, and become FDG avid ("flip-flop").

> [!figure|panels] Figure 47.4
> ![[CR p449 fig2.jpg|520]] ![[CR p449 fig1.jpg|520]]
>
> Iodine-resistant thyroid cancer: fused axial PET/CT and non-contrast CT (top image) and coronal PET MIP (bottom image) show several moderately FDG-avid right cervical and paratracheal lymph nodes and one intensely FDG-avid left paratracheal node (arrows). Symmetric physiologic salivary gland uptake is seen on the MIP. The I-131 scan was negative. <span class="fig-src">Core Radiology, p. 449</span>

> [!nextstep] Next step · Crack the Core
> **Focal thyroid uptake on PET needs workup** (ultrasound ± biopsy): it may be cancer. **Diffuse thyroid uptake is usually Hashimoto thyroiditis.**

> [!pearl|margin] Pearl · Crack the Core
> **Medullary thyroid cancer:** the more aggressive the tumor, the more useful PET is. Trend with **calcitonin**: PET is sensitive when calcitonin is **>1000**, poor when **<500**.

### Lymphoma
- PET-CT is central to **staging and restaging** lymphoma.
- **Most Hodgkin and non-Hodgkin lymphomas are FDG avid.** **Low-grade types (small lymphocytic, mantle cell)** are less avid.
- **Marrow uptake is tricky.** **Diffuse** marrow uptake may be **G-CSF stimulation**, rebound after chemotherapy, or diffuse infiltration. **Focal** marrow uptake is more likely lymphoma.

> [!pearl|margin] Pearl · Crack the Core
> **Thymic rebound vs recurrent lymphoma:** rebound is only **warm** and keeps the normal triangular thymus shape draped over the heart. Recurrent lymphoma is **hot** and **round like a ball**.

> [!pearl|margin] Pearl · Crack the Core
> **Extranodal marginal zone (MALT) lymphoma has low FDG avidity**, an exception to "lymphoma is hot."

<div class="tbl-cap"><b>Table 47.2</b></div>

| | Thymic rebound | Recurrent lymphoma |
| --- | --- | --- |
| Timing | After chemotherapy, young patients | Any time after therapy |
| FDG | Mild ("warm") | Intense ("hot") |
| Shape | Keeps normal thymic shape, drapes over the heart | Round, mass-like |
| Marrow | Diffuse uptake if G-CSF / rebound | Focal marrow lesions |

### Breast cancer
- Used for **staging and response** in **recurrent or stage IV** breast cancer.
- **Not** used to look for small nodal metastases and **not routine for stage I–III** disease.

> [!pitfall] Pitfall · Crack the Core
> **Inject FDG in the arm opposite the breast cancer**, and scan supine with arms up. Screening with FDG isn't done (too many false positives). A testable indication is a patient who needs problem-solving MRI but can't have it (pacemaker, orbital metal).

### Esophageal cancer
- The main job is finding **stage IV disease** (not a surgical candidate).
- **Local T staging is better with endoscopic ultrasound.**
- After neoadjuvant therapy, **a ≥30% drop in FDG avidity** suggests a better prognosis. No drop means the regimen may be ineffective and can be stopped.

> [!figure|panels] Figure 47.5
> ![[CR p450 fig2.jpg|520]] ![[CR p450 fig1.jpg|520]]
>
> Non-metastatic esophageal cancer: fused axial PET/CT (top panel of the top image) and sagittal PET MIP (bottom image) show a single focus of intense FDG uptake in the distal esophagus (blue arrows). Marked esophageal thickening is seen on the non-contrast CT (bottom panel of the top image). No metastatic disease. The cardiac uptake on the fused image is physiologic. Note the small paraesophageal hernia (yellow arrow). <span class="fig-src">Core Radiology, p. 450</span>

### More PET trivia from Crack the Core
> [!pearl] Pearl · Crack the Core
> **Adrenals:** mild uptake is normal. Adrenal uptake **higher than liver** is generally considered suspicious, but adenomas can be moderately avid; a **non-contrast CT under 10 HU** is the better way to call an adenoma. Lung cancer likes to metastasize to the adrenals.

> [!pearl] Pearl · Crack the Core
> **Benign pituitary adenomas can be very hot on PET** and need hormonal workup and MRI. **Cardiac sarcoid:** mediastinal nodes are usually avid and can be biopsied. **The right ventricle isn't normally seen** on PET unless it's enlarged.

> [!pearl|margin] Pearl · Crack the Core
> **Testicular cancer:** seminoma is FDG hot; non-seminomatous germ cell tumors tend to be cold or lukewarm. Spread goes straight to the retroperitoneum.

> [!nextstep] Next step · Crack the Core
> **Osteosarcoma:** use **SUVmax** (heterogeneous tumor); higher SUVmax = higher grade and worse survival. PET is too nonspecific to avoid biopsy (**giant cell tumor, fibrous dysplasia and osteomyelitis can be very hot**), but it does track response to neoadjuvant chemotherapy, the most important prognostic factor. **Symmetric periarticular uptake suggests rheumatoid arthritis.**

---

## 4. Cancers where FDG plays a limited role
*Core Rad p. 450 · CTC pp. 548–550*

- **Hepatocellular carcinoma:** only about **50%** are FDG avid, because HCC has relatively high **glucose-6-phosphatase**, which dephosphorylates FDG and lets it diffuse out.
- **Renal cell carcinoma:** only about **50%** are avid, though PET can help find metastases. **Ureteral and bladder** lesions are hard to see next to the intense urine activity.
- **Prostate cancer:** most have **low FDG uptake**. FDG is reserved for treatment response of **bone metastases in aggressive castration-resistant** disease, and as a prognostic marker.
- **Other low-avidity tumors:** **well-differentiated or mucinous** tumors, **lung adenocarcinoma** (especially in situ), and **carcinoid**.

> [!pearl|margin] Pearl · Crack the Core
> **HCC is often cold (~60% in CTC)** because of variable glucose-6-phosphatase. **RCC is usually cold, but oncocytoma is hot.**

<div class="tbl-cap"><b>Table 47.3</b></div>

| Tumors that are PET cold | Not cancer but PET hot |
| --- | --- |
| Adenocarcinoma in situ (BAC) of lung | Infection (including TB, granulomas) |
| Carcinoid / low-grade neuroendocrine tumors | Inflammation (post-treatment, sarcoid, RA) |
| RCC (about half), HCC (about half) | Ovaries and endometrium in premenopausal women |
| Peritoneal, bowel, and liver implants (small volume) | Muscle (insulin, exercise, anxiety) |
| Anything **mucinous** | **Brown fat** |
| Prostate | **Thymus** (children, rebound) |
| MALT lymphoma, small lymphocytic and mantle cell lymphoma | Metformin bowel, benign pituitary adenoma, giant cell tumor |

### Gynecologic and urinary pitfalls (CTC)
- **Endometrium** is physiologically hot during **menstruation (first ~4 days)** and at **ovulation (~day 14)**. Physiologic uptake is diffuse; cancer is focal.
- **Ovaries** are hot during ovulation, often as an oval or ring of activity with a photopenic center.
- **Postmenopausal endometrial or ovarian uptake is suspicious → next step ultrasound.**
- **Benign hot GYN lesions:** fibroids, endometriomas.
- **False negatives:** necrotic, mucinous, cystic or low-grade tumors; small peritoneal implants and small nodes hidden next to physiologic bowel; **perivesical disease** hidden by the bladder.
- **Misregistration** of ureter or bladder activity can mimic disease; check the source images and keep the PET-to-CT time short. **Vesicovaginal fistulas** spill urinary FDG and falsely raise SUVs.

> [!nextstep] Next step · Crack the Core
> **Grandma's ovaries should not be hot.** Ovarian or endometrial FDG uptake after menopause is suspicious; the next step is **ultrasound**.

---

## 5. Other PET tracers
*Core Rad p. 451 · CTC pp. 554–556*

### Gallium-68 DOTATATE ("GaTate")
- **Ga-68** is a **generator-produced** positron emitter, **half-life 68 minutes**.
- **DOTATATE** is a **somatostatin analog** that images tumors with high **somatostatin receptor (SSTR)** expression: **neuroendocrine tumors, pheochromocytoma, paraganglioma, neuroblastoma, and meningioma**.
- It is now the **first-line imaging test for neuroendocrine tumors**, replacing **In-111 octreotide (Octreoscan)** and MIBG scintigraphy.
- **DOTATATE and FDG are complementary:** **well-differentiated** NETs are **DOTATATE hot**; **poorly differentiated** NETs are **FDG hot**.
- **Normal distribution:** the **spleen is the most intense**, followed by the adrenals, kidneys and bladder, pituitary, salivary glands, thyroid, liver and bowel.

> [!figure] Figure 47.6
> ![[CR p451 fig1.jpg|520]]
>
> Normal Ga-68 DOTATATE: coronal PET MIP shows the physiologic distribution, with the most intense uptake in the spleen, followed by the adrenals, kidneys/bladder, pituitary, salivary glands, thyroid, liver and bowel. <span class="fig-src">Core Radiology, p. 451</span>

> [!pearl] Pearl · Crack the Core
> **Octreotide (In-111 pentetreotide)** binds somatostatin receptors **2, 3 and 5** (CTC simplifies this to "2 of the 5 subtypes"). Its classic look is a **hot spleen and hot kidneys**. Patients **on octreotide therapy stop it before the scan** (CTC: 3 days). Insulinomas may not show (only ~30% sensitivity) and octreotide can provoke hypoglycemia in them, so have glucose ready.

> [!pearl|margin] Pearl · Crack the Core
> **A neuroendocrine tumor that is hot on FDG tends to be aggressive.** For a **non-functional islet cell tumor**, CTC calls **FDG PET** the test of choice.

<div class="tbl-cap"><b>Table 47.4</b></div>

| Tumor | MIBG | Octreotide (SSTR) |
| --- | --- | --- |
| Carcinoid | Inferior (50–70%) | **Superior** (80–90%) |
| Gastrinoma | — | **Good** (~85%) |
| Insulinoma | — | Poor (~30%) |
| Pheochromocytoma | **Superior for benign adrenal pheos** (~90% of pheos) | Superior for **malignant extra-adrenal** pheos |
| Paraganglioma | Less sensitive | **Superior** (~95%) |
| Medullary thyroid cancer | Inferior (~30%) | **Superior** (50–80%); if negative with rising calcitonin → FDG PET |
| **Neuroblastoma** | **Superior** (~95%) | Inferior (~64%) |

### PET agents for prostate cancer
Because FDG does poorly in prostate cancer, several other tracers have been developed.

- **C-11 / F-18 choline:** marker of **cell-membrane metabolism**. FDA-approved for **biochemically recurrent prostate cancer with high PSA**, but not widely used.
- **PSMA ligands (Ga-68 PSMA; Core Radiology also lists ProstaScint here):** target **prostate-specific membrane antigen**, which is highly expressed in prostate cancer. **PSMA PET is highly sensitive for biochemical recurrence even at low PSA.**
- **F-18 fluciclovine (Axumin):** an **amino acid analog** taken up by amino acid transporters overexpressed in prostate cancer. Imaging starts **only minutes after injection, before much urinary excretion**. FDA-approved for **biochemically recurrent prostate cancer**.
- **F-18 sodium fluoride (NaF):** binds bone like the hydroxyl group in **hydroxyapatite**; a marker of **osteoblastic activity**. Very sensitive for prostate bone metastases but not routine (low specificity, cost, availability).

*Note: ProstaScint is In-111 capromab pendetide, a SPECT (not PET) agent, and it has largely been retired. Since Core Radiology was written, Ga-68 PSMA-11 and F-18 PSMA agents (e.g., piflufolastat) have been FDA-approved and are now the standard for recurrent prostate cancer.*

> [!figure] Figure 47.7
> ![[CR p451 fig2.jpg|520]]
>
> Normal F-18 fluciclovine: coronal PET MIP shows intense uptake in the liver and pancreas and variable uptake in muscle. The foci at the right arm are the injection site. <span class="fig-src">Core Radiology, p. 451</span>

> [!pearl] Pearl · Crack the Core
> **ProstaScint trivia:** In-111 capromab pendetide is a monoclonal antibody against PSMA. It finds **soft-tissue metastases, not bone metastases**, and its **critical organ is the liver**. Done for a rising PSA with a negative bone scan.

<div class="tbl-cap"><b>Table 47.5</b></div>

| | FDG | Ga-68 DOTATATE | F-18 fluciclovine | PSMA | F-18 NaF |
| --- | --- | --- | --- | --- | --- |
| Analog / target | Glucose | Somatostatin (SSTR) | Amino acid | PSMA | Hydroxyapatite (bone) |
| Hottest normal organ | Brain, urinary tract | **Spleen** | **Liver, pancreas** | Salivary glands, kidneys | Skeleton |
| Main use | Most cancers | Well-differentiated NETs | Recurrent prostate cancer | Recurrent prostate cancer | Bone metastases |

---

## 6. Nucs toolkit for the exam (CTC)
*CTC pp. 492–495, 568–569*

### Tracer energies and half-lives
Crack the Core's high-yield table. Know the analog, the energy class, and the half-life.

<div class="tbl-cap"><b>Table 47.6</b></div>

| Tracer | Analog | Energy (keV) | Physical half-life |
| --- | --- | --- | --- |
| **Tc-99m** | — | Low, 140 | 6 hours |
| **I-123** | Iodine | Low, 159 | 13 hours |
| **Xe-133** | — | Low, 81 | 125 hours (biologic half-life ~30 s) |
| **Tl-201** | Potassium | Low; 135 and 167 gammas, imaged with 69–83 keV Hg daughter x-rays | 73 hours |
| **In-111** | — | Medium, 171 and 245 | 67 hours |
| **Ga-67** | Iron | Multiple: 93, 184, 300, 393 | 78 hours |
| **I-131** | Iodine | High, 365 | 8 days |
| **F-18** | Glucose (as FDG) | High, 511 | 110 minutes |
| Ga-68 | Somatostatin (as DOTATATE) | 511 | 68 minutes |
| Rb-82 | Potassium | 511 | 75 seconds |
| N-13 | Ammonia | 511 | 10 minutes |

### Mechanisms of localization

<div class="tbl-cap"><b>Table 47.7</b></div>

| Tracer | Analog | How it localizes |
| --- | --- | --- |
| Tc-99m MDP | Phosphate | **Chemisorption** to hydroxyapatite where bone is remodeling |
| F-18 FDG | Glucose | Facilitated diffusion (GLUT), **trapped by phosphorylation** |
| I-123 / I-131 | Iodine | **Na/I symporter (NIS)**, then **organified** into thyroid hormone |
| Tc-99m pertechnetate | Iodine (for thyroid) | **NIS trapping only, not organified** |
| Tl-201 | Potassium | **Na/K ATPase** (active transport) |
| In-111 WBC | — | Labeled neutrophils go to infection by chemotaxis; In-oxine is lipophilic and crosses the cell membrane |
| Tc-99m HMPAO / ECD | — | Lipophilic, crosses the BBB in proportion to blood flow, then trapped as a hydrophilic form |
| Tc-99m sestamibi | — | Lipophilic cation, binds **mitochondria** (more mitochondria = more uptake) |
| MIBG | Norepinephrine | NE transporter uptake, stored in neurosecretory granules |
| In-111 pentetreotide | Somatostatin | Somatostatin receptors 2, 3, 5 |
| Ga-67 | Iron | Binds transferrin and lactoferrin |

### Critical organ vs target organ
The **target organ** is where you want the tracer to go. The **critical organ** is the organ that limits the dose because it gets the most radiation (usually where the tracer spends the most time). For FDG the **bladder** is the critical organ.

> [!figure] Figure 47.8
> ![[CTC1 p568 d1.jpg|520]]
>
> Critical organs: liver (In-111 ProstaScint, I-131 MIBG, IV sulfur colloid); spleen (octreotide, damaged RBCs, In-111 WBC); gallbladder wall (HIDA); stomach (pertechnetate); renal cortex (thallium, DMSA); proximal colon (oral sulfur colloid, sestamibi); distal colon (gallium); bladder (MAG3, I-123 MIBG, MDP by some sources). <span class="fig-src">Crack the Core, p. 568</span>

### What scan is it?
A favorite exam format: an unlabeled whole-body image, and you name the tracer. Start with **are the bones visible?**, then the **spleen**, then **heart, kidneys and liver**.

> [!figure] Figure 47.9
> ![[CTC1 p492 d1 crop.jpg|520]]
>
> "What scan is it" flowchart. Bones visible → look at the spleen: hot spleen = In-111 WBC, liver = spleen = sulfur colloid, light spleen = gallium. No bones → heart with kidneys = sestamibi (MIBI), heart without kidneys = MIBG; no heart → liver = MIBG, no liver = iodine. <span class="fig-src">Crack the Core, p. 492</span>

> [!figure] Figure 47.10
> ![[CTC1 p493 d2.jpg|520]]
>
> Alternative pathway by liver and spleen: spleen > liver = In-111 WBC; liver > spleen = I-131 MIBG; spleen > liver with intense kidneys = octreotide; no liver or spleen = radioiodine (I-123 or I-131). <span class="fig-src">Crack the Core, p. 493</span>

> [!pearl] Pearl · Crack the Core
> **Octreotide = very hot spleen and kidneys** (a high-count study). **MIBG has no renal uptake**, which is why it works for neuroblastoma next to the kidney. **Visible lacrimal glands** point to gallium (or free pertechnetate).

> [!pearl] Pearl · Crack the Core
> **I-123 vs I-131 MIBG:** I-123 (159 keV) images better, gives results within 24 h, and more often shows **cardiac** uptake and **faint normal adrenals** (~75% vs ~15% with I-131). **Tc-99m WBC vs In-111 WBC:** both have hot spleens; **Tc-WBC shows kidneys and bowel** (and lungs at 4 h), **In-WBC does not**.

---

## 7. Practice cases

> [!question]- A patient's PET shows intense, diffuse skeletal muscle uptake throughout the body and low tumor uptake.
> **Insulin was given before the scan** (or the patient wasn't fasting). Insulin drives FDG into muscle. Reschedule with proper fasting.

> [!question]- Symmetric intense FDG uptake at the base of the neck and along the thoracic paraspinal regions in an anxious young woman scanned in a cold room.
> **Brown fat.** Reduce it with a warm room, propranolol, and a high-fat, low-carbohydrate diet before the scan. Fuse with CT: the uptake sits in fat.

> [!question]- A focus of intense uptake projects over a hip prosthesis on the attenuation-corrected PET.
> **Attenuation-correction artifact** from dense metal. **Look at the non-attenuation-corrected images**; if it disappears, it's artifact.

> [!question]- A lung cancer patient has an FDG-avid 1.2 cm subcarinal node and is otherwise a surgical candidate.
> **Mediastinoscopy (tissue sampling) before denying surgery.** PET is sensitive but not specific for nodal disease.

> [!question]- Thyroid cancer patient after thyroidectomy and ablation: rising thyroglobulin, negative I-131 whole-body scan.
> **FDG PET-CT.** The tumor has dedifferentiated and lost iodine avidity but is FDG avid.

> [!question]- A 70-year-old woman has focal FDG uptake in the left ovary on a lymphoma restaging PET.
> **Suspicious.** Postmenopausal ovarian uptake is not physiologic; **next step pelvic ultrasound**.

> [!question]- A well-differentiated small bowel neuroendocrine tumor with liver lesions that are FDG negative. What PET tracer?
> **Ga-68 DOTATATE** (somatostatin receptor imaging). Expect a normally intense spleen.

> [!question]- A whole-body planar image shows no bone uptake, no cardiac uptake, no liver, but stomach, salivary glands and bladder activity.
> **Radioiodine (I-123 or I-131).** No bones, no heart, no liver → iodine.

---

← [[Nucs - Other non-PET imaging|6.9 Other non-PET imaging]] · [[Textbook/index|Contents]] · [[Textbook/06 Nuclear medicine/index|Chapter 6]] · [[Nucs - Tracer chemistry and protocol details|6.11 Tracer chemistry and protocol details]] →
