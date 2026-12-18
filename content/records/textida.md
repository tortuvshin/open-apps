---
name: Textida
repoUrl: https://github.com/nks-hub/textida
category: developer-tools
stack: dotnet
description: Text editor for Windows, macOS and Linux that reads large files from disk in pages, so a log bigger than the computer's memory still opens.
platforms:
  - windows
  - macos
  - linux
  - desktop
licenses:
  - mit
tags:
  - text-editor
  - log-viewer
  - large-files
  - json-viewer
  - markdown-editor
  - hex-viewer
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/nks-hub/textida/releases/latest
    - type: website
      label: Website
      url: https://textida.nks-hub.cz/en/wiki/download
bestFor:
  - Opening log and data files that an ordinary editor loads slowly or refuses to open.
  - Studying an Avalonia desktop app that is published with NativeAOT for three systems.
whyListed:
  - Large files are read from disk in pages and edits are kept separately, so a save keeps the bytes you did not touch.
  - JSON, XML and YAML can be shown as a tree, a table or a graph, and a selected value leads back to its place in the source.
  - The same document can be viewed as text or as hex, and old encodings can be converted to UTF-8.
caveats:
  - Young project (first release October 2026), listed as an exception to the 50-star guideline because it ships packages for Windows, macOS and Linux and documents how it handles files larger than memory.
  - The Windows packages are not signed, so SmartScreen may warn about an unknown publisher.
  - The Linux build is still a preview.
seo:
  index: false
  title: "Textida: Open Source Large File Editor"
  description: Textida is an open-source text editor for Windows, macOS and Linux that opens logs larger than RAM. The Windows installer is not signed yet.
addedAt: 2026-12-14
submittedBy: lukyrys
---

## What it does

Textida is a text editor for people who work with large logs, code and structured data. It reads the visible part of a file from disk, so you can jump to a percentage or a byte offset before the lines are counted. JSON, XML and YAML open as source, as a tree or both side by side. CSV and TSV files can be edited as a table, and Markdown has a reading view and a live preview. The editor is written in C# with Avalonia.

## Install

On Windows, use the installer, which needs no administrator rights, or the portable ZIP. The macOS DMG comes in Apple silicon and Intel versions and is signed and notarized. Linux has .deb packages and a tar archive for x64 and ARM64, both marked as a preview.

## Compared with

[Zed](/apps/zed/) is a code editor you write whole projects in. Textida also edits code, but it is built around opening one large or structured file, finding a place in it and changing it.
