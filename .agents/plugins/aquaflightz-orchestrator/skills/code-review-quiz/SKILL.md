---
name: code-review-quiz
description: >-
  Generates a structured knowledge-reinforcement quiz grounded in the active
  codebase and foundational concepts from SAP C_ABAPD, SAP C_FIORID, and
  Microsoft GH-600 while the user waits for long-running tasks or reviews
  AI-generated code. Keeps questions and answers in strictly separated sections,
  balances pure theory with situational scenarios, and calibrates difficulty on
  course concepts rather than answer-format constraints.
---

# Code Review & Course Knowledge Quiz

Use this skill when the user wants to reinforce their understanding of the codebase alongside **SAP C_ABAPD** (ABAP Cloud & RAP), **SAP C_FIORID** (SAP Fiori Elements V4 / SAPUI5), and **Microsoft GH-600** (Developing in Agentic AI Systems)—especially while waiting on background tasks or reviewing AI-generated code.

## Core Principles

1. **Ground in Real Codebase Evidence**:
   - Before writing questions, read or reference actual files, symbols, annotations, configs, and workflows from the active workspace (or recent AI-generated changes).
   - Never invent file paths, CDS entities, BDEF clauses, UI5 settings, or agent rules.
2. **Strict Section Separation**:
   - Place **all questions** in a dedicated `## Questions` section first.
   - Place **all answers and explanations** in a separate `## Answers & Explanations` section below a clear horizontal divider (`---`) so the user can think through the questions without spoilers.
   - Do **not** embed hints or parenthetical clues in the questions that give away the answer.
3. **Balanced Question Mix (Theory + Situational)**:
   - Include both:
     - **Foundational Theory (`[Theory]`)**: Conceptual questions about course mechanics, architectural invariants, contracts, or lifecycle rules.
     - **Situational / Code-Review Scenarios (`[Scenario]`)**: Realistic debugging, design, or AI-output review situations anchored to concrete files in the workspace.
4. **Concept-Driven Difficulty (Not Format-Driven)**:
   - Difficulty MUST come from the **depth and interplay of C_ABAPD, C_FIORID, and GH-600 concepts** (e.g., RAP strictness vs projection rules, OData V4 metadata/mock parity, agentic autonomy gates, context drift, and circuit breakers).
   - Never create artificial difficulty through rigid expected answer formats, nitpicky wording traps, or syntax trivia. Explicitly let the user answer in free-form prose or brief bullet points.

## Workflow

1. **Determine Scope**:
   - Check which repositories/areas are in scope (`zbackend` for `C_ABAPD`, `frontend` for `C_FIORID`, `orchestrator`/agent configs for `GH-600`, or all three when reviewing a full-stack workspace like `AquaFlightz`).
   - Default to **6 questions** total (2 per course: 1 `[Theory]` + 1 `[Scenario]`) unless the user asks for a different count, difficulty level, or single-course focus.
2. **Inspect Target Artifacts**:
   - Read the relevant source files, diffs, or generated outputs so every scenario cites exact file paths and real symbols.
3. **Draft `## Questions`**:
   - Group or tag each question with its course (`C_ABAPD`, `C_FIORID`, or `GH-600`) and type (`[Theory]` or `[Scenario]`).
   - Keep prompts crisp, unambiguous, and open to natural-language explanation.
4. **Draft `## Answers & Explanations` (Separate Section)**:
   - Provide a clear divider (`---`) and optional `<details>` spoiler block or clearly headed section.
   - For each question:
     - Give the core answer directly.
     - Explain the underlying principle and why common mistakes fail.
     - Link to the exact workspace file(s) (`file:///...`) that demonstrate or enforce the concept.
5. **Follow-Up Invitation**:
   - Invite the user to reply with their own answers (if they want grading/discussion) or request harder follow-up scenarios on a specific topic.
