---
name: KrasiBeats
repoUrl: https://github.com/KrasimirKralev/krasibeats
projectType: real-app
category: media
stack: react
summary: A music studio for Linux. Record guitar and vocals in takes, edit and mix, program drums, have drums and a bass line written to your playing, and export. Every edit is also a command, so scripts and AI agents can do it too.
description: Linux music studio for guitar and vocals that you can also drive with an AI agent.
platforms:
  - linux
  - desktop
licenses:
  - agpl-3.0
links:
  github: https://github.com/KrasimirKralev/krasibeats
  docs: https://github.com/KrasimirKralev/krasibeats#readme
distribution:
  channels:
    - type: github-releases
      label: Linux packages (deb and tar.xz)
      url: https://github.com/KrasimirKralev/krasibeats/releases/latest
tags:
  - daw
  - audio
  - music-production
  - pipewire
  - mcp
bestFor:
  - Guitarists and singers who record themselves on a Linux PC.
  - People who want to script their edits or hand them to an AI agent.
whyListed:
  - Every edit is one command, shared by the window, the command line and the MCP server.
  - A whole turn of the built-in agent can be undone in one step.
  - The sound engine is a separate C++ process, so a crash of the window does not stop a recording.
caveats:
  - Young project (first release December 2026), listed as an exception to the 50-star guideline because it is a complete desktop application with packaged releases and documentation.
  - Linux on 64-bit Intel and AMD computers only, and it needs PipeWire.
  - It does not load third-party audio plugins.
  - The built-in agent needs Claude Code with your own sign-in; everything else works without it.
  - The code was written by AI coding agents under the author's direction.
seo:
  index: false
  title: "KrasiBeats: Open Source Linux DAW"
  description: "KrasiBeats is an open source Linux music studio: record guitar and vocals, mix, add drums and bass, and let an AI agent run your edits."
addedAt: 2026-12-29
submittedBy: KrasimirKralev
---

## What it does

KrasiBeats is a desktop music studio for people who record themselves. You record guitar and vocals in takes, cut and move clips, and mix with the built-in gate, equalizer, compressor, delay, reverb and limiter. A grid plays a sampled drum kit. It can also write a drum part and a bass line to a guitar take you recorded, as notes you can change afterwards. The window, a command line and an MCP server all use the same commands, so a script or an AI agent can make the same edits you make by hand, and you can undo them.

## Install

Take the deb package for Ubuntu or Debian, or the tar.xz with its install script for Fedora, Arch and others, from the releases page. The README lists what each system needs, and a built-in check says what is missing.

## Compared with

[Ardour](https://ardour.org/) and [Zrythm](https://www.zrythm.org/) are larger digital audio workstations that load third-party plugins. KrasiBeats does less: it has its own six effects and is built around recording a player, then editing by hand or by command.
