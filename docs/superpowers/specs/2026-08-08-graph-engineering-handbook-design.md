# Graph Engineering Handbook Design

## Purpose

Create a standalone, evidence-led HTML handbook that teaches a product builder how to decide whether an application needs graph engineering, design a safe graph, define agents and skills, connect web and mobile clients, and validate the system before release.

The handbook treats **graph engineering** primarily as engineering executable control-flow graphs for agentic applications: explicit state, nodes, edges, routing, bounded loops, subgraphs, tools, approvals, persistence, and evaluation. Knowledge graphs and GraphRAG are covered separately as data/context graphs so the two meanings are not conflated.

## Audience

- A technically capable founder or application developer.
- Comfortable with TypeScript, APIs, mobile/web clients, and databases.
- New to production-grade agent orchestration and looking for a repeatable process rather than a framework catalog.

## Core Outcome

After reading the handbook, the user can:

1. Decide whether deterministic code, one model call, a single agent, a fixed workflow, or a graph is the right abstraction.
2. Select a framework using explicit requirements rather than popularity.
3. write typed contracts for state, agents, nodes, edges, tools, and skills.
4. Build a server-owned graph that safely serves both web and mobile clients.
5. Add persistence, human approvals, idempotency, traces, and evaluations.
6. Promote complexity only when evidence justifies it.

## Product Register

This is a research handbook, not a marketing page. The visual register is editorial and technical: warm paper background, ink-forward typography, one restrained amber accent, dense but readable tables, small evidence labels, and diagram-like process bands. The page should feel like a field manual that can be read, searched, printed, and used beside an editor.

## Information Architecture

1. **Cover and executive answer** — definition, date, scope, and the honest answer that no universal perfect configuration exists.
2. **Decision ladder** — deterministic code through durable orchestration, with promotion thresholds.
3. **What practitioners are doing** — synthesized signals from Reddit, X, and LinkedIn, clearly labeled as practitioner evidence rather than authoritative fact.
4. **Reference architecture** — a server-owned graph runtime between web/mobile clients and external systems.
5. **Golden-path configuration** — Next.js, Expo, LangGraph.js, Postgres, object storage, OpenTelemetry, and optional LangSmith; Mastra and Python LangGraph alternatives.
6. **Graph design process** — problem framing, state, nodes, edges, side effects, persistence, evaluations, and deployment.
7. **Reusable contracts** — copyable manifests for graphs, agents, nodes, edges, tools, and Agent Skills.
8. **Topology catalog** — chain, router, fan-out/fan-in, evaluator loop, orchestrator-workers, approval gate, and saga/compensation.
9. **Framework matrix** — LangGraph, Mastra, OpenAI Agents SDK, Google ADK, CrewAI, AutoGen GraphFlow, PydanticAI Graph, and Temporal.
10. **Mobile/web blueprint** — authenticated BFF, streaming events, resumable runs, UI projections, and secret isolation.
11. **Worked examples** — a web research workspace and a mobile field-service assistant.
12. **Validation gates** — contract, route, trajectory, adversarial, replay, latency, cost, and online evaluation.
13. **Security and failure playbook** — least agency, memory poisoning, approvals, retries, and fail-closed behavior.
14. **Knowledge graph appendix** — when GraphRAG is additive and when it is needless complexity.
15. **Evidence ledger** — primary/vendor/research/practitioner sources with dates, confidence, and direct links.

## Recommended Configuration

The handbook recommends a conservative default, not a universal optimum:

- **Clients:** Next.js for web and Expo/React Native for mobile.
- **Boundary:** authenticated server/BFF; clients never hold model-provider secrets or directly invoke consequential tools.
- **Orchestrator:** LangGraph.js as the default explicit graph runtime; Mastra for a more integrated TypeScript-first developer experience; Python LangGraph when Python/ML dependencies dominate.
- **State:** typed, minimal graph state; Postgres for application records and durable checkpoints; object storage for large artifacts.
- **Agents:** one agent until roles genuinely differ by context, tools, permissions, evaluation criteria, or parallelism. Nodes are not automatically agents.
- **Skills:** versioned Agent Skills directories with short `SKILL.md` instructions and optional scripts, references, and assets; vetted as privileged instructions.
- **Observability:** OpenTelemetry conventions as the portable baseline; vendor tooling optional.
- **Safety:** allowlisted tools, least privilege, explicit budgets, bounded loops, human approval for consequential writes, idempotency keys, audit events, and compensation where possible.
- **Evaluation:** offline datasets plus online sampling; outcome, route, trajectory, security, resume/replay, latency, and cost checks.
- **Escalation:** Temporal only when cross-service, long-lived, or high-consequence durability exceeds the graph runtime's checkpoint model.

## Interaction and Usability

- Sticky desktop contents rail and compact mobile section picker.
- Search that filters navigation and highlights matching sections.
- Copy buttons for each reusable template.
- Expand/collapse controls for evidence and framework details.
- A checklist stored locally in the browser for the build process.
- Print stylesheet that removes controls and preserves URLs/source labels.
- Skip link, semantic landmarks, visible focus states, sufficient contrast, and reduced-motion support.

## Evidence Rules

- Every material factual claim receives a direct source link nearby.
- Official documentation is preferred for framework capabilities.
- Research claims include scope and limitations.
- Social posts are labeled “practitioner signal” and never used alone to establish capability or safety.
- Vendor claims are labeled and cross-checked where practical.
- Current but unstable facts—experimental status, deprecation, shutdown dates—show an “as of 2026-08-08” marker.
- The evidence ledger records source type, publication/updated date when available, access date, and how the source was used.

## Visual System

- Fonts: system serif for editorial headings and system sans/monospace for interface and contracts; no external font dependency.
- Colors: `--paper`, `--paper-raised`, `--ink`, `--ink-muted`, `--line`, `--accent`, `--accent-soft`, `--good`, `--warn`, `--danger`.
- Layout: 72rem reading canvas, 16rem contents rail on wide screens, single column below 900px.
- Components: evidence chip, callout, comparison table, topology strip, contract block, checklist row, source entry.
- Motion: short opacity/position transitions only; disabled under `prefers-reduced-motion`.

## Non-Goals

- Building a runtime framework or deploying an application.
- Claiming one framework is objectively best for every team.
- Treating social-media consensus as proof.
- Recommending the deprecated OpenAI Agent Builder as a long-term core.
- Adding a knowledge graph by default.
- Creating one agent per node or using multiple orchestration owners.

## Acceptance Criteria

- The artifact is a self-contained `index.html` with no production dependency or network requirement beyond opening source links.
- It includes the complete process, golden path, alternatives, contracts, examples, security rules, evaluation gates, and evidence ledger.
- Reddit, X, and LinkedIn sources appear with direct links and practitioner-signal labels.
- Official OpenAI, Anthropic, Google, LangGraph, Mastra, Microsoft, CrewAI, Temporal, OpenTelemetry, OWASP, Expo, Next.js, and GraphRAG sources are represented where relevant.
- All internal navigation targets resolve; all external links are HTTPS; duplicate IDs are rejected.
- Desktop and mobile screenshots show no horizontal overflow, clipped controls, or unreadable tables.
- The page remains useful with JavaScript disabled; JavaScript adds search, copy, disclosure, and checklist persistence.
