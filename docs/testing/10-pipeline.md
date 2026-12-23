# CI/CD pipeline

[Workflow](../../.github/workflows/ci-cd.yml) · [runner](../../scripts/verify.mjs) · [browser settings](../../playwright.config.mjs)

## Execution

1. A push to main, a pull request opened, updated, edited, reopened or marked ready, or a manual dispatch starts the verify job. Repository contents permission is read-only.
2. [Checkout](https://github.com/actions/checkout/releases/tag/v7.0.1) and [setup-node](https://github.com/actions/setup-node/releases/tag/v7.2.0) use v7. Node 24 runs `npm ci` and installs the Chromium headless shell with Linux dependencies.
3. `npm run build` creates the production build. The runner checks port 3174, starts Next on loopback and polls for HTTP 200 with the home marker. A startup error fails the job.
4. Newman runs the v2.1 collection without redirects. Playwright runs even after a nonzero Newman result. A failure from either suite sets the combined exit to 1. The runner terminates the server in a finally block.
5. [Upload-artifact](https://github.com/actions/upload-artifact/releases/tag/v7.0.2) runs with `always()` to preserve available reports. A failed build may leave no test output.
6. Only a successful non-PR run on main can package the tested .next build, public files, manifests and Next config as forge-release.tar.gz. The build cache is excluded. Use a compatible Node/Linux environment, extract the archive, run `npm ci` and then `npm start`. This is a build artifact, not a production deployment.

## Reading reports

Newman prints CLI details and writes reports/newman.json and reports/newman.xml. Its JSON includes response bodies and can be large. Playwright writes reports/browser.json, reports/browser.xml and reports/html/index.html. On browser failure inspect reports/browser-results for screenshots and trace.zip. Open a trace with `npx playwright show-trace <path-to-trace.zip>`. Reports are ignored by Git except the intentionally archived JUnit snapshots under docs/testing/evidence.

## Deployment boundary

No vercel.json, linked .vercel directory or pre-existing deployment workflow was present. The Next config enables React Compiler. Vercel dashboard settings and the production branch were not verified. Git integration may deploy independently of this workflow. See [Vercel for GitHub](https://vercel.com/docs/git/vercel-for-github).

With owner approval, protect main, disallow direct pushes and require verify before merge. For a gate on the exact production commit, configure Vercel to avoid independent automatic production deployment and run an approved production deployment job only after verify succeeds on main. Scope deployment credentials to a protected environment, never pull requests. Confirm the deployed commit and test rollback in a nonproduction environment first. No production settings or secrets were changed.

Actionlint 1.7.12 returned 0 locally. Hosted execution and artifact upload require an approved push and a matching event. Current TC-16 failure should prevent release.

## Current verification and proposed production gate

CI runs lint and npm run verify. Open reports/index.html in the extracted test-reports archive. The dashboard reads fresh JSON, groups requests by case and compares outcomes with baseline JUnit. Missing results count as blocked. A failed build or suite returns a failing exit code.

GitHub deployment history identifies vercel[bot] production deployments for 8e1498d and e0c41ec before this workflow existed on main. The proposed workflow cannot enforce a Vercel gate by itself.

After owner approval, require verify on protected main, disable independent production publication in Vercel, and test the following design in staging. Add a separate production job with needs: verify, if: success() && github.event_name == 'push' && github.ref == 'refs/heads/main', and environment: production. Require environment reviewers, restrict credentials to that environment and check that the approved SHA is still the main tip. Stage that revision, smoke test it, then promote only the tested deployment. Record its URL and SHA and retain the previous deployment for rollback. Prove a failing staging check prevents promotion before enabling production.

CI verifies changes. Continuous delivery makes a passing main build available for approval. Continuous deployment would promote automatically after all checks. This workflow only packages the release.
