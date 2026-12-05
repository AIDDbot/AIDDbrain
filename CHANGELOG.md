# Changelog

## Unreleased

## 0.5.3 - 2026-12-05

### Documentation

- Record the project owner's acceptance of the original-source citation requirement (S0002R2) based on the existing verification evidence.

## 0.5.2 - 2026-12-05

### Documentation

- Explain how to keep the wiki current when an active source changes.
- Adopt the alpha spec-driven development process for AIDDbrain contributors.

## 0.5.1 - 2026-12-04

### Added

- Add five verified source guides to the AIDDbrain project wiki from the v0.5.0 dogfooding run. The index covers the product, roadmap, release history, repository maintenance, and visual design.

## 0.5.0 - 2026-12-04

### Changed

- The scan-sources skill ingests every candidate by default and reports the result for each source. Request a preview to inspect candidates without updating the wiki.

## 0.4.0 - 2026-12-04

### Changed

- Use the ingest-source skill to update a topic page with guidance and verified links from multiple sources.

## 0.3.0 - 2026-12-04

### Added

- Use the scan-sources skill to preview new documents and changes to active sources in a project folder against a Git reference before ingestion.

## 0.2.0 - 2026-12-04

### Added

- Use the `answer-from-wiki` skill to ask about a project decision and get a verified link to the original document. The skill reports missing evidence, conflicts, and citations it cannot verify.

## 0.1.0 - 2026-12-03

### Added

- Use the `ingest-source` skill to record a project decision from a local Markdown or plain-text document. The skill links the decision to the original document, adds the wiki page to the index, and marks a new or draft source as `Active`.
