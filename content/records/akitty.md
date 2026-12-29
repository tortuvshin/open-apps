---
name: AkiTTY
repoUrl: https://github.com/defai-digital/akitty
category: developer-tools
stack: macos
description: "A native Mac terminal that keeps shells running in detached workspaces and lets you approve commands requested by coding agents."
platforms:
  - macos
tags:
  - terminal-emulator
  - ssh
  - coding-agents
licenses:
  - mit
links:
  website: https://akitty.automatosx.com/
whyListed:
  - "You can detach and reattach to the same local or remote shells without restarting their jobs."
  - "The source shows how a Swift interface and a Rust terminal engine coordinate input and screen updates."
caveats:
  - "Young project (first release October 2026) with a small community, listed as an exception to the 50-star guideline because the maintainers publish reproducible tests for shell continuity and command approval."
  - "The desktop app requires Apple Silicon and a recent macOS release."
  - "Workspace persistence depends on the host and its workspace service staying running."
seo:
  index: false
  title: "AkiTTY: Native Terminal for Mac"
  description: "Small community project: AkiTTY keeps Mac shells running after you detach, ships as a ZIP and is open source under the MIT License."
addedAt: 2026-12-29
submittedBy: Pzalms
---

## What it does

AkiTTY is a terminal for Apple Silicon Macs. Put a build in one pane and its logs in another, then close the workspace window. When you attach again, the same processes are still running if the host and workspace service stayed up. A Linux machine accessed over SSH can host the workspace too.

For a coding session, the Mac can collect requests from several agents. You can inspect which pane a command would use before deciding whether to let it run. Each agent keeps its own permissions.

## Install

Download the Apple Silicon ZIP from [the release page](https://github.com/defai-digital/akitty/releases/latest), unzip it and move the app to Applications. Check the [installation requirements](https://github.com/defai-digital/akitty#install) first. To try persistence, create a named workspace, start a short timer and close the window. Reattach before the timer finishes.

## Compared with

A regular shell in a terminal window usually ends when its window closes. A detached workspace has a separate process that keeps the shells alive. Detaching lets a job continue in the background. Ending the workspace stops those processes. A host restart can still interrupt your work.
