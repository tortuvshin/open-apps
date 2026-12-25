---
name: 9RouterX
repoUrl: https://github.com/yanstd888/9routerx
projectType: real-app
category: developer-tools
summary: Self-hosted LLM gateway and token saver distributed as a single Go binary with an embedded web dashboard, routing coding agents across 416 provider entries and 248 free models.
description: Single-binary Go LLM gateway with an embedded dashboard for multi-provider routing, automatic fallback, and token savings.
sourceDescription: Self-hosted LLM gateway and token saver with embedded web dashboard, automatic provider fallback, and OpenAI, Anthropic, and Gemini API translation.
platforms:
  - linux
  - macos
  - windows
  - web
licenses:
  - mit
links:
  github: https://github.com/yanstd888/9routerx
  website: https://9routerx.yanstd.dev/
distribution:
  channels:
    - type: self-host
      label: Single Go binary / Docker
      url: https://9routerx.yanstd.dev/docs
      verified: true
tags:
  - self-hosted
  - llm-gateway
  - developer-tools
  - go
bestFor:
  - Routing AI coding tools such as Claude Code, Codex, Cursor, and Cline through one local endpoint with automatic fallback.
  - Cutting API spend by combining free-tier models, local Ollama or LM Studio instances, and prepaid API keys behind one gateway.
whyListed:
  - Ships as a single Go binary with an embedded dashboard and zero external database dependencies, open source under the MIT License.
  - Translates between OpenAI, Anthropic, and Gemini API formats so clients can switch upstream providers without code changes.
caveats:
  - Young project (first release November 2026), actively maintained with frequent releases.
  - Free-tier upstream providers can change quotas or rate limits independently of the gateway.
addedAt: 2026-12-25
submittedBy: yanstd888
---

## What it does

9RouterX is a self-hosted LLM gateway and token saver open source under the MIT License. It runs locally on Linux, macOS, or Windows as a single Go binary with an embedded web UI, letting developers manage API keys, OAuth sessions, and fallback chains in one place. It translates requests across OpenAI, Anthropic, and Gemini wire formats so terminal and IDE coding agents can route across 416 provider entries, local runtimes, and 248 free models without rewriting client configs.

## Install

Download a prebuilt binary from GitHub Releases, install with Homebrew on macOS and Linux, or run the official Docker image. Starting the binary launches both the local API proxy and the embedded management dashboard with no external database required. Full configuration notes are available at the documentation site.

## Compared with

Compared with Python-based gateways that require a separate database and container stack, 9RouterX focuses on low-overhead single-binary deployment for individual developers and small teams. It serves as a self-hosted alternative to hosted model routers when you want local key control, custom fallback chains, and built-in token-saving policies.
