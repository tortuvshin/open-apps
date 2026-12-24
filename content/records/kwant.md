---
name: "kwant"
repoUrl: https://github.com/alexsergivan/kwant
category: productivity
stack: rust
description: "kwant is an open-source (AGPL-3.0), self-hosted team of AI agents in one Rust binary with a web UI. It is an open-source, self-hosted alternative to Grok Bot, Claude Duet and OpenAI Dots, run on a laptop, a VPS or with Docker."
sourceDescription: "Your own team of AI bots in one self-hosted binary: spaces, every account you have, handoffs, approvals and routines. Open-source, self-hosted alternative to Grok Bot, Claude Duet and OpenAI dots. Rust + React."
platforms:
  - web
  - macos
  - windows
  - linux
  - desktop
tags:
  - self-hosted
  - ai-agents
  - multi-agent
  - foss-alternative
  - rust
licenses:
  - agpl-3.0
links:
  website: https://kwant.si
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/alexsergivan/kwant/releases/latest
      verified: false
    - type: self-host
      label: Self-host
      url: https://github.com/alexsergivan/kwant/pkgs/container/kwnt
      verified: false
whyListed:
  - "Bots share chats, hand work to each other with @mentions, run routines on a schedule, and ask before risky steps."
  - "Separate spaces for work and private use, each with its own bots, accounts and approval rule."
  - "Works with Claude, Codex or Grok CLI logins, API keys, local Ollama or any OpenAI-compatible server."
  - "One ~50 MB download with the web app inside; desktop apps for macOS, Linux and Windows, plus a Docker image."
bestFor:
  - "People who want a team of always-on AI bots on their own computer or server."
  - "Self-hosters looking for an open-source alternative to Grok Bot, Claude Duet or OpenAI Dots."
caveats:
  - "Needs at least one AI account or API key, or a local model server."
  - "The Docker image listens on port 8799 and keeps data in /data."
addedAt: 2026-12-24
submittedBy: alexsergivan
---
