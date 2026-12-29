---
name: ezNTFS
repoUrl: https://github.com/ixiehao/ezNTFS
projectType: real-app
category: tools
stack: macos
description: Write to an external Windows NTFS drive from Finder, verify important copies, and safely eject the disk.
platforms:
  - macos
licenses:
  - mit
links:
  website: https://ixiehao.github.io/ezNTFS/
distribution:
  channels:
    - type: github-releases
      platform: macos
      label: Separate Apple silicon and Intel Mac Setup ZIPs
      url: https://github.com/ixiehao/ezNTFS/releases/latest
      verified: false
tags:
  - ntfs
  - external-drives
  - file-copy
  - swiftui
bestFor:
  - Sharing an existing NTFS external drive between a Mac and a Windows PC.
  - Verifying the contents of an important batch copy before ejecting the disk.
whyListed:
  - Its stable builds support both Apple silicon and Intel Macs, including Intel Macs on Monterey 12.7.
  - The Swift source separates the user interface, mount service and read-back verification, with public documentation for setup and permissions.
caveats:
  - Young project (first release November 2026). Check the release notes for the current compatibility and test coverage.
  - Setup requires macFUSE 5.5.0, administrator approval, extension approval and Full Disk Access for a privileged mount service.
seo:
  title: "ezNTFS: NTFS Write Access on Mac"
  description: ezNTFS is an open-source Mac app that makes external NTFS drives writable in Finder. It supports Apple silicon and Intel Macs and requires macFUSE.
addedAt: 2026-12-03
updatedAt: 2026-12-29
submittedBy: ixiehao
---
## What it does

A Windows-formatted external drive may appear read-only in Finder. ezNTFS can remount that NTFS volume with write access while keeping its format and existing files. You can copy in Finder, choose per-drive auto mount for disks you use regularly, and eject the whole physical disk when done. For an important batch, Copy & Verify reads each new file back and checks it against the source using SHA-256.

## Install

Get the matching Setup ZIP from the [official website](https://ixiehao.github.io/ezNTFS/#download). Apple silicon needs macOS 14 or later. Intel needs macOS 12.7 Monterey or later. Setup checks for compatible macFUSE and opens its official installer when required. With version 1.0.0, the setup app, installed app, mount service and installer packages are Developer ID-signed and Apple-notarized. The package installs a privileged mount service and macOS may prompt for extension approval and Full Disk Access. The [release page](https://github.com/ixiehao/ezNTFS/releases/latest) gives file checksums and packaging details.

## Compared with

macOS can usually read NTFS. ezNTFS adds mounting for writes through NTFS-3G and macFUSE, so the drive can stay in NTFS format when it moves between Windows and macOS. Its verification mode focuses on file contents. Preservation of every filesystem-specific attribute is outside that mode's scope.
