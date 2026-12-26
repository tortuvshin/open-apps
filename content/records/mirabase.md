---
name: Mirabase
repoUrl: https://github.com/mirabase/mirabase
category: developer-tools
stack: react
description: Shared versioned files, search and cited memory for AI agents, with a web console to browse them.
platforms:
  - web
licenses:
  - apache-2.0
links:
  github: https://github.com/mirabase/mirabase
  website: https://mirabase.io
  docs: https://github.com/mirabase/mirabase/tree/main/docs
distribution:
  channels:
    - type: self-host
      label: Self-hosting guide
      url: https://github.com/mirabase/mirabase/blob/main/docs/self-hosting.md
tags:
  - self-hosted
  - ai-agents
  - knowledge-management
  - mcp
bestFor:
  - Giving several coding agents the same files, notes and memory.
  - Tracing what an agent remembers back to the file version and sentence it came from.
whyListed:
  - Files, search and agent memory share one versioned store, and extracted memories are updated when the source file changes.
  - The web console shows files, versions, memories with their sources and the context an agent receives.
  - The full server is in the repository and runs on one machine with Docker or on Kubernetes.
caveats:
  - Young project (first release December 2026), so expect changes between versions.
  - Self-hosting needs Docker with 6 GiB of memory and 12 GB of free disk.
  - Memory extraction and cited answers need a language model, from a provider key or a local server such as Ollama.
seo:
  title: "Mirabase: Files and Memory for AI Agents"
  description: Mirabase gives AI agents versioned files, search and cited memory. Self-host it with Docker, open source under the Apache License, or use the cloud.
addedAt: 2026-12-23
submittedBy: wanikua
---

## What it does

Mirabase gives the coding agents and assistants you already use one place to keep files, notes and memory. Each change to a file is kept as a version you can compare and revert. Files are searchable by words and by meaning. Once a language model is connected, Mirabase extracts memories from files and conversations; each one cites the version and sentence it came from and is updated when the file changes. An agent can also ask for one cited pack of context for a task, sized to a token limit.

People use the web console to browse files and versions, open a graph of memories and their sources, and see what an agent receives for a question. Agents connect over MCP, each with its own key.

## Install

Follow the [self-hosting guide](https://github.com/mirabase/mirabase/blob/main/docs/self-hosting.md). An installer starts a trial setup in Docker, and a second Docker Compose setup is meant for real data. A hosted version, Mirabase Cloud, needs no server.

## Compared with

[AnythingLLM](/apps/anythingllm/) and [Khoj](/apps/khoj/) are assistants you chat with about your documents. Mirabase is the shared store behind agents such as Claude Code, Codex and Cursor, so pick it when several agents need the same files and memory, and pick one of the other two when you want a chat app.
