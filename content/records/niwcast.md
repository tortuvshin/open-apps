---
name: Niwcast
repoUrl: https://github.com/RMoura98/niwcast
category: productivity
stack: tauri
description: Keyboard launcher for Windows with app search, a calculator, clipboard history, emoji and quicklinks.
platforms:
  - windows
  - desktop
licenses:
  - agpl-3.0
links:
  github: https://github.com/RMoura98/niwcast
  website: https://rmoura98.github.io/niwcast-website/
distribution:
  channels:
    - type: github-releases
      platform: windows
      label: GitHub Releases
      url: https://github.com/RMoura98/niwcast/releases/latest
tags:
  - app-launcher
  - clipboard-history
  - calculator
bestFor:
  - Opening apps, doing quick calculations and finding copied text from one keyboard shortcut on Windows.
  - Studying a Tauri 2 desktop app whose search and calculator logic was ported from Swift to Rust.
whyListed:
  - App search, a calculator, clipboard history, emoji and quicklinks share one panel, with no account and no telemetry.
  - The feature list says which parts are tested and which are not yet.
caveats:
  - Young project (first release December 2026), listed as an exception to the 50-star guideline because it is a complete app with a Windows installer and a public list of what has been tested.
  - Windows 11 only, and the installer is not signed, so Windows may warn about an unknown publisher.
  - Dictation, the camera and AI chat have not been tried with a real microphone, camera or AI provider yet, and extensions are not in the first version.
seo:
  index: false
  title: "Niwcast: Open Source Windows Launcher"
  description: Niwcast finds apps, does quick maths and searches clipboard history on Windows 11. Open source under AGPL-3.0, and the installer is not signed.
addedAt: 2026-12-31
submittedBy: RMoura98
---

## What it does

Alt+Space opens a panel. Type to find and open desktop and Store apps, work out a sum, or convert units and currencies. The same panel searches clipboard history, which is encrypted and stays on the PC, and it finds emoji by name. Quicklinks open a web search or a page from a short keyword. Every result has a menu of further actions, opened with Ctrl+K. The app is written in Rust with Tauri 2, and its search, calculator and clipboard rules are ported from Tinycast, a launcher for the Mac.

## Install

Download the setup file from the releases page and open it. It needs no administrator rights. The file is not signed yet, so Windows may show a warning first. To build it yourself, the README has the steps for Rust and the Visual Studio C++ Build Tools.

## Compared with

[Flow Launcher](/apps/flow-launcher/) is the more mature choice on Windows, with a large plugin store. Niwcast has no plugins or extensions in its first version, but clipboard history, emoji and the calculator are built in. [Wox](/apps/wox/) also runs on macOS and Linux, while Niwcast is only for Windows.
