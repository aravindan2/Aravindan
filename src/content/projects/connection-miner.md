---
title: ConnectionMiner
summary: A research project described as adapting a method to FlyWire connectome data and producing network visualizations.
category: AI / Research
kind: research
technologies: [Python, optimization, connectomics]
status: in-progress
featured: 2
repository: https://github.com/aravindan2/connectionMiner
publications:
  - title: "Decoding neuronal wiring by joint inference of cell identity and synaptic connectivity (bioRxiv, 2025)"
    url: https://doi.org/10.1101/2025.03.04.640006
cover:
  src: /images/projects/connection-miner-architecture.svg
  alt: "Architecture overview showing single-cell RNA sequencing and connectome inputs flowing through preprocessing and a joint optimization solver to inferred cell types and gene interaction patterns"
  caption: "Architecture overview of the pipeline documented in the repository README; no measured results are shown."
  credit: "Diagram by Aravindan, based on aravindan2/connectionMiner README"
draft: false
verification: limited
---

## Scope

The repository README describes a FlyWire adaptation of ConnectionMiner and cites the 2025 bioRxiv paper. It outlines scRNA-seq and connectome inputs, metacell preprocessing, and a joint solver for cell-type assignments and a gene interaction matrix. The linked paper documents the original method; confirm personal contribution to this adaptation, validation, and project results before making those claims more specific.

## Evidence and next steps

Repository: [aravindan2/connectionMiner](https://github.com/aravindan2/connectionMiner). The architecture overview is based on the README. Add an attributed, repo-produced plot with its real legend before discussing results.
