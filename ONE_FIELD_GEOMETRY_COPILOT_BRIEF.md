# One Field Geometry — Project Handoff Brief

## Purpose

This brief orients future coding agents to the One Field Geometry repository: a static research website exploring whether diverse physical phenomena could be manifestations of one underlying interconnected structure or process. It is an **exploratory working hypothesis, not an established theory**. Preserve the distinction between established physics and speculative interpretation in every change.

## Repository

- GitHub: https://github.com/shek-hrd/one-field-geometry
- Default branch: `kilo/cloudy-dragon-slz` (verified via `git remote show origin` / `remotes/origin/HEAD`). Do not assume `main`.
- Expected GitHub Pages URL (if Pages enabled): `https://shek-hrd.github.io/one-field-geometry/`

## Central Hypothesis

Could apparently different physical phenomena — particles, antiparticles, photons, fields, space, time, gravity, magnetism, charge, spin, energy, and mass — be understood as different stable, dynamic, or transitional configurations of **one underlying interconnected physical structure or process**?

Core design principle: do not begin by assuming every object is a torus. Begin with two complementary, internally circulating, phase-related configurations. A toroidal or other closed-return geometry may emerge only if a mathematically specified interaction makes it stable.

## Current Geometry Proposal

Two interacting field structures:

$$\mathcal{F}(\mathbf{r},t) = \mathcal{F}_1(\mathbf{r},t) + \mathcal{F}_2(\mathbf{r},t) + \mathcal{F}_{\mathrm{int}}(\mathbf{r},t)$$

- Field type, units, governing equations, and physical interpretation are **not yet specified**. Do not invent them and present them as derived.
- Candidate parameters (see `research/geometry-and-parameters.md`): $D_1, D_2$ (characteristic diameters), $s$ (separation), $\Delta\phi$ (relative phase), $P$ (polarity), $\omega_1, \omega_2$ (internal angular frequencies), $\hat{n}_1, \hat{n}_2$ (orientation axes), $v_*$ (characteristic maximum internal rate/speed).

## Key Parameters

- **Characteristic diameter ($D$):** central variable. Defines the scale of a configuration; must define what it measures (FWHM, RMS width, circulation path, field extent).
- **Maximum internal rate/speed ($v_*$):** central principle. An internal geometric rate, not an ordinary signal speed. Do not describe it as faster-than-light travel or an observer moving faster than light. If compared with $c$, define exactly what is measured.
- **Phase ($\Delta\phi$), polarity ($P$), orientation:** determine attraction/repulsion, reinforcement/cancellation, binding, energy exchange.
- **Candidate ansatz (exploratory only):** $\omega = 2v_*/D$, $f = v_*/(\pi D)$, $E = hf = h v_*/(\pi D)$. Hypothesis, not result. Derive the factors of 2 and $\pi$ from a defined geometry.

## Empirical Benchmarks

The model must reproduce, not assume: Maxwell's equations, Lorentz invariance, quantum interference, spin-½ (720° return), particle properties, hydrogen spectrum, pair-production threshold, neutron beta decay, neutrino $\Delta m^2$ values, confinement string tension, and Schwarzschild radius for astrophysical masses.

Notable benchmark conflicts to preserve:
- Proton as a conventional Schwarzschild black hole predicts $R_s \approx 10^{-54}$ m; measured proton charge radius $\approx 0.84$ fm. Any such claim needs a rigorous alternative derivation.
- Neutron beta-decay energy release ($\approx 0.7823$ MeV) is not automatically the internal rotation frequency of a particle. Do not force $hf = \text{decay energy}$.

Quark confinement must be explained using established strong-interaction physics; any geometric account must reproduce its measured consequences (string tension $\sigma \approx 1$ GeV/fm, hadronisation).

## Open Problems

- Define the underlying field/object (scalar, vector, spinor, tensor?) with units and degrees of freedom.
- Write the dynamics (action/Lagrangian, equations of motion, interaction term, conserved quantities) and prove stable solutions exist.
- Recover Maxwell's equations and Lorentz invariance.
- Derive spin-½ behaviour and particle masses/charges from geometry.
- Make one new, falsifiable prediction with experimental setup, uncertainty, and falsification condition.

See `research/open-questions.md` for the full staged list (Stages A–E).

## Website Structure

Static site. No build step. GitHub Pages deploys the repository root (`.`) directly.

- `index.html` — homepage: question, proposal, geometry explorer (canvas), scale principle, phenomena atlas, boundaries, observer, living systems, influences, evidence, research notebook.
- `assets/css/main.css` — stylesheet.
- `assets/js/main.js`, `assets/js/calculators.js`, `assets/js/geometry.js` — interactivity.
- `research/` — detailed research markdown documents linked from the notebook.
- `.nojekyll` — disables Jekyll processing.
- `.github/workflows/pages.yml` — GitHub Actions deployment.

All internal links and asset paths are relative (`./`, `assets/...`, `research/...`) so the site works from the project subpath `https://shek-hrd.github.io/one-field-geometry/`.

## Deployment

Workflow (`.github/workflows/pages.yml`) triggers on pushes to the default branch `kilo/cloudy-dragon-slz` and on `workflow_dispatch`.

Permissions: `contents: read`, `pages: write`, `id-token: write`. Steps: `actions/checkout@v4`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3` (path: `.`), `actions/deploy-pages@v4`.

GitHub Pages must be enabled in the repository settings (Settings → Pages, build from GitHub Actions) before the workflow can publish. Do not claim the site is live unless a successful Pages deployment has been verified.

## Coding Rules for Future Agents

1. Preserve the hypothesis/established-physics distinction. Labels used: Established Result, Project Hypothesis, Analogy, Open Question, Testable Prediction.
2. Use the existing research documents in `research/` as the source of truth. Do not overwrite or duplicate a more complete existing brief.
3. Do not invent equations, measurements, papers, quotations, or experimental confirmation.
4. Keep units explicit; dimension-check every equation.
5. Keep changes minimal and safe; preserve visual design, JS functionality, and file structure.
6. When a claim conflicts with established data, state the conflict and what would resolve it.
7. Internal links/asset paths must remain project-subpath safe (relative, not root-relative).
8. Include the observer and detector: a detector records only aspects of an interaction to which it couples and is sensitive; non-detection is not evidence for a mode.
9. Black-hole compression and white-hole-like dispersion are a proposed complementary transition, not an established paired mechanism.
10. Cellular mechanisms are analogies of organised driven systems; do not claim they prove spacetime vortices in cells.

## Local Preview

```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000/`.
