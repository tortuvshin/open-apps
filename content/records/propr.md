---
name: ProPR
repoUrl: https://github.com/integry/propr
category: developer-tools
stack: react
description: Self-hosted coding-agent orchestration for GitHub issues and pull requests.
platforms:
  - web
  - linux
tags:
  - coding-agents
  - github
  - self-hosted
addedAt: 2026-12-09
submittedBy: integry
---

## What it does

ProPR runs Claude Code, Codex, OpenCode, and Mistral Vibe in parallel, with a Docker container and Git worktree per task. It turns labeled GitHub issues into reviewable pull requests.

## Why it is worth studying

The TypeScript codebase shows how to coordinate issue intake, isolated agents, and review-and-fix loops without handing every run the same working directory. The free Apache-2.0 core runs on infrastructure you control; a real run needs GitHub and model access.

Website: https://propr.dev/
