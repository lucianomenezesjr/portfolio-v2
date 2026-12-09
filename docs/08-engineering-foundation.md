# Engineering Foundation V0.2

Validation date: 2026-12-09
Branch: `feat/engineering-foundation`

## Executed checks

- Node `v24.22.3`, npm `11.19.1`.
- `npm install`: passed; `package-lock.json` generated.
- Installed versions: Next `15.5.29`, React `19.3.1`, React DOM `19.3.1`, TypeScript `5.9.3`, Three `0.179.1`, React Three Fiber `9.8.2`, Drei `10.7.9`, Playwright `1.65.2`.
- `npx playwright install chromium`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed; all four App Router routes generated successfully.
- Production server: started successfully on `127.0.0.1:3000`.
- `npm test`: passed, 11/11 tests.

## Coverage added

`tests/foundation.spec.ts` adds desktop 1440, tablet 768, and mobile 390 visual evidence; Electric Blue (`dark`) and Blueprint (`light`) theme checks; indexed navigation and PT/EN parity; responsive overflow checks; and GlobeSystem presence, Sorocaba coordinate label, and keyboard-reachable controls.

Screenshots are generated in `test-results/` by the suite and are ignored from commits to avoid binary churn. They were inspected from the production server; no layout, contrast, spacing, or hierarchy defect requiring a visual change was found.

## Security result

`npm audit --audit-level=high` reports two vulnerabilities (one moderate and one high) in transitive `postcss`, reached through Next 15.5.29. npm proposes `npm audit fix --force`, which upgrades Next to 16.5.1 and is a breaking change. That upgrade was not applied without a compatibility pass. The finding is exposed in CI as a non-blocking audit step and remains a release gate.

## Known limitations

- The approved source file `reference/portfolio-prototipo.html` is not present in this repository, so the existing composition was preserved.
- The globe remains a procedural graticule with an approximate Sorocaba marker; verified coastlines are not claimed.
- Project case studies intentionally contain no invented metrics or unverified outcomes.
- Full automated accessibility scanning with an external axe dependency was not added; current coverage checks semantic headings, navigation, labels, focus, keyboard controls, contrast tokens, and responsive overflow.
- The original theme implementation uses `dark` and `light` tokens; the evidence names them Electric Blue and Blueprint to match the approved design direction.

## Prototype comparison

The supplied `reference/portfolio-prototipo.html` is now versioned in the repository. A same-viewport render comparison at 1440px confirmed that the prototype and app use the same computed typography: `system-ui, sans-serif`, 15px body text, and a 73.44px/700 H1. The interface labels use the same monospace stack: `ui-monospace, SFMono-Regular, Consolas, monospace`.

The implementation was aligned with the supplied reference where the scaffold had drifted: project SVG diagrams, experience and lab rows, the outlined language control, `● SYS/001`, and keyboard labeling/control for the globe. No external font was introduced because the prototype does not load or embed one.
