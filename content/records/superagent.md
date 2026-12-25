---
name: "Superagent"
repoUrl: https://github.com/pungme/superagent-desktop
category: developer-tools
stack: react
description: "Desktop app where one chat runs a team of Claude Code, Codex and Antigravity agents, each on its own git branch, with a built-in browser."
sourceDescription: "Free, open-source Mac app for Claude Code, Codex and Antigravity. Your AI coding agent with a real browser, iOS Simulator, parallel chats on git worktrees, and an iPhone app."
platforms:
  - macos
  - windows
  - ios
  - desktop
tags:
  - ai-agents
  - ai-coding-agent
  - ios-simulator
  - end-to-end-encryption
licenses:
  - mit
links:
  website: https://superagent.computer/
whyListed:
  - "One Conductor chat splits a job into agents, each in its own git worktree and branch, and tracks them as cards: needs you, working, waiting, ready to check, done."
  - "Agents drive a built-in browser and, on macOS, an iOS Simulator streamed into the window, so they can check their own work."
  - "The iPhone app shows the same agents and questions over an end-to-end encrypted relay; the iOS app and the relay are open source too."
bestFor:
  - "Developers already paying for Claude Code or Codex who run several sessions at once."
  - "iOS and web builders who want the agent to look at the running app, not just the code."
caveats:
  - "Young project (first release August 2026), listed as an exception to the 50-star guideline because it ships frequent releases and combines parallel agents, a browser and an iOS Simulator they can drive, and an open-source iPhone companion in one app."
  - "The Mac app is Apple Silicon only; the Windows build is a beta and its installer is not code-signed yet."
  - "It runs agents rather than being one: you need Claude Code, Codex or Antigravity and its account."
seo:
  index: false
  title: "Superagent: Run Coding Agents in Parallel"
  description: "Superagent runs Claude Code, Codex and Antigravity agents in parallel from one chat on macOS, with a Windows beta. Open source under the MIT License."
addedAt: 2026-12-20
submittedBy: pungme
---

Superagent is a desktop app for people who already use a coding agent and want several working at once. It is an Electron app for macOS and Windows, with a SwiftUI companion for iPhone and iPad and a small Cloudflare Worker relay between them. All three are open source.

## What it does

You describe a job in the Conductor chat. It starts an agent for each part, and each agent works in its own git worktree and branch, so their changes do not overwrite each other. The Conductor shows every agent as a card and collects the questions that need an answer.

An agent can open the built-in browser to click through the page it just changed. On macOS it can also install an app in an iOS Simulator and look at the screen. The iPhone app shows the same chats and lets you answer from there.

## Install

Download the disk image or the Windows installer from GitHub Releases. On a Mac, `brew install --cask pungme/tap/superagent` also works, and Windows has a Scoop bucket.

## Compared with

You can also run Claude Code or Codex in several terminal tabs, which works on more systems, but then you create the worktrees and watch each tab yourself. Superagent has no local model support of its own.
