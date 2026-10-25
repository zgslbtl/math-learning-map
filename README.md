# Math Learning Map

## Math is a network, not a list.

An open learning map of junior secondary mathematics developed as a prototype for PolyU Education Design Lab.

[Explore the Map](https://snappy-crystal-9gfe53f.vercel.app/map) · [View Dataset](data/topics.json) · [Contribute](CONTRIBUTING.md) · [Methodology](docs/design-principles.md)

> v0.1.0 is an unreviewed demonstration, not an institutionally verified curriculum. Branding follows the project brief. No human review or institutional endorsement is claimed.

## What is it? Why we built it?

A bilingual Chinese-first learning atlas that explains where concepts come from, what they support, and why a dependency exists. The homepage opens with the complete, gently rotating knowledge network. Chapters are useful indices; learning can follow more than one route.

## For students

Start from a homepage concept or use `/map?focus=quadratic-function&path=in` to open a focused prerequisite view. Search, follow predecessors and later applications, inspect relationship reasons and complete an adaptive self-check. Answers stay in memory and disappear on refresh. Self-report suggests where to review; it does not measure mastery.

## For teachers

Switch mode for mastery evidence, misconceptions, curriculum position, candidate visibility and review metadata. Generate a local path; export PNG, copy a shareable concept link or print. Map filters apply to the current teaching path. The exported image captures the current viewport.

## How the graph works

Directed edges point from source knowledge to target knowledge. Solid means core prerequisite; dashed means support; dotted means application. Grade/domain layout is deterministic and schematic. Search selects, pans and reveals context. Data and traversal are separated from SVG rendering.

## Run locally

Node.js 22+ recommended (tested on 24.14.0).

```sh
npm install
npm run validate
npm test
npm run dev
```

Open http://localhost:3000. Production: `npm run build` then `npm start`. If port 3000 is occupied, use `npm run dev -- --port 3001`.

## Technical architecture

Next.js App Router, React, TypeScript, Graphology, accessible SVG, custom CSS tokens. Server-rendered landing and documents; isolated client explorer. 36 statically generated `/concept/[id]` routes with metadata. No database, authentication, external fonts or analytics. [Architecture decisions](docs/technical-decisions.md).

## Dataset

36 topics, 47 relationships, four domains. Files in `data/`: topics, dependencies, clusters, curriculum-alignment, misconceptions, assessment-prompts, manifest with SHA-256 checksums. JSON Schemas in `schema/`. Field-level types in `lib/types.ts`. `scripts/create-data.py` is an editable original-content source; run it after content changes to regenerate data and checksums. Do not use it to overwrite manually reviewed data without updating the source first.

## Methodology and review process

[Reference analysis](docs/reference-analysis.md), [design principles](docs/design-principles.md), [provenance](PROVENANCE.md).

All topics and 46 relationships are demo-draft; one relation is candidate. No fake reviewer identities. Student mode uses disclosed demo records. Strict reviewed-only filtering intentionally returns no records until real reviews exist. Candidates remain teacher-only. Curriculum references are candidate domain mappings, not checked curriculum statements or textbook sequencing. `expert_judgement` indicates the type of rationale proposed for future review; the current authoring is AI-assisted, not an expert review.

Proposed lifecycle: Candidate → Researcher Reviewed → Teacher Reviewed → Verified. To approve a record, add real `reviewed_by` attribution and source evidence, increment its version, update the manifest, and run validation.

## Contribute

Use the five issue templates or the local feedback draft form at `/contribute`. No feedback is automatically transmitted. See [contribution guide](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md).

## Verification

`npm run typecheck`, `npm run validate`, `npm test`, `npm run build`.
See [QA report](docs/qa-report.md) and [manual journey](docs/user-testing.md).

## Deploy to Vercel

The current production site is [snappy-crystal-9gfe53f.vercel.app](https://snappy-crystal-9gfe53f.vercel.app). This directory is linked to the Vercel project `lisanlu666-6622/snappy-crystal-9gfe53f` and its private [GitHub repository](https://github.com/zgslbtl/math-learning-map), which requires an invitation to view. Pushes to `main` deploy to production; pushes to other branches create preview deployments. Commit locally and run `git push origin main` to publish a change. The project has `NEXT_PUBLIC_SITE_URL` set for Production and Preview so shared concept pages use the live Open Graph image.

No secrets or service dependencies are needed. Environment values are read at build time; redeploy after changing them.

## Citation

Use [CITATION.cff](CITATION.cff); this prototype is software, not a validated study.

## License

Source code: MIT, see [LICENSE](LICENSE). Original demo text and data: CC BY 4.0, see [LICENSE-CONTENT](LICENSE-CONTENT). Institutional names and trademarks are not licensed by this project. No third-party reference dataset or artwork is redistributed.
