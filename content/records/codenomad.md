---
name: CodeNomad
repoUrl: https://github.com/NeuralNomadsAI/CodeNomad
projectType: real-app
category: developer-tools
stack: rust
summary: A native Rust workspace for OpenCode V2 built on the Rune UI framework, targeting Windows, macOS, Linux, WebAssembly browsers, Android, and iOS with multi-project tabs, Git worktrees, recursive Missions, embedded web previews, and encrypted remote control.
description: Native Rust workspace for OpenCode V2 across desktop, web, and mobile with parallel projects and HTTPS remote control.
platforms:
  - windows
  - macos
  - linux
  - web
  - android
  - ios
  - desktop
licenses:
  - mit
links:
  github: https://github.com/NeuralNomadsAI/CodeNomad
  website: https://codenomad.neuralnomadsai.org/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/NeuralNomadsAI/CodeNomad/releases/latest
      verified: true
tags:
  - ai-agents
  - coding-assistant
  - rust
  - git-worktrees
  - remote-access
whyListed:
  - Combines a native Rust desktop, web, and mobile interface with a standalone server that keeps sessions running in the background.
  - Supports local and paired remote repositories side by side over HTTPS without requiring an OpenCode plugin.
  - Ships public source code, multilingual user documentation, and signed cross-platform releases on GitHub.
bestFor:
  - Managing parallel OpenCode sessions, Git worktrees, and split diffs across multiple repositories from one window.
  - Supervising long-running coding agents from a phone or browser over encrypted pairing without exposing inbound ports.
caveats:
  - Requires an installed OpenCode V2 backend to run coding agents and sessions.
  - Ships desktop installers, Linux AppImage, and Android builds on GitHub Releases, while iOS uses an unsigned package or the paired web client.
seo:
  title: "CodeNomad: Native Rust OpenCode Workspace"
  description: "CodeNomad is a native Rust workspace for OpenCode V2 across desktop, web, and mobile, with multi-project tabs, Git worktrees, and HTTPS remote control."
addedAt: 2026-12-28
submittedBy: pascalandr
---

## What it does

CodeNomad is a cross-platform workspace for OpenCode V2 written in Rust with the Rune UI framework and a standalone Rust server. Each window can open local repositories alongside projects hosted on paired remote machines, letting developers review inline and split diffs, switch Git worktrees, search full conversation history, and run recursive multi-agent Missions in parallel.

Because the workspace talks directly to OpenCode without installing a plugin, sessions stay alive on the host when desktop windows close and can be picked up from another computer, a browser, or a phone over HTTPS pairing or an OpenTunnel relay.

## Install

Download installers and archives for Windows (x64), macOS (Apple Silicon and Intel x64), Linux, and Android from [GitHub Releases](https://github.com/NeuralNomadsAI/CodeNomad/releases/latest), or read the setup and pairing guides in the [CodeNomad documentation](https://codenomad.neuralnomadsai.org/). Submitted by the CodeNomad maintainer.
