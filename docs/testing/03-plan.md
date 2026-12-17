# Test plan and strategy

**Objective.** Detect broken ordering links, incorrect prices, navigation regressions and unavailable public assets before release. The student team runs the suite and records defects. The restaurant owner must confirm business identifiers.

**Entry.** Use the lockfile, Node 24, a supported Chrome or Playwright Chromium installation and an available loopback port. Start from a clean branch and compare the configured number against MenuCard. Record the revision and build result. A missing build or unavailable server blocks execution and must be reported separately.

**Method.** Execute all 20 cases without bailing. Parse HTML elements with Cheerio to avoid matching React script payloads. Compare displayed price siblings inside the named card. Parse query values once, including the encoded ampersand. TC-19 resolves the advertised path against the local origin. Never follow a public preview host. TC-20 is a negative case. All other cases expect HTTP 200.

Playwright runs five independent Chromium-family tests with fresh contexts and one worker. Desktop checks cover navigation, scrolling, modal state and an intercepted popup. A 390 × 844 touch viewport checks mobile state. Service workers are blocked and non-local browser requests are aborted except for a locally fulfilled WhatsApp response. Browser failures retain a screenshot and trace.

**Sequence.** Capture the original baseline, correct documented defects, rerun everything, inject a temporary price error on an isolated branch, restore and rerun. Compare failing IDs and verify every prior pass stays green. Do not change expectations to accommodate a defect.

**Exit.** A release requires a successful build and all 25 tests passing. Count each case once, including TC-19's second request. Pass rate is passed divided by executed cases. Record skips and blocks separately. Investigate every failure using the named assertion, response or browser trace. Retest the individual case and entire suite after changes.
