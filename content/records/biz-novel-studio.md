---
submittedBy: ExplosiveCoderflome
name: Biz Novel Studio
repoUrl: https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant
projectType: real-app
category: productivity
summary: A desktop studio for long-form novel creation where an auto-director plans the
  direction, characters and chapters from a single idea, then writes the book chapter
  by chapter within a range the author authorizes. Changes are previewed before they
  land, and hand-written prose is never silently overwritten.
description: An open-source AI novel writing studio that plans and writes a complete long-form novel chapter by chapter from a single idea, with the author in control.
sourceDescription: AI-native open-source studio for end-to-end long-form novel creation on Windows, macOS and Linux, bring your own API key.
platforms:
  - windows
  - macos
  - linux
  - desktop
licenses:
  - agpl-3.0
links:
  github: https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant
  website: https://biznovelstudio.com
  download: https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant/releases/latest
distribution:
  channels:
    - type: github-releases
      platform: windows
      label: Windows installer and portable
      url: https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant/releases/latest
      verified: true
    - type: github-releases
      platform: macos
      label: macOS disk images
      url: https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant/releases/latest
      verified: true
    - type: github-releases
      platform: linux
      label: Linux AppImage
      url: https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant/releases/latest
      verified: true
tags:
  - ai
  - creative-writing
  - novel-writing
  - local-first
  - agent-workflow
bestFor:
  - Authors who want an AI director to plan and draft a complete long-form novel while they keep control of direction and scope.
  - Writers who want changes previewed before they land and hand-written prose protected from silent overwrites.
  - People who prefer a downloadable desktop app and their own model API key over a hosted service.
whyListed:
  - It is a complete AGPL-3.0 desktop application with current Windows, macOS and Linux release assets.
  - The workflow covers direction, characters, worldbuilding, chapter planning, drafting, review and saving rather than only generating isolated passages.
  - Its TypeScript and Electron codebase is useful for studying agent-driven long-form production with author-in-the-loop controls.
caveats:
  - Generated prose and continuity still depend on the selected model, project context, and author review.
  - No model is bundled, so a cloud API key or a separately configured model service is required.
seo:
  title: "Biz Novel Studio: AI Novel Writing App"
  description: Biz Novel Studio plans and writes long novels chapter by chapter on Windows, macOS and Linux. Free and open source under AGPL-3.0; bring your own API key.
addedAt: 2026-12-19
curation:
  reviewed: false
  labels: []
  lenses: []
visibility: keep
---
Biz Novel Studio (AI-Novel-Writing-Assistant) is an open-source desktop studio for creating complete long-form novels with an AI auto-director, while the author stays in control.

## What it does

Starting from a single idea, the director connects story direction, characters, world and chapters, then keeps planning, writing chapter by chapter, reviewing and saving within the range the author authorizes. Changes are previewed first, and hand-written prose is never silently overwritten. Short stories follow their own complete workflow.

## Why it is useful to study

The repository shows how a TypeScript and Electron application can coordinate agent workflows, structured story data, retrieval-assisted context and model routing for long-running creative production, with usage tracking and recovery built in.

## Platforms

Current GitHub releases provide a Windows installer and portable build, macOS disk images for Apple Silicon and Intel Macs, and a Linux AppImage. A hosted demo is available for trying it without installing.

## Limits

Writing quality and continuity depend on the chosen model and the context supplied to it. The author still reviews and decides what becomes part of the manuscript.

## Links

- [Source code](https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant)
- [Latest release](https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant/releases/latest)
- [Live demo](https://demo.biznovelstudio.com)
- [Website](https://biznovelstudio.com)
