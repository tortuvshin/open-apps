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
licenses:
  - apache-2.0
links:
  website: https://propr.dev/
whyListed:
  - Each task gets its own Docker container and Git worktree, so parallel agents do not touch each other's files.
bestFor:
  - Teams that want coding agents to work from labeled GitHub issues on their own server.
caveats:
  - Small community project (first release July 2026).
  - You need a Linux server with Docker, GitHub access and an account with a coding agent provider.
seo:
  title: "ProPR: Self-Hosted Coding Agents for GitHub"
  description: ProPR runs coding agents on your own Linux server and turns labeled GitHub issues into pull requests. Open source under the Apache License.
addedAt: 2026-12-09
submittedBy: integry
---

## What it does

ProPR runs Claude Code, Codex, OpenCode, and Mistral Vibe in parallel, with a Docker container and Git worktree per task. It turns labeled GitHub issues into reviewable pull requests.

## Why it is worth studying

The TypeScript codebase shows how to coordinate issue intake, isolated agents, and review-and-fix loops without handing every run the same working directory. The free Apache-2.0 core runs on infrastructure you control; a real run needs GitHub and model access.

Website: https://propr.dev/
