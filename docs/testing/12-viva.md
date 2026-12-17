# Presentation outline and viva

## Slides and speaking points

1. **Automated testing for Forge-res.** Introduce the three members, NUML Faisalabad and the goal of catching mistakes before release.
2. **System under test.** Show the single Next.js page, menu cards and order URLs. Explain why a public frontend can be tested without backend endpoints.
3. **Specification.** Show R1–R6 and 20 original cases. Contrast a price comparison, an encoded ampersand and an expected 404.
4. **Automation.** Explain build → local server → readiness → Newman → Playwright → reports → shutdown. Show the modal and intercepted popup tests.
5. **Baseline.** Show 23/25 and identify the missing preview file and generic Instagram link.
6. **Repair and regression.** Show the one-line metadata repair and 24/25. Explain why an unverified social handle would be misleading.
7. **Controlled failure.** Compare the two TC-06 XML entries. Explain how the expectation stayed constant while the display changed.
8. **Release decision.** Show the workflow conditions and discuss why a 96% pass rate still blocks release. Distinguish local evidence from future hosted evidence.

## Viva questions

**Why use Newman and Playwright?** Newman reads responses and assets efficiently. Playwright executes hydrated JavaScript, clicks, taps and browser navigation.

**Why are there 21 HTTP requests for 20 cases?** TC-19 first fetches the page and then requests the path in og:image. Both belong to one case.

**Why scope a price assertion to a card?** The same price could appear in another card or a script. The heading's adjacent price is the displayed value under test.

**Why test an ampersand?** An unescaped ampersand divides query parameters. Reading the parsed text value catches truncation.

**How do you avoid sending a real order?** Newman parses href strings. Playwright intercepts at browser-context level, including the first popup request, and fulfills it locally.

**Why did TC-20 pass?** A deliberately unknown route must return 404. Returning a successful home page would violate the expected result.

**What distinguishes regression and fault injection?** Regression checks that the repair preserves earlier passes. Fault injection checks whether a known change produces the predicted failure.

**Why is the Instagram case failed rather than blocked?** The supplied URL was observable and violated the stated requirement. The owner must supply the correct replacement.

**How is 96% calculated?** Nineteen HTTP passes plus five browser passes, divided by 25 executed cases. This measures test outcomes, not source coverage.

**What prevents a false green pipeline?** Both child exit codes are checked. Uploading reports cannot cancel an earlier failure. The release steps require success and main.
