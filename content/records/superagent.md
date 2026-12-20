---
name: "Superagent"
repoUrl: https://github.com/pungme/superagent-desktop
category: developer-tools
stack: react
description: "Desktop app where one chat runs a team of Claude Code, Codex and Antigravity coding agents, each on its own git branch, with a real browser, an iOS Simulator and an iPhone app to answer them."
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
  - "One Conductor chat splits a job into agents, each in its own git worktree and branch, and tracks them as cards: needs you, working, waiting, ready to check, done"
  - "The agent drives a real browser with your signed-in sessions and an iOS Simulator streamed into the window, so it can check its own work"
  - "The iPhone app shows the same agents and questions, end-to-end encrypted through a relay that stores nothing; the iOS app and the relay are open source too"
bestFor:
  - "Developers already paying for Claude Code or Codex who run several sessions at once"
  - "iOS and web builders who want the agent to look at the running app, not just the code"
caveats:
  - "The Mac app is Apple Silicon only; the Windows build is a beta and its installer is not code-signed yet"
  - "It runs agents rather than being one: you need Claude Code, Codex or Antigravity and its account"
addedAt: 2026-12-20
submittedBy: pungme
---

Superagent is an MIT-licensed Electron app for macOS and Windows, with a SwiftUI iPhone and iPad companion and a Cloudflare Worker relay, all open source. It installs from GitHub Releases, `brew install --cask pungme/tap/superagent` or a Scoop bucket. Disclosure: I build Superagent.
