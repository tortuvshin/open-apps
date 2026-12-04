---
name: iSH
repoUrl: https://github.com/ish-app/ish
projectType: production
category: developer-tools
stack: ios
summary: A Linux shell for iPhone and iPad, so you can run command-line tools on a mobile device. It
  emulates x86 in user mode and translates Linux system calls, and is available on the App Store.
description: Run a Linux shell and command-line tools on your iPhone and iPad.
sourceDescription: Linux shell for iOS
platforms:
  - ios
licenses:
  - gpl-3.0
links:
  github: https://github.com/ish-app/ish
distribution:
  channels:
    - type: app-store
      platform: ios
      label: App Store
      url: https://apps.apple.com/us/app/ish-shell/id1436902243
      verified: true
tags:
  - emulator
  - hacktoberfest
  - linux-shell
  - terminal
bestFor:
  - "People who want a local shell on an iPhone or iPad for scripts, text processing and small command-line jobs."
whyListed:
  - "Runs an Alpine Linux userland on iPhone and iPad through user-mode x86 emulation, with packages from Alpine's repositories."
  - "Free, and available through the App Store as well as TestFlight and AltStore."
caveats:
  - "Everything runs through an emulator, so it is much slower than native code and heavy jobs are impractical."
  - "It emulates 32-bit x86, so software has to be available for that architecture."
  - "The App Store version is old; recent fixes ship as TestFlight and GitHub pre-release builds."
seo:
  title: "iSH: Linux Shell for iPhone and iPad"
  description: iSH runs a Linux shell on your iPhone and iPad through x86 emulation, so you can use real command-line tools on the go, under the GPL-3.0 license.
addedAt: 2026-06-13
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: ish-app
  repo: ish
  url: https://github.com/ish-app/ish
curation:
  reviewed: false
  reviewedAt: 2026-06-13T03:04:40+08:00
  labels:
    - mature
    - hot
  lenses:
    - production-like
visibility: keep
---

iSH puts a Linux shell on an iPhone or iPad. It runs a small Alpine Linux environment locally on the device, so you get the familiar BusyBox tools for moving and editing files and can install more packages from Alpine's repositories. An extra keyboard row adds Ctrl and the other keys a terminal needs, and on an iPad it becomes a pocket terminal on a bigger screen.

iOS does not let apps run Linux programs directly, so iSH emulates an x86 processor in user mode and translates Linux system calls. The emulator is an interpreter rather than a JIT, so heavier programs feel slow. For quick scripts, text processing and file work it is often all you need.

Get it free from the App Store, through the TestFlight beta or AltStore, or build it with Xcode. The App Store version has not changed in a while; newer builds land in the TestFlight beta and as pre-releases on GitHub.
