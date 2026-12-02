# AIDDbrain — Agent Instructions

Develop and maintain AIDDbrain.
Distinguish this repository from projects that use the product.

## Context

Read the relevant documents before making changes:

- [Brief](docs/brief.md): product vision, scope, and behavior.
- [Glossary](docs/glossary.md): domain terminology.
- [Blueprint](docs/blueprint.md): architecture and technical decisions.
- [README](README.md): public product description.

Follow existing specifications and decisions.
Keep these documents complementary.

## Development

- Work in small, complete, verifiable increments.
- Avoid premature abstractions and unrelated changes.
- Follow the blueprint. Prefer standard APIs and few dependencies.
- Keep designs simple. Separate domain logic from infrastructure.
- Prefer pure functions for deterministic operations.
- Resolve implementation details independently.
- Consult the user before significant scope or architecture changes.
- Also consult the user before contract or data format changes.
- Record significant decisions in the relevant document or an ADR.

## Skills

- Follow the [Agent Skills specification][skills].
- Keep skills portable across harnesses and models.
- Do not make Codex a product dependency.
- AI when necessary, code when possible.

## Quality and Safety

- Run applicable tests, type checks, and builds.
- Test observable behavior and failure cases.
- Test skills in real harnesses when available.
- Script tests do not verify agent behavior.
- Follow the safety constraints in the blueprint.
- Preserve user data, sources, and unrelated changes.
- Follow Conventional Commits and Semantic Versioning.
- Do not commit, push, or publish without a user request.

## Communication and Completion

- Use Spanish for discussion and English for repository artifacts.
- Follow ASD-STE100 for documentation and instructions.
- Use glossary terms. Update documents without repeating content.
- Report changes, test results, assumptions, and remaining issues.
- Do not claim unverified results.

[skills]: https://agentskills.io/specification
