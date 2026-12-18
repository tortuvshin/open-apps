---
name: Hatch
repoUrl: https://github.com/sklzygit/Hatch
category: tools
stack: tauri
description: Find Windows downloads for GitHub projects, organise apps and check for new releases.
summary: Hatch looks for a Windows download when you paste a GitHub repository link. You can also search by task, save apps to a wishlist and check your library for updates.
sourceDescription: Find Windows apps on GitHub, review downloads and run projects from one library. Free and open source.
platforms:
  - windows
licenses:
  - mit
tags:
  - app-launcher
  - download-manager
  - github
  - project-setup
links:
  website: https://openhatch.app/
  docs: https://openhatch.app/docs.html
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/sklzygit/Hatch/releases/latest
whyListed:
  - The release picker shows how a desktop app can distinguish Windows installers from portable archives and source downloads.
caveats:
  - Young project proposed as an exception to the 50-star guideline because its release picker and tests demonstrate how to handle ambiguous Windows downloads.
  - The Windows x64 installer is unsigned and may trigger a Windows warning.
seo:
  title: "Hatch: GitHub App Finder for Windows"
  description: Hatch finds Windows installers for GitHub projects on Windows x64. It is open source under the MIT License and offers a portable ZIP.
  index: false
addedAt: 2026-12-15
submittedBy: sklzygit
---

## What it does

Hatch helps Windows users choose a download from a GitHub release. For example, search for a screenshot tool in Discover, choose a project and review the suggested file. If you already know the project, paste its repository link. The library keeps track of saved apps and lets you check for new releases.

## Install

Choose the installer or portable ZIP from the [release page](https://github.com/sklzygit/Hatch/releases/latest). Both target Windows x64. For the portable version, extract the archive before opening the app. You can browse public projects without signing in. The optional Chrome extension sends a public repository link to the desktop app for review.

## Compared with

Using GitHub directly gives you the full list of files for every platform. Hatch narrows that list using clues in the filenames, such as the processor type and whether a file is a portable archive. Those clues cannot establish whether a download is trustworthy. Check the project and publisher before opening a file. Some projects publish only source code and require additional setup.
