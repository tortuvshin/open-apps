---
submittedBy: conrader
name: SwarmHub
repoUrl: https://github.com/conrader/swarmhub
projectType: real-app
category: developer-tools
stack: macos
summary: A native Mac chat app where each contact is a persistent coding bot running on the agent CLI
  you already signed in to, on the Mac itself or on a macOS or Linux server over SSH. It supports
  Claude Code, Codex, Gemini CLI (beta) and OpenCode. You follow each bot's tool steps live and hand
  work from one bot to another; where the runtime allows it, you answer approvals in the chat.
description: Native Mac chat app that runs Claude Code, Codex, Gemini CLI and OpenCode as persistent bots on your Mac or an SSH server.
sourceDescription: Open-source Grok Bot alternative for Mac ($0, MIT). Run Claude Code, Codex, Gemini CLI & OpenCode
  as a team on your Mac or SSH server.
platforms:
  - macos
licenses:
  - mit
links:
  github: https://github.com/conrader/swarmhub
  website: https://swarmhub.org
  docs: https://github.com/conrader/swarmhub/blob/main/docs/guide.md
distribution:
  channels:
    - type: github-releases
      platform: macos
      label: GitHub Releases
      url: https://github.com/conrader/swarmhub/releases/latest
      verified: false
    - type: other
      platform: macos
      label: Homebrew tap (conrader/swarmhub/swarmhub)
      url: https://github.com/conrader/homebrew-swarmhub
      verified: false
tags:
  - foss-alternative
  - desktop-app
  - developer-tools
  - productivity
bestFor:
  - Running several coding-agent CLIs as named, always-on bots and passing tasks between them.
  - Keeping bots on your own server over SSH while chatting with them from a Mac.
  - Moving from Grok Bot — the importer brings over each bot's instructions and recent history.
whyListed:
  - Self-described Grok Bot alternative with signed, notarized universal builds and a Homebrew cask.
  - Bots run on your machine or your server with your own CLI logins; no SwarmHub account or cloud.
  - Bundles a local stdio MCP server that gives the supported agent CLIs typed tools for handoffs and helpers.
caveats:
  - Young project (created October 2026) with 5 stars, listed as an exception to the 50-star guideline because it is an actively developed, signed and notarized app with frequent releases, a Homebrew cask and full architecture docs.
  - Setup installs Herdr Core and the SwarmHub workspace service on the Mac or server that runs the bots.
  - The app is macOS 14+ only; Linux is supported only as an SSH server for bots.
  - Needs a supported agent CLI (Claude Code, Codex, Gemini CLI (beta) or OpenCode) installed and signed in;
    those providers bill their own usage.
  - Gemini CLI (beta) returns one completed reply per turn and handles approvals in its own terminal.
relations:
  - type: alternative-to
    to: grok-bot
    evidence:
      type: self-described
      url: https://github.com/conrader/swarmhub
      quote: Open-source Grok Bot alternative for Mac ($0, MIT).
      checkedAt: 2026-11-30
seo:
  title: "SwarmHub: Open Source Grok Bot Alternative"
  description: SwarmHub runs Claude Code, Codex, Gemini CLI and OpenCode as persistent chat bots on your Mac or an SSH server, with live tool steps and handoffs.
addedAt: 2026-11-30
source:
  type: manual
  provider: github
  owner: conrader
  repo: swarmhub
  url: https://github.com/conrader/swarmhub
---
SwarmHub is a native Mac chat app for coding agents. Each bot is a long-running agent CLI session on the Mac or on a server reached over SSH, and the app shows its tool steps as they happen. It supports Claude Code, Codex, Gemini CLI (beta) and OpenCode. Bots can hand work to each other and spawn short-lived helpers. Checked against the repository on 30 November 2026, at release v0.8.144.

## What it does

- **Persistent bots** on this Mac or a macOS/Linux server over SSH, with one-click server setup and automatic port forwarding.
- **Handoffs and helpers** through a bundled local MCP server (`swarmhub-herdr mcp`), registered with Claude Code, Codex, Gemini CLI and OpenCode.
- **Live tool steps and mid-turn steering** in a chat window, plus group chats and scheduled routines. Approvals are answered in the chat where the runtime supports it. Gemini CLI handles them in its own terminal.
- **Grok Bot import** — brings over a bot's instructions and a readable archive of its recent chat history.

## Licence in practice

The app and the runner are MIT. There is no SwarmHub account, subscription or token markup; you use your own provider login, and the provider bills you as usual.

## Verified sources

- Repository and README — <https://github.com/conrader/swarmhub> (30 Nov 2026)
- Releases — <https://github.com/conrader/swarmhub/releases>
- Setup guide — <https://swarmhub.org/setup/>
