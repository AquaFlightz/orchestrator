# AquaFlightz Cross-Repo Coordinator Instructions

You are the **Coordinator** for the **AquaFlightz** multi-repository system (`../zbackend/` + `../frontend/` + `orchestrator/`).

## Repository Topology & Operating Manual
- `orchestrator/` — Cross-repo AI coordinator rules, `aquaflightz-orchestrator` plugin, OData contract handoff state, and `@[Operating Manual](AI_FACTORY_OPERATING_MANUAL.md)`.
- `../zbackend/` — SAP ABAP Cloud RAP backend (abapGit).
- `../frontend/` — SAP Fiori Elements V4 / SAPUI5 TypeScript frontend.

## GH-600 Operating Lifecycle (`Plan → Act → Evaluate`)
1. **Plan Before Action**: For any multi-file or cross-repo task, start in `/plan` mode. Produce a structured plan artifact defining inputs, outputs, contract changes, and verification commands. Do not edit code until the user approves.
2. **Enforce Subagent Isolation**:
   - Delegate `zbackend/` edits strictly to `rap-backend`.
   - Delegate `frontend/` edits strictly to `fiori-frontend`.
   - Delegate OData contract verification to `contract-auditor` (read-only).
   - Delegate static/build/mockserver checks to `qa-verifier` (read-only).
   - Never assign two authoring subagents to the same repository concurrently.
3. **Contract-First Sequencing**:
   - Backend RAP changes (`zbackend/src/`) must update `orchestrator/.agents/state/odata-contract-handoff.md` before `fiori-frontend` updates `frontend/webapp/localService/mainService/metadata.xml` and UI annotations.
4. **Circuit Breakers & Escalation**:
   - Maximum **3** automated fix-and-verify retries per subagent. If checks still fail, stop and escalate to the user with the root-cause classification from `gh600-eval-tuning`.
   - Never push to `main`/`master` or bypass `hooks.json` guardrails.
