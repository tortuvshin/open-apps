---
name: Knovum
repoUrl: https://github.com/madebyzan/knovum
category: productivity
stack: tauri
description: A local-first AI knowledge workspace that turns scattered notes, PDFs and recordings into connected knowledge, cited answers and finished work.
platforms:
  - macos
  - windows
  - desktop
licenses:
  - mit
tags:
  - note-taking
  - knowledge-management
  - local-first
  - offline-first
  - ai
  - mcp
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/madebyzan/knovum/releases/latest
bestFor:
  - Research spread across notes, browser tabs, PDFs and recordings that needs to end up as cited answers or finished content.
  - Keeping a whole source library on your own machine with no account and no cloud dependency.
whyListed:
  - Answers cite the exact page, paragraph or timestamp they came from, and a citation is marked stale when its source is edited instead of quietly drifting.
  - Notes, webpages, documents, video and recordings live in one workspace, with transcription and OCR running on the machine after the models download.
  - A loopback-only MCP server, shipped in v0.6.0, lets an outside AI client search and read a Space on the user's own machine, with OAuth approval or a scoped token per client.
caveats:
  - Young project, public since September 2026 and maintained by a small team.
  - No Linux build. macOS 14+ (Apple Silicon and Intel) and Windows 10 2004+ (x64) only.
  - One anonymous app-start event per install per day is sent by default, with an opt-out in Settings → About.
  - Answers and generation need a model provider you configure, which can be a local endpoint such as Ollama.
seo:
  title: "Knovum: Local-First AI Knowledge Workspace"
  description: "Knovum is an MIT-licensed, local-first AI workspace for macOS and Windows that turns notes, PDFs and recordings into connected knowledge and cited answers."
addedAt: 2026-12-04
updatedAt: 2026-12-16
submittedBy: madebyzan
---

## What it does

Knovum is for people whose research is scattered across notes, browser tabs, PDFs and recordings. You gather it into one Space, arrange it visually, and mark up claims, evidence and questions so the connections between sources stay visible. Ask a question and the answer points back to the page in the PDF, the second in the recording or the heading in the note. When a source is edited afterwards, its citations are marked stale rather than left pointing somewhere else. The built-in MCP server has shipped since v0.6.0 and listens only on 127.0.0.1, so an MCP-compatible desktop agent can read the same Space on your machine. Clients that support MCP OAuth get a native approval dialog where you choose the access level and which Spaces it may touch, and clients that only accept a static header use a token generated per client. Either grant can be changed or revoked later in Settings → Local Access.

The same selection can then become a document, an image, a subtitled video or a voiceover, with a record of what it was built from. The library lives on your machine, there is no Knovum account, and search, transcription and OCR run on-device after their models download. For answers and generation you pick the provider, which can be a local endpoint such as Ollama, and a cloud call sends only the context that task needs.

## Who it is for

Researchers, students and writers who keep primary sources (including audio and video) beside their notes and want traceable answers rather than a chatbot. Linux users should look elsewhere for now; [Joplin](/apps/joplin/) and [AFFiNE](/apps/affine/) cover local-first notes there, and [AnythingLLM](/apps/anythingllm/) covers document chat with local models on all three desktops.
