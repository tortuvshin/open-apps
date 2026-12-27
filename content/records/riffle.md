---
name: Riffle
repoUrl: https://github.com/dorukyksl/riffle
category: productivity
stack: macos
description: "A free, open-source macOS window switcher that finds any window on any desktop with live previews and typo-tolerant search."
platforms:
  - macos
licenses:
  - gpl-3.0
links:
  website: https://appriffle.com/
distribution:
  channels:
    - type: github-releases
      url: https://github.com/dorukyksl/riffle/releases/latest
      platform: macos
whyListed:
  - "Switches between individual windows on every desktop, including minimized, hidden and full-screen ones."
  - "Gives each of up to nine shortcuts its own apps, desktops, order and layout."
  - "Useful to study for its VoiceOver support and for handling macOS permissions that change while the app runs."
caveats:
  - "Young project (repository created October 2026), listed as an exception to the 50-star guideline because it is a complete, notarized app with tests and 21 languages."
  - "Requires macOS 26 or later and the Accessibility permission."
seo:
  title: "Riffle: Open Source Mac Window Switcher"
  description: "Small community project: Riffle switches between Mac windows on every desktop, open source under the GPL-3.0 License. Needs macOS 26 or later."
  index: false
addedAt: 2026-12-27
submittedBy: dorukyksl
---

## What it does

Riffle is a window switcher for the Mac. Hold Option and press Tab to see every window on every desktop, including minimized, hidden and full-screen ones, then let go to switch. Press S and type a few letters to search by app or window title; small typos still match.

There are five layouts, from large previews to a plain list of titles. Each shortcut can have its own apps, desktops, order and layout, and links that start with riffle:// open the switcher from other tools.

## Install

Download the disk image from GitHub Releases, or use the project's own Homebrew tap. The app is signed and notarized. It asks for the Accessibility permission, which it needs to find and switch windows. Screen Recording is optional and only draws the previews.

## Compared with

[Open Contexts](/apps/open-contexts/) runs on macOS 13 or later and can group windows by project, which Riffle doesn't do. Riffle needs macOS 26 and shows live previews. AltTab, which isn't listed here, runs on macOS 12 and has a much longer history.
