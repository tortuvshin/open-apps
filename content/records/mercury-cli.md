---
name: Mercury CLI
repoUrl: https://github.com/Whq02/MercuryCLI
projectType: real-app
category: developer-tools
description: Terminal coding agent that runs parallel sessions and delegates to crewmates in isolated git worktrees, on 80+ model providers or local models.
platforms:
  - macos
  - windows
  - linux
licenses:
  - apache-2.0
links:
  github: https://github.com/Whq02/MercuryCLI
  website: https://mercury-cli.ai
  docs: https://github.com/Whq02/MercuryCLI/tree/main/docs
tags:
  - cli
  - ai-coding-agent
  - agent-orchestration
  - git-worktrees
whyListed:
  - Runs several coding-agent sessions side by side and hands subtasks to helpers working in separate
    git worktrees.
  - Works with many hosted model providers or local models through Ollama, LM Studio, vLLM or
    llama.cpp.
  - Ships ready-to-run builds for macOS, Linux and Windows.
bestFor:
  - Developers who want a terminal coding agent that is not tied to one AI company.
  - People who split larger coding tasks across parallel agents in one repository.
caveats:
  - Young project (first release September 2026) with a small community, listed as an exception to
    the 50-star guideline because it is an actively released, installable tool with documented
    builds for all three desktop platforms.
  - You need your own provider accounts or a local model server; model costs are yours.
  - The agent edits files and runs shell commands, so review its permissions before use.
seo:
  index: false
  title: "Mercury CLI: Terminal Coding Agent"
  description: "Mercury CLI is an Apache-2.0 terminal coding agent that runs parallel sessions and git-worktree crewmates on 80+ model providers or local models."
addedAt: 2026-11-01
updatedAt: 2026-12-03
submittedBy: Whq02
---

## What it does

Mercury CLI is an Apache-2.0 terminal coding agent for macOS, Linux and Windows. It runs parallel sessions on one screen, delegates to crewmates in isolated git worktrees with project file leases, and works with 80+ model providers or local models through Ollama, LM Studio, vLLM or llama.cpp.
