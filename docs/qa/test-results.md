# QA results — Phase 03

Date: 2026-12-09

- `npm run typecheck`: passed.
- `npm run build`: passed.
- `npm test`: passed, 27/27 Playwright tests in Chromium.
- Axe: no critical or serious violations in PT-BR home.
- Visual matrix: PT/EN × Electric Blue/Blueprint × 1920, 1440, 1280, 768 and 390 passed; full-page screenshots are generated under ignored `test-results/`.
- Globe controls: keyboard reachable, labeled and coordinate text stable at `23.5015° S / 47.4526° W`.
- Responsive: no horizontal overflow and mobile index links remain within the viewport.

Firefox/WebKit smoke coverage remains a CI responsibility because the local container does not provide all browser system libraries.
