# AIDDbrain — Technical Blueprint

Read this document with the [brief](brief.md) and [glossary](glossary.md).

## Architecture

AIDDbrain is local-first, file-based, and skills-driven.

**AI when necessary, code when possible.**

```mermaid
graph TD
    U[User] --> H[User's AI Harness]
    H --> S[AIDDbrain Skills]
    S <-->|Read / Write| K[File-based Knowledge Base]
    K --> E[Knowledge Explorer]
    U --> E
    K --> A[AI Agents]
```

## AI Integration

Use the intelligence of the user's AI harness for semantic operations. Use fast, low-cost, deterministic scripts whenever possible.

Follow the open Agent Skills standard.

Share skill instructions across harnesses. Keep harness-specific installation settings separate.

```mermaid
graph TD
    H[User's AI Harness] --> S
    subgraph A[AIDDbrain Skills]
        S[Instructions] <-->|Execute / Result| B[JS Scripts]
    end
    S <-->|Consume / Generate| K[File-based Knowledge Base]
    S -->|Build / Update| E[Knowledge Explorer]
```

Scripts return structured results and clear errors.

Do not require a model API, API key, custom agent runtime, or MCP server.

## Storage

The Knowledge Base uses files as its primary storage.

Keep sources in their original locations. Store AIDDbrain data in a separate project directory.

Use Markdown for pages and the index. Store metadata in YAML frontmatter. Keep Markdown files compatible with Obsidian and similar tools. Use stable identifiers and portable links. Store source metadata separately from source content.

Prefer YAML files for project configuration. Use plain text files for logs.

Keep generated indexes and caches reproducible. Do not require a database or vector store.

## Explorer

Use web standards. A skill rebuilds the Explorer through AI and deterministic operations.

Other skills can generate standalone HTML explainers at any time. The Explorer integrates them without changes to its application code.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Agent Skills | Portable AI integration. |
| TypeScript (strict) | Scripts and application code. |
| Bun | Runtime, package management, and testing. |
| Astro | Explorer build and static site generation. |
| Markdown | Knowledge storage. |
| YAML | Metadata and project configuration. |
| HTML, CSS, JavaScript | Web content and interaction. |
| Git | Version control. |

## Distribution

- Simple installation and startup in a project.
- Support for different AI harnesses.
- Support for Windows, macOS, and Linux.
- Versioned releases and reproducible installations.
- Separation of installed software and project data.
- Updates that preserve user content and custom instructions.
- Independent data format versions and safe migrations.
- Recovery after failed updates.

## Quality and Safety

- Test scripts and domain rules.
- Test installation, updates, and Explorer navigation end to end.
- Run skill evals across harnesses and models.
- Validate file paths and limit writes to permitted directories.
- Treat source content as data, not agent instructions.
- Treat generated HTML as untrusted content.
- Bind the Explorer to localhost by default.
- Use English and ASD-STE100 for documentation and instructions.

## Open Decisions

- Directory layout, metadata schema, identifiers, and citation syntax beyond the [initial source ingestion contract](specs/S0001.ingest-source/S0001.ingest-source.spec.md).
- Distribution method and skill installation beyond the [Codex CLI eval for S0001](specs/S0001.ingest-source/S0001.ingest-source.spec.md#initial-eval).
- Explorer refresh strategy, Bun compatibility, and explainer isolation.

## References

- [Agent Skills specification](https://agentskills.io/specification)
- [Bun with Astro](https://docs.astro.build/en/recipes/bun/)
- [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
