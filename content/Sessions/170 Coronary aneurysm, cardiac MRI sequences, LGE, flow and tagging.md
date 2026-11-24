---
type: session
n: 170
date: 2027-08-10
day: Tue
id: M170
system: Cardiac
topics: ["Coronary artery aneurysm and pulse sequences", "Perfusion, delayed enhancement, flow, and tagging"]
parts: [B054, B055]
minutes: 14
knowledge: "[[Cardiac - Cardiac MRI]]"
done: false
tags: [radiology/session, radiology/cardiac]
---

# Cardiac: Coronary aneurysm, cardiac MRI sequences, LGE, flow and tagging

⏱ about 14 minutes · Session 170 of 398 · Tue Aug 10, 2027 · Full notes: [[Cardiac - Cardiac MRI#1. Coronary artery aneurysm|Coronary artery aneurysm]] · [[Cardiac - Cardiac MRI#2. Pulse sequences|Pulse sequences]] · [[Cardiac - Cardiac MRI#3. Perfusion, delayed enhancement, flow, and tagging|Perfusion, LGE, flow, tagging]]

> When you finish, tick **done** in the properties at the top. It feeds the [[Core Curriculum Home|session log]].

---

## Unknown case

### Case 1

A young adult who was very sick with fever and a rash as a toddler has a coronary CTA. 3D reformat:

![[CR p514 fig2.jpg|520]]

Before you open the answer, decide:
1. What is the finding at the arrow, and where is it?
2. What size threshold defines it?
3. What is the most likely cause in this patient?
4. What is the most common cause in a US adult?

> [!success]- Answer (tap to open)
> **Coronary artery aneurysm from Kawasaki disease.**
> 1. A focal round dilation at the **split of the LAD and its first diagonal branch** (arrow).
> 2. A coronary segment **more than 1.5 times** the normal lumen.
> 3. **Kawasaki disease**, the leading cause in children and worldwide.
> 4. **Atherosclerosis.** Vasculitis and catheter injury are rarer causes.
>
> *Image: Core Radiology 2e, p. 514*
>
> [See a full case on Radiopaedia](https://radiopaedia.org/cases/kawasaki-disease-with-thrombosed-right-and-left-coronary-artery-aneurysms)

### Case 2

A patient with suspected pulmonary valve disease has flow imaging through the main pulmonary artery:

![[CR p516 fig2.jpg|520]]

Before you open the answer, decide:
1. What kind of image is this?
2. What is wrong inside the pulmonary artery (arrow)?
3. Why did it happen?
4. How do you fix it?

> [!success]- Answer (tap to open)
> **Aliasing on a phase contrast (VENC) image.**
> 1. **Phase contrast / velocity-encoded GRE.** Forward flow is white, reverse flow black, still tissue gray; the lungs are pure noise.
> 2. The center of the pulmonary artery, where flow is fastest, shows up **black** inside a white rim, as if it were flowing backward.
> 3. The **VENC was set below the peak velocity**, so the fastest spins wrap around to the wrong sign.
> 4. **Raise the VENC** to about **20 to 25% above the expected peak**. On the corrected scan the whole lumen is white.
>
> *Image: Core Radiology 2e, p. 516*

---

## The one idea (about 1 min)

**Every cardiac MRI sequence answers one question.** Cine and anatomy sequences ask *what does it look like and how does it move?* The contrast part asks three more: *is blood getting in* (first pass), *is the muscle dead or scarred* (delayed), and, with flow and tagging, *how fast is blood moving and does this tissue contract?* Match the sequence to the job.

> [!tip] Crack the Core
> Crack the Core's quick rule: **diastolic dysfunction goes to echo; systolic dysfunction goes to cardiac MRI.**

---

## Coronary artery aneurysm (about 1 min)

A coronary segment **more than 1.5 times** the normal lumen. **Kawasaki disease** is the leading cause in children and worldwide; **atherosclerosis** leads in US adults; vasculitis and catheter injury are rarer.

> [!tip] Crack the Core
> About **half of Kawasaki aneurysms regress** on their own. Hugely dilated coronaries should also make you look for a **coronary fistula**, usually the RCA draining into a right heart chamber.

---

## Pulse sequences (about 3 min)

- **Is the blood bright or dark?** **SSFP** = bright blood, for **cine** (wall motion, valves, volumes). **Double inversion recovery** = dark blood, for **anatomy**.
- **Do I need fat gone?** **Triple IR** adds a third pulse to **suppress fat**.
- **Is the muscle normal?** An **inversion pulse nulls normal myocardium** (TI around **300 to 400 ms**), so scar or disease stands out bright.
- **Spin echo:** slow, one slice per breath hold, sharp detail, **little metal artifact**. Anatomy.
- **Spoiled GRE:** fast but **more metal artifact**. Measurements, perfusion, angiography.

### Why PSIR forgives a bad TI

Picking the wrong inversion time on a magnitude image leaves normal muscle gray and hides disease. **PSIR** uses a reference phase image to keep the true sign of the signal, so it separates normal from abnormal myocardium across a **much wider range of TIs**. One giveaway: a **pericardial effusion is black on PSIR** but bright on the magnitude image.

> [!tip] Crack the Core
> **Usually not MRI-safe:** ICDs and pacemakers, cochlear implants, metal fragments in the head. **Usually fine:** coronary stents, aortic valve replacements, mitral annuloplasty rings.

---

## Perfusion, delayed enhancement, flow and tagging (about 4 min)

After the cine and anatomy, contrast goes in.

![[CTC1 p138 d1 crop.jpg|520]]

*The exam timeline: cine, morphology, contrast with **stress perfusion**, extras (VENC, coronary MRA), **rest perfusion**, a wait, then **delayed enhancement**, about 40 minutes in all. (Crack the Core Vol 1, p. 138)*

### First pass (seconds)

Is blood getting in? Underperfused muscle stays **dark**; do it **at rest and with vasodilator stress**. For a **cardiac mass**, first pass helps too: **malignant lesions tend to perfuse avidly**, benign ones less so.

> [!tip] Crack the Core
> **Why stress?** Coronary flow autoregulates, so even a tight stenosis can look normal at rest; stress unmasks a much milder one. **Dobutamine** (an inotrope) is used for **wall motion**; **adenosine** (a vasodilator) for **perfusion**.

### Delayed enhancement (about 10 minutes later)

Normal muscle is nulled, so **any late gadolinium enhancement (LGE) is abnormal**. Gadolinium lingers wherever the **extracellular space is enlarged**, because there are fewer myocytes per unit volume. Usually that's **fibrosis after cell death**, but many non-ischemic diseases do the same; **the pattern of LGE points to the cause**. The sequence is a **T1-weighted inversion recovery GRE** (SSFP if signal is low).

> [!tip] Crack the Core
> **"Bright is dead."** Normal muscle takes up gadolinium early and clears it within minutes. Acute infarcts and inflammation have a **bigger space** for the contrast to spread into, and scar **washes out slowly**, so both stay bright on delayed images.

### Flow and tagging

- **Phase contrast (VENC):** set the VENC about 20 to 25% above the expected peak. **Too low causes aliasing** (Case 2); **too high makes the image too noisy** to measure the peak accurately.
- **Tagging:** a grid laid over the heart that bends with contracting muscle; tissue that doesn't contract keeps a square grid.

---

## Lookalikes (about 3 min)

### Which sequence is this?

Cover the right two columns and name the sequence, then check.

| Image | Sequence | What gives it away |
| --- | --- | --- |
| ![[CR p514 fig3.jpg\|240]] | **SSFP cine** | Four-chamber view with **white blood pool** and gray muscle. Fast enough to play as a movie. |
| ![[CR p515 fig1.jpg\|240]] | **Double IR T1, double IR T2, triple IR T2** | **Black blood.** Septal fat (yellow arrows) and chest wall fat (red arrow) go dark only on the **triple IR** panel at right. |
| ![[CR p515 fig3.jpg\|240]] | **Magnitude IR vs PSIR** | Short axis; the PSIR panel (right) nulls normal muscle more evenly. |
| — | **Spin echo** | Slow, sharp, **little metal artifact**. |
| — | **Spoiled GRE** | Fast but **more metal artifact**. |

*Images: Core Radiology 2e, pp. 514–515.*

### Flow and tagging images

| Image | Technique | What it shows |
| --- | --- | --- |
| ![[CR p516 fig1.jpg\|240]] | **VENC, corrected** | Pulmonary artery flow uniformly white once the velocity setting is high enough. |
| ![[CR p516 fig3.jpg\|240]] | **Grid tagging, diastole** | A neat grid laid over the heart before it contracts. |
| ![[CR p516 fig4.jpg\|240]] | **Grid tagging, systole** | Grid bends over contracting muscle (yellow arrows) but stays square over the septal mass (red arrow): **the mass doesn't contract**. |

*Images: Core Radiology 2e, p. 516.*

---

## Check yourself (about 2 min)

> [!question]- You want to watch the valves and measure ejection fraction. Which sequence?
> **SSFP cine**: bright blood, high temporal resolution, good blood-muscle contrast.

> [!question]- Fat in the interatrial septum stays bright on double IR. What sequence proves it is fat?
> **Triple IR**, whose extra inversion pulse suppresses fat.

> [!question]- A coronary segment measures twice the normal lumen in a 6-year-old. Most likely cause?
> **Kawasaki disease**; atherosclerosis is the usual cause only in US adults.

> [!question]- The VENC is set far above the true peak velocity. What happens?
> The image is **too noisy** to measure the peak accurately; too low causes aliasing instead.

> [!question]- On tagged cine, the grid over a septal lump stays rigid while the rest deforms. What does that tell you?
> The lump is **non-contractile tissue**, such as a tumor, rather than focal hypertrophy of real myocardium.

> [!question]- Which stress agent goes with perfusion imaging, and which with wall motion?
> **Adenosine (vasodilator) for perfusion; dobutamine (inotrope) for wall motion.**

---

Want more? Read the full [[Cardiac - Cardiac MRI#1. Coronary artery aneurysm|coronary aneurysm]], [[Cardiac - Cardiac MRI#2. Pulse sequences|pulse sequences]] and [[Cardiac - Cardiac MRI#3. Perfusion, delayed enhancement, flow, and tagging|perfusion, LGE, flow and tagging]] sections, or go on to [[Cardiac - Cardiac MRI#4. Reconstruction axes|reconstruction axes]].
