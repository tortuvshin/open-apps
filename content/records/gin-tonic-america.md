---
name: GIN TONIC AMERICA
repoUrl: https://github.com/ardu01/gin-tonic-america
category: games
stack: rust
description: Windows launcher and runtime for playing your own copy of an Xbox Series title on a PC, tuned for 12 GB graphics cards.
platforms:
  - windows
licenses:
  - gpl-3.0
tags:
  - game-launcher
  - compatibility-layer
  - directx-12
  - dlss
  - tauri
links:
  website: https://ardu01.github.io/gin-tonic-america/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/ardu01/gin-tonic-america/releases/latest
bestFor:
  - People with a 12 GB NVIDIA RTX card and their own copy of the title.
  - Developers who want to read a large Rust codebase that translates console system and graphics calls to Windows and Direct3D 12.
whyListed:
  - The launcher estimates video memory use before the game starts, so settings can be matched to the card.
  - The README says where each change comes from and which parts were tested only by automated checks.
caveats:
  - Young project (first release December 2026), listed as an exception to the 50-star guideline because it is a complete, documented application with a ready Windows build and full source.
  - It is a modified version of an open-source project that has shut down, and of the version that continued it.
  - Tested by hand on one PC only; AMD cards and Linux are experimental.
  - No game files are included, so you need your own copy of the title.
  - The programs are not signed, so Windows may warn about an unknown publisher.
seo:
  index: false
  title: "GIN TONIC AMERICA: Windows Game Launcher"
  description: "GIN TONIC AMERICA runs your own copy of an Xbox Series title on Windows. Open source under the GPL, for RTX cards with 8 GB of memory or more."
addedAt: 2026-12-25
updatedAt: 2026-12-25
submittedBy: ardu01
---

## What it does

GIN TONIC AMERICA is a desktop launcher and a runtime that let one Xbox Series title run on a Windows PC from a copy you already own. The launcher, built with Tauri, handles graphics, display, controller, save and mod settings, and shows the expected video memory for the chosen setup. The runtime, written in Rust, stands in for the console's system services and passes its graphics work to Direct3D 12.

This version concentrates on graphics cards with 12 GB of video memory: lower memory use and fewer freezes. DLSS, ray tracing options, HDR and ultrawide screens are supported.

## Install

Download the ZIP from GitHub Releases, extract it into a new folder, open the launcher and choose the folder of your own copy. It needs 64-bit Windows 10 or 11, a processor with AVX2 and an NVIDIA RTX card with at least 8 GB of video memory. The first start takes longer because shaders are prepared.

## Compared with

It differs from general launchers, which start games already made for Windows. This one supports a single title and includes the layer that runs it. It is a modified version of an earlier project, and the README lists what changed.
