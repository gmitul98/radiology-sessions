---
type: session
n: 376
date: 2028-06-05
day: Mon
id: M398
system: Physics
topics: ["Radiation protection and dose limits", "Statistics"]
parts: [B658, B659]
minutes: 12
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: Radiation protection, dose limits and test statistics

⏱ about 12 minutes · Session 376 of 398 · Mon Jun 5, 2028 · Full notes: [[Physics - Physics quick review#11. Radiation protection and dose limits|Dose limits]] · [[Physics - Physics quick review#12. Statistics|Statistics]]

> When you finish, tick **done** in the properties at the top. It feeds the [[Core Curriculum Home|session log]].

---

These sections of the notes have no images, so the session starts with the core idea and uses the tables as recall drills.

## The one idea (about 1 min)

Two sets of numbers the boards love to test:

- **Dose limits** form a **ladder of tens** (public 1, worker 50, extremities 500 mSv), with the fetus of a declared pregnant worker at 5 and the lens of the eye in between. The odd one out: the **public limit is lower than the fetal limit** for a radiation worker.
- **Test statistics** depend on **which way the question reads**: from the disease to the test (sensitivity, specificity, fixed by the test) or from the test to the disease (PPV, NPV, which shift with prevalence).

> [!tip] Crack the Core
> **I-131 patients can go home** when retained activity is **33 mCi or less** or the dose rate at 1 meter is **7 mR/h or less**. For a few days they sleep alone and keep their distance; **breastfeeding stops for this child** and **pregnancy waits 6 to 12 months**.

---

## Radiation protection and dose limits (about 4 min)

### The limits

Cover the right column and give the number.

| Who or what | Limit |
| --- | --- |
| **General public** | **1 mSv (100 mrem)** a year. |
| **Declared pregnant worker's fetus** | **5 mSv (0.5 rem)** for the pregnancy, **0.5 mSv per month**. |
| **Occupational whole body** | **50 mSv (5 rem)** a year. |
| **Lens of the eye** | **150 mSv** (the NRC figure Core Radiology uses; the ICRP recommends 20 mSv a year averaged over 5 years). |
| **Extremities, skin, any single organ** | **500 mSv (50 rem)** a year. |
| **Unrestricted area** | No more than **0.02 mSv (2 mrem) in any hour**. |

### Background radiation

- About **3 mSv a year**, not counting medical exposure.
- **Radon** is the biggest piece: about **55%** in Core Radiology (NCRP puts radon and thoron near 73% of natural background). It's an **alpha emitter** with a **3.8-day** half-life, born from radium. Its effective dose is high because alpha has **WR 20** and the lung takes it all.

### Four ways to cut dose

1. **Time:** less beam-on time, pulsed fluoro.
2. **Distance:** **double the distance, a quarter of the dose**.
3. **Shielding:** aprons, thyroid collars, ceiling shields. An apron cuts the measured dose about **20-fold**.
4. **Technique:** collimate, filter, avoid magnification, keep the detector close and the tube far.

---

## Statistics (about 4 min)

From protecting people to judging tests. Start with the two-by-two table:

|  | Disease present | Disease absent |
| --- | --- | --- |
| **Test positive** | TP | FP |
| **Test negative** | FN | TN |

- **Sensitivity and specificity** start from the truth. "Of the people who have it, how many test positive?" They belong to the **test** and **don't change with prevalence**.
- **PPV and NPV** start from the result. "My test is positive; how likely is disease?" They depend on **who you test**: **PPV rises** and **NPV falls** as prevalence goes up.

> [!tip] Crack the Core
> The screening audit numbers to know: **PPV1** (any screen that isn't BI-RADS 1 or 2) of **about 4%**, with **3 to 8 cancers per 1,000** screens. Expect them in a question that asks you to judge a radiologist's audit.

### Reading an ROC curve

- It plots **sensitivity (true-positive fraction)** on the vertical axis against **1 − specificity (false-positive fraction)** on the horizontal.
- Picture two overlapping bell curves, normals and abnormals. The cutoff decides how many of each fall on the positive side.
- **Lower the threshold** (call more things positive) and the point slides **up and to the right**: more true positives, but more false positives too.
- A better test bows toward the **upper left**. The **area under the curve** sums it up: **0.5** is a coin toss, **1.0** is perfect.

### Quick worked example

100 patients with disease, 90 test positive: sensitivity **90%**. 100 without disease, 80 test negative: specificity **80%**. PPV here is 90 / (90 + 20), about **82%**; test a population where the disease is rarer and the same test's PPV drops.

---

## Lookalikes, the four measures (about 2 min)

Cover the right two columns and write the formula.

| Image | Measure | What gives it away |
| --- | --- | --- |
| — | **Sensitivity** | **TP / (TP + FN).** The disease column. High sensitivity makes a negative result useful for ruling out. |
| — | **Specificity** | **TN / (TN + FP).** The no-disease column. |
| — | **Positive predictive value** | **TP / (TP + FP).** The positive row. Grows with prevalence. |
| — | **Negative predictive value** | **TN / (TN + FN).** The negative row. Shrinks as prevalence rises. |

---

## Check yourself (about 2 min)

> [!question]- A technologist declares her pregnancy. What is the fetal dose limit?
> **5 mSv for the pregnancy, 0.5 mSv per month.**

> [!question]- You step from 1 m to 2 m away from the patient during fluoro. How much does your dose fall?
> **To one quarter**, by the inverse-square law.

> [!question]- What is the largest single source of natural background radiation?
> **Radon**, an alpha emitter that mainly doses the lung.

> [!question]- You use the same test in a population where the disease is far more common. What happens to sensitivity and PPV?
> **Sensitivity stays the same; PPV goes up.** Only the predictive values depend on prevalence.

> [!question]- Lowering the cutoff for a positive call moves the operating point which way on the ROC curve?
> **Up and to the right**: sensitivity rises, and so does the false-positive rate.

> [!question]- What does an AUC of 0.5 mean?
> **The test does no better than chance.**

---

Want more? Read the full [[Physics - Physics quick review#11. Radiation protection and dose limits|radiation protection]] and [[Physics - Physics quick review#12. Statistics|statistics]] sections, review [[Physics - Physics quick review#10. Radiation biology|radiation biology]], or try the [[Physics - Physics quick review#13. Practice cases|practice cases]].
