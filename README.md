# One Field Geometry

An exploratory research project investigating whether apparently different physical phenomena could be understood as different configurations of one underlying interconnected structure.

**Status:** Research hypothesis — not an established theory.

## What this site contains

A static research website with:

- The central question and proposal (one underlying structure; complementary, internally circulating configurations).
- An interactive Geometry Explorer (canvas) and a Scale Principle calculator (diameter–frequency–energy ansatz).
- A Phenomena Atlas: electromagnetism, spin, photons, matter/antimatter, neutron decay, neutrinos, confinement, atomic spectra, gravity/black holes, compression/dispersion, entanglement, thermodynamics — each split into established result, proposed interpretation, and open questions.
- Boundaries and transitions, the observer and measurement, living systems as organisational analogies.
- Researchers and intellectual influences (LaPoint, Haramein, Keshe, Faraday, Tesla, Laplace), clearly separating established results from speculative claims.
- Evidence, open questions, and falsifiers.
- A research notebook linking to detailed documents in `research/`.

## Where the research documents live

Detailed research documents are in the `research/` directory:

- `research/hypothesis.md` — working hypothesis and core design principles
- `research/geometry-and-parameters.md` — two-centre description and candidate parameters
- `research/physics-benchmarks.md` — quantitative benchmarks with verified values and sources
- `research/transitions-and-boundaries.md` — comparison of critical thresholds
- `research/observer-and-measurement.md` — detector chain and coupling factors
- `research/biology-and-self-organisation.md` — cellular machinery as organisational analogies
- `research/researchers-and-influences.md` — detailed review of LaPoint, Haramein, Keshe, Faraday, Tesla, Laplace
- `research/open-questions.md` — missing derivations and falsifiers
- `research/source-register.md` — primary and authoritative sources

## Local preview

The site is static (HTML, CSS, JavaScript, markdown). No build step is required.

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## GitHub Pages deployment

The repository is configured for GitHub Pages via GitHub Actions (`.github/workflows/pages.yml`).

- The workflow deploys the static site (repository root, path `.`) to GitHub Pages.
- It triggers on pushes to the repository's verified default branch, `kilo/cloudy-dragon-slz`, and on `workflow_dispatch`. Do not assume `main`.
- Permissions: `contents: read`, `pages: write`, `id-token: write`.
- No build step; `.git` internals are not published.

The expected URL, if Pages is enabled: `https://shek-hrd.github.io/one-field-geometry/`.

**Manual action required:** GitHub Pages must be enabled in the repository settings (Settings → Pages, build from GitHub Actions) before the workflow can publish. The site is not claimed to be live unless a successful Pages deployment has been verified.

## Repository structure

```
/
├── index.html                              # Main website
├── README.md                               # This file
├── ONE_FIELD_GEOMETRY_COPILOT_BRIEF.md     # Project handoff brief for coding agents
├── .nojekyll                               # Disable Jekyll processing
├── assets/
│   ├── css/
│   │   └── main.css                        # Stylesheet
│   └── js/
│       ├── main.js                         # Core interactions (nav, tabs, scroll)
│       ├── calculators.js                  # Interactive calculators
│       └── geometry.js                     # Geometry explorer (canvas)
├── research/
│   ├── hypothesis.md
│   ├── geometry-and-parameters.md
│   ├── physics-benchmarks.md
│   ├── transitions-and-boundaries.md
│   ├── observer-and-measurement.md
│   ├── biology-and-self-organisation.md
│   ├── researchers-and-influences.md
│   ├── open-questions.md
│   └── source-register.md
└── .github/
    └── workflows/
        └── pages.yml                       # GitHub Pages deployment
```

## Labeling conventions

Throughout the site and research notes, content is labeled:

- **Established Result** — Supported by reproducible experiments and accepted theory
- **Project Hypothesis** — A proposal being explored here
- **Analogy** — A similarity in structure or behaviour, not proof of identical mechanism
- **Open Question** — A missing derivation, measurement, or explanation
- **Testable Prediction** — A statement that could be checked by experiment or observation

The hypothesis must stand or fall on its own quantitative predictions and experimental tests. Resemblance, analogy, or inspiration is not proof.

## Contributing

This is a personal research notebook. Issues and discussions are welcome for:

- Corrections to established physics references
- Clarifications of hypotheses
- Suggestions for testable predictions
- Additional source references

## License

Content is provided for research and educational purposes. See individual source references for their respective licenses.
