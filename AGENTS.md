# AIDDbrain — Agent Instructions

Develop and maintain AIDDbrain.
Distinguish this repository from projects that use the product.

## Context

Read the relevant documents before making changes:

- [Brief](docs/brief.md): product vision, scope, and behavior.
- [Glossary](docs/glossary.md): domain terminology.
- [Blueprint](docs/blueprint.md): architecture and technical decisions.
- [README](README.md): public product description.

Follow the blueprint and use glossary terms. Keep the documents complementary.

## Development

- Work in small, complete, verifiable increments.
- Keep cyclomatic complexity at 8 or less per function.
- Assign each `if` condition to a named boolean before the check.
- Use domain types for related values.
- Use at most three parameters per function.
- Resolve implementation details independently. Keep changes focused.
- Consult the user before significant scope or architecture changes and before any contract or data format changes.
- Record significant decisions in the relevant document or an ADR.

## Quality and Safety

- Run applicable tests, type checks, and builds. Cover observable behavior and failure cases.
- Run skill evals in real harnesses when available.
- Follow the safety constraints in the blueprint.
- Preserve user data, sources, and unrelated changes.
- Follow Conventional Commits and Semantic Versioning.
- Do not commit, push, or publish without a user request.

## Communication and Completion

- Follow [Finalize a spec change](docs/alfa/SDLC-SDD.md#9-finalize-a-spec-change). Close the verified spec revision on its branch and record user-visible changes under `Unreleased` in the changelog. Merge only when the user requests it.
- Follow [Release a product version](docs/alfa/SDLC-SDD.md#10-release-a-product-version). Use `package.json` for the product version. Publish the annotated tag and release on GitHub after verification and user authorization.
- Use Spanish for discussion and the session notes. Use English for other repository artifacts.
- Follow ASD-STE100 for documentation and instructions.
- Use [NOTEPAD.txt](docs/NOTEPAD.txt) for session handoff. Follow the instructions in the file.
- Report changes, verification results, assumptions, and remaining issues.
