---
name: cross-repo-feature
description: >-
  End-to-end GH-600 workflow for coordinating full-stack features across zbackend
  (SAP RAP) and frontend (SAP Fiori Elements V4) with plan gates, contract handoffs,
  and independent QA verification.
---

# Cross-Repo Feature Orchestration (`Plan → Act → Evaluate`)

## Steps

1. **Plan & Contract Design**:
   - Confirm git branches in `zbackend` and `frontend` are feature branches (never `main`/`master`).
   - Author a structured `/plan` detailing `zbackend` RAP changes, OData `$metadata` delta, and `frontend` UI/annotation changes.
   - Wait for explicit user approval.
2. **Backend Execution**:
   - Invoke `rap-backend` to implement `zbackend/src/` changes and run `validate-abapgit.mjs`.
   - Record the updated OData schema in `orchestrator/.agents/state/odata-contract-handoff.md`.
3. **Frontend Execution**:
   - Invoke `fiori-frontend` to sync `frontend/webapp/localService/mainService/metadata.xml`, update `annotation.xml`/`manifest.json`/TS, and run `verify-frontend.mjs`.
4. **Independent Verification (Parallel Fan-Out)**:
   - Invoke `contract-auditor` (`check-contract-parity.mjs`).
   - Invoke `qa-verifier` (`verify-frontend.mjs --with-mock-probe` + `validate-abapgit.mjs` + `@ui5/mcp-server` linters).
5. **Escalate or Complete**:
   - If any check fails after 3 retries, escalate using `gh600-eval-tuning`.
   - When all checks pass, present the Walkthrough artifact to the user for PR review.
