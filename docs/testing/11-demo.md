# Instructor demonstration

## Five-minute walkthrough

1. Show the Word specification and the [case matrix](04-cases.md). Compare TC-06's displayed price with TC-10's decoded order text.
2. In the repository root run `npm run verify`. Explain the production build and readiness check. Show the 20 named HTTP cases, including TC-19's additional local request. Explain why TC-20's HTTP 404 passes.
3. Point out that the five browser checks still run after Newman fails. In PowerShell show `$LASTEXITCODE` immediately after verification. It should be 1 while TC-16 is unresolved.
4. Open `reports/html/index.html`. Show the mobile drawer and full-menu test names. In tests/browser/restaurant.spec.mjs point out the local popup stub. Do not follow a real order link.
5. Compare [baseline](evidence/baseline/newman.xml) and [regression](evidence/regression/newman.xml). Search for TC-19 and show the repaired metadata. Explain why the team left the Instagram test red.
6. Compare [mutation](evidence/mutation/newman.xml) and [restoration](evidence/restored/newman.xml). Search for TC-06. Show the Rs. 850 mismatch and subsequent pass.
7. Open the workflow and identify the always-run reports step and successful-main release condition. Describe hosted execution as pending.

## Optional live reproduction

Use only a clean checkout on software-testing. On this Windows machine Git reported mismatched ownership. The following session-only helper trusts just this repository for the listed commands, without editing global configuration.

```powershell
function Invoke-ForgeGit { git -c safe.directory=D:/freelancer/forge @args }
Invoke-ForgeGit status --short --branch
Invoke-ForgeGit switch -c demo-price-live
```

Stop if the working tree is dirty or the switch fails. In src/components/MenuSection.jsx change the first Classic price from Rs. 650 to Rs. 850. Keep the collection unchanged. Run `npm run verify` and show TC-06 and TC-16. Copy reports/newman.xml to reports/live-mutation.xml before rerunning.

Undo only your price edit. Confirm `Invoke-ForgeGit diff -- src/components/MenuSection.jsx` is empty. Run `Invoke-ForgeGit switch software-testing` and `npm run verify`. Confirm TC-06 passes. Never commit or push the edited price. Use the saved evidence for repeat presentations.

## Manual inspection

Run `npm run build` then `npm start`. Open http://127.0.0.1:3000/ to inspect the site. To keep third-party requests blocked, use the automated browser suite instead of opening the live map. Stop the manual server with Ctrl+C. For Postman use the local environment described in [scenarios](05-scenarios.md).
