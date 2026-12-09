# Engineering Foundation V0.2 / Visual Refinement

Validation date: 2026-12-09
Branch: `feat/visual-refinement`

The approved System Interface composition was preserved. This iteration refines the visual system and content architecture instead of replacing the prototype direction.

## Executed checks

- Node `v24.22.3`, npm `11.19.1`.
- `npm install`: passed; `package-lock.json` generated.
- Installed versions: Next `15.5.29`, React `19.3.1`, React DOM `19.3.1`, TypeScript `5.9.3`, Three `0.179.1`, React Three Fiber `9.8.2`, Drei `10.7.9`, Playwright `1.65.2`.
- `npx playwright install chromium`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed; all four App Router routes generated successfully.
- Production server: started successfully on `127.0.0.1:3000`.
- `PLAYWRIGHT_USE_PROD=1 npm test`: passed, 27/27 tests in Chromium. The matrix covers PT-BR/EN, Electric Blue/Blueprint, 1920×1080, 1440×900, 1280×800, 768×1024 and 390×844, with full-page screenshots in `test-results/`.
- Firefox smoke coverage: passed, 5/5 tests.
- WebKit was installed but could not launch in this container because host libraries (`libgtk-4`, `libgraphene`, `libharfbuzz-icu`, `libmanette`, `libhyphen`, `libGLESv2`) are unavailable. CI installs WebKit with system dependencies and runs the same smoke suite.
- Axe-core: 0 serious/critical violations in the production Chromium suite; landmarks, focus, keyboard interaction, contrast tokens and overflow are covered.
- Lighthouse production sample `/pt`: Performance 0.68, Accessibility 0.96, Best Practices 0.96, SEO 1.00. FCP/LCP ~0.78s, CLS 0.0846. The trace reports substantial main-thread “Other” time from the continuously animated WebGL globe; this remains a performance gate, not a claimed pass.

## Coverage added

`tests/foundation.spec.ts` adds the complete viewport matrix, Electric Blue (`dark`) and Blueprint (`light`) theme checks, PT/EN parity, responsive overflow checks, and GlobeSystem presence, Sorocaba coordinate label, and keyboard-reachable controls. `tests/accessibility.spec.ts` runs Axe-core and checks the document landmarks in both languages.

## Visual and content decisions

- GlobeSystem keeps the approved restrained procedural wireframe appearance, with real Sorocaba coordinates (`23.5015° S / 47.4526° W`), a restrained pulse, label, smooth locate/reset controls, reduced-motion behavior, visibility pausing and a non-WebGL SVG fallback. Geographic data remains available for a future cartographic mode, but is intentionally not rendered in the approved visual mode.
- `MediaPreview` is the media boundary for images, video and pending sources. Empty media remains explicitly marked as pending; no screenshots, metrics or outcomes were invented. AI Fraud Detection is featured, with UniSENAI and FieldOps as secondary work.
- Case-study routes are prepared for source-verified architecture, contribution and results. Experience content keeps the verified prototype material and explicitly marks the missing professional details as a content gap.
- The hero keeps the monumental editorial type and gains a secondary `REQUEST CV` / `SOLICITAR CV` action that routes to contact because no verified CV file was provided.
- Navigation, theme controls, external actions and globe controls use keyboard-visible focus and SVG icons. No external font was introduced: the supplied prototype uses `system-ui, sans-serif` and `ui-monospace, SFMono-Regular, Consolas, monospace`.

Screenshots are generated in `test-results/` by the suite and are ignored from commits to avoid binary churn. They were inspected from the production server; no layout, contrast, spacing, or hierarchy defect requiring a visual change was found.

## Security result

`npm audit --audit-level=high` reports two vulnerabilities (one moderate and one high) in transitive `postcss`, reached through Next 15.5.29. npm proposes `npm audit fix --force`, which upgrades Next to 16.5.1 and is a breaking change. That upgrade was not applied without a compatibility pass. The finding is exposed in CI as a non-blocking audit step and remains a release gate.

## Known limitations

- The approved source file `reference/portfolio-prototipo.html` is not present in this repository, so the existing composition was preserved.
- The globe geometry is now real country-boundary data, but it remains a stylized wireframe rather than a cartographic visualization.
- Project case studies intentionally contain no invented metrics or unverified outcomes.
- Lighthouse and WebKit results are environment-sensitive; the recorded Lighthouse trace needs a follow-up performance pass focused on WebGL scheduling and the missing local WebKit libraries.
- The original theme implementation uses `dark` and `light` tokens; the evidence names them Electric Blue and Blueprint to match the approved design direction.

## Prototype comparison

The supplied `reference/portfolio-prototipo.html` is now versioned in the repository. A same-viewport render comparison at 1440px confirmed that the prototype and app use the same computed typography: `system-ui, sans-serif`, 15px body text, and a 73.44px/700 H1. The interface labels use the same monospace stack: `ui-monospace, SFMono-Regular, Consolas, monospace`.

The implementation was aligned with the supplied reference where the scaffold had drifted: project SVG diagrams, experience and lab rows, the outlined language control, `● SYS/001`, and keyboard labeling/control for the globe. No external font was introduced because the prototype does not load or embed one.
