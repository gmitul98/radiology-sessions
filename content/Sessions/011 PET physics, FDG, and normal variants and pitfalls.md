---
type: session
n: 11
date: 2026-12-21
day: Mon
id: M142
system: Nucs
topics: ["PET physics and FDG", "FDG PET normal variants and pitfalls"]
parts: [B539, S78]
minutes: 14
knowledge: "[[Nucs - PET-CT]]"
done: false
tags: [radiology/session, radiology/nucs]
---

# Nuc Med: PET physics, FDG, and normal variants and pitfalls

⏱ about 14 minutes · Session 11 of 398 · Mon Dec 21, 2026 · Full notes: [[Nucs - PET-CT#1. PET physics and FDG|PET physics and FDG]] · [[Nucs - PET-CT#2. Patient preparation, CT, and normal distribution|Preparation and normal distribution]]

> When you finish, tick **done** in the properties at the top. It feeds the [[Core Curriculum Home|session log]].

---

## Unknown case (about 1 min)

A smoker has a staging FDG PET-CT for a new lung mass. Coronal PET MIP:

![[CR p447 fig1.jpg|520]]

Before you open the answer, decide:
1. Which areas of uptake are normal?
2. Which focus is abnormal?
3. If you also saw symmetric uptake at the base of the neck and along the thoracic spine in a cold, anxious patient, what would it be?

> [!success]- Answer (tap to open)
> **Intensely FDG-avid right upper lobe lung cancer, with normal biodistribution elsewhere.**
> 1. **Brain** (intense), **kidneys, ureters and bladder** (FDG is excreted in urine; the bladder is the critical organ), and mild-moderate **liver** background.
> 2. The **right upper lobe mass** (blue arrow). There were no avid nodes or distant metastases.
> 3. **Brown fat.** Fuse with CT: the uptake sits in fat. Reduce it with a warm room, propranolol, and a high-fat, very low-carbohydrate meal before the scan.
>
> *Image: Core Radiology 2e, p. 447*
>
> [See a brown fat case on Radiopaedia](https://radiopaedia.org/cases/extensive-brown-fat-activation-18f-fdg-pet-ct)

---

## The one idea (about 1 min)

**FDG gets in like glucose and then can't get out, so anything that changes glucose handling changes the picture.** Before calling a hot spot cancer, ask whether glucose, insulin, muscle, fat, urine or metal explains it.

> [!tip] Crack the Core
> **Mechanism of localization for FDG:** a glucose look-alike that enters by **facilitated diffusion** and is **trapped by phosphorylation**.

---

## PET physics and FDG (about 2 min)

1. A positron leaves the F-18 nucleus, runs a tiny distance, hits an electron, and both vanish into **two 511 keV photons flying about 180° apart**.
2. The detector ring counts a hit only when **opposite crystals fire together** (coincidence), and places the event on the line joining them.
3. FDG rides the **GLUT 1 and GLUT 3** transporters into the cell. **Hexokinase** adds a phosphate, and **FDG-6-phosphate** can neither continue through glycolysis nor leave. It sits there until the F-18 decays.

Cells rich in **glucose-6-phosphatase** (liver, many HCCs) strip off the phosphate and let FDG leak back out.

### The SUV and why it wobbles

![[CTC1 p547 d1.jpg|520]]

The SUV is the tracer concentration in a region divided by the injected dose per unit body weight. *Image: Crack the Core Vol 1, p. 547*

It changes with the scanner, **time since injection**, **extravasation** at the injection site, and **blood glucose and insulin** at the time of injection. Infection and inflammation are hot too. As a rough rule, **a higher SUV means a more aggressive tumor**.

> [!tip] Crack the Core
> **Heavy patients have higher SUVs.** Fat takes up little glucose, yet the body-weight term in the formula is large, so the number is inflated.

---

## Patient preparation and normal distribution (about 2 min)

Because FDG follows glucose metabolism, prep matters: **NPO at least 4 hours, glucose under 200 (ideally under 150), 60 minutes of quiet rest** after injection. Talking makes the vocal cords hot; walking makes muscles hot. **Metformin** makes bowel uptake intense; most people suggest holding it for 48 hours before PET.

> [!tip] Crack the Core
> **PET with diffuse muscle uptake = insulin was given.** Insulin drives FDG into muscle. High glucose (over 150–200) causes falsely low SUVs.

> [!tip] Crack the Core
> **Variable normal uptake:** muscles, **breast and ovaries** at points in the menstrual cycle, **thymus in children (under 13)** and after chemo, and **brown fat** in the neck, paraspinal thorax and around the adrenals.

> [!tip] Crack the Core
> **A pacemaker or hip prosthesis looks hot on PET?** That's an attenuation-correction artifact. **Look at the non-attenuation-corrected images**; real uptake stays, artifact disappears.

---

## Lookalikes (about 4 min)

### Numbers that get mixed up

| Image | Item | What to remember |
| --- | --- | --- |
| — | **F-18** | **Cyclotron** made, **110 minute** half-life, decays to O-18. |
| — | **SUV cutoff** | Classically **above 2.5** (CTC says over 2.0) suggests cancer, but SUV alone **never proves or excludes** it. |
| — | **Smallest lesion** | About **6 mm** in Core Radiology; CTC says SUVs get unreliable **under about 1 cm**. |
| — | **SUVmax vs mean** | **Partial volume** drags the average down in small lesions, so use **SUVmax**. |
| — | **Background reference** | Liver, cerebellum, or **mediastinal blood pool**. |

### Hot but not cancer

Cover the Diagnosis column, name the cause from the clue, then check.

| Image | Diagnosis | What gives it away |
| --- | --- | --- |
| — | **Brown fat** | **Symmetric** uptake at the base of the neck and shoulders and in the thoracic paraspinal fat; CT shows **fat** under it. Worse in cold rooms and anxious patients. |
| — | **Muscle uptake** | **Diffuse** skeletal muscle (insulin or exercise) or **forearms** (the nervous patient gripping the chair). |
| — | **Bowel uptake** | **Diffuse** bowel activity is normal; **metformin** makes it intense, favoring the **colon**. **Focal** bowel uptake is suspicious. |
| ![[CR p448 fig1.jpg\|240]] | **Urinary tract activity** | Intense **collecting system, ureters and bladder** (green arrows) are physiologic; the blue arrow is the rectosigmoid cancer. |
| — | **Lymphoma nodes** | **Hot** and **round**. After chemo, thymic rebound is only **warm** and keeps the normal triangular thymus shape. |

*Image: Core Radiology 2e, p. 448.*

---

## Check yourself (about 2 min)

> [!question]- What traps FDG inside the cell?
> **Phosphorylation by hexokinase** to FDG-6-phosphate, which can't move on in glycolysis or exit the cell.

> [!question]- A 5 mm lung nodule has an SUVmax of 1.4. Can you call it benign?
> **No.** It's below the size PET handles reliably; **partial volume** lowers its measured uptake.

> [!question]- Why are many hepatocellular carcinomas only faintly avid?
> **Glucose-6-phosphatase** removes the phosphate, so FDG diffuses back out.

> [!question]- A focus of intense uptake projects over a hip prosthesis on the attenuation-corrected images. Next step?
> **Review the non-attenuation-corrected images.** If it disappears, it's artifact from dense metal.

> [!question]- A 70-year-old woman has focal FDG uptake in the left ovary on a lymphoma restaging PET.
> **Suspicious.** Ovarian uptake after menopause is not physiologic; next step is pelvic ultrasound.

> [!question]- Symmetric FDG uptake in the supraclavicular and paraspinal fat of a young woman scanned in a cold room. How do you prevent it next time?
> **Brown fat:** warm room, **propranolol**, and a high-fat, very low-carbohydrate diet before the scan.

> [!question]- A diabetic patient's PET shows intense colonic uptake. Most likely cause?
> **Metformin.** Most people suggest holding it for 48 hours before PET.

---

Want more? Read the full [[Nucs - PET-CT#1. PET physics and FDG|PET physics]] and [[Nucs - PET-CT#2. Patient preparation, CT, and normal distribution|patient preparation and normal distribution]] sections, then [[Nucs - PET-CT#3. Oncologic indications|oncologic indications]] and the [[Nucs - PET-CT#4. Cancers where FDG plays a limited role|FDG-cold tumors and hot benign lesions]].
