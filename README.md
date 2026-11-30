# One Field Geometry

An exploratory research project investigating whether apparently different physical phenomena could be understood as different configurations of one underlying interconnected structure.

**Status:** Research hypothesis — not an established theory.

## Quick Start

### Local Preview

```bash
# Using Python
python3 -m http.server 8000

# Or using Node.js
npx serve .
```

Then open http://localhost:8000 in your browser.

### Deployment

This repository is configured for GitHub Pages via GitHub Actions. Push to `main` branch to trigger deployment.

The workflow (`.github/workflows/pages.yml`) builds and deploys the static site automatically.

## Repository Structure

```
/
├── index.html                 # Main website
├── README.md                  # This file
├── .nojekyll                  # Disable Jekyll processing
├── assets/
│   ├── css/
│   │   └── main.css          # Stylesheet
│   ├── js/
│   │   ├── main.js           # Core interactions
│   │   ├── calculators.js    # Interactive calculators
│   │   └── geometry.js       # Geometry explorer
│   └── images/               # Diagrams and figures
├── research/
│   ├── hypothesis.md
│   ├── geometry-and-parameters.md
│   ├── physics-benchmarks.md
│   ├── transitions-and-boundaries.md
│   ├── observer-and-measurement.md
│   ├── biology-and-self-organisation.md
├── researchers-and-influences.md
│   ├── open-questions.md
│   └── source-register.md
└── .github/
    └── workflows/
        └── pages.yml         # GitHub Pages deployment
```

## Labeling Conventions

Throughout the site and research notes, content is labeled:

- **Established Result** — Supported by reproducible experiments and accepted theory
- **Project Hypothesis** — A proposal being explored here
- **Analogy** — A similarity in structure or behaviour, not proof of identical mechanism
- **Open Question** — A missing derivation, measurement, or explanation
- **Testable Prediction** — A statement that could be checked by experiment or observation

## Contributing

This is a personal research notebook. Issues and discussions are welcome for:
- Corrections to established physics references
- Clarifications of hypotheses
- Suggestions for testable predictions
- Additional source references

## License

Content is provided for research and educational purposes. See individual source references for their respective licenses.