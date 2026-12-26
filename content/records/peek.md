---
name: "Peek"
repoUrl: https://github.com/athlan20/peek
projectType: real-app
category: tools
stack: macos
description: "A native macOS menu bar utility for live system metrics, interactive disk usage analysis, and app uninstallation with leftover-file previews."
sourceDescription: "1MB native SwiftUI macOS menu bar app: system monitor, disk analyzer, app uninstaller, screenshot tool, app switcher, and find-my-cursor highlight"
platforms:
  - macos
tags:
  - menu-bar
  - system-monitor
  - disk-analyzer
  - app-uninstaller
  - swiftui
  - ai-agent-storage
licenses:
  - mit
links:
  website: https://peek.yuntianyou.cc
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/athlan20/peek/releases/latest
      verified: false
whyListed:
  - "Combines live system telemetry and listening-port inspection with disk analysis and app uninstall previews in one native menu bar utility."
  - "The Swift and SwiftUI source demonstrates a real macOS application using Darwin and IOKit APIs, streaming treemap scanning, and optional permission-sensitive features."
  - "The disk analyzer highlights local storage used by AI coding tools, and removal actions preview matched paths before moving them to Trash."
bestFor:
  - "Mac users who want a compact view of system activity."
  - "Developers who want to inspect listening ports and the disk space used by local coding tools."
  - "Swift developers studying native telemetry, menu bar interfaces and safe file operations."
caveats:
  - "Young project with its first public release in November 2026; ongoing development and a small community."
  - "Requires macOS 14 or later; separate Apple Silicon and Intel builds are not Apple-notarized."
  - "Optional Full Disk Access improves protected-folder sizing, while screenshot and app switching features require their corresponding macOS permissions."
seo:
  title: "Peek: macOS System Monitor & Disk Analyzer"
  description: "Peek monitors system metrics, maps disk use and previews app leftovers on macOS 14+. The SwiftUI source is available under the MIT License."
addedAt: 2026-12-21
submittedBy: athlan20
---

## What it does

Peek combines a menu bar telemetry dashboard, a visual storage analyzer, and an application uninstaller. The dashboard includes CPU, memory, disk activity, network traffic, local listening ports, battery status, and available thermal readings. Its storage treemap updates while scanning and supports drilling into folders before a scan completes. A separate view groups local caches, models, and sessions from AI coding tools. The uninstaller shows associated files before sending selected paths to Trash. Optional screenshot annotation, keyboard app switching, and cursor highlighting can be enabled separately.

The project is written in Swift and SwiftUI, with system information obtained through native macOS APIs. Its source is useful to study for menu bar interfaces, incremental directory scanning, treemap layout, permissions, and cautious file removal.

## Install

Download the Apple Silicon or Intel DMG from the [GitHub releases](https://github.com/athlan20/peek/releases/latest). The app requires macOS 14 or later. Downloads are not Apple-notarized. The project also documents an installation command for its own Homebrew tap.

## Compared with

System monitors focus primarily on hardware and process activity; treemap tools visualize files and folders; uninstallers focus on associated application files. Peek combines these workflows in one menu bar utility.
