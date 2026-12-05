# AIDDbrain — Agent Instructions

Develop and maintain AIDDbrain.
Apply the [alpha SDLC-SDD methodology](docs/alfa/SDLC-SDD.md) to work on this repository. Projects that use AIDDbrain can follow their own development process.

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

- Follow [Finalize a spec change](docs/alfa/SDLC-SDD.md#9-cerrar-un-cambio-de-spec). Close the verified spec revision on its branch and record user-visible changes under `Unreleased` in the changelog. Merge only when the user requests it.
- Follow [Release a product version](docs/alfa/SDLC-SDD.md#10-publicar-una-versión-del-producto). Use `package.json` for the product version. Publish the annotated tag and release on GitHub after verification and user authorization.
- Use Spanish for discussion and the session notes. Use English for other repository artifacts.
- Follow ASD-STE100 for documentation and instructions.
- Use the spec headings Problem, Solution, and Verification in that order.
- Use [NOTEPAD.txt](docs/NOTEPAD.txt) for session handoff. Follow the instructions in the file.
- Report changes, verification results, assumptions, and remaining issues.
