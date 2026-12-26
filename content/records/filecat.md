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
links:
  website: https://www.filecat.eu/
distribution:
  channels:
    - type: website
      label: Official FileCat downloads
      url: https://www.filecat.eu/download/
whyListed:
  - The workspace keeps source and destination folders visible while a file operation is planned and run.
  - The C# and Avalonia codebase shows how a shared desktop interface can use platform-specific filesystem integrations.
bestFor:
  - Working across several folders, drives, archives, or remote locations in one workspace.
  - Studying a cross-platform desktop application's filesystem providers and file operation workflows.
caveats:
  - Young project, public since September 2026 and built by one maintainer.
  - Windows x64 and supported Linux distributions are stable. Windows 11 ARM64 and macOS 26 or later on Apple silicon are previews.
  - The macOS preview uses an ad hoc signature and has no Apple notarization.
seo:
  title: "FileCat: Open Source File Manager"
  description: FileCat is an MIT-licensed file manager with panels, tabs and archive previews, stable on Windows x64 and supported Linux distros, with a macOS preview.
addedAt: 2026-12-01
updatedAt: 2026-12-26
submittedBy: benny-cz
---

## What it does

FileCat is useful for jobs that span several folders, disks, or remote locations. Dockable panels and tabs keep those locations visible. Before a copy or move, FileCat shows the destination, and afterward it reports the outcome for each item. Its built-in viewers and folder comparison help you decide which files to move. Read-only scans can look for deleted files on supported NTFS, FAT, and exFAT sources.

The repository is also a practical C# and .NET 10 codebase to study. It separates the Avalonia desktop interface from filesystem providers and operation logic. The [capability map](https://github.com/benny-cz/FileCat/blob/v1.0.0/docs/CAPABILITIES.md) explains the platform differences, and the [FileCat 1.2.0 release notes](https://www.filecat.eu/releases/1.2.0/) identify which builds are suitable for everyday use.
