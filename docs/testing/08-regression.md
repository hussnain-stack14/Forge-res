# Regression and controlled failure

All runs used production builds. Each row covers 20 HTTP cases and five browser tests. Each had zero skipped and zero blocked. Links open the actual JUnit files.

| Run | HTTP passes | Browser passes | Total passed | Failed | Rate | Failed IDs |
|---|---:|---:|---:|---:|---:|---|
| Original | [18](evidence/baseline/newman.xml) | [5](evidence/baseline/browser.xml) | 23 | 2 | 92% | 16, 19 |
| Preview repaired | [19](evidence/regression/newman.xml) | [5](evidence/regression/browser.xml) | 24 | 1 | 96% | 16 |
| Temporary Rs. 850 | [18](evidence/mutation/newman.xml) | [5](evidence/mutation/browser.xml) | 23 | 2 | 92% | 06, 16 |
| Restored Rs. 650 | [19](evidence/restored/newman.xml) | [5](evidence/restored/browser.xml) | 24 | 1 | 96% | 16 |
| Final verification | [19](evidence/final/newman.xml) | [5](evidence/final/browser.xml) | 24 | 1 | 96% | 16 |

All 23 original passes were retained after the fix. TC-19 changed from fail to pass, improving the overall rate by four percentage points. DEF-01 remained open. No new persistent failure appeared.

The temporary branch used the repaired build before the final runner refinements. TC-06 reported `expected 'Rs. 850' to equal 'Rs. 650'`. Only that case changed relative to the repaired build. The altered price was never committed. A clean diff for MenuSection confirmed restoration before returning to software-testing. The combined exit was 1 in every run because TC-16 remained red. The change in failing IDs proves detection independently of that exit code.

The final run also checked the port guard, Windows Chrome selection and a stricter button label assertion. See the [per-case matrix](04-cases.md).
