# AIDDbrain — Data Model

This model describes the knowledge that AIDDbrain maintains in a project. See the [glossary](glossary.md) for definitions and the [blueprint](blueprint.md) for storage decisions.

## Conceptual entities

| Entity | Role |
| --- | --- |
| [Source](#source) | Supplies evidence for statements in the wiki. |
| [Topic](#topic) | Identifies the subject that pages describe. |
| [Page](#page) | Describes current knowledge about a topic. |
| [Index](#index) | Gives access to the pages of a wiki. |
| [Explainer](#explainer) | Uses wiki knowledge to explain a subject or process. |

## Relationships

The diagram shows the proposed cardinalities within one wiki.

```mermaid
erDiagram
    TOPIC ||..o{ PAGE : groups
    PAGE ||--o{ CITATION : contains
    SOURCE ||..o{ CITATION : "is cited by"
    INDEX ||..o{ PAGE : lists
    EXPLAINER }o..|{ PAGE : "draws knowledge from"
```

- **Subject.** Each page describes one primary topic. A topic can have several pages. The model permits a topic before its first page exists.
- **Composition.** Each citation belongs to one page and points to one source. Its position identifies the statement it supports. A statement can have several citations. A page can have none. A source can exist before a page cites it. Removing a citation leaves the source intact.
- **Derived index.** Each wiki has one index. Its entries link to the current pages. An empty wiki has an empty index. When a page moves, the index can be rebuilt from the pages.
- **Derived explanation.** Each explainer draws on one or more pages. A page can contribute to any number of explainers. The contributing pages identify the topics on which the explanation draws. The Overview is an explainer with the role of Explorer home page.

## Entity details

### Source

| Attribute | Meaning |
| --- | --- |
| Location | Where to find the original document. |
| Ingestion status | How AIDDbrain tracks the source. Values are `Draft`, `Active`, and `Closed`. |

### Topic

| Attribute | Meaning |
| --- | --- |
| Name | The common name for the subject. |

### Page

| Attribute | Meaning |
| --- | --- |
| Title | The name that readers see for the page. |
| Content | The current project knowledge that the page records. |

A citation links a statement to its source document. A link to the document is sufficient.

Example: The page states that a customer can cancel an invoice before payment. The statement links to the billing policy.

### Index

| Attribute | Meaning |
| --- | --- |
| Entries | Links to the current wiki pages, derived from the pages. |

### Explainer

| Attribute | Meaning |
| --- | --- |
| Title | The name that readers see for the explainer. |
| Subject | What the explainer helps readers understand. |
| Content | The explanation that readers can read or interact with. |

## Information to preserve

| Item | Information | Representation |
| --- | --- | --- |
| Source | Document location and ingestion status | Original document and separate source metadata |
| Page | Topic, current statements, and applicable requirement, rule, or acceptance criterion identifiers | Markdown with YAML frontmatter |
| Citation | Source reference and its connection to the statement it supports | Reference in the Markdown text |
| Index | Links to wiki pages | Reproducible Markdown index |
| Explainer | Subject and explanation based on wiki knowledge | Standalone HTML |

## Example

A specification contains requirement `R-12`. A wiki page describes `R-12` and cites the specification. When the source becomes `Closed`, scans stop checking it. The page keeps `R-12` and its citation. If a later specification changes `R-12`, ingestion updates the page with the current rule and its supporting citation. The closed specification stays in its original location.

## Open design questions

- How does AIDDbrain identify a page when its title or path changes?
- Does an explainer need explicit links to the wiki pages it uses?

The [source ingestion spec](specs/S0001.ingest-source/S0001.ingest-source.spec.md) defines the initial file names, metadata fields, and link syntax for ingestion. Resolve the open questions before adding page moves or explicit explainer links.
