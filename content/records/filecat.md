---
name: FileCat
repoUrl: https://github.com/benny-cz/FileCat
category: tools
stack: dotnet
description: Multi-panel file manager with tabs, built-in viewers, archive browsing, and remote access.
platforms:
  - windows
  - macos
  - linux
  - desktop
licenses:
  - mit
tags:
  - file-manager
  - file-comparison
  - archive-browser
distribution:
  channels:
    - type: github-releases
      label: FileCat 1.0.0 on GitHub Releases
      url: https://github.com/benny-cz/FileCat/releases/tag/v1.0.0
whyListed:
  - The workspace keeps source and destination folders visible while a file operation is planned and run.
  - The C# and Avalonia codebase shows how a shared desktop interface can use platform-specific filesystem integrations.
bestFor:
  - Working across several folders, drives, archives, or remote locations in one workspace.
  - Studying a cross-platform desktop application's filesystem providers and file operation workflows.
caveats:
  - Young project, public since September 2026 and built by one maintainer.
  - Windows 11 x64 is the stable tier. Windows 11 ARM64, Ubuntu 24.04 or 26.04 x64 with GNOME, and macOS 26 or later on Apple silicon are previews.
  - The macOS preview uses an ad hoc signature and has no Apple notarization.
seo:
  title: "FileCat: Open Source File Manager"
  description: FileCat is an MIT-licensed file manager with panels, tabs, archive browsing, remote access and viewers, stable on Windows 11, in preview on Mac and Linux.
addedAt: 2026-12-01
updatedAt: 2026-12-03
submittedBy: benny-cz
---

## What it does

FileCat is useful for jobs that span several folders, disks, or remote locations. Dockable panels and tabs keep those locations visible. Before a copy or move, FileCat shows the destination, and afterward it reports the outcome for each item. Its built-in viewers and folder comparison help you decide which files to move. Read-only scans can look for deleted files on supported NTFS, FAT, and exFAT sources.

The repository is also a practical C# and .NET 10 codebase to study. It separates the Avalonia desktop interface from filesystem providers and operation logic. The [capability map](https://github.com/benny-cz/FileCat/blob/v1.0.0/docs/CAPABILITIES.md) explains the platform differences, and the [1.0.0 release notes](https://github.com/benny-cz/FileCat/releases/tag/v1.0.0) identify which builds are suitable for everyday use.
