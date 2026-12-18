---
name: Fader
repoUrl: https://github.com/pantafive/fader
category: tools
stack: macos
description: Menu bar mixer for macOS with output switching, per-app volume and per-app output device.
platforms:
  - macos
licenses:
  - mit
tags:
  - audio
  - per-app-volume
  - menu-bar
  - bluetooth
  - swiftui
links:
  website: https://fader.pantafive.dev
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/pantafive/fader/releases/latest
bestFor:
  - Mac users who want a different volume, or a different output device, for each app.
  - Switching between headphones, speakers and AirPlay targets, and connecting paired Bluetooth headphones, from the menu bar.
whyListed:
  - Sets volume, mute and output devices per app with Core Audio process taps, with no virtual audio driver or kernel extension to install.
  - Plays audio to several output devices at once, each with its own volume, and switches the default microphone.
caveats:
  - Young project (first release June 2026), maintained by one developer.
  - Requires macOS 15 or later on Apple silicon.
  - Per-app volume needs the System Audio Recording permission.
seo:
  title: "Fader: Open Source Per-App Mixer for Mac"
  description: Fader is an MIT-licensed menu bar app for macOS that switches audio outputs and sets volume and output device per app, without a virtual audio driver.
addedAt: 2026-12-08
updatedAt: 2026-12-08
submittedBy: pantafive
---

## What it does

Fader lists output devices in the menu bar and switches between them with a click, ranking devices so it follows the best one present. Every app that plays sound gets its own fader and mute, and you can drag one or more devices onto an app to play it through exactly those outputs. Apps at full volume play untouched.

## Who it is for

Mac users who juggle headphones, speakers and calls. For developers, the repository is a Swift 6 and SwiftUI example of Core Audio process taps with a real-time audio callback that allocates nothing.
