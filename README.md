# Demos: Playwright test automation portfolio

Each branch in this repository is a self-contained Playwright + TypeScript project
built against a real public website. Together they show how test automation
approaches have changed from project to project: first smoke suites, then Page
Object Model frameworks, then API, accessibility and AI-assisted locator
strategies.

`main` holds only this index. To try a demo, check out its branch:

```bash
git clone https://github.com/josemejias11/demos.git && cd demos
git checkout <branch>
npm install && npx playwright install
npx playwright test
```

## Flagship: `universal-framework`, the Universal Demo Automation project

**[Browse the branch →](https://github.com/josemejias11/demos/tree/universal-framework)**

The most complete project here is a portfolio piece and a working test suite in one:

- **Standard suites:** smoke, API (status codes, headers, assets), accessibility (axe/WCAG), and an interactive showcase with parameterized per-menu tests
- **AI automation framework (`src/`):** a dependency-injection container, *LocatorIntent* resolution of semantic regions, and a self-learning locator knowledge base
- **Observability dashboard:** a zero-dependency local hub that runs suites from the browser, streams their logs live, and shows telemetry, the knowledge base and an intent-locator simulator

## All demos

Newest activity first.

| Branch | Target site | Active | What it shows |
|---|---|---|---|
| [`rpass`](https://github.com/josemejias11/demos/tree/rpass) | resortpass.com | 2025-09 → 2026-11 | Smoke, search, hotel-details and navigation flows, plus global hooks |
| [`bcone`](https://github.com/josemejias11/demos/tree/bcone) | bristlecone.com | 2025-09 → 2026-08 | Homepage, contact, edge cases, mobile and performance; test plan and execution report; Vitest unit tests |
| [`universal-framework`](https://github.com/josemejias11/demos/tree/universal-framework) | generic (any site) | 2025-09 → 2026-06 | **Flagship:** see above |
| [`msd-com`](https://github.com/josemejias11/demos/tree/msd-com) | msd.com | 2026-01 → 2026-02 | E2E, API and accessibility with the Page Object Model |
| [`expe`](https://github.com/josemejias11/demos/tree/expe) | experian.com | 2025-09 → 2025-11 | Smoke, navigation, site validation and SEO checks |
| [`jbs-dev`](https://github.com/josemejias11/demos/tree/jbs-dev) | jbs.dev | 2025-09 → 2025-11 | Smoke, API and accessibility, driven by a site config |
| [`plan-a`](https://github.com/josemejias11/demos/tree/plan-a) | planatechnologies.com | 2025-09 → 2025-10 | Broad coverage: forms, responsive, SEO, a11y, interactions; test plan |
| [`jobsity-com`](https://github.com/josemejias11/demos/tree/jobsity-com) | jobsity.com | 2025-09 → 2025-10 | Page objects, keyboard a11y, positive flows, API |
| [`svitla`](https://github.com/josemejias11/demos/tree/svitla) | svitla.com | 2025-09 | Hero, navigation, industry tabs, footer and performance |
| [`infinite`](https://github.com/josemejias11/demos/tree/infinite) | infinite.com | 2025-09 | Smoke, content, navigation and performance; written test strategy |
| [`testlio`](https://github.com/josemejias11/demos/tree/testlio) | testlio.com | 2025-09 | Auth (rate-limit handling demo, fully mocked), contact, cross-browser and framework checks |

## Conventions

- Every branch is independent: it has its own `package.json`, Playwright config and README.
- Generated output (`node_modules/`, `test-results/`, `playwright-report/`) is never committed.
