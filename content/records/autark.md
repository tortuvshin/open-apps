---
name: Autark
repoUrl: https://github.com/teydra/OpenAutark
projectType: real-app
category: productivity
stack: javascript
description: Desktop app where a manager agent hands work to specialist agents running on Claude Code or Codex on your own computer, with chats, tasks and schedules.
platforms:
  - windows
  - macos
  - linux
  - android
  - ios
licenses:
  - apache-2.0
links:
  github: https://github.com/teydra/OpenAutark
  website: https://openautark.com
distribution:
  channels:
    - type: github-releases
      label: Windows, macOS and Linux installers
      url: https://github.com/teydra/OpenAutark/releases/latest
    - type: app-store
      label: iPhone app
      url: https://apps.apple.com/app/id6842164989
    - type: website
      label: Android preview
      url: https://openautark.com/download/android/
tags:
  - ai-agents
  - agent-orchestration
  - task-scheduling
  - claude-code
  - codex
whyListed:
  - A manager agent splits a goal into tasks, hands them to specialist agents and reports back in the chat.
  - Agents run through Claude Code or Codex on a Claude or ChatGPT plan you already pay for, without a separate Autark account or subscription.
  - Chats, tasks and agent memory are stored on your own computer, and schedules, messages or events can wake an agent.
bestFor:
  - People with a paid Claude or ChatGPT plan who want several agents working on ongoing tasks.
  - Recurring work that should start on a schedule and report back in a chat.
caveats:
  - Young project (first release November 2026) with frequent releases, so features and settings still change.
  - It needs a paid ChatGPT plan (Plus or higher) or a paid Claude plan (Pro or Max), and what an agent works with is sent to that provider.
  - The iPhone app needs a computer running Autark and has no voice calls yet; the Android app is a preview outside Google Play.
  - In Trust AI mode agents can do whatever your user account can; the preselected Secure mode asks before every command.
addedAt: 2027-01-02
submittedBy: teydra
seo:
  title: "Autark: AI Agent Team on Your Computer"
  description: Autark is an Apache-2.0 desktop app where a manager agent hands work to Claude Code and Codex agents on your computer, with chats, tasks and schedules.
---

## What it does

Autark sets up a small company of AI agents on your computer. You write to a manager agent in a chat, it hands parts of the work to specialist agents, and the result comes back in the same chat. Tasks keep their own thread, and agents can be woken by a schedule, a message or an event.

The agents run through Claude Code or OpenAI Codex, signed in with your own paid plan. Chats, tasks and memory are stored on your machine, while the content an agent works on goes to the AI provider you connected. The phone apps let you follow the work and write to your agents; the Android preview can also run a company on the phone by itself.

## Install

Installers for Windows, macOS and Linux (AppImage and deb) are on the releases page. The iPhone app is in the App Store and needs iOS 17 or later. The Android preview is an APK from the project website for Android 8 or later.

## Compared with

[Eigent](/apps/eigent/) also splits a task over several agents and lets you pick from many models, while Autark uses Claude Code and Codex. [Alook](/apps/alook/) puts people and local coding agents into shared channels; Autark adds a manager that assigns the work. [OpenWork](/apps/openwork/) is closer to one agent working on your folders, and [MyAgents](/apps/myagents/) gives each project its own agent workspace on macOS and Windows.
