---
name: Faro
repoUrl: https://github.com/jhd3197/Faro
projectType: real-app
category: tools
stack: tauri
description: Desktop file client for SFTP, FTP, S3, WebDAV and cloud drives, with an SSH terminal in the same window.
platforms:
  - windows
  - macos
  - linux
licenses:
  - mit
links:
  github: https://github.com/jhd3197/Faro
  website: https://faroapp.dev
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/jhd3197/Faro/releases/latest
tags:
  - sftp
  - ssh-client
  - webdav
  - file-transfer
  - cli
  - mcp
bestFor:
  - People who move files between servers, storage buckets and cloud drives and want one list of connections.
  - Anyone who wants to script transfers with the same saved connections the desktop app uses.
whyListed:
  - Servers, S3-compatible storage, WebDAV and cloud drives such as Google Drive and Dropbox open in the same side-by-side file browser.
  - A local AI agent can use a server session you already opened, and commands need your approval by default.
  - The desktop app and the command-line tool share one Rust core, which makes it a useful Tauri project to study.
caveats:
  - The Windows and macOS builds are not code signed yet, so both systems show a warning on first launch.
  - Mounting a server as a folder works only on Windows.
  - There is no SSH port forwarding yet, and FTPS works in explicit mode only.
seo:
  title: "Faro: Open Source SFTP, S3 and SSH Client"
  description: Faro browses SFTP, FTP, S3 and WebDAV side by side on Windows, macOS and Linux, with an SSH terminal. Open source, but its builds are not signed yet.
addedAt: 2027-01-01
submittedBy: jhd3197
---

## What it does

Faro keeps servers, storage buckets and cloud drives in one list of connections. Opening one shows its files next to a local folder or another connection, and you drag files between the two sides. On an SSH server you can open a terminal in the same window and have the file list follow the folder you `cd` into. Remote files open in your own editor, and a folder sync shows what will change before it runs.

The optional Agent Bridge lets a local AI agent work through a session you already opened, without seeing the server's password or key. You choose what it can do on each server.

## Install

Download the installer for your system from the GitHub release page. Windows also has a portable zip, and Linux has AppImage, deb and rpm packages. The builds are not signed, and the README explains how to get past the warning on Windows and macOS. Saved sites can be imported from FileZilla, PuTTY or an SSH config file.

## Compared with

[Termphin](/apps/termphin/) is an SSH client for phones, built around keeping a terminal session alive. Faro runs only on desktop computers and is mainly for browsing and moving files.
