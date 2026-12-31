---
name: OmniVault
repoUrl: https://github.com/webtools-dotcom/OmniVault
projectType: real-app
category: productivity
stack: tauri
description: Notes, links, screenshots and files that sync between Windows and Android over local Wi-Fi, with no account or cloud.
platforms:
  - windows
  - android
licenses:
  - mit
links:
  github: https://github.com/webtools-dotcom/OmniVault
  website: https://webtools-dotcom.github.io/OmniVault/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases (Windows zip and Android APK)
      url: https://github.com/webtools-dotcom/OmniVault/releases/latest
tags:
  - local-first
  - note-taking
  - peer-to-peer
  - markdown
bestFor:
  - People who message themselves to move notes, links and screenshots from a phone to a PC.
whyListed:
  - Every device keeps a complete copy, so either one can be off when something is saved and it catches up on the next shared network.
  - One Tauri codebase covers Windows and Android, with the database, web server and sync engine written in Rust.
caveats:
  - Young project (first release September 2026), listed as an exception to the 50-star guideline because it is a complete Tauri 2 app on both desktop and Android with its own peer-to-peer sync engine to study.
  - Sync traffic is not encrypted, so it is meant for a home network or your own hotspot rather than public Wi-Fi.
  - Devices sync only when they share a network, not over the internet.
seo:
  title: "OmniVault: Local-First Notes App"
  description: OmniVault syncs notes, links, screenshots and files between Windows and Android over local Wi-Fi, with no account. Open source under the MIT License.
  index: false
addedAt: 2027-01-01
submittedBy: webtools-dotcom
---

## What it does

OmniVault replaces the habit of messaging yourself. You save a note, link, screenshot, stock ticker or file on one device, straight into a folder or a quick inbox, and it appears on the other when both are on the same network. Notes are Markdown with a live preview, and a backup writes everything to one zip of plain Markdown, media and the database.

A Rust core owns the SQLite database, the media store, a small web server and the sync engine. The React interface runs in the Windows and Android apps, and in a browser on any other device on the same network.

## Install

Download the Windows zip or the Android APK from [GitHub Releases](https://github.com/webtools-dotcom/OmniVault/releases/latest). The Windows version runs without an installer. Windows and Android both ask for confirmation, because the builds are not signed by a commercial certificate authority. To pair, tap Connect on one device and Allow on the other.

## Compared with

[Joplin](/apps/joplin/) and [Notesnook](/apps/notesnook/) are fuller note apps that cover more platforms and sync over the internet with encryption. OmniVault is narrower: quick capture between a phone and a PC on one network, with no account or sync service to set up.
