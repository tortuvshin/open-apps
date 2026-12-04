---
name: Kaeso
repoUrl: https://github.com/logicplanes/kaeso
projectType: real-app
category: developer-tools
stack: rust
description: MIT-licensed, self-hosted AI gateway in Rust, with OpenAI- and Anthropic-compatible APIs, SSO, budgets and request logs.
platforms:
  - linux
  - web
licenses:
  - mit
links:
  website: https://kaeso.app
  github: https://github.com/logicplanes/kaeso
  docs: https://docs.kaeso.app
distribution:
  channels:
    - type: self-host
      label: Self-host with Docker Compose
      url: https://docs.kaeso.app/get-started/quick-start
      verified: true
    - type: web-app
      label: Kaeso demo
      url: https://demo.kaeso.app
      verified: true
tags:
  - self-hosted
  - ai-gateway
  - llm
whyListed:
  - Puts one OpenAI- and Anthropic-compatible API in front of the AI providers and model servers you
    already use.
  - Adds single sign-on, budgets and request logs on top, with no paid edition.
bestFor:
  - Teams that want to control and track how their apps and staff spend on AI providers.
  - Self-hosters who want an AI gateway on their own server or Kubernetes cluster.
caveats:
  - "Young project (first release October 2026): expect frequent changes between versions."
  - Needs a server with Docker, plus PostgreSQL, ClickHouse and Valkey, which the installer sets up.
  - It routes requests only; you still need accounts with the AI providers or your own model servers.
submittedBy: dvnold
seo:
  title: "Kaeso: Open Source Self-Hosted AI Gateway"
  description: Kaeso is a self-hosted AI gateway in Rust under the MIT license, with OpenAI- and Anthropic-compatible APIs, SSO, budgets and request logs for your team.
addedAt: 2026-11-10
updatedAt: 2026-12-03
---

## What it does

Kaeso is a usable self-hosted AI gateway, not a library or a tutorial. You run it yourself: applications call one OpenAI- or Anthropic-compatible API, and Kaeso applies SSO, budgets and request logs before forwarding requests to the providers you configure.

Official site: https://kaeso.app. Docs: https://docs.kaeso.app. Source: https://github.com/logicplanes/kaeso. MIT licensed. The documented install path is Docker Compose.
