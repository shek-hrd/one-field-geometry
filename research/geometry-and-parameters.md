# Geometry and Parameters

> **Status:** Conceptual framework — mathematical definitions pending.

## Two-Centre Description

The configuration is represented as two interacting field structures:

$$\mathcal{F}(\mathbf{r},t) = \mathcal{F}_1(\mathbf{r},t) + \mathcal{F}_2(\mathbf{r},t) + \mathcal{F}_{\mathrm{int}}(\mathbf{r},t)$$

Where:

- $\mathcal{F}_1$ and $\mathcal{F}_2$ describe the two centres or components
- $\mathcal{F}_{\mathrm{int}}$ represents their interaction
- The **field type, units, governing equations, and physical interpretation are not yet specified**

> **Required:** Copilot must not invent them and present them as derived.

## Candidate Parameters

| Symbol | Meaning | Status | Notes |
|--------|---------|--------|-------|
| $D_1, D_2$ | Characteristic diameters or scales | Proposed | Must define what "diameter" measures for a field configuration |
| $s$ | Separation between centres | Proposed | Centre definition required |
| $\Delta\phi$ | Relative phase | Proposed | Phase of what? Internal circulation? Field oscillation? |
| $P$ | Relative polarity/orientation label | Proposed | Define mathematically: $P \in \{-1, 0, +1\}$ or continuous? |
| $\omega_1, \omega_2$ | Internal angular frequencies | Proposed | Of what degree of freedom? |
| $\hat{n}_1, \hat{n}_2$ | Orientation/circulation axes | Proposed | Unit vectors; define relation to $\mathcal{F}_i$ |
| $v_*$ | Characteristic maximum internal rate/speed | Proposed | **Definition required:** internal geometric rate vs. signal speed |

> **Open Question:** What is the underlying field object? Scalar, vector, spinor, tensor, or something else? What are its units and degrees of freedom?

## Phase Relation (Kinematic Starting Point)

A simple phase relation to explore:

$$\Delta\phi(t) = (\omega_1 - \omega_2)t + \Delta\phi_0$$

This is a **kinematic starting point**, not yet a dynamical law.

## Candidate Diameter–Frequency Relation

One exploratory ansatz discussed:

$$\omega = \frac{2v_*}{D}, \quad f = \frac{v_*}{\pi D}$$

If $v_* = c$:

$$f = \frac{c}{\pi D}$$

If a mode has quantised energy $E = hf$:

$$E = \frac{h v_*}{\pi D}$$

This expresses the proposed intuition that smaller characteristic diameters correspond to higher characteristic frequencies and energies.

### Required Cautions

| Issue | Explanation |
|-------|-------------|
| **Hypothesis, not result** | These relations are hypotheses, not results of established physics |
| **Definition of $D$** | Depends on what $D$ measures (centre-to-centre? circulation path? field extent?) |
| **Path/mode counted** | What path or mode is being counted for the factor of $2$ and $\pi$? |
| **Physical meaning of $v_*$** | Is it $c$? A different internal rate? Why is it a maximum? |
| **Derive factors** | Derive the factor of $2$ and $\pi$ from a defined geometry rather than treating them as universal constants |

### Lesson from Neutron Beta Decay

A previous exploratory comparison used the neutron beta-decay energy release ($\approx 0.7823\ \mathrm{MeV}$) as though it were $hf$.

- This gives $f \approx 1.89 \times 10^{20}\ \mathrm{Hz}$
- With $v_* = c$, ansatz gives $D \approx 5.05 \times 10^{-13}\ \mathrm{m}$
- Characteristic neutron scale: $\sim 10^{-15}\ \mathrm{m}$

**Conclusion:** A decay's total available energy is not automatically the internal rotation frequency of a particle. **Do not force this identification.**

## What the Geometry Must Eventually Define

| Concept | Required Definition |
|---------|---------------------|
| Centre | What constitutes a "centre" in a continuous field? |
| Diameter | How is $D$ measured from the field configuration? |
| Polarity | Mathematical definition of $P$ (discrete/continuous, how it enters dynamics) |
| Phase | Phase of what degree of freedom? |
| Circulation | Mathematical description of "internal circulation" |
| $v_*$ | Why maximum? Internal geometric rate or signal speed? Derivation from dynamics |
| Interaction $\mathcal{F}_{\mathrm{int}}$ | Explicit form; symmetries; conserved quantities |

## Next Steps (Stage A → B)

1. **Define the object** — field type, units, DOF, centre/diameter/polarity/phase/circulation definitions, $v_*$ meaning
2. **Write the dynamics** — action/Lagrangian, equations of motion, interaction term, conserved quantities, stable solutions
3. **Recover known physics** — Maxwell, Lorentz invariance, quantum interference, spin-½, particle properties
4. **Calculate benchmarks** — photon mode, spin config, hydrogen, pair production, neutron decay, confinement, gravity
5. **Make a new prediction** — predicted quantity, value/range, experimental setup, uncertainty, falsification condition

---

*See also: [Working Hypothesis](./hypothesis.md), [Physics Benchmarks](./physics-benchmarks.md), [Research Programme](./open-questions.md#research-programme-stages)*