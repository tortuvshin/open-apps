---
name: Gold VM Manager
repoUrl: https://github.com/wbw20000/gold-vm-manager
projectType: real-app
category: developer-tools
summary: A free, open-source native app for macOS (Apple Silicon) and Windows that runs Claude Code,
  Codex and other coding agents inside isolated VMs, giving each guest its own proxy exit and keeping
  agent work off the host. An optional paid mailbox extension lets host agents dispatch tasks into
  the guests over a one-way mailbox.
description: Run coding agents in isolated VMs on Mac and Windows, each guest with its own proxy
  exit, so agent work never touches your host environment.
platforms:
  - macos
  - windows
links:
  github: https://github.com/wbw20000/gold-vm-manager
  website: https://goldvmmanager.com
tags:
  - ai-coding-agents
  - virtualization
  - isolation
bestFor:
  - Running Claude Code or Codex without handing the agent your whole host environment.
  - Keeping several agent accounts or proxy exits apart in separate guests.
  - Dispatching tasks from a host agent into VMs over a one-way mailbox.
whyListed:
  - A native Swift app on macOS with a Windows build, instead of hand-rolled VM scripts.
  - Per-guest proxy exits and clipboard policy give real isolation boundaries for coding agents.
caveats:
  - The base app is free and open source; the mailbox extension for host-agent dispatch is a $29 one-time purchase.
  - One-click macOS guest preinstall needs Apple Silicon and a recent macOS version.
---

Gold VM Manager is a native desktop app whose job is isolation: it creates and manages VMs on your
Mac (Apple Silicon, using Apple's virtualization stack, including preinstalled macOS guests) or on
Windows, and you run coding agents such as Claude Code or Codex inside those guests rather than on
the host. Each guest gets its own network exit, so an agent behind a proxy never shares that proxy
with your everyday apps, and clipboard sync between host and guest can be switched off per machine
when you want a hard boundary.

The base app is free and open source. Beside it there is an optional paid extension, the mailbox,
which lets an agent on your host (Codex CLI, Antigravity, DeepSeekHarness, Orca and similar) hand
tasks to Claude Code inside a guest over a one-way mailbox with read-only inbound and read-write
outbound channels, so a whole fleet of agents can be driven from one sentence without switching
windows.

**A good fit**

- People running several coding agents who want each one confined to its own guest with its own
  proxy exit.
- Mac and Windows users who want managed VMs with a graphical installer instead of manual
  virtualization commands.

**Look elsewhere**

- You only want a single terminal agent with no VM layer.
- You need Linux guests: this app focuses on Debian and macOS guests.