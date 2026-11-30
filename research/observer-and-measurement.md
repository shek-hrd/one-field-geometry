# Observer, Instruments, and Measurement

> **Status:** Conceptual framework — required for any physical hypothesis.

## The Measurement Chain

A detector does not reveal every aspect of an event. It couples to particular physical quantities and records a limited signal. The chain from physics to data:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ 1. Underlying   │───▶│ 2. Interaction  │───▶│ 3. Detector     │───▶│ 4. Reconstruction│───▶│ 5. Inference    │
│    Event        │    │    Coupling     │    │    Response     │    │                 │    │                 │
│                 │    │                 │    │                 │    │                 │    │                 │
│ What the        │    │ How it couples  │    │ What the        │    │ How raw signals │    │ What the        │
│ proposed system │    │ to a detector   │    │ apparatus       │    │ are interpreted │    │ measurement     │
│ does            │    │                 │    │ registers       │    │ as particle,    │    │ supports — and  │
│                 │    │                 │    │                 │    │ track, energy   │    │ what it does    │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Detector Coupling Factors

An instrument's sensitivity is shaped by:

| Factor | Description | Example |
|--------|-------------|---------|
| **Interaction strength & coupling** | Which forces/fields the detector responds to | CCD couples to EM; bubble chamber to ionisation |
| **Energy threshold & bandwidth** | Minimum/maximum detectable energy | LHC calorimeters: MeV–TeV; radio telescopes: $\mu$eV |
| **Spatial resolution** | Smallest distinguishable separation | ATLAS tracker: $\sim 10\ \mu\mathrm{m}$; LIGO: $10^{-18}\ \mathrm{m}$ |
| **Temporal resolution** | Shortest resolvable time interval | Streak cameras: fs; neutrino detectors: ns–$\mu$s |
| **Orientation & polarisation sensitivity** | Directional/polarisation dependence | Polaroid filters; spin-polarised targets |
| **Background noise & calibration** | Intrinsic + environmental noise; systematic uncertainties | Dark current, pileup, cosmic rays |
| **Detector material & response** | Interaction cross-section, signal generation mechanism | Silicon vs. germanium; scintillator vs. Cherenkov |
| **Analysis assumptions & reconstruction algorithms** | Model-dependent interpretation | Track fitting, jet clustering, unfolding |

## Implications for the Hypothesis

### Undetected Modes

The hypothesis may propose modes that have not been detected. **Non-detection alone is not evidence for them.**

A viable proposal must state:
1. **How such modes could couple** to known detector types
2. **What would make them hard to detect** (weak coupling, wrong energy range, wrong polarisation, etc.)
3. **What experiment could test their existence** (proposed detector, energy range, signature)

### Example: Hypothetical Internal Circulation Mode

| Step | Question for the Model |
|------|------------------------|
| 1. Underlying event | Configuration has internal circulation at frequency $f_{\mathrm{int}}$ |
| 2. Interaction | Does it couple to EM field? Gravitational? Weak? New force? |
| 3. Detector response | What apparatus would respond? At what energy/angle? |
| 4. Reconstruction | How would signal be distinguished from background? |
| 5. Inference | What would a positive/negative result imply? |

### Measurement-Dependent Properties

| Property | Established Context | Hypothesis Context |
|----------|---------------------|-------------------|
| **Spin** | Measured via Stern-Gerlach, scattering asymmetries | Could internal circulation mimic spin-½? Must reproduce 720° return |
| **Charge** | Measured via Coulomb deflection, ionisation | How does geometric polarity produce quantised $e$? |
| **Mass** | Inertial (acceleration) / gravitational (weight) / rest energy | How does diameter/field energy give $E=mc^2$? |
| **Position** | Track in detector, calorimeter shower | What does "position" mean for extended field config? |

## Quantum Measurement Specifics

### Established Results

- **Born rule:** Probability $\propto \lvert \psi \rvert^2$
- **No-signalling:** Entanglement cannot transmit controllable information
- **Measurement problem:** Interpretations differ (Copenhagen, MWI, Bohm, collapse models, ...)
- **Decoherence:** Environment-induced suppression of interference

### Hypothesis Requirements

Any geometric model of measurement must:
- Reproduce Born rule probabilities
- Respect no-signalling (no FTL communication via entanglement)
- Explain or adopt an interpretation of measurement
- Account for decoherence timescales

## Falsifiability and Detection Claims

| Claim Type | Standard Required |
|------------|-------------------|
| "Mode X exists but is undetected" | Coupling mechanism + proposed experiment |
| "Experiment Y would have seen it" | Cross-section calculation + background estimate |
| "Current null result is expected" | Quantitative prediction of signal vs. sensitivity |
| "New detector needed" | Conceptual design + feasibility assessment |

---

*See also: [Working Hypothesis](./hypothesis.md#hypothesis-10), [Phenomena: Entanglement](../index.html#panel-entanglement), [Open Questions](./open-questions.md)*