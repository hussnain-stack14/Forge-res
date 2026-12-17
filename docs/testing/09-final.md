# Final testing report · 17 December 2026

**Release decision — hold.** The build succeeded and ESLint passed. The default `npm run verify` returned 1. [Newman](evidence/final/newman.xml) passed 19/20 (95%) and [Playwright](evidence/final/browser.xml) passed 5/5 (100%). Combined results were 24 passed, 1 failed, 0 skipped and 0 blocked out of 25 (96%). The runner stopped the local server.

**Findings.** One of two baseline defects was fixed. TC-19 now retrieves an image. TC-16 still fails because the account is unknown. The isolated price demonstration detected the intended failure and left no price change. All checked interactions passed, including menu dismissal and mobile selection. No browser failure occurred, so no failure screenshot or trace was expected.

**Evidence.** The [regression table](08-regression.md) links the five pairs of JUnit files. Local raw JSON and HTML reports are regenerated in reports/. The browser checks used installed Chrome on Windows. CI targets Playwright Chromium on Linux. Actionlint validated the workflow locally. A hosted Actions run, release packaging and production deployment have not been performed.

**Reproducibility.** A separate clean installation with npm ci reproduced the same 24 passes and TC-16 failure. The optional Chromium shell download encountered repeated connection resets. The Windows runs used installed Chrome throughout.

**Next decision.** Obtain the verified account, repair DEF-01 and repeat all tests. Require a successful hosted run before approving release. The results cover the specified local behavior only.
