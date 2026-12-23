# Baseline execution · 17 December 2026

The website source remained at `8e1498d` for this run. Testing files and dependencies had been added locally. The production build succeeded on Windows with Node 24.18.0, npm 11.16.0, Next.js 16.3.4, Newman 6.2.3, Playwright 1.66.0 and Chrome 158. The server listened on 127.0.0.1 port 3174.

| Evidence | Passed | Failed | Skipped | Blocked | Pass rate |
|---|---:|---:|---:|---:|---:|
| [Newman](evidence/baseline/newman.xml) | 18 | 2 | 0 | 0 | 90% |
| [Playwright](evidence/baseline/browser.xml) | 5 | 0 | 0 | 0 | 100% |
| Total | 23 | 2 | 0 | 0 | 92% |

Newman exited 1. TC-16 found the Instagram root and TC-19 received 404 for the preview. The expected 404 in TC-20 passed. Playwright ran after the HTTP failures and exited 0. The combined command exited 1. Both failures were investigated before changing site functionality. See the [defect register](06-defects.md).
