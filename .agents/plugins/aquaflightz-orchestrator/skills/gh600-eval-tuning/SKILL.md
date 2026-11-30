---
name: gh600-eval-tuning
description: >-
  Structured failure analysis and agent tuning workflow based on GH-600 Domain 4.
  Use when a subagent hits a retry limit, exhibits context drift, or fails verification.
---

# GH-600 Error Analysis & Agent Tuning

## 1. Root-Cause Classification
Classify every agent failure into one of four categories:
1. **Reasoning / Design Error**: Agent misunderstood requirements, RAP layering, or Fiori annotations.
2. **Tool / MCP Protocol Misuse**: Skipped `get_guidelines` or `fiori-mcp` 3-step workflow, or used an unpermitted command.
3. **Context / Contract Drift**: `frontend` edited against stale `metadata.xml` or forgot `odata-contract-handoff.md`.
4. **Environment Constraint**: Offline abapGit without live SAP ADT, Windows sandbox networking, or missing CLI tool.

## 2. Failure Record Template
```markdown
- **Task / Branch**:
- **Subagent**:
- **Failure Category**: [Reasoning | Tool Misuse | Context Drift | Environment]
- **Evidence**: (command output / hook denial / lint error)
- **Remediation**: (targeted edit to `AGENTS.md`, `rules/*.md`, `SKILL.md`, or `tools:`)
```

## 3. Tuning Action
Apply the smallest targeted update to the owning `AGENTS.md`, `rules/*.md`, or `SKILL.md`, then re-run `validate-abapgit.mjs` / `verify-frontend.mjs` / `check-contract-parity.mjs` to confirm the fix.
