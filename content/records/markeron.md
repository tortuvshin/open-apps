---
name: MarkerOn
repoUrl: https://github.com/ifer47/markeron
category: productivity
stack: tauri
description: Screen annotation tool for Windows and macOS that draws over any app and lets you click through your marks to keep working.
platforms:
  - windows
  - macos
  - desktop
licenses:
  - mit
links:
  website: https://markeron.cn/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/ifer47/markeron/releases/latest
tags:
  - screen-annotation
  - presentation
  - whiteboard
  - screenshot
  - teaching
whyListed:
  - Marks stay visible while you click and type in the app underneath, so a demo does not have to stop.
  - Screenshots can be pinned above other windows, and a whiteboard and screen zoom are built in.
bestFor:
  - Teachers and presenters who explain software on a live screen.
  - Developers who want to study a small Tauri and Vue app that draws over the desktop.
caveats:
  - Drawings are kept in memory only, so copy or screenshot anything you want to keep.
  - The portable version is for Windows only, and there is no Linux build.
seo:
  title: "MarkerOn: Open Source Screen Annotation"
  description: MarkerOn draws over any app on Windows and macOS and lets you click through your marks. Open source under the MIT License, with no telemetry.
addedAt: 2026-12-28
submittedBy: ifer47
---

## What it does

MarkerOn sits in the system tray until you press a shortcut, then lets you draw on top of whatever is on the screen. It has a pen, highlighter, laser pointer, arrows, shapes, text and numbered stamps. Press X and the marks stay where they are while your clicks go to the app underneath.

It can also take a screenshot of a region and pin it above other windows, zoom into the screen and draw on the enlarged view, or switch to a white or black board. Every main action has a keyboard shortcut.

## Install

Download the Windows installer or the Mac disk image for Apple silicon or Intel from GitHub Releases. On Windows there is also a portable ZIP and a Microsoft Store version. After it starts, look for the icon in the tray: no window opens.

## Compared with

[Excalidraw](/apps/excalidraw/) is a separate canvas for diagrams you save and share. MarkerOn draws over the apps you already have open and does not save the drawing to a file.
