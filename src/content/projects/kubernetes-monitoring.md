---
title: Kubernetes Monitoring Lab
summary: A monitoring lab described as using a Flask service, MongoDB, Kubernetes, and Prometheus tooling.
category: Systems
kind: coursework
technologies: [Kubernetes, Flask, MongoDB, Prometheus, Alertmanager]
status: archived
repository: https://github.com/aravindan2/K8s_cc
cover:
  src: /images/projects/k8s-architecture.svg
  alt: "Kubernetes monitoring lab overview showing HTTP requests reaching Flask replicas on Kubernetes and task records stored in MongoDB"
  caption: "Source based overview of the repository lab."
  credit: "Architecture study by Aravindan, based on aravindan2/K8s_cc documentation"
architectureDetail:
  src: /images/projects/k8s-architecture-detail.svg
  alt: "Detailed Kubernetes lab diagram showing a user request routed through Kubernetes to Flask replicas backed by MongoDB"
  caption: "Detailed view based on repository documentation; the cluster is no longer hosted."
  credit: "Architecture study by Aravindan, based on aravindan2/K8s_cc documentation"
draft: false
verification: limited
---

## Scope

The implementation brief notes a Minikube/GKE lab and that its GKE cluster was removed. This page makes no live hosting claim. Confirm manifests, probes, and monitoring configuration from the repository.

## Evidence and next steps

Repository: [K8s_cc](https://github.com/aravindan2/K8s_cc). A source-reviewed manifest diagram can document the lab without recreating cloud resources.
