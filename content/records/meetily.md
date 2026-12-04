---
name: Meetily
repoUrl: https://github.com/Zackriya-Solutions/meetily
projectType: real-app
category: productivity
stack: tauri
summary: An AI meeting assistant for macOS, Windows and Linux that records meetings, transcribes them live
  and writes summaries, with everything processed on your own machine. The community edition is a
  Rust and Tauri desktop app using local Whisper or Parakeet models for transcription and Ollama for
  summaries.
description: Local AI meeting assistant for Mac, Windows and Linux that transcribes live and summarises without a cloud service.
sourceDescription: Privacy first, AI meeting assistant with 4x faster Parakeet/Whisper live
  transcription, speaker diarization, and Ollama summarization built on Rust. 100% local processing.
  no cloud required.
platforms:
  - macos
  - windows
  - linux
  - desktop
licenses:
  - mit
links:
  github: https://github.com/Zackriya-Solutions/meetily
  website: https://meetily.ai
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/Zackriya-Solutions/meetily/releases/latest
      verified: true
tags:
  - self-hosted
  - offline-first
  - privacy
  - notes
bestFor:
  - Regulated or confidential meetings where neither audio nor transcript may leave the machine.
  - Windows users who want live local transcription; installers ship as .exe and .msi alongside the
    macOS .dmg.
  - People already running Ollama who want summaries from the same local models.
whyListed:
  - The most-starred project in the local meeting-notes space, with installers for macOS, Windows and
    Linux on the latest release.
  - Live transcription and summarisation both run on local models in the community edition.
caveats:
  - Speaker identification is mentioned in the repository description, but the README sells it as
    part of the paid PRO edition, not the community edition.
  - A paid Meetily PRO tier is promoted in the README for speaker identification, advanced exports,
    meeting auto-detection and team features; this record covers the MIT community edition.
  - The macOS build is for Apple Silicon only, and the Linux build needs x86_64 with glibc 2.35 or
    newer.
  - Local transcription and a local LLM together need real hardware; summaries are only as good as
    the Ollama model you can run.
relations:
  - type: alternative-to
    to: otter
    evidence:
      type: self-described
      url: https://github.com/Zackriya-Solutions/meetily
      quote: Open-source alternative to Granola, Otter and Fireflies.
      checkedAt: 2026-12-05
  - type: alternative-to
    to: granola
    evidence:
      type: self-described
      url: https://github.com/Zackriya-Solutions/meetily
      quote: Open-source alternative to Granola, Otter and Fireflies.
      checkedAt: 2026-12-05
seo:
  title: "Meetily Review: Local AI Meeting Assistant"
  description: Meetily records, transcribes and summarises meetings on your own Mac, Windows or Linux
    PC with Whisper, Parakeet and Ollama. MIT, with a paid PRO tier.
addedAt: 2026-09-22
updatedAt: 2026-12-02
source:
  type: manual
  provider: github
  owner: Zackriya-Solutions
  repo: meetily
  url: https://github.com/Zackriya-Solutions/meetily
curation:
  reviewed: true
  reviewedAt: 2026-09-22
  reviewedBy: Open App Scout curators
  labels: []
  lenses: []
visibility: keep
---
Meetily is the most widely adopted open-source meeting assistant that keeps the whole pipeline — capture, live transcription, summary — on your own machine. Pick it if you are on Windows or want the local-only guarantee without configuring providers; be aware that the project also sells a PRO tier, which is where speaker identification lives. Verified against the repository on 22 September 2026, at release v0.4.1; platforms, speaker identification and the PRO tier re-checked on 5 December 2026, at release v0.5.0.

## Everything local in the community edition

The repository description is blunt about the design: "100% local processing. no cloud required." Transcription runs on Whisper or NVIDIA's Parakeet models and summaries come from a model served by Ollama. There is no provider to choose because there is no provider — which is the simplest privacy story of any app in this group, and also the most demanding on hardware.

## Who it is for, and who it is not for

**A good fit**

- Legal, healthcare, defence or client work where neither the audio nor the transcript may reach a third party.
- Windows and Linux users. Release v0.5.0 ships `.exe` and `.msi` installers, a `.deb` and an AppImage alongside the macOS `.dmg`.
- People who already run Ollama and want meeting summaries from the same models.

**Look elsewhere**

- You want a hosted model to write the summary. [anarlog](/apps/anarlog/) and [Humla](/apps/humla/) let you bring an API key; Meetily's community edition is built around local models.
- You need to know who said what. Speaker identification is a PRO feature, not part of the MIT community edition.
- Your machine cannot run a useful local LLM. Summary quality is capped by the Ollama model you can fit.

## How it compares

| | Meetily | [anarlog](/apps/anarlog/) | [Humla](/apps/humla/) |
|---|---|---|---|
| Platforms | macOS (Apple Silicon), Windows, Linux | macOS, Windows, Linux | macOS (Apple Silicon) |
| Transcription | Local Whisper / Parakeet | On-device or a chosen provider | Local Whisper or a provider per language |
| Summaries | Local, through Ollama | Local, your API key, or hosted | OpenAI or a local server |
| Paid tier | Meetily PRO | Hosted AI and sync | Humla Cloud sync |

See all of them side by side in [open-source Granola alternatives](/collections/open-source-granola-alternatives/).

## Licence in practice

The community edition is MIT. The README promotes Meetily PRO "for users who need speaker identification, API, MCP and other integrations, advanced exports, custom summary workflows, and team-ready features", so treat the repository as the free tier of a commercial product: the code you can read is the code you get, and the PRO features are not in it. More Tauri desktop apps are listed under [Tauri](/stacks/tauri/).

## Verified sources

- Repository and README — <https://github.com/Zackriya-Solutions/meetily> (22 Sep 2026)
- Releases — <https://github.com/Zackriya-Solutions/meetily/releases>
- Project site — <https://meetily.ai>
