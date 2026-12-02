---
name: Orkas
repoUrl: https://github.com/Orkas-AI/Orkas
category: productivity
stack: javascript
summary: A desktop app where you describe a goal in one chat and a lead "Commander" agent plans it and
  hands the research, coding and document work to specialist AI agents. It is local-first, runs on
  macOS and Windows with installers and on Linux from source, and can also drive supported local
  coding agents.
description: Desktop app where a lead AI agent plans your goal and runs specialist agents for research, documents, media and code, on your own machine.
platforms:
  - macos
  - windows
  - linux
tags:
  - ai-agents
  - agent-orchestration
  - local-first
licenses:
  - mit
links:
  website: https://orkas.ai/?source=gh_openapps
bestFor:
  - Running ongoing research, content and document work as projects with to-dos and scheduled tasks.
  - Developers who want Claude Code, Codex and OpenCode working from one plan.
whyListed:
  - A Commander agent splits goals into to-dos and hands them to sixteen built-in specialists or to Claude Code, Codex, OpenCode, OpenClaw and Hermes-Agent.
  - Conversations, files, the document index and custom agents stay on your disk, and any provider key or local endpoint works.
  - The Electron and Node.js app is MIT licensed, and the source build runs without an account.
caveats:
  - Packaged installers are for macOS and Windows only; Linux runs from source.
  - Shared projects, cloud sync and web app publishing are only in the packaged app; the built-in model and paid plans cost money.
  - Automations only run while your computer is awake and Orkas is open.
seo:
  title: "Orkas: Desktop AI Agent Team"
  description: Orkas is a local-first desktop app where a Commander agent turns goals into plans and runs specialist AI agents in one chat. MIT; Mac, Windows, Linux.
addedAt: 2026-10-05
updatedAt: 2026-12-03
submittedBy: BlueSkyID666
---

## What it does

Orkas is a desktop app where you describe a goal in a chat and a lead agent, the Commander, either does the work itself or splits it into to-dos and hands them to specialist agents. Sixteen specialists ship with the app: a researcher that writes sourced reports, a content writer, a PPTX deck maker, image, video and voice studios, a UI designer, a repo-aware developer agent, an office agent for Word, Excel, PowerPoint and PDF files, and five e-commerce agents. You can also describe a role and have the Commander build a custom agent.

Work is organised around projects. A project keeps goals, rules, memory and files so a new conversation starts from them, and holds a to-do list shared by people and agents. With Auto-advance on, agents pick up the next to-do and bring finished work back for review. Scheduled automations repeat a task hourly, daily, weekly or monthly. Connectors reach Gmail, Google Calendar, Sheets, Drive, Notion, Slack, Shopify, Stripe and others; by default Orkas asks before it sends, posts or deletes anything. A local Library indexes your PDFs and documents so answers can cite source passages.

Orkas can also run command-line agents you already have installed (Claude Code, Codex, [OpenCode](/apps/opencode/), OpenClaw and Hermes-Agent) as local subprocesses, so one plan can send the code change to one agent and the review or release note to another.

## How it works

The app is built on Electron and Node.js. The Commander delegates through three tools: one runs a named agent and returns its result, one hands the rest of the conversation to an agent, and one runs an isolated anonymous worker without conversation history. Long tasks are condensed with checkpoints to fit the model's context.

Conversations, files, knowledge bases and custom agents are stored on your disk, in a workspace under ~/.orkas on macOS and Linux. The Library uses a local SQLite vector index with an embedding model that runs on your machine. Each agent keeps its own memory and skills, and when the app is idle a background review can update an agent's self-assessment, methods or learned skills.

All built-in agents share one model setting: the hosted Orkas model, your own key for Claude, OpenAI, Gemini, DeepSeek, Kimi, GLM, Qwen, MiniMax or Doubao, or any OpenAI- or Anthropic-compatible endpoint such as Ollama or LM Studio. With your own keys, calls go straight from your machine to the provider. External CLI agents keep their own model settings.

## Install

Packaged installers on the releases page and the website cover macOS 12 or later (Apple Silicon and Intel) and Windows 10 or later. The packaged app asks you to sign in and includes 500 credits for the built-in model.

Linux is source-only: glibc 2.34 or later on x64 or arm64, with no Alpine or other musl distributions. Clone the repository and run run.sh (or run.cmd on Windows) with Node 22.12 or later. The first launch downloads pinned Python, FFmpeg, whisper.cpp, an embedding model and other tools. The source build has no account and can run fully offline against a local model, then you add a key under Settings.

## Compared with

[Eigent](/apps/eigent/) and [Open Cowork](/apps/open-cowork/) are also open-source desktop agents for everyday files and documents. Open Cowork runs agent commands inside a local VM; Orkas runs on your machine directly and leans on project to-dos, automations and its own specialist roster. [Goose](/apps/goose/) is a single general-purpose agent with a desktop app and CLI, while Orkas is built around a coordinating agent and a team. More options are in [open-source Claude Cowork alternatives](/collections/open-source-claude-cowork-alternatives/).

## Limits

- Shared projects, cloud sync and publishing apps to a public web link exist only in the packaged app; the open-source build does not support them yet.
- The built-in model runs through Orkas's hosted service and costs credits; paid plans start at $11.99 a month. Voice input in the source build also sends audio to Orkas.
- Auto-advance and automations run only while your computer is awake and Orkas is open.
- The open-source build reports views and clicks on its GitHub star prompt with a local ID; the README says task content is excluded.
- New versions ship every one to two weeks (2.8.0 in late November), so features and settings change often.
