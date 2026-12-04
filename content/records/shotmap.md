---
name: ShotMap
repoUrl: https://github.com/ixiehao/ShotMap
category: media
stack: macos
description: Turn each video into a grid of timecoded screenshots to review footage before editing.
platforms:
  - macos
licenses:
  - mit
links:
  website: https://ixiehao.github.io/ShotMap/
tags:
  - contact-sheet
  - frame-selection
  - batch-processing
distribution:
  channels:
    - type: github-releases
      platform: macos
      label: Apple silicon and Intel DMGs
      url: https://github.com/ixiehao/ShotMap/releases/latest
bestFor:
  - Comparing a batch of clips before importing footage into an editor.
  - Saving a timecoded visual index beside each original video.
whyListed:
  - Automatic picks give the editor a starting grid, and manual picks stay in place when the remaining slots are filled.
  - The source and tutorials show the same end-to-end workflow from frame analysis to image composition and export.
caveats:
  - Young project (first release September 2026), listed as an exception to the 50-star guideline because it is a complete, regularly released Mac app for a task few open-source tools cover.
  - The stable Mac app requires macOS 13 or later. The DMGs are split by architecture and lack Apple notarization.
  - The separate Windows 11 x64 build is an unsigned preview.
seo:
  index: false
  title: "ShotMap: Video Contact Sheet Maker"
  description: "ShotMap is an MIT-licensed Mac app that compares footage with timecoded contact sheets: adjust frames on a timeline, then export PNG, JPG or WebP grids."
addedAt: 2026-11-30
updatedAt: 2026-12-03
submittedBy: ixiehao
---

ShotMap creates one contact sheet per video. Drop in a batch of clips and look
through the resulting grids to decide which files to open. An optional timecode
helps you find the same moment in the original footage. The
[real nine-frame export](https://ixiehao.github.io/ShotMap/assets/tears-of-steel-storyboard.webp)
uses *Tears of Steel* by Blender Foundation / Blender Institute under
[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

The automatic selection aims for clear, varied frames. You can replace any
frame on the timeline and leave existing picks in place while the app fills
the rest. Save the result beside its original video as PNG, JPG or WebP.
See the [walkthrough](https://ixiehao.github.io/ShotMap/tutorials/video-to-storyboard/)
for a reproducible example, or read the
[architecture notes](https://github.com/ixiehao/ShotMap/blob/main/docs/ARCHITECTURE.md)
to see how it analyzes and composes frames on a Mac.
