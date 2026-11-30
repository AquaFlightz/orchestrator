# AquaFlightz AI Coding System Operating Manual (GH-600T00-A)

This manual explains how to operate and evolve the **Antigravity IDE** Software AI Factory for **AquaFlightz** (`zbackend` + `frontend` + `orchestrator`), structured around the six domains of **Course GH-600T00-A: Developing in Agentic AI Systems**.

---

## 1. Workspace Layout & Version Control

Open `orchestrator`, `zbackend`, and `frontend` together in a multi-root workspace (or open `C:\Users\Lenovo\source\repos\AquaFlightz\orchestrator` alongside the sibling repositories) in Antigravity IDE. `AquaFlightz/` itself remains an unversioned container folder with no tracked or untracked agent config files.

| Directory | Git Repo | Purpose |
| :--- | :--- | :--- |
| `zbackend/` | `AquaFlightz/zbackend` | SAP ABAP Cloud (`ABAP_LANGU_VERSION = 5`) RAP backend (abapGit) + `aquaflightz-backend` plugin |
| `frontend/` | `AquaFlightz/frontend` | SAP Fiori Elements V4 / SAPUI5 TypeScript app + `aquaflightz-frontend` plugin |
| `orchestrator/` | Local Git repo (`orchestrator/.git`) | Cross-repo coordinator rules (`AGENTS.md`), `aquaflightz-orchestrator` plugin, `.agents/plugins.json`, OData handoff state, and this manual |

---

## 2. Domain 1 & 6: Autonomy Matrix & SDLC Gates

| Level | Scope | Examples | Gate / Control |
| :--- | :--- | :--- | :--- |
| **L0 — Read & Audit** | Read-only analysis | `contract-auditor`, `qa-verifier`, `research`, `sap-docs` / `microsoft-learn` lookups | Automatic (no approval) |
| **L1 — Scoped Single-Repo Edit** | Single-repo edits on feature branch | Updating `annotation.xml` or adding a validation in `zbp_r_tbl_suppl_text` | `Stop` hook enforces local validation pass before completion |
| **L2 — Cross-Repo Feature** | `zbackend` + `$metadata` + `frontend` | Adding a new field end-to-end across table, CDS, BDEF, mock `metadata.xml`, and Fiori UI | Mandatory `/plan` artifact + explicit user approval before execution |
| **L3 — Protected / Irreversible** | Trunk/remote mutations & deploys | `git push` to `main`/`master`, `--force`, `git reset --hard`, `gh pr merge`, `fiori deploy`, editing `*.gen.ts` | `PreToolUse` hooks **hard-deny** destructive/trunk actions and **force human confirmation** (`ask`) for pushes/merges |

---

## 3. Domain 2: Tooling & MCP Protocols

Configured MCP servers in `~/.gemini/config/mcp_config.json` are governed by role-specific tool allowlists:
- **`@ui5/mcp-server`**: `fiori-frontend` calls `get_guidelines` before UI5 edits; `qa-verifier` runs `run_ui5_linter` and `run_manifest_validation`.
- **`fiori-mcp`**: Follow the mandatory 3-step workflow (`list_functionality` → `get_functionality_details` → `execute_functionality`).
- **`sap-docs`**: `rap-backend` checks `abap_feature_matrix` and `search` for ABAP Cloud (`ABAP_LANGU_VERSION = 5`) compliance.
- **`microsoft-learn`**: Used for architectural guidance and GH-600 governance patterns.

---

## 4. Domain 3: Memory, State & Drift Prevention

1. **Always-On Memory (`AGENTS.md`)**: Minimal architectural invariants per repo.
2. **Task-Scoped Memory (`.agents/rules/*.md` with `trigger: glob`)**:
   - `zbackend/.agents/rules/rap-abapgit-guardrails.md` loads only when touching `*.asddls`, `*.asbdef`, `*.abap`, `*.asdcls`, `*.srvdsrv`, `*.xml`.
   - `frontend/.agents/rules/fiori-mock-contract.md` loads only when touching `webapp/**/*` or `ui5*.yaml`.
3. **External Contract State (`orchestrator/.agents/state/odata-contract-handoff.md`)**:
   - Anchors the shared `ZAPI_BACKEND_O4` / `ZC_TBL_SUPPL_TEXT` schema between backend and frontend.
   - **Pruning / Reset Rule**: Reset task-specific delta notes whenever a feature branch merges to trunk, keeping only the current canonical schema snapshot.

---

## 5. Domain 5: Daily Multi-Agent Operating SOP

1. **Start with `/plan`**: Describe the feature or fix in Antigravity chat using `/plan`.
2. **Approve the Plan**: Review the generated plan artifact and approve execution.
3. **Execute via Subagents**:
   - Backend work → `rap-backend` (updates `zbackend/src/`, runs `validate-abapgit.mjs`, updates `odata-contract-handoff.md`).
   - Frontend work → `fiori-frontend` (syncs `metadata.xml` & `annotation.xml`, runs `verify-frontend.mjs`).
   - Cross-check → `contract-auditor` runs `check-contract-parity.mjs`.
   - Independent sign-off → `qa-verifier` runs `verify-frontend.mjs --with-mock-probe`, `validate-abapgit.mjs`, and `@ui5/mcp-server` linters.
4. **Review & Merge**: Inspect the Walkthrough artifact and `git diff` in `zbackend` and `frontend`, then create PRs using your PR templates.

---

## 6. Domain 4: Evaluation, Error Analysis & Tuning

Whenever a subagent fails or triggers a retry circuit breaker (max 3 attempts), use the `gh600-eval-tuning` skill to classify the root cause:
1. **Reasoning / Design Error** → Refine `/plan` checklist or `AGENTS.md` invariants.
2. **Tool / MCP Protocol Misuse** → Tighten `tools:` allowlist or clarify `SKILL.md` steps.
3. **Context / Contract Drift** → Update `odata-contract-handoff.md` and run `check-contract-parity.mjs`.
4. **Environment Constraint** → Document boundary (e.g., offline abapGit without live ADT, Windows sandbox local server rules).

> **Planned Future Enhancement (`@abaplint/cli`)**:
> `zbackend` currently uses zero-dependency Node.js static checks (`validate-abapgit.mjs`). When ready for full ABAP Cloud AST linting, add `@abaplint/cli` and `abaplint.json` (already listed in `zbackend/.abapgit.xml` `<IGNORE>`) and append `npx abaplint` to `abapgit-rap-validate/SKILL.md`.
