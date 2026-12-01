---
name: MyAgents
repoUrl: https://github.com/hAcKlyc/MyAgents
category: productivity
projectType: real-app
stack: tauri
description: Desktop workspace for running AI agents with different runtimes and scheduling recurring tasks.
platforms:
  - macos
  - windows
licenses:
  - agpl-3.0
links:
  github: https://github.com/hAcKlyc/MyAgents
  website: https://myagents.io/
distribution:
  channels:
    - type: github-releases
      label: macOS and Windows installers
      url: https://github.com/hAcKlyc/MyAgents/releases/tag/v0.5.14
tags:
  - ai-agents
  - task-automation
  - task-scheduling
whyListed:
  - A Tauri desktop codebase that combines per-workspace agent runtimes with scheduled tasks and persistent run history.
bestFor:
  - People who run AI agents on recurring work and want schedules and run history in one desktop app.
  - Users who switch between Claude, Codex and DeepSeek agent runtimes on different projects.
caveats:
  - macOS and Windows only; there is no Linux build.
  - The app is free, but models need your own subscription sign-in or API key, which may cost extra.
  - Handing work between your computers needs a MyAgents account.
  - Still before version 1.0 and updated often; much of the documentation and screenshots are in
    Chinese.
addedAt: 2026-11-22
submittedBy: hAcKlyc
seo:
  title: "MyAgents: Open Source AI Agent Workspace"
  description: MyAgents runs AI agents in desktop workspaces and keeps schedules and run history for recurring work on macOS and Windows.
---

## Why it's worth listing

MyAgents is a desktop app for keeping agent work with the project files it uses. Each workspace can use its own runtime and tools. The task center keeps schedules and run history, so repeated work does not have to start with a new chat each time.

The codebase is an example of a Tauri app that combines local file workspaces, more than one agent runtime, and a persistent task system. Version 0.5.14 has installers for Apple Silicon, Intel Macs, and Windows x64. The app is free; model access requires a compatible provider subscription or API configuration and may incur separate charges.

- [Repository and license](https://github.com/hAcKlyc/MyAgents)
- [English documentation](https://github.com/hAcKlyc/MyAgents/blob/v0.5.14/README.en.md)
- [Release and installers](https://github.com/hAcKlyc/MyAgents/releases/tag/v0.5.14)
