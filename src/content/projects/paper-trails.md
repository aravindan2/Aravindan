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
  alt: "Paper Trails overview diagram showing player input entering a shared Rust game engine and producing investigation evidence and a verdict"
  caption: "Source based architecture overview. Browser and WebAssembly adapters are shown as planned interfaces, not completed features."
  credit: "Architecture study by Aravindan, based on aravindan2/Paper_trails documentation"
architectureDetail:
  src: /images/projects/paper-trails-architecture-detail.svg
  alt: "Detailed Paper Trails diagram showing the native CLI and planned browser adapter connected to the Rust game engine, virtual filesystem, investigation state, and forensic helpers"
  caption: "Detailed system view; browser and WASM paths are future milestones in the repository README."
  credit: "Architecture study by Aravindan, based on aravindan2/Paper_trails documentation"
draft: false
verification: limited
---

## Scope

The repository README describes a native CLI prototype. Terminal input is handled by a thin adapter that calls the Rust game core, which owns command parsing, virtual filesystem behavior, game state, and case scaffolding. WebAssembly and browser support are later milestones, not current features.

## Evidence and next steps

Repository: [aravindan2/Paper_trails](https://github.com/aravindan2/Paper_trails). The included architecture diagram reflects the repository README. A genuine, non-spoiler terminal capture is still needed. The README reports Milestone 1 complete and calls the case content placeholder scaffolding; verify the current branch and tests before expanding this case study.
