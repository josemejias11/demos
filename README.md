# Experian — Playwright Demo

Target site: https://www.experian.com · Part of the [demos portfolio](https://github.com/josemejias11/demos).

Playwright + TypeScript checks against experian.com:

- `tests/experian/specs/smoke.spec.ts`: the core pages load and render
- `tests/experian/specs/quick-nav-test.spec.ts`: the main navigation works
- `tests/experian/specs/site-validation.spec.ts`: structure and content validation
- `tests/experian/specs/seo.spec.ts`: SEO metadata (titles, descriptions, canonical links)

## Run

```bash
npm install
npx playwright install
npx playwright test
```
