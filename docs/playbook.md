# AIDDbrain — Playbook

Use the [alpha Spec-anchored SDLC](alfa/SDLC-SDD.md) to develop AIDDbrain. Projects that use AIDDbrain can select their own development process. See the [AIDD document model](alfa/foundation.md) for the role of each project document.

## Changes and verification

- Use the SDLC to select the change documents and verification steps. Use [AGENTS.md](../AGENTS.md) for repository rules.
- Follow the [spec change procedure](alfa/SDLC-SDD.md#9-cerrar-un-cambio-de-spec). Close the verified spec cycle on its branch. Record changes that affect users under `Unreleased` in the [changelog](../CHANGELOG.md). Merge only when the user requests it.
- Read [NOTEPAD.txt](NOTEPAD.txt) at the start of the session. Update it at the end of the session and follow the instructions in the file.

## Releases

Follow the [release procedure](alfa/SDLC-SDD.md#10-publicar-una-versión-del-producto). Use [package.json](../package.json) as the source of the product version. Publish the annotated tag and the GitHub release after verification and user authorization.
