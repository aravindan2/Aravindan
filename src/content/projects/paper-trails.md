---
title: Paper Trails
summary: A native terminal detective game prototype with a Rust game core and a thin command-line adapter.
category: Systems
kind: personal
technologies: [Rust, WebAssembly]
status: prototype
featured: 1
repository: https://github.com/aravindan2/Paper_trails
cover:
  src: /images/projects/paper-trails-architecture.svg
  alt: "Architecture overview showing terminal input flowing through the Paper Trails Rust game core and back to terminal output"
  caption: "Architecture overview based on the repository README; browser and WebAssembly adapters are future milestones."
  credit: "Diagram by Aravindan, based on aravindan2/Paper_trails README"
draft: false
verification: limited
---

## Scope

The repository README describes a native CLI prototype. Terminal input is handled by a thin adapter that calls the Rust game core, which owns command parsing, virtual filesystem behavior, game state, and case scaffolding. WebAssembly and browser support are later milestones, not current features.

## Evidence and next steps

Repository: [aravindan2/Paper_trails](https://github.com/aravindan2/Paper_trails). The included architecture diagram reflects the repository README. A genuine, non-spoiler terminal capture is still needed. The README reports Milestone 1 complete and calls the case content placeholder scaffolding; verify the current branch and tests before expanding this case study.
