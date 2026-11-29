---
submittedBy: alichherawalla
name: Off Grid AI Desktop
repoUrl: https://github.com/off-grid-ai/OGAD
projectType: real-app
category: productivity
stack: javascript
summary: A desktop AI app for macOS, Windows and Linux that downloads open models and runs them on
  your own computer for chat, vision, image generation, voice and questions over your documents. It
  also serves those models to other apps through one local OpenAI-compatible API.
description: Run open AI models on your own computer for chat, images, voice and document search, with no account.
sourceDescription: Your private, on-device personal AI assistant for macOS, Windows and Linux. Chat,
  create, search files, and connect tools with local models. Includes an OpenAI-compatible API.
platforms:
  - macos
  - windows
  - linux
  - desktop
licenses:
  - agpl-3.0
links:
  github: https://github.com/off-grid-ai/OGAD
  website: https://getoffgridai.co
  download: https://github.com/off-grid-ai/OGAD/releases/latest
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/off-grid-ai/OGAD/releases/latest
      verified: true
tags:
  - open-source
  - desktop-app
  - cross-platform
  - ai
  - local-first
  - offline-first
  - privacy
bestFor:
  - Chatting with open models on your own laptop, with no account and no API key.
  - Generating images locally with Stable Diffusion family models.
  - Giving scripts and other local tools an OpenAI-compatible endpoint at 127.0.0.1:7878.
whyListed:
  - A complete AGPL-3.0 Electron and TypeScript desktop app with signed releases for macOS, Windows and Linux.
  - Bundles llama.cpp, stable-diffusion.cpp, whisper.cpp and Kokoro, so chat, images and voice run on the device.
  - Anonymous usage data and crash reports are sent only if you turn them on.
caveats:
  - Local models need capable hardware; larger models need more RAM and a good GPU or Apple Silicon.
  - An optional paid Pro tier (screen memory, meetings, dictation) is closed source and not part of the AGPL core.
seo:
  title: "Off Grid AI Desktop – Open Source Local AI Assistant"
  description: Off Grid AI Desktop runs open models for chat, image generation, voice and document
    Q&A on macOS, Windows and Linux, with a local OpenAI-compatible API. AGPL-3.0.
addedAt: 2026-11-29
source:
  type: submit
  provider: github
  owner: off-grid-ai
  repo: OGAD
  url: https://github.com/off-grid-ai/OGAD
curation:
  reviewed: false
  labels: []
  lenses: []
visibility: keep
---
Off Grid AI Desktop is an open-source desktop app that runs open AI models entirely on your own computer.

## What it does

You download models from a built-in catalog or search Hugging Face for any GGUF file. The app then runs them locally through bundled llama.cpp (chat, vision, reasoning), stable-diffusion.cpp (text-to-image and image-to-image), whisper.cpp (speech-to-text) and Kokoro (text-to-speech). Projects let you upload documents and chat grounded in them with cited sources, and MCP servers can be added as tools inside chat.

All of it is also exposed through one local OpenAI-compatible API, so other apps on the machine can use the same models with no key.

## Why it is useful to study

The repository shows how an Electron and TypeScript app can manage several native inference engines, a model catalog and downloads, sandboxed rendering of model-generated HTML and React artifacts, and an OpenAI-compatible gateway in one cross-platform desktop product.

## Limits

Speed and quality depend on your hardware and the model you choose. Some features (screen memory, meeting notes, dictation) belong to a paid, closed Pro tier; the AGPL core covers chat, image generation, voice, document search, MCP tools and the API.

## Links

- [Source code](https://github.com/off-grid-ai/OGAD)
- [Latest release](https://github.com/off-grid-ai/OGAD/releases/latest)
- [Website](https://getoffgridai.co)
