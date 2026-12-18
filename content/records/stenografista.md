---
name: Stenografista
repoUrl: https://github.com/pantafive/stenografista
category: productivity
stack: macos
description: Call recorder for macOS that transcribes calls, labels speakers and writes summaries with local models.
platforms:
  - macos
licenses:
  - mit
tags:
  - meeting-notes
  - speech-to-text
  - local-llm
  - local-first
  - mcp-server
links:
  website: https://stenografista.com
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/pantafive/stenografista/releases/latest
bestFor:
  - People who want transcripts and summaries of their calls without sending the audio to a cloud service.
  - Calls in any app, such as Zoom, Telegram or Google Meet in a browser, with no bot joining the call.
whyListed:
  - Records the microphone and the call app's sound as separate tracks, then transcribes with local Whisper, Parakeet or GigaAM models and separates the other side into individual voices.
  - Remembers named voices across recordings and writes a summary with a local language model; an optional local MCP server lets AI agents search and read the transcripts.
caveats:
  - Young project (first release December 2026), maintained by one developer and listed as an exception to the 50-star guideline because it records calls in any app with no bot joining and does everything on the Mac.
  - Requires macOS 14.2 or later on Apple silicon; no Windows or Linux build.
  - Speech and summary models are downloaded on first use.
seo:
  index: false
  title: "Stenografista: Open Source Call Recorder"
  description: Stenografista records calls on a Mac and turns them into transcripts with speaker labels and summaries using local models. MIT licensed, for Apple silicon.
addedAt: 2026-12-08
updatedAt: 2026-12-08
submittedBy: pantafive
---

## What it does

Stenografista notices when an app takes the microphone, asks before recording, and keeps your voice and the other side on separate tracks. System audio is taken only from the app that holds the call. After the call it transcribes the recording, separates the other side into voices, recognizes people you have named before and writes a topic-by-topic summary in the language of the conversation. All of this runs on the Mac.

## Who it is for

People who take many calls and want a searchable record of them on their own machine. For developers, the repository shows per-app audio capture with Core Audio process taps, Whisper and MLX models from Swift, and an MCP server embedded in a desktop app.
