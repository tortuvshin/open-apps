---
name: StreamKit
repoUrl: https://github.com/saftman/streamkit
projectType: real-app
category: tools
stack: python
description: Local dashboard and setup helper for OBS Studio and MediaMTX relays, with RTMP/SRT ingest and offline HTML overlays.
platforms:
  - windows
  - macos
  - linux
  - desktop
licenses:
  - mit
links:
  github: https://github.com/saftman/streamkit
  website: https://saftman.github.io/streamkit/
  docs: https://github.com/saftman/streamkit/blob/main/docs/guides/first-stream.md
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/saftman/streamkit/releases/latest
      platform: windows
tags:
  - self-hosted
  - local-first
  - offline-first
  - privacy
  - obs
  - streaming
  - overlay
bestFor:
  - IRL and OBS streamers who run a local MediaMTX relay and want to check OBS connectivity and relay health without a cloud account.
  - Readers looking for a small Python dashboard project with a documented local setup and browser-source overlay workflow.
whyListed:
  - Generates a loopback-only MediaMTX configuration with RTMP/SRT ingest, tests OBS WebSocket connectivity and discovers scenes, and shows relay health and measured bitrate in a local dashboard.
  - Exports standalone BRB, offline, and low-bitrate HTML overlays for an OBS Browser Source without a web server, account, or cloud service.
  - Runs locally with only the Python standard library and includes setup guides and a known-limitations list.
caveats:
  - Young project (first release December 2026), listed as an exception to the 50-star guideline because it addresses a gap for self-hosted OBS and IRL relay setups and includes documented Windows builds.
  - Current release is alpha v0.3.0-alpha; builds are unsigned, OBS Studio and MediaMTX are not bundled, and there is no PyPI package or official Docker image.
  - Verified locally on Windows 11 only; Linux and macOS builds, physical phones, hardware encoders, VPS setups, and live OBS scene switching or encoder control are untested.
  - The overlay editor is on main and is not included in the v0.3.0-alpha downloads yet.
  - There is no StreamKit account or telemetry; the app is not an OBS plugin and requires OBS Studio and MediaMTX to be installed separately.
seo:
  title: "StreamKit: Local OBS Streaming Dashboard"
  description: StreamKit is a local open-source dashboard for OBS Studio and MediaMTX relays, with offline HTML overlays for streamers. Alpha, Windows-tested.
  index: false
addedAt: 2026-12-27
submittedBy: saftman
---

## What it does

StreamKit is a local dashboard and setup helper for OBS Studio and MediaMTX relays. It generates a loopback-only MediaMTX configuration with RTMP and SRT ingest, tests the OBS WebSocket connection and discovers scenes, and displays relay health and measured incoming bitrate. A separate overlay preview exports standalone BRB, offline, and low-bitrate HTML files for an OBS Browser Source without a web server, account, or telemetry.

## Install

Download the Windows desktop ZIP from GitHub Releases, verify its SHA-256 checksum, and run the launcher. The alpha release is unsigned and does not bundle OBS Studio or MediaMTX. The first-stream guide covers installing the prerequisites and testing with a local loopback relay; a streaming account is not required.

## Compared with

Unlike cloud stream dashboards, StreamKit runs on the user's own computer and needs no account. It is not an OBS plugin and cannot switch OBS scenes or start encoders. The project is young and currently verified only on Windows 11; Linux and macOS builds are untested, and the overlay editor is on main rather than in the alpha download.
