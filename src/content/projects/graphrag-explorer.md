---
title: GraphRAG Explorer (Erika AI Tutor)
summary: A document question-answering project described as combining graph construction, hierarchical retrieval, and local language-model inference.
category: AI / Research
kind: prototype
technologies: [Python, FastAPI, Neo4j, Ollama, Gemma, Streamlit, Docker]
status: prototype
featured: 3
repository: https://github.com/aravindan2/Erika-AI-Tutor
cover:
  src: /images/projects/graphrag-explorer-architecture.svg
  alt: "GraphRAG overview showing documents and URLs entering a graph and local model workflow, with answers grounded in retrieved context"
  caption: "Source based overview of the Erika AI Tutor GraphRAG flow."
  credit: "Architecture study by Aravindan, based on aravindan2/Erika-AI-Tutor documentation"
stageImage: /images/projects/graphrag-explorer.jpg
architectureDetail:
  src: /images/projects/graphrag-explorer-architecture-detail.svg
  alt: "Detailed GraphRAG diagram showing document ingestion, Streamlit UI, graph extraction, Neo4j, Ollama with Gemma, community summaries, and context grounded answers"
  caption: "Detailed ingestion and retrieval view based on the repository documentation."
  credit: "Architecture study by Aravindan, based on aravindan2/Erika-AI-Tutor documentation"
draft: false
verification: limited
---

## Scope

The repository README describes a local Streamlit application using Neo4j and Ollama/Gemma. It documents URL or JSON ingestion, entity/relationship graph creation, Louvain communities and hierarchical summaries, then semantic retrieval and LLM answers. The repository includes a knowledge graph interface screenshot.

## Evidence and next steps

Repository: [aravindan2/Erika-AI-Tutor](https://github.com/aravindan2/Erika-AI-Tutor). The current image is the repository's existing screenshot; replace or supplement it with a fresh synthetic-document capture after safely running the app.
