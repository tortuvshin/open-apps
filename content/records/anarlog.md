---
name: anarlog
repoUrl: https://github.com/fastrepl/anarlog
projectType: real-app
category: productivity
stack: tauri
summary: An AI meeting notepad for macOS, Windows and Linux that records your meetings on the device
  without a bot joining the call, and transcribes locally or through a provider you pick. It is a
  Tauri app that keeps sessions and transcripts in a local SQLite database, with hosted AI and
  encrypted sync as opt-in extras.
description: Local-first AI meeting notes for Mac, Windows and Linux, with no bot joining your call.
sourceDescription: Open source Granola AI Alternative
platforms:
  - macos
  - windows
  - linux
  - desktop
licenses:
  - mit
links:
  github: https://github.com/fastrepl/anarlog
  website: https://anarlog.so
  docs: https://docs.anarlog.so
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/fastrepl/anarlog/releases/latest
      verified: true
    - type: website
      label: anarlog downloads
      url: https://anarlog.so/download
      verified: true
tags:
  - foss-alternative
  - offline-first
  - privacy
  - notes
bestFor:
  - Meeting notes on a work machine where a recording bot in the participant list is not acceptable.
  - Teams that need the transcript and notes to stay on the device, with a local model or their own
    API key.
  - Linux and Windows users — most local-first meeting notetakers are macOS-only.
whyListed:
  - The community application is MIT-licensed and ships signed desktop builds for three platforms.
  - Transcription and the summary model are separate settings, so either can be local while the
    other is hosted.
  - Sessions live in a readable local SQLite database with Markdown export.
caveats:
  - The README says the team is now building a separate product, char; anarlog is described as
    maintained, not as the team's main focus.
  - Enterprise components in the repository are source-visible and commercially licensed; only the
    community application is MIT.
  - On-device transcription with the built-in models is documented for supported Macs; elsewhere you
    pick a provider or a local server.
relations:
  - type: alternative-to
    to: granola
    evidence:
      type: self-described
      url: https://github.com/fastrepl/anarlog
      quote: anarlog is an open-source alternative to Granola.
      checkedAt: 2026-09-22
seo:
  title: "anarlog Review: Granola Alternative"
  description: anarlog takes AI meeting notes on macOS, Windows and Linux without a bot in the call,
    keeping audio and transcripts local. MIT, bring your own model.
addedAt: 2026-09-22
updatedAt: 2026-12-02
source:
  type: manual
  provider: github
  owner: fastrepl
  repo: anarlog
  url: https://github.com/fastrepl/anarlog
curation:
  reviewed: true
  reviewedAt: 2026-09-22
  reviewedBy: Open App Scout curators
  labels: []
  lenses: []
visibility: keep
---
anarlog is the open-source meeting notetaker to start with if you are not on a Mac. It records the audio your computer plays instead of joining the call as a participant, stores everything in a local SQLite database, and ships desktop builds for macOS, Windows and Linux under MIT. The thing to weigh against that: its own README says the team is now building a different product, and the on-device transcription story is strongest on recent Macs. Verified against the repository on 22 September 2026, at desktop release v1.4.25.

## No bot in the call, and that is the point

Hosted notetakers usually work by sending a recording bot into the meeting. anarlog captures audio directly on the device, so nothing appears in the participant list and nothing records from inside the meeting. For anyone whose clients or security team object to a third-party recorder joining calls, that design is the feature — more than any summary quality.

The README splits the workflow by where each step runs:

| Step | Where it happens |
|---|---|
| Audio capture and recording | Your device |
| Transcription | Your device with an on-device model, or the provider you select |
| Notes and transcripts | Local SQLite, recordings as local files |
| Summaries and chat | A local model, your own API key, or optional hosted AI |
| Sync and sharing | Off by default; opt-in encrypted CloudSync |

Transcription and the summary model are separate settings. You can transcribe locally and summarise with a hosted model, or the reverse, and the active provider is always shown in Settings.

## Who it is for, and who it is not for

**A good fit**

- You need meeting notes on Windows or Linux. Most local-first alternatives — [Humla](/apps/humla/), [Loofah](/apps/loofah/) — are macOS-only.
- You already run Ollama, LM Studio or another OpenAI-compatible local server and want summaries from it.
- You want notes you can read without the app: SQLite plus Markdown export.

**Look elsewhere**

- You want a project whose maintainers are all-in on it. The README opens with a note that the team is now building a product called char; anarlog is described as remaining open-source and maintained.
- You need everything on-device on a non-Mac. The built-in local transcription models are documented for supported Macs; elsewhere you choose a provider or run your own server.

## How it compares

| | anarlog | [Meetily](/apps/meetily/) | [Humla](/apps/humla/) | [Loofah](/apps/loofah/) |
|---|---|---|---|---|
| Platforms | macOS, Windows, Linux | macOS (Apple Silicon), Windows, Linux | macOS (Apple Silicon) | macOS (Apple Silicon) |
| Licence | MIT, enterprise parts commercial | MIT, paid PRO tier | MIT, paid cloud sync | MIT |
| Storage | Local SQLite | Local | Local | Markdown files |
| Hosted option | Opt-in | PRO | Opt-in providers | None |

All four are listed in [open-source Granola alternatives](/collections/open-source-granola-alternatives/), with a verdict on each.

## Licence in practice

The community application is MIT: fork it, audit it, ship it. The repository also contains enterprise components that the README calls source-visible and commercially licensed. If you plan to redistribute, check which directory a file lives in before assuming MIT covers it. Other MIT desktop apps in the directory are under [MIT-licensed apps](/licenses/mit/).

## Running it

Download a build for your platform from the releases page — the v1.4.25 release carries `.AppImage` and `.deb` files for x86_64 and aarch64 Linux next to the macOS and Windows builds, each with a SHA-256 file. Open it, join a meeting, and it records on the device with the transcription model you selected. Nothing needs an account.

## Verified sources

- Repository and README — <https://github.com/fastrepl/anarlog> (22 Sep 2026)
- Licence file — <https://github.com/fastrepl/anarlog/blob/main/LICENSE>
- Releases — <https://github.com/fastrepl/anarlog/releases>
- Models and providers — <https://docs.anarlog.so/models-and-providers>
