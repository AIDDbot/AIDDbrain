# AIDDbrain

**Living knowledge for AI-driven software development.**

[AIDDbrain repository on GitHub](https://github.com/AIDDlabs/AIDDbrain)

AIDDbrain maintains a Markdown wiki from project documents. AI agents use it to answer questions with citations. People can read the wiki in any Markdown editor.

## Current workflow

1. Use the ingest-source skill to add or update one project document.
2. Use the scan-sources skill with a project folder and a Git reference. It ingests new documents and changes to active sources. It skips closed sources. Request a preview to list candidates without updating the wiki.
3. Use the answer-from-wiki skill to ask a question and follow the citation to the original document.

The roadmap describes planned work for wiki review, explainers, and the Explorer.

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
| [Playbook](docs/playbook.md) | Development process for this repository. |

Inspired by Andrej Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

## Author and license

Created by [Alberto Basalo](https://albertobasalo.dev/). Released under the [MIT License](LICENSE).
