# Reference analysis · 2026-10-12

Repository inspection: empty workspace; no existing code, assets, dependencies or refactor required. Research completed before UI implementation. No reference data, artwork, branding or source code copied. Observations below distinguish documented behaviour from design proposals. Dynamic sites cannot be fully evaluated from extracted text; visual QA is a separate step.

| Reference | What works (source observation) | What does not fit our task | What we borrow | Where used |
|---|---|---|---|---|
| [Marble](https://github.com/withmarbleapp/os-taxonomy) | Stable topic IDs, evidence, hard/soft reasoned dependencies, manifest and provenance | Primary curriculum and licensed dataset cannot be relabelled as Chinese junior mathematics | Separate original JSON, reason per edge, checksums, review metadata | data/, schema/, PROVENANCE.md |
| [Learning Map](https://learningmap.au/map/) | Search entrance, solid/dashed relationships, zoom controls, alternative readable skill pages | Australian primary alignments and 1,590-skill density | Search-first exploration and text equivalents | Search and knowledge panel |
| [Math Concept Graph](https://github.com/jaydoncarter/math-graph) | README documents live search, prerequisite highlighting, dependency tiers, D3 and dimming | Global force layout is less stable for curriculum geography | Focus plus retained context | GraphCanvas |
| [Connected Papers](https://www.connectedpapers.com/) | Graph-centred product reference; extracted homepage exposes no usable detail | Paper similarity is not a prerequisite relation; focus behaviour is a brief-derived design hypothesis, not verified here | Dominant selected node and faded context, independently implemented | Focus state |
| [Open Knowledge Maps](https://openknowledgemaps.org/) | Conceptual grouping provides an overview of research | Research-area clusters do not encode learning progression | Soft spatial domains, cross-domain bridges | Semantic layout |
| [Mathigon](https://mathigon.org/) | Exploratory mathematics and manipulation-led activities | Broad course platform is outside MVP | Immediate, friendly feedback | Checks and diagnosis |
| [Quanta](https://mathmap.quantamagazine.org/map/) | Navigable areas Numbers, Shapes, Change, Passages; expanding links | Advanced mathematics editorial landscape is not a junior curriculum | Landscape metaphor and editorial pacing | Landing narrative |
| [makemepulse](https://www.makemepulse.com/) | Case-study-led creative work and editorial presentation | Agency branding and immersive production would distract from learning | Whitespace and typographic hierarchy (our design interpretation) | Landing composition |
| [Through My Eyes](https://www.makemepulse.com/case-study/through-my-eyes-learning-differences) | Case study explains how interaction expresses lived experience | Sensory simulations do not transfer to prerequisite diagnosis | Each transition must communicate a relationship | Progressive path reveal and narrowing |
| [Sigma](https://github.com/jacomyal/sigma.js) | WebGL graph renderer designed for thousands of nodes | Custom accessible edge interaction and export add complexity at 36 nodes | Renderer-independent graph and camera abstraction | Future scaling option |
| [Graphology](https://graphology.github.io/iteration.html) | Directed in/out neighbors and iterable graph structure | Does not prescribe educational semantics | Directed data layer with typed traversal | lib/graph.ts |
| [D3](https://observablehq.com/@d3/force-directed-graph) | Force-directed graph example demonstrates simulation | Unconstrained movement changes the user's mental map | Local spacing principle; deterministic positions for current scale | Layout |
| [React Flow](https://github.com/xyflow/xyflow) | Node-based React UI, rich editable workflows | Large workflow boxes and authoring interactions do not fit compact atlas | Keep as future lesson-path editor option | Architecture decision |

No empirical usability claims are made. Reference-derived principles require student and teacher testing.
