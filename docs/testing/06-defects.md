# Defect register

Severity describes customer impact. Priority describes repair urgency. Both are QA assessments. Evidence was collected locally on 17 December 2026.

## DEF-01 · TC-16 · Open, awaiting verified profile

**Medium severity · Medium priority.** The social link loses the restaurant destination.

1. GET the home page and locate the footer anchor labelled FORGE on Instagram.
2. Parse the href locally and inspect its hostname and pathname.

**Expected.** The URL identifies the restaurant's Instagram account. **Observed.** `https://instagram.com` has path `/`. The hostname passes but no account is specified. See [baseline](evidence/baseline/newman.xml) and [final](evidence/final/newman.xml).

**Action.** Request a verified restaurant URL from the owner. Replace the footer href, confirm its identity and add an exact path check once approved. Rerun TC-16 and the full suite. This case executed and failed. Only the correction is blocked.

## DEF-02 · TC-19 · Fixed and retested

**Medium severity · Medium priority.** Shared links advertised a missing image.

1. GET the original page, read the og:image metadata and extract its path.
2. GET that path from the same local test server and inspect the status and media type.

**Expected.** HTTP 200 with an image media type. **Observed.** `/images/hero-burger.jpg` returned 404 in the [baseline](evidence/baseline/newman.xml). That file is absent from public/images.

**Resolution.** In src/app/layout.js reference the existing hero photo `/images/4.jpg`. The [regression](evidence/regression/newman.xml) passed TC-19 and TC-17. Keep both the dynamic preview check and the fixed hero asset check. The production domain itself remains unverified.

## DEMO-01 · TC-06 · Deliberate fault, restored

**High potential severity · High priority if real.** On the local testing/price-failure branch, change only the Classic price in MenuSection, rebuild and inspect the price beside the Classic heading. The expected Rs. 650 stayed fixed in Postman. The [mutation report](evidence/mutation/newman.xml) records Rs. 850. Restore the original bytes and rebuild. The [restoration report](evidence/restored/newman.xml) confirms TC-06 passes again. Never publish the altered version. This exercise is excluded from the count of product defects.
