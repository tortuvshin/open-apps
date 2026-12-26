---
name: Threadlines
repoUrl: https://github.com/Threadlines/threadlines
projectType: real-app
category: developer-tools
stack: react
summary: A desktop app for running Claude Code, Codex, OpenCode and other coding agents on your own
  computer. Several agents can work in one conversation, each conversation can have its own Git
  worktree, and pull requests, CI checks and a browser sit beside the chat.
description: Run several coding agents in one desktop app, with Git worktrees, pull requests and a browser beside the chat.
platforms:
  - macos
  - windows
  - linux
  - desktop
licenses:
  - mit
links:
  github: https://github.com/Threadlines/threadlines
  website: https://www.threadlines.dev
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/Threadlines/threadlines/releases/latest
    - type: website
      label: threadlines.dev downloads
      url: https://www.threadlines.dev/download
tags:
  - ai-coding-agent
  - agent-orchestration
  - git-worktrees
  - electron
bestFor:
  - Having a second agent review or question the first one's work in the same conversation.
  - Running several tasks at once, each in its own Git worktree, and following their pull requests and CI checks.
  - Checking on agents from a phone, or running them on another computer you own.
whyListed:
  - Runs Claude Code, Codex, OpenCode and other agents with the accounts you already have, and needs no Threadlines account.
  - The TypeScript code shows how one Electron and React app drives several agents, each through its own interface.
caveats:
  - Small community project, first released publicly in July 2026.
  - It runs coding agents rather than being one, so you need an account with at least one of them.
  - Anonymous usage analytics are on by default in official builds, and you can turn them off in Settings.
  - The Linux download is an unsigned AppImage for x64 only.
seo:
  title: "Threadlines: Desktop App for Coding Agents"
  description: Threadlines runs Claude Code, Codex and other coding agents in one desktop app for macOS, Windows and Linux. Open source under the MIT License.
addedAt: 2026-12-22
submittedBy: badcuban
---

## What it does

Threadlines gives each conversation with a coding agent its own thread. A thread can work in your project folder or in a separate Git worktree, with the terminal, changed files, pull request, CI checks and a browser beside the chat. You can add a second agent to a thread to answer a question or review the first one's changes, and an agent can split a large job into new threads.

You can link several computers and see what each one is running. A phone can connect by QR code to follow threads and get alerts. Tasks can also start on a schedule or from a GitHub issue, but only while the app is running.

## Install

Download the app for macOS, Windows or Linux from GitHub Releases. The first-run setup finds the agents you have, installs the ones you pick and signs you in. A Docker image is available for running it on a server.

## Compared with

[Emdash](/apps/emdash/) is the closest app here. It supports more agents and more issue trackers, including Linear, and also runs tasks in Git worktrees. Threadlines adds several agents in one conversation and access from a phone. [LoopTroop](/apps/looptroop/) puts more weight on planning: several models compare plans before any code is written, and a person approves each pull request.
