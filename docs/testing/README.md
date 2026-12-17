# Forge-res | Automated testing with CI/CD

National University of Modern Languages, Faisalabad Campus

Department of Software Engineering · BS Software Engineering

Muhammad Faisal, Syed Najaf Turab and Hussnain Ali · 17 December 2026

**24 of 25 checks passed.** The preview image is repaired. The Instagram link still needs a verified profile. The release gate remains closed.

## Quick start

Use Node 24 from the repository root. Allow npm downloads, the Chromium installer and the existing Next.js Google Fonts build step. Runtime tests use a loopback server.

```sh
npm ci
# Skip this step on Windows with Chrome installed under Program Files
npx playwright install chromium --only-shell
npm run verify
```

The build starts automatically. Keep port 3174 free. The runner prints the two exit codes and stops its server. Expect exit 1 while TC-16 fails. Run `npm run test:postman` or `npm run test:browser` to build and run one suite. Open `reports/html/index.html` after a browser run.

## Reading order

1. [Requirements](02-requirements.md) and [test plan](03-plan.md)
2. [Detailed specification and case results](04-cases.md) and [scenario data](05-scenarios.md)
3. [Defect register](06-defects.md), [baseline](07-baseline.md), [regression](08-regression.md) and [final report](09-final.md)
4. [Pipeline](10-pipeline.md), [instructor demonstration](11-demo.md) and [slides and viva](12-viva.md)

## Scope and architecture

The original Forge-res_20_Test_Cases.docx is kept locally because it contains a private library link. The case matrix and Postman descriptions reproduce its test data, procedures and expected results.

Revision `8e1498d` contains a single public App Router page. The layout supplies fonts and metadata. The page composes Navbar, Hero, Features, MenuSection with MenuCard, ComboBanner, AboutSection, DeliverySection, LocationSection, Footer and FloatingOrderButton. Product data lives in components. Next serves images from `public/images` and handles unknown routes. No application API, database, authentication or prior test suite was found.

Tests cover HTTP responses, server HTML, assets and selected hydrated interactions. External ownership, live map accuracy, message delivery, payments, visual parity across browsers, load and production availability remain outside scope. No live order or third-party navigation is needed.
