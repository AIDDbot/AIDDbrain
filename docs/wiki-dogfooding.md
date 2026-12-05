# Lessons from the wiki dogfooding trial

We tested AIDDbrain on its own documentation. The scan found candidate documents. Ingestion registered selected sources, added cited statements to wiki pages, and preserved the original files. We could follow the index to a page and verify its citations. With two sources on citations, the page kept separate statements. The agent combined them when answering, but the page did not preserve that explanation. Adding a statement from the glossary to a page about source storage also showed that sharing a subject is insufficient to guide a reader.

The wiki should help people and agents navigate the project documentation. Its index gives them a starting point. Each topic page briefly describes what the sources cover and helps the reader choose a link. When several sources answer a question together, the page can preserve the explanation with links to the originals.

In the first trial, a user could ask to index a new or changed document or select a document after a scan. Both paths used the same ingestion workflow. The LLM reads the selected sources and related pages, then decides what to summarize, where it belongs, and how to describe the links. Scripts detect changes and validate links. Hooks may invoke the same skills in the future.

Start the next trial with a real question that spans several documents. Check whether a reader can use the updated wiki to find and verify the answer without knowing where it lives.

## Milestone 2 — Update an active source

On 2026-12-04, Codex CLI 0.174.0 ran the v0.5.1 skills on the AIDDbrain repository. The README already had Active status and a citation in the Product Overview page. We revised the README to describe the current skills and refer readers to the roadmap for planned work.

We asked Codex CLI to scan the repository root against v0.5.1 with the default workflow. The scan found README.md as the only changed active source. Ingestion revised the existing Product Overview page. The source stayed Active, and its content, the source register, and the index stayed unchanged during ingestion. The query script resolved both citations on the revised page to their original documents.

This run verified the active-source update in [milestone 2](../ROADMAP.md). The scan test and the [S0003 verification](specs/S0003.scan-sources/S0003.scan-sources.spec.md#results-for-i0005-2026-12-04) cover the exclusion of closed sources. Both checks passed with the existing skills.
