---
name: "DockFlow"
repoUrl: https://github.com/minosssh1/DockFlow
category: tools
stack: macos
description: "A macOS utility that minimizes windows from active Dock icons and quits apps on last-window close, with configurable exceptions."
sourceDescription: "Check our Website"
platforms:
  - macos
tags:
  - macOS
  - dock
  - window-management
links:
  website: https://minosssh1.github.io/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/minosssh1/DockFlow/releases
      verified: false
whyListed:
  - "Configurable Dock and last-window behavior addresses a practical macOS workflow."
  - "Its MIT-licensed Swift source offers an example of macOS Accessibility and event handling."
  - "It is a fork of DockMinimizer developed with AI-assisted vibe coding."
bestFor:
  - "macOS users who want extra Dock and window-closing behavior."
caveats:
  - "Young project (first release November 2026), listed as an exception to the 50-star guideline because it offers Dock-window minimization and optional quit-on-last-window-close in an actively maintained Swift utility."
  - "Requires macOS 14 or later and Accessibility permission."
seo:
  title: "DockFlow: Open Source Dock Minimizer"
  description: "DockFlow minimizes windows from the Dock and can quit apps on last-window close on macOS 14 or later, as open source under the MIT License."
  index: false
addedAt: 2026-12-27
submittedBy: minosssh1
---

## What it does

DockFlow changes two everyday macOS interactions without replacing the Dock. Clicking the Dock icon of an active application minimizes its window; clicking again restores it. The optional Smart Close behavior quits an application when its last window closes. Per-app exclusions let messaging or music apps continue running even after their windows are closed.

Settings are available from the menu bar. A configurable middle-click action can open a new window, quit or hide the application, or be disabled. The app also supports optional Force Touch feedback.

## Install

Download the DMG from [GitHub Releases](https://github.com/minosssh1/DockFlow/releases), then drag DockFlow to Applications. It supports macOS 14 Sonoma or later on Apple Silicon and Intel Macs. Accessibility permission is needed to manage windows and Dock clicks. The source is available under the MIT License.

## Compared with

The original [DockMinimizer](https://github.com/JackTonyMa/DockMinimizer) describes hiding an active application's windows. DockFlow is a reworked fork that minimizes and restores windows instead and adds optional quitting of apps after the last window closes. It is not the similarly named paid application for switching Dock presets.
