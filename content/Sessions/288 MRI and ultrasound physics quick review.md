---
type: session
n: 288
date: 2028-01-31
day: Mon
id: M396
system: Physics
topics: ["MRI", "Ultrasound"]
parts: [B654, B655]
minutes: 14
knowledge: "[[Physics - Physics quick review]]"
done: false
tags: [radiology/session, radiology/physics]
---

# Physics: MRI and ultrasound physics quick review

⏱ about 14 minutes · Session 288 of 398 · Mon Jan 31, 2028 · Full notes: [[Physics - Physics quick review#7. MRI|MRI physics]] · [[Physics - Physics quick review#8. Ultrasound|Ultrasound physics]]

> When you finish, tick **done** in the properties at the top. It feeds the [[Core Curriculum Home|session log]].

---

## The one idea (about 1 min)

**Neither modality uses ionizing radiation, so the exam questions are about trade-offs and hazards, and each has one master variable.** In MRI, match every hazard to **the field that causes it** (static, RF, gradient, cryogen), and every image-quality question to the **SNR formula**. In ultrasound, almost every trade-off comes back to **frequency**: sharper images or deeper reach, never both.

> [!tip] Crack the Core
> A **prosthetic aortic valve** or a **mitral annuloplasty ring** on the scout film isn't a reason to cancel. These devices are MR safe (by today's labels, nearly all are MR conditional at 1.5 and 3 T).

---

## MRI: safety (about 2 min)

The scanner has three fields plus the cryogen, and each one hurts in its own way.

| Field | Hazard | Prevention |
| --- | --- | --- |
| **Static field (B₀)** | **Projectiles** | Screening, zones, the **5 gauss line** (public stays outside) |
| **RF field** | **Heating and burns** (SAR), worst with **conductive loops** like crossed limbs or looped leads | Pads, no skin-to-skin loops, check cables |
| **Gradients (dB/dt)** | **Nerve stimulation**, and **loud noise** from the coils vibrating | Gradient limits, ear protection |
| **Helium (quench)** | Boil-off **displaces oxygen** | Vent pipe, O₂ monitor, **evacuate** |

**SAR** (RF watts per kg) climbs with more RF pulses per unit time, larger flip angles, higher field and bigger patients; fast spin echo is SAR-heavy. MRI is allowed in **any trimester**; gadolinium is avoided throughout pregnancy.

---

## MRI: SNR and weighting (about 2 min)

**SNR ∝ voxel volume × √NEX / √bandwidth**, and more with higher field.
- **Double NEX:** scan time doubles, SNR up only **√2 (~41%)**.
- **Halve slice thickness:** SNR halves.
- **Widen bandwidth:** faster, **less chemical shift**, but **lower SNR**.

**T1 = short TR, short TE**: fat, subacute blood, gadolinium bright. **T2 = long TR, long TE**: water bright. **Proton density = long TR, short TE**: highest SNR, least contrast.

> [!tip] Crack the Core
> **Don't inject air into a joint before MRI.** The bubbles bloom and can hide pathology, so MR arthrogram needle position is checked with a little contrast instead.

---

## Ultrasound: frequency, attenuation and the beam (about 3 min)

Switching to sound waves, the master variable is frequency.

- Tissue attenuates about **0.5 dB per cm per MHz**. A **4 MHz** beam crossing **10 cm** loses **20 dB**. So **higher frequency means sharper images but shallower reach**.
- Sound speed in soft tissue is about **1,540 m/s**, and **v = f × λ**. Higher frequency, shorter wavelength.
- **−3 dB is half the intensity**; −10 dB is a tenth.
- Lower frequency needs a **thicker crystal** (thickness is λ/2).

**Near field and far field**
- **Near field length = r² / λ.** Double the transducer radius and the near field is **4 times longer**; halve the frequency and it's **half as long**.
- The beam narrows in the near field (Fresnel) and **spreads in the far field** (Fraunhofer), where lateral resolution gets worse.

**Pulse rate and depth:** more pulses per second leave **less listening time**, which **caps the depth**. About 4 kHz gives 250 µs per pulse, enough for roughly **19 cm**. **PRF = frame rate × lines per frame.**

> [!tip] Crack the Core
> **Doppler aliasing** shows up in the **fast jet through a tight stenosis**, when flow outruns what the pulse rate can sample (the Nyquist limit). Raise the scale (PRF) or drop the transducer frequency to fix it.

---

## Ultrasound: safety indices and processing (about 1 min)

- **Thermal index (TI):** predicted peak temperature rise. **Above 1.0, weigh risk and benefit.**
- **Mechanical index (MI):** chance of **cavitation**, which goes up with **higher peak negative pressure and lower frequency**.
- **TGC and grayscale mapping don't change acoustic output**; transmit power, frequency and frame rate do.

> [!tip] Crack the Core
> **Harmonic imaging cuts superficial reverberation** and can make a borderline cyst look simple. **Spatial compounding** can backfire, smoothing away subtle shadowing behind something like an invasive lobular carcinoma.

---

## Lookalikes (about 4 min)

These sections of the notes have no images.

### MRI artifacts

Cover the right two columns and name the artifact.

| Image | Artifact | What gives it away |
| --- | --- | --- |
| — | **Chemical shift, type 1** | Bright and dark bands at fat–water edges along the **frequency** direction. **Widen the bandwidth** to shrink it. |
| — | **Chemical shift, type 2 (India ink)** | A **black outline** at every fat–water edge on **opposed-phase** GRE. Used on purpose for adrenal adenoma and fatty liver. |
| — | **Susceptibility** | **Blooming** signal void with distortion near metal, air or blood, worst on **GRE**. |
| — | **Aliasing (wraparound)** | Anatomy outside the field folds onto the other side in the **phase** direction. |
| — | **Truncation (Gibbs)** | Parallel lines next to sharp edges; in the cord it can **mimic a syrinx**. Bigger matrix fixes it. |
| — | **Magic angle** | A tendon at about **55° to B₀** looks bright on short-TE images; check a long-TE sequence. |

### Three kinds of ultrasound resolution

Cover the right column and name what controls each.

| Image | Resolution | What gives it away |
| --- | --- | --- |
| — | **Axial** (along the beam) | Equals **half the spatial pulse length**. Better with **higher frequency** and more **damping**. **Same at every depth**, and the best of the three. |
| — | **Lateral** (side to side) | Set by **beam width**: focusing and lines per frame. **Worsens with depth**; about 4 times worse than axial. |
| — | **Elevational** (slice thickness) | Set by **beam thickness**. Worsens with depth; improved by 1.5D or 2D arrays. |

---

## Check yourself (about 2 min)

> [!question]- A pelvic mass is bright on T1 and turns dark with fat suppression. What's in it?
> **Fat.** If it stayed bright, think subacute blood or protein.

> [!question]- You widen the receiver bandwidth. Effect on SNR and chemical shift?
> **Both go down**, and the scan gets shorter.

> [!question]- During a scan the magnet quenches. What's the immediate danger and action?
> **Helium venting into the room displaces oxygen. Evacuate immediately.**

> [!question]- A 4 MHz beam travels 10 cm to an organ. How much attenuation along that path?
> **About 20 dB** (0.5 × 4 × 10).

> [!question]- Which resolution doesn't change with depth?
> **Axial resolution.** It depends on pulse length, not beam width.

> [!question]- You turn up the TGC to brighten the far field. Does the patient get more acoustic energy?
> **No.** TGC is receive-side processing; only transmit power, frequency and frame rate change the output.

Want more? Read the full [[Physics - Physics quick review#7. MRI|MRI]] and [[Physics - Physics quick review#8. Ultrasound|ultrasound]] sections, then go on to [[Physics - Physics quick review#9. Nuclear medicine|nuclear medicine]].
