---
name: deploy
description: Deploy the app to staging. Runs all tests, builds the production bundle, then pushes the current commit to the staging branch on origin.
disable-model-invocation: true
---

# Deploy to staging

Run these steps in order. If any step fails, stop, show the error output, and do not continue to the next step.

## 1. Check the working tree

Run `git status --porcelain`. If there are uncommitted changes, stop and tell the user: staging should only get committed code. Ask whether to commit first or abort.

## 2. Run all tests

- If `package.json` has a `test` script, run `npm test`. All tests must pass.
- If there is no `test` script, tell the user the project has no tests yet and ask whether to continue without them. Do not treat a missing test suite as a pass.
- Also run `npm run lint`. Lint errors block the deploy.

## 3. Build the production bundle

Run `npm run build`. It must finish without errors. Warnings (such as the chunk-size warning) do not block the deploy, but mention them in the report.

## 4. Push to staging

Staging is the `staging` branch on `origin`.

- Show the user the commit being deployed (`git log -1 --oneline`) and confirm before pushing.
- Push the current commit: `git push origin HEAD:staging`.
- If the push is rejected as non-fast-forward, stop and report it. Never force-push to staging without the user's explicit approval.

## 5. Report

Summarize: the commit deployed, test and lint results, build result (with any warnings), and the push result.
