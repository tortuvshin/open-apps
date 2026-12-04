---
submittedBy: bart6114
name: Loofah
repoUrl: https://github.com/bart6114/loofah
projectType: real-app
category: productivity
stack: tauri
summary: Free meeting notes for the Mac that record and transcribe on your own computer and save
  everything as plain Markdown, with no account, backend or telemetry. Optional summaries use the
  AI model you choose, and a read-only local MCP server lets agents read the vault; it is a Tauri
  and Rust desktop app with a CLI.
description: Meeting notes for Mac, recorded and transcribed on your computer and saved as Markdown.
sourceDescription: Free, open-source meeting notes for macOS with private on-device transcription,
  Markdown storage, and optional bring-your-own AI—no accounts, subscriptions, or telemetry.
platforms:
  - macos
  - desktop
licenses:
  - mit
links:
  github: https://github.com/bart6114/loofah
  website: https://loofah.io
distribution:
  channels:
    - type: github-releases
      platform: macos
      label: GitHub Releases
      url: https://github.com/bart6114/loofah/releases/latest
      verified: true
    - type: website
      platform: macos
      label: Loofah website
      url: https://loofah.io
      verified: true
tags:
  - offline-first
  - privacy
  - notes
  - cli
bestFor:
  - Keeping meeting recordings, transcripts, notes, research, and agent-created artifacts in one
    local Markdown vault.
  - People who want on-device meeting transcription without adding a bot to calls.
whyListed:
  - The complete MIT-licensed application is available to run, inspect, and study.
  - The codebase combines a Tauri desktop app, Rust CLI, local transcription, Markdown storage, and
    read-only MCP access.
caveats:
  - Young project (first release August 2026), listed as an exception to the 50-star guideline because it ships signed, notarized macOS builds on a frequent release schedule and keeps meeting notes as plain local Markdown with no account or backend.
  - Built on the Anarlog codebase, whose history makes up most of the repository.
  - The desktop app is for Apple Silicon Macs, with a Windows 11 port in preview; the CLI also supports Linux.
relations:
  - type: alternative-to
    to: granola
    evidence:
      type: editorial
      checkedAt: 2026-09-22
seo:
  index: false
  title: "Loofah: Local Meeting Notes App for Mac"
  description: Loofah is a local-first meeting notetaker for macOS that records and transcribes on-device and saves notes as plain Markdown. MIT, no account or telemetry.
addedAt: 2026-08-31
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: bart6114
  repo: loofah
  url: https://github.com/bart6114/loofah
curation:
  reviewed: false
  labels: []
  lenses: []
visibility: keep
---

Loofah records your meetings on a Mac and transcribes them on the machine itself, so the audio does not go to a transcription service and no bot joins the call. Each session is saved as Markdown in a vault folder, which you can search, edit, back up or sync like any other notes. Transcripts are kept as structured JSON, and you can export a session when you want the transcript in Markdown too.

You download a signed, notarized build for Apple Silicon Macs on macOS 15 or later from the website or GitHub Releases. There is no account, subscription, billing or telemetry. Summaries are optional and use the model you pick: OpenAI, Anthropic, Gemini, OpenRouter, or a local model through Ollama or LM Studio. A Windows 11 port is in preview.

The main difference from hosted notetakers such as Granola is that your notes stay readable without the app. The bundled `loof` CLI can create notes, import recordings and save agent work into the vault, and its MCP server gives scripts and coding agents read-only access to past meetings.
