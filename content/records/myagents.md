---
name: MyAgents
repoUrl: https://github.com/hAcKlyc/MyAgents
category: productivity
projectType: real-app
stack: tauri
description: Local-first personal AI assistant workbench and autonomous task system with zero-token conditional triggers, multi-runtime handoff, and IM sync.
platforms:
  - macos
  - windows
licenses:
  - apache-2.0
links:
  github: https://github.com/hAcKlyc/MyAgents
  website: https://myagents.io/
distribution:
  channels:
    - type: github-releases
      label: macOS and Windows installers
      url: https://github.com/hAcKlyc/MyAgents/releases/latest
tags:
  - ai-agents
  - personal-assistant
  - task-automation
  - task-scheduling
whyListed:
  - Gives each project its own local workspace with built-in Claude Agent SDK, DeepSeek Harness, and Managed Codex, plus local Claude Code, Codex, and Antigravity CLIs, with one-click session handoff when switching runtimes.
  - Runs scheduled tasks with local Command Detector scripts that stay silent at zero token cost when nothing changes, waking the AI only when a condition is met.
  - Supports Agent Assistant mode to share one Primary Chat across desktop and private IM channels (Telegram, Feishu, DingTalk, WeChat), offline audio Records, and optional end-to-end encrypted multi-device AgentNet.
bestFor:
  - Builders and knowledge workers who want a lightweight local-first desktop AI assistant instead of self-hosting complex bots.
  - Developers who switch between Claude, Codex, DeepSeek, and Antigravity runtimes inside the same project workspace.
caveats:
  - macOS 13+ and Windows 10+ only; there is no Linux build yet.
  - The app is free and Apache-2.0 licensed, but model usage requires your own provider subscription or API key.
  - Optional cross-device task routing via AgentNet requires a MyAgents account.
addedAt: 2026-11-22
updatedAt: 2026-12-20
submittedBy: hAcKlyc
seo:
  title: "MyAgents: Open Source AI Agent Workbench"
  description: MyAgents is an Apache-2.0 desktop app for multi-runtime AI agents, zero-token conditional tasks, and desktop-IM sync on macOS and Windows.
---

## Why it's worth listing

MyAgents is a free, Apache-2.0, local-first desktop workbench built with Tauri 2 that keeps AI agent work directly inside your project folders. Each workspace can pair built-in runtimes (Claude Agent SDK, DeepSeek Harness, Managed Codex) or local external CLIs (Claude Code, Codex, Antigravity CLI), and switching engines lets you hand off recent context with one click.

Its Task center supports one-time schedules, intervals, cron expressions, and local Command Detector scripts, letting cheap local checks run quietly with zero token spend until a real change occurs. You can also turn any workspace into an Agent Assistant that shares a single Primary Chat with private IM bots, capture offline audio Records with local transcription, search and reference past conversations, and optionally connect multiple personal computers through end-to-end encrypted AgentNet. Releases include native installers for Apple Silicon Macs, Intel Macs, and Windows x64.

- [Repository and Apache-2.0 license](https://github.com/hAcKlyc/MyAgents)
- [English documentation](https://myagents.io/en/docs)
- [Latest release and installers](https://github.com/hAcKlyc/MyAgents/releases/latest)
