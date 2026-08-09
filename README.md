# Graph Engineering Research

An evidence-led field guide for designing production-grade agent workflow graphs for web and mobile applications.

**Read the published handbook:** [mrlfarano.github.io/GraphEngineeringResearch](https://mrlfarano.github.io/GraphEngineeringResearch/)

The guide answers a practical question: what is the smallest graph configuration that meets an application's branching, durability, safety, and evaluation requirements without creating unnecessary agent complexity?

## What the handbook covers

- A working definition of graph engineering and its boundary with knowledge graphs and GraphRAG.
- A complexity ladder from deterministic code to durable cross-service orchestration.
- Current practitioner signals from Reddit, X, and LinkedIn, clearly separated from authoritative evidence.
- A recommended TypeScript-first architecture for Next.js and Expo applications.
- Reusable graph, agent, node, edge, Agent Skill, and client-event contracts.
- Common graph topologies and a framework comparison matrix.
- Human approval, idempotency, checkpoints, tracing, evaluation, and security controls.
- Worked web and mobile application blueprints.
- A direct-link evidence ledger covering research and official documentation.

## Recommended baseline

The handbook recommends a conservative default rather than a universal optimum:

- Next.js web client and Expo/React Native mobile client.
- An authenticated server boundary that owns model credentials and consequential tools.
- LangGraph.js as the default explicit graph runtime, with Mastra and Python LangGraph as documented alternatives.
- Postgres for application records and durable checkpoints; object storage for large artifacts.
- One agent until responsibilities materially differ by tools, context, permissions, evaluation, or parallelism.
- Versioned Agent Skills, allowlisted tools, bounded loops, human approval, idempotency, and OpenTelemetry-based tracing.

## Repository structure

```text
.
├── index.html                  # Standalone research handbook
├── README.md                   # Project overview and usage
├── CHANGELOG.md                # Release history
├── tests/
│   └── verify-handbook.mjs     # Dependency-free structural verifier
└── docs/superpowers/
    ├── plans/                  # Implementation plan
    └── specs/                  # Handbook design specification
```

## Use locally

Open `index.html` directly, or serve the repository root:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:4173/`.

## Verify

The verifier uses only Node.js built-ins:

```bash
node tests/verify-handbook.mjs
```

It checks document structure, required chapters, unique IDs, internal navigation, HTTPS research links, source-domain coverage, accessibility hooks, templates, and checklist content.

The `v1.0.0` release was additionally inspected in desktop and 390×844 mobile browser viewports, including search, disclosures, copy controls, checklist persistence, responsive navigation, overflow behavior, and console output.

## Evidence policy

- Official documentation establishes current framework capabilities.
- Research findings are presented with their scope and limitations.
- Vendor claims are labeled as such.
- Social posts are labeled **practitioner signal** and are not used alone to establish capabilities or safety.
- Framework status and deprecation dates are stated as of the handbook's research date and should be rechecked before adoption.

## Release history

See [CHANGELOG.md](CHANGELOG.md) and the [GitHub Releases](https://github.com/mrlfarano/GraphEngineeringResearch/releases) page.
