---
name: OmegaStar
repoUrl: https://github.com/itsfutsy/OmegaStar
category: productivity
stack: tauri
description: Desktop app for building AI agents by describing who you'd hire and teaching them in conversation, run through your own Claude Code or Codex.
platforms:
  - macos
  - windows
  - linux
licenses:
  - agpl-3.0
tags:
  - ai-agents
  - agent-orchestration
  - task-automation
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/itsfutsy/OmegaStar/releases/latest
bestFor:
  - People who want agents doing routine work without learning how to build agents.
  - Small business owners who already use Claude Code or Codex.
whyListed:
  - Uses the coding agent, browser and logins already on your computer, so there is no server to host.
  - Turns corrections made in conversation into versioned skills in the open Agent Skills format.
  - Puts real colleagues on the same org chart as the agents, with how to reach them.
caveats:
  - Young project (first release November 2026), listed as an exception to the 50-star guideline because it puts real people and agents on one org chart and runs on the user's own coding agent.
  - Needs Claude Code or Codex installed and signed in.
  - Beta software. Employees run under your login. On Claude Code there's no sandbox, and on Codex they never ask for approval. The Windows installer is unsigned.
  - The desktop app is free. The optional iPhone and Android app needs a paid subscription.
seo:
  index: false
  title: "OmegaStar: Open Source AI Employees App"
  description: OmegaStar is an open source desktop app for building AI agents by talking to them like new hires, run through your own Claude Code or Codex.
addedAt: 2026-12-26
submittedBy: itsfutsy
---

## What it does

You describe who you'd hire and talk to them like a new employee. OmegaStar gives each one a role, a folder and a schedule, and runs them through the Claude Code or Codex already on your computer. When you correct an employee, it can write the change into a skill and use it next time. Skill edits are versioned, so you can compare and undo them.

The people you work with go on the same org chart, with a note on how to reach them, so an employee knows who to ask. New employees start Supervised. On Claude Code, blocked actions wait in the Inbox for your approval. On Codex, they never ask.

## Install

Install Claude Code or Codex and sign in first. Then download the macOS, Windows or Linux build from GitHub Releases. Schedules run from the tray while the computer is awake.

## Compared with

A coding agent in a terminal can already do much of this work. OmegaStar adds the roles, schedules and skill history around it, plus approvals on Claude Code, so you don't have to script them yourself. It isn't a general chat bot, a tool your whole team signs into or a sandbox: employees run under your own login, and usage counts towards your own plan.
