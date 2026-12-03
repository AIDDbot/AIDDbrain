# AIDDbrain — Project Brief

## Vision

AIDDbrain is a living knowledge system for AI-driven software development.

It gives AI agents reliable project knowledge. Visual and interactive explainers help humans understand its business, technology, and processes.

## Problem

Project knowledge is distributed across specifications and other project documents. This knowledge can become obsolete or inconsistent.

AI agents need reliable context. Humans need clear explanations of the product and its behavior.

## Solution

AIDDbrain maintains a Markdown wiki from project documents (sources). It follows the [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) approach by Andrej Karpathy and adds explainers for humans.

```mermaid
graph LR
    S[Project Sources] --> A[Ingestion and Scan]
    A --> W[Living Wiki]
    W <--> G[AI Agents]
    W <--> M[Markdown Tools]
    W --> X[Explorer]
    W --> E[Explainers]
    E --> X
    M --> H[Humans]
    X --> H
```

## Minimum Viable Product

A user supplies one project source. AIDDbrain ingests it, creates or updates a wiki page, and updates the index. An agent answers a question from that page and cites the source. The user can open the citation and verify the answer in the original document.

## Knowledge Operations

Users and agents can request wiki updates. They can also scan project sources for new documents and changes.

```mermaid
graph LR
    U[User or Agent] --> I[Ingestion]
    U --> C[Scan]
    S[Project Sources] --> C
    C --> I
    I --> W[Update Wiki]
```

## Living Wiki

The wiki contains current project knowledge. Agents use it to answer queries with citations. A review checks for conflicts, obsolete knowledge, missing information, and broken references.

```mermaid
graph LR
    W[Wiki] --> I[Index]
    W --> P[Pages]
    I -.->|links to| P
    P --> C[Citations]
    C --> S[Sources]
```

Humans and agents can use the wiki directly with standard editors, IDEs, or tools such as Obsidian. The Explorer is an additional interface, not a requirement.

## Explainers

Humans request explainers to understand concepts, flows, or topics. Explainers can include diagrams, interactive examples, and simulations.

```mermaid
graph LR
    U[Human Request] --> G[Generate Explainer]
    W[Living Wiki] --> G
    G --> E[Explainer]
    E --> X[Explorer]
```

Explainers support learning, onboarding, and communication. They have no predefined list or sequence.

The Overview is the home page of the Explorer. It introduces the business, technology, processes, and documentation of the project.

## Source Lifecycle

The wiki keeps current requirements, business rules, and acceptance criteria with their identifiers and citations.

A source status controls ingestion, not the validity of knowledge. A scan checks new and active sources, but not closed sources.

Closed specifications can remain as historical records. Later product changes update the wiki without changes to these records.

## Principles

* **Current knowledge, fixed history:** update the wiki, preserve historical records.
* **Traceability:** citations link knowledge to its sources.
* **Human understanding:** explainers make project knowledge easier to understand.
* **Open formats:** Markdown and HTML give access without special tools.
* **Version control:** Git records changes to the knowledge.
* **Simplicity:** use open files and avoid unnecessary infrastructure.

## Scope Boundaries

AIDDbrain focuses on project knowledge, not source code documentation. Code analysis can also provide knowledge for the wiki.

AIDDbrain does not require a specific software development methodology. It does not replace code, tests, or project management systems.

## Success Criteria

* Agents answer questions with citations.
* Humans use the wiki with standard Markdown tools.
* Humans request and view explainers that help them understand the project.
* The Explorer gives access to wiki knowledge and explainers.
* Wiki updates keep citations and current rules, even after source closure.
* Wiki reviews detect conflicts, outdated knowledge, gaps, and broken links.

