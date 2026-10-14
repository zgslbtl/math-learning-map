# Architecture and maintenance

- `app/`: Next.js routes, metadata and design tokens. Landing is independently rendered; graph code belongs to map/concept routes.
- `components/GraphExplorer.tsx`: composes the search, filters, graph and panels. It coordinates graph visibility and current detail.
- `lib/useExplorer.ts`: selection, mode, filters, hover, search and browser URL/history synchronization.
- `lib/graph.ts`: original JSON imports, Graphology structure, explicit edge-policy helpers, graph traversal and deterministic self-check transitions.
- `components/GraphCanvas.tsx`: SVG renderer, viewBox camera interpolation, pan/zoom, keyboard edges and nodes, selected/faded states. It can be replaced by Sigma without replacing topic IDs or traversal semantics.
- `components/DiagnosisFlow.tsx`: transient self-report queue. Uncertain answers expand relevant prerequisites. The factorization-method exception is explicitly labelled.
- `components/KnowledgeCard.tsx` and `RelationshipCard.tsx`: readable text equivalents for graph semantics.
- `components/TeacherTools.tsx`: path generation, current-viewport PNG, link copying and print trigger.
- `data/` and `schema/`: versioned content, original authoring, review metadata, checksum manifest and schemas.
- `scripts/validate.mjs`, `tests/graph.test.ts`: data governance and behaviour tests.

No network mutation is performed by the learning tool. Search, self-check, filters and teacher path creation run locally in the browser. The feedback form creates a file only.

Future instrumentation should use a single opt-in event boundary with topic IDs and event types (search/select/trace/check-complete), avoiding raw answers or identifying information. No analytics code is currently connected.
