---
name: LeanFPS
repoUrl: https://github.com/Jamailar/leanfps
category: tools
stack: rust
description: LeanFPS records frame times in Windows games so players can compare two runs of the same scene. Core measurements work without an account.
platforms:
  - windows
tags:
  - gaming
  - frame-time
  - performance
licenses:
  - mit
links:
  website: https://leanfps.com/
distribution:
  channels:
    - type: website
      label: Website download
      url: https://leanfps.com/download/
      verified: false
whyListed:
  - Players can record a baseline before opting into any settings changes.
  - The Rust tests show how a handful of slow frames can affect a result.
bestFor:
  - Windows players comparing the same route with two graphics settings.
  - Rust developers studying how a native desktop app summarizes frame intervals.
caveats:
  - Young project, proposed as an exception to the 50-star guideline because it includes a working Windows release and reproducible frame timing tests.
  - The x64 installer requires administrator access and is currently unsigned.
  - The core measurements are free. Optional Pro features cost extra.
seo:
  title: "LeanFPS: Open Source Game Frame Timer"
  description: "LeanFPS measures game frame times and 1% lows on Windows. The open source app offers free measurement without an account and a paid Pro upgrade."
  index: false
addedAt: 2026-12-23
submittedBy: Jamailar
---

## What it does

Two trips through the same game level can have similar average frame rates even if one pauses at a doorway. LeanFPS records frame intervals and reports average FPS, 1% lows and stutters per minute. Start in measurement mode, follow one short route and repeat the run before changing a setting. That second pass shows how much the result varies on its own.

For a comparison, change one setting and repeat the route. Keep the frame cap, resolution and starting point the same. A slow frame tells you when to look more closely. It cannot identify the cause on its own.

## Install

The project provides an x64 installer for Windows 10 and 11. Check the version and SHA-256 digest on the download page before deciding whether to run the unsigned installer. The public repository also includes build instructions.

## Compared with

An in-game FPS counter helps a player glance at the current rate. This utility is useful after a run, when the question is how often frames took unusually long. Its optional system changes can be undone. You can leave them off throughout the comparison.
