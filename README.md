# AIDDbrain

**Living knowledge for AI-driven software development.**

[AIDDbrain repository on GitHub](https://github.com/AIDDbot/AIDDbrain)

AIDDbrain maintains a Markdown wiki from project documents. AI agents use it to answer questions with citations. Humans use the wiki and request explainers to understand the project.

> [!TIP]
> **Knowledge for agents. Understanding for humans.**
> Explore the Markdown wiki or request interactive HTML explainers for any topic.

## How it works

```mermaid
graph LR
    S[Project Sources] --> A[AIDDbrain Skills]
    A <--> W[Living Wiki]
    W --> G[AI Agents]
    W --> E[Knowledge Explorer]
    W --> M[Markdown Tools]
    W --> X[Explainers]
    X --> E
    E --> H[Humans]
    M --> H
```

## Design principles

- **Local-first:** keep project data local and use your own AI harness.
- **File-based:** store knowledge in open formats compatible with Git and Obsidian.
- **Skills-driven:** extend your AI tools without a new AI platform.
- **Methodology-agnostic:** work with your existing development process.

> [!NOTE]
> **AI when necessary, code when possible.**
> Use AI for semantic operations and deterministic scripts for everything else where possible.

## Documentation

| Document | Purpose |
| --- | --- |
| [Brief](docs/brief.md) | Product vision and scope. |
| [Roadmap](ROADMAP.md) | MVP and proposed milestones. |
| [Glossary](docs/glossary.md) | Domain terminology. |
| [Data model](docs/data-model.md) | Relationships, cardinality, and knowledge lifecycle. |
| [Blueprint](docs/blueprint.md) | Architecture and technology stack. |

Inspired by Andrej Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

> [!IMPORTANT]
> AIDDbrain is under development. The foundational documents describe the planned product.

## Author and license

Created by [Alberto Basalo](https://albertobasalo.dev/). Released under the [MIT License](LICENSE).
