---
submittedBy: ldbumble
name: Taskuary
repoUrl: https://github.com/ldbumble/taskuary
projectType: real-app
category: productivity
stack: react
summary: A local work inbox that gathers email, chat messages and reports, uses AI to sort tasks and
  draft replies, and queues every proposed reply or action for you to approve. It also runs
  scheduled reports and coding CLI sessions, with a React interface over a FastAPI and SQLite backend.
description: A local AI work inbox that gathers email and chat, drafts replies and waits for your
  approval.
platforms:
  - web
  - windows
  - macos
  - linux
licenses:
  - mit
links:
  github: https://github.com/ldbumble/taskuary
  website: https://taskuary.com
  demo: https://taskuary.com/demo/
distribution:
  channels:
    - type: github-releases
      platform: windows
      label: Windows executable
      url: https://github.com/ldbumble/taskuary/releases
      verified: false
    - type: other
      label: PyPI
      url: https://pypi.org/project/taskuary/
      verified: false
tags:
  - self-hosted
  - local-first
  - ai-agents
  - task-management
  - workflow-automation
  - email
bestFor:
  - People who want to organize incoming work and review AI-prepared results in one place.
  - Developers studying connector ingestion, agent sessions, and approval workflows in a local
    application.
whyListed:
  - Combines a usable work inbox, task board, reports, and agent workspaces in a React and Python
    application.
  - Supports installation through a Windows executable, Python package, or Docker, with a browser
    demo for evaluation.
caveats:
  - Young project (first release August 2026) and still pre-1.0, so breaking changes are possible.
  - AI features require a configured provider or local model; coding agents require a supported CLI
    and its setup.
  - The browser demo uses fictional data and cannot connect to services, send messages, or run
    agents.
seo:
  title: "Taskuary: Local AI Work Inbox"
  description: Taskuary is an MIT-licensed local work inbox for email, chat and reports where AI
    organizes tasks, drafts replies and hands work to agents for review.
addedAt: 2026-09-14
updatedAt: 2026-12-02
source:
  type: submit
  provider: github
  owner: ldbumble
  repo: taskuary
  url: https://github.com/ldbumble/taskuary
curation:
  reviewed: false
  labels: []
  lenses: []
visibility: keep
---

Taskuary gathers email from Gmail and Outlook, chats from Slack, Teams, WhatsApp and Telegram, GitHub notifications, alerts and scheduled reports into one list, sorted into tasks, things that can wait and FYI. Each item opens as a chat in which an AI agent does the work: it reads the thread, looks things up, drafts the reply or builds the spreadsheet, and hands you a card to send, post or pay. Nothing leaves until you press that button.

Windows users can grab an installer from GitHub Releases that needs no admin rights or Python. Elsewhere, `pip install taskuary` or Docker Compose starts it in your browser at a local address. The first run asks for an AI, which can be an API key, Claude Code, Codex, Gemini or a local model, plus at least one inbox. A browser demo shows the interface first.

What sets it apart from AI email assistants is how it limits the model: the step that reads incoming mail can only label it, strangers cannot start agents until you trust them, and saved passwords are typed by Taskuary itself rather than given to the AI. Your data lives in one local file.
