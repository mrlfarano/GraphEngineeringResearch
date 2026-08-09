# Graph Engineering Handbook Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and verify a self-contained, responsive HTML research handbook that teaches evidence-led graph engineering for web and mobile applications.

**Architecture:** One semantic `index.html` contains the full research document, visual system, and progressive enhancement script so it can be opened locally without a build. A dependency-free Node verification script parses the artifact for structural, citation, accessibility, and content invariants; browser QA validates rendering at desktop and mobile sizes.

**Tech Stack:** HTML5, CSS custom properties, vanilla JavaScript, Node.js built-ins, Chrome browser QA.

## Global Constraints

- Interpret graph engineering as executable agent-workflow graphs; keep knowledge graphs/GraphRAG in a clearly separated appendix.
- Produce a standalone HTML artifact with no production dependencies.
- Label social-media material as practitioner signals, not authoritative evidence.
- Use direct HTTPS links for material factual claims.
- Recommend one conservative default while showing explicit promotion thresholds and alternatives.
- Keep model/provider credentials and consequential tools on an authenticated server boundary.
- Preserve usability without JavaScript; enhancement code may add search, copy, disclosures, and local checklist state.
- Meet responsive, keyboard, reduced-motion, and print requirements from the design spec.

---

### Task 1: Structural Verification Harness

**Files:**
- Create: `tests/verify-handbook.mjs`
- Test: `tests/verify-handbook.mjs`

**Interfaces:**
- Consumes: `/index.html` once created.
- Produces: a non-zero exit code plus named assertion failures, or `Verified handbook: N assertions passed`.

- [ ] **Step 1: Write the failing structural verification script**

Create a Node script using `node:fs`, `node:path`, and `node:assert/strict`. It must assert that `index.html` exists; has one `main`, one `h1`, a skip link, viewport metadata, a print stylesheet, reduced-motion CSS, and section IDs for `answer`, `decision-ladder`, `social-pulse`, `architecture`, `golden-path`, `process`, `contracts`, `topologies`, `frameworks`, `mobile-web`, `examples`, `validation`, `security`, `knowledge-graphs`, and `sources`. Extract every `id` and reject duplicates. Extract same-page anchors and reject missing targets. Extract external `href` values and reject non-HTTPS URLs. Assert direct links exist for `reddit.com`, `x.com`, `linkedin.com`, `anthropic.com`, `openai.com`, `langchain.com`, `mastra.ai`, `adk.dev`, `opentelemetry.io`, `owasp.org`, `expo.dev`, and `nextjs.org`. Assert the strings `practitioner signal`, `as of 2026-08-08`, `Agent Skills`, `idempotency`, `human approval`, `OpenAI Agent Builder`, `2026-11-30`, and `GraphRAG` occur.

- [ ] **Step 2: Run verification to prove the missing artifact fails**

Run: `node tests/verify-handbook.mjs`

Expected: non-zero exit with an `index.html` missing assertion.

- [ ] **Step 3: Commit the verification harness with the implementation artifact in Task 2**

No standalone commit is needed because the harness intentionally fails until Task 2 creates the artifact.

### Task 2: Evidence-Led Handbook Artifact

**Files:**
- Create: `index.html`
- Test: `tests/verify-handbook.mjs`

**Interfaces:**
- Consumes: section IDs and source-domain invariants from Task 1.
- Produces: semantic HTML, CSS tokens/components, and progressive enhancement behavior.

- [ ] **Step 1: Build the semantic document shell**

Create `index.html` with a skip link; editorial cover; sticky contents navigation; `main`; all required section IDs; and a source ledger. Use an inline SVG reference-architecture diagram with accessible title/description. Include a footer with research/access date and limitations.

- [ ] **Step 2: Add the full research synthesis**

Write the executive definition, complexity ladder, practitioner pulse, golden path, end-to-end process, topology catalog, framework comparison, two worked examples, validation gates, security/failure rules, GraphRAG appendix, and evidence ledger. Explicitly separate sourced facts from recommendations. Include the deprecation/shutdown warning for OpenAI Agent Builder and the experimental limitations for Google ADK graph live streaming and AutoGen GraphFlow.

- [ ] **Step 3: Add reusable contracts**

Include copyable YAML or TypeScript-shaped templates for:

```text
graph manifest: id, version, owner, entrypoint, state_schema, budgets, checkpoints, eval_set
agent manifest: responsibility, entry conditions, schemas, tools, skills, memory, permissions, model policy, budgets, stop/escalation, evals
node contract: kind, reads, writes, side effects, idempotency, timeout, retry, telemetry, fixtures
edge contract: from, to, predicate, labels, max traversals, fallback, approval
skill layout: SKILL.md plus optional scripts, references, assets
event envelope: run_id, thread_id, sequence, graph_version, event_type, payload, timestamp
```

- [ ] **Step 4: Add the visual system and responsive behavior**

Implement the paper/ink/amber token system, editorial hierarchy, tables with small-screen overflow affordances, readable contract blocks, evidence chips, callouts, topology strips, checklist rows, desktop contents rail, and mobile contents selector. Add visible `:focus-visible`, minimum touch targets, `prefers-reduced-motion`, and print rules.

- [ ] **Step 5: Add progressive enhancements**

Use a small inline script to implement section search, copy buttons with live-region feedback, expand/collapse-all for details, active-section navigation using `IntersectionObserver`, and locally persisted checklist state. Guard each browser API so core content remains readable when enhancement support is absent.

- [ ] **Step 6: Run structural verification**

Run: `node tests/verify-handbook.mjs`

Expected: exit 0 and `Verified handbook` with the assertion count.

### Task 3: Browser and Content Verification

**Files:**
- Modify: `index.html` only for defects found in verification.
- Test: `tests/verify-handbook.mjs`

**Interfaces:**
- Consumes: the artifact from Task 2.
- Produces: verified desktop/mobile rendering and a final evidence-backed handoff.

- [ ] **Step 1: Serve the artifact locally**

Run: `python3 -m http.server 4173 --bind 127.0.0.1`

Expected: local server listening on port 4173.

- [ ] **Step 2: Verify desktop rendering and behavior**

Open `http://127.0.0.1:4173/` at approximately 1440×1000. Inspect the cover, contents rail, architecture diagram, wide tables, contract copy buttons, disclosures, checklist persistence, and footer. Confirm no console errors and no document-level horizontal overflow.

- [ ] **Step 3: Verify mobile rendering and behavior**

Open the same URL at approximately 390×844. Confirm readable type, accessible navigation, scrollable tables, minimum-size controls, non-clipped code, and no document-level horizontal overflow.

- [ ] **Step 4: Audit content against the design spec**

Check every acceptance criterion in `docs/superpowers/specs/2026-08-08-graph-engineering-handbook-design.md`. Confirm each recommended configuration choice is either supported by a source or clearly labeled as a recommendation, and that practitioner evidence is not presented as authoritative.

- [ ] **Step 5: Run final verification**

Run: `node tests/verify-handbook.mjs`

Expected: exit 0 with the full assertion count after any browser fixes.

- [ ] **Step 6: Record deliverables in the handoff**

Link the absolute paths to `index.html`, the design spec, the implementation plan, and the verification script. Report the exact structural assertion count, the viewports inspected, and any residual limitations.
