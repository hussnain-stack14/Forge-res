# Forge-res live CI demonstration

23 December 2026

The starting point is the tested head of PR #1. A new draft PR #2 targeted software-testing. Opening it triggered the fault run. The correction push triggered the second run automatically. Both runs failed verification because TC-16 remains open.

TC-06 compares the displayed Forge Classic price with Rs. 650. The only application change in the first experiment was the price. It became Rs. 850 and the assertion failed. Restoring the original value recovered one pass, a gain of four percentage points. All five browser tests passed in every run.

GitHub checked out the PR merge revision on Ubuntu, installed Node 24, locked packages and Chromium, ran lint and built Next.js. The server responded on 127.0.0.1:3174. Newman returned 1, Playwright returned 0 and verification returned 1. The always() upload step preserved test-reports. Both release steps require success on main outside a pull request. The demonstration verified the skip path only.

Vercel tracks main for production. A preview for 551b353 shows that Git integration can deploy independently of the failing workflow. The demo branch disables Git deployments through vercel.json and refuses a Vercel build for that branch in next.config.mjs. Production remained at 8e1498d. Neither price commit created a deployment.

Proposed change requiring owner approval. Protect main and require verify. Disable independent Git production publication before enabling a deploy job. Require needs: verify and a successful push to main. Restrict secrets to a protected production environment. Check that the approved SHA is still current. Stage the exact revision and smoke test it before promotion. Record the deployment ID and previous release for rollback. Validate the failure path in staging. Keep manual approval for continuous delivery. Removing the approval after authorization would enable continuous deployment.

## Instructor walkthrough

1. Open PR #2 and show its base branch and two price commits. Open the fault commit diff because the final branch diff contains only safeguards.

2. Open the fault run and its job log. Find TC-06 and compare the observed Rs. 850 with the unchanged expected Rs. 650. Show the second failure, TC-16.

3. Open the correction run. Find the TC-06 pass, five browser passes and the remaining Instagram failure. Show the uploaded reports and skipped release steps.

4. Open the local comparison page and follow each detailed report. Explain why a 96% result still fails the release rule.

https://github.com/hussnain-stack14/Forge-res/pull/2

## Starting point

551b3539285d39ff479846cf890f220f72146c17

https://github.com/hussnain-stack14/Forge-res/actions/runs/51361291815

24/25 (96%). Failed cases: TC-16.

baseline.zip

## Incorrect price

cf4281d534ad3680e160330bd32189ab38a0c616

https://github.com/hussnain-stack14/Forge-res/actions/runs/51369732064

23/25 (92%). Failed cases: TC-06, TC-16.

https://github.com/hussnain-stack14/Forge-res/actions/runs/51369732064/artifacts/17678226642

## Correction

61dee5c56428197e4616989f8567e14d457284b4

https://github.com/hussnain-stack14/Forge-res/actions/runs/51370360804

24/25 (96%). Failed cases: TC-16.

https://github.com/hussnain-stack14/Forge-res/actions/runs/51370360804/artifacts/17679151491