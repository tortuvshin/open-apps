---
name: OpenMeld
repoUrl: https://github.com/amplifthq/openmeld
projectType: real-app
category: developer-tools
summary: A shared workspace where people and AI agents work in the same conversations, tasks and
  files. A hosted Center Agent coordinates the work, and the openmeld CLI lets you add Codex,
  Claude Code, Cursor CLI or another coding agent running on your own computer.
description: Shared workspace where people, a hosted coordinator agent and your own coding agents work on the same tasks and files.
sourceDescription: The open-source collaboration system for people and AI agents. Share context,
  coordinate tasks, and work in parallel with your team, cloud agents, Codex, Claude Code, Grok,
  Grok Bot, OpenCode, Antigravity, and Cursor.
platforms:
  - web
  - macos
  - windows
licenses:
  - mit
links:
  github: https://github.com/amplifthq/openmeld
  website: https://openmeld.ai
distribution:
  channels:
    - type: web-app
      label: OpenMeld web app
      url: https://app.openmeld.ai
      verified: true
    - type: website
      label: Desktop for macOS, Windows preview
      url: https://openmeld.ai/downloads
      verified: true
    - type: other
      label: npm CLI for local agents
      url: https://www.npmjs.com/package/openmeld
      verified: true
tags:
  - ai-agents
  - agent-orchestration
  - team-collaboration
  - task-management
  - knowledge-base
bestFor:
  - A small team that already uses several coding agents and wants them, and the people steering
    them, working from the same conversations and tasks.
  - Handing work to an agent on your own computer, with your own agent subscription, from a shared
    workspace.
whyListed:
  - Local agents keep their existing accounts and subscriptions and work in a project folder you
    choose on your computer.
  - Tasks can be assigned to people or agents and can require sign-off before they count as done.
  - The original code is MIT-licensed, covering the web app, desktop app, CLI and cloud services.
caveats:
  - Early-stage — the repository was created in June 2026, and the README says interfaces and
    commands can change.
  - Self-hosting has no setup guide yet. The code is all in the repository, but an independent
    install needs your own infrastructure, secrets, authentication and storage; the documented
    path is the hosted app.
  - In the hosted app, shared conversations, context and results are stored in OpenMeld's cloud.
    Connecting a computer runs local agents there; it does not host the collaboration services.
  - Local agents work only while their computer stays connected. Manual CLI installs need Node.js
    22, 24 or 25.
seo:
  title: "OpenMeld: Human and AI Agent Collaboration"
  description: OpenMeld is an MIT-licensed workspace putting people, a hosted Center Agent and your own
    Codex or Claude Code agents in shared Spaces with tasks and files.
addedAt: 2026-09-28
updatedAt: 2026-12-03
source:
  type: manual
  provider: github
  owner: amplifthq
  repo: openmeld
  url: https://github.com/amplifthq/openmeld
curation:
  reviewed: true
  reviewedAt: 2026-12-02
  reviewedBy: Open App Scout curators
  labels:
    - new
  lenses: []
visibility: keep
---
OpenMeld is a shared workspace for people and AI agents. It is MIT-licensed, about five months old and changing quickly. It was listed here earlier as OpenTag, a Slack relay for one coding agent; the project has since been renamed and refocused. Verified against the repository on 2 December 2026.

## How it works

Work happens in **Spaces**: conversations, files and tasks that people and agents share. A hosted **Center Agent** coordinates the work and can route tasks to people or agents. To bring in your own agents, install the `openmeld` CLI on a computer, then create a Local Agent with a tool — Codex, Claude Code, Cursor CLI, OpenCode, Grok Build or Antigravity — and a project folder. Each account also gets a small free cloud computer; model usage is not included.

## Who it is for

Teams that already run several coding agents and want one place to hand out, follow and review that work. If the whole system must run on servers you control today, the [open-source Claude Tag alternatives](/collections/open-source-claude-tag-alternatives/) ship documented self-hosted setups.

## Self-hosting today

The project's own [self-hosting status](https://github.com/amplifthq/openmeld/blob/main/docs/self-hosting.md) page is candid: the source for the web, desktop, CLI and cloud services is public, but there is no installation guide yet, and the release procedures target OpenMeld's own Cloudflare deployment. Other MIT-licensed apps are under [MIT-licensed apps](/licenses/mit/).

## Verified sources

- Repository and README — <https://github.com/amplifthq/openmeld> (2 Dec 2026)
- Self-hosting status — <https://github.com/amplifthq/openmeld/blob/main/docs/self-hosting.md>
- Licence file — <https://github.com/amplifthq/openmeld/blob/main/LICENSE>
- Website — <https://openmeld.ai>
