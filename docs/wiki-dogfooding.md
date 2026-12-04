# Lessons from the wiki dogfooding trial

We tested AIDDbrain on its own documentation. The scan found candidate documents. Ingestion registered selected sources, added cited statements to wiki pages, and preserved the original files. We could follow the index to a page and verify its citations. With two sources on citations, the page kept separate statements. The agent combined them when answering, but the page did not preserve that explanation. Adding a statement from the glossary to a page about source storage also showed that sharing a subject is insufficient to guide a reader.

The wiki should help people and agents navigate the project documentation. Its index gives them a starting point. Each topic page briefly describes what the sources cover and helps the reader choose a link. When several sources answer a question together, the page can preserve the explanation with links to the originals.

A user can ask to index a new or changed document, or ask to scan a folder and select documents from the candidates. Both paths lead to the same wiki update. The LLM reads the selected sources and related pages, then decides what to summarize, where it belongs, and how to describe the links. Scripts detect changes and validate links. Hooks may invoke the same skills in the future.

Start the next trial with a real question that spans several documents. Check whether a reader can use the updated wiki to find and verify the answer without knowing where it lives.
