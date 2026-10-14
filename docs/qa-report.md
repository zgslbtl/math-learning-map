# QA report — MVP 0.1.0

## Automated checks
- `npm install`: successful; package audit reported zero vulnerabilities at installation.
- `npm run validate`: passed, 36 topics / 47 relationships; JSON Schema, unique IDs, endpoint integrity, core DAG, review attribution and SHA-256 checksums.
- `npm test`: 6/6 passed. Tests cover directional traversal, method-specific supporting relations, candidate exclusion, strict review policy, adaptive factorization review recommendation and all-known branch.
- `npm run typecheck`: passed. Runs `next typegen` before TypeScript to avoid stale generated route declarations.
- `npm run build`: passed on Next.js 16.4.0 / Node.js 24.14.0; landing, document pages, metadata image and 36 static concept routes produced.

## Browser checks (Chromium via Playwright CLI)
- Desktop 1440×1000: landing, overview, selected graph and relationship explanation visually inspected.
- Search 二次函数 + Enter updates URL and title, selects the node and changes camera bounds.
- Direct graph-edge click 因式分解 → 一元二次方程 opens the specific explanation; relation is supporting, not universally required.
- Adaptive self-check: function yes, graph yes, quadratic equation unsure, factorization no, earlier foundations yes → factorization review recommendation. The browser displayed the expected result.
- Mobile all-yes self-check reaches the no-missing-prerequisite result.
- Teacher details display mastery, misconception, curriculum position, provenance and honest draft state.
- Generated teaching path lists 14 related concepts for the quadratic demo. PNG downloaded and visually inspected at 1600×1320. Copy link action exercised. Printing uses dedicated CSS; native OS print dialog and physical printer output were not verified.
- Candidate toggle renders 47 edges; switching to student renders 46, with candidate checkbox removed.
- Strict reviewed-only filter yields zero nodes, as expected for this dataset. Disabling it restores the demonstration. Grade filtering reduces node count; reset restores it.
- Keyboard focus + Enter selects 勾股定理. Browser back returns to the map. Reduced-motion emulation exercised.
- Mobile 390×844: no horizontal overflow. Final selected view uses prerequisite lists and an expandable map instead of shrinking the full graph by default.
- Feedback form produces a downloaded Markdown file and explicitly states that nothing has been sent.

## Production HTTP smoke checks
`/`, `/map`, `/concept/quadratic-function`, `/concept/data`, `/about`, `/methodology`, `/contribute`, `/github`, `/opengraph-image` and `/icon.svg` return 200. The OpenGraph endpoint returns image/png. Unknown concept returns 404.

## Fixes from verification
- Changed SVG title content to a single string to eliminate React hydration mismatch.
- Reset drag state before node clicks so dragging does not suppress later selections.
- Reset detail-panel scroll when selection, relationship, mode or self-check changes.
- Applied review filtering to open detail/relationship states.
- Replaced mobile default canvas with a readable local prerequisite view.
- Added icon and disabled development overlay in the presentation.
- Made standalone type checking generate route types first.

## Aesthetic review
Reopened makemepulse, Connected Papers, Mathigon and Quanta in a browser and inspected screenshots. Used large typography, restrained search entry, approachable language and domain grouping as comparison criteria. No layouts, graphics or styles copied. Connected Papers homepage was available, but its authenticated/interactive paper graph was not tested. Quanta rendered a primarily text-based map in this environment; its full landscape animation could not be assessed.

Our final composition uses warm paper, small red identity, muted domain colours, editorial hierarchy and restrained lines. Desktop keeps the conceptual context. Mobile prioritizes readable learning steps. Screenshots are local QA artifacts in `output/playwright/`, excluded from source control; third-party reference screenshots are not shipped assets.

## Remaining limits
This is not an accessibility certification: VoiceOver, Safari, Firefox, real touch hardware and native printing still need testing. No empirical student or teacher study has been run. Review status and curriculum alignment remain unverified. No large-graph performance benchmark or institutional approval is claimed. PNG is the current viewport, not a fully editable lesson document. Public repository/hosting URLs require deployment configuration.
