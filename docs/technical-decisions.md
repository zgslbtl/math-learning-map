# Technical decisions

## Framework
Next.js App Router + React + TypeScript. Static JSON supplies all pages; concept routes generate metadata and shareable URLs. No accounts, database or analytics. Vercel uses the standard Next.js build. Landing does not load Graphology or the explorer bundle.

## Renderer decision
Evaluated Sigma.js + Graphology against React Flow and SVG + Graphology. Sigma's WebGL rendering, camera and reducers are the preferred future direction for hundreds/thousands of nodes. At 36 demo nodes SVG allows true keyboard-focusable nodes and edges, print/PNG export, precise typographic placement and zero WebGL dependency. React Flow excels at editable workflows but adds interaction semantics inappropriate to this atlas. Select SVG + Graphology for this MVP, deliberately deviating from the preferred Sigma renderer. Graph queries do not depend on rendering; migration can preserve the data and traversal contracts. No benchmark claim about maximum scale.

## State
React state hook centralizes selection, hover, filters, mode, trace, search and candidate policy. GraphCanvas owns camera/pan; DiagnosisFlow owns its answer queue. URL concept ID and teacher mode are shareable; browser back restores selection. No global state library necessary at this size.

## Data and graph
Directed source → target means prerequisite/support/application → destination. Graphology MultiDirectedGraph supports distinct relationship types between concepts. Core ancestors and descendants use only hard prerequisites; contextual paths can include supporting/application edges. Diagnostic traversal excludes candidate and supporting edges. Schema validation checks IDs, references, versions, review metadata, core cycles and manifest hashes.

## Layout and motion
Stable authored semantic coordinates: algebra branches on the left, geometry in the centre, statistics and practice to the right; downward progression is approximate, not official term order. No global simulation or random layout. SVG viewBox camera interpolates with requestAnimationFrame, respects reduced-motion. CSS transitions fade context, reveal story steps and slide details. No animation library required.

## Review and publication
Demo-draft is explicitly distinct from researcher-reviewed/teacher-reviewed/verified. Students see a disclosed demonstration by default, with an optional strict reviewed-only switch. Candidates are teacher-only and off by default. This is necessary because no human reviews have occurred; it is not an attempt to pass drafts off as verified. NEXT_PUBLIC_GITHUB_URL and NEXT_PUBLIC_SITE_URL configure actual publication links. Missing repository configuration shows an honest setup page.

## Test strategy
JSON Schema + integrity tests; traversal, candidate isolation and adaptive diagnosis unit tests; browser hero-journey, mobile and keyboard checks; production build. Manual education review remains a release prerequisite for verified content.
