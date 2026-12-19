---
name: Moonbow
repoUrl: https://github.com/Piwqust/moonbow
category: media
description: Media player for Windows 10 and 11, built on libmpv, that plays films, series, music, torrents and subtitles in one window.
platforms:
  - windows
  - desktop
licenses:
  - gpl-3.0
links:
  website: https://moonbow.angleford.co
tags:
  - video-player
  - music-player
  - libmpv
  - subtitles
  - torrent-streaming
  - cpp
distribution:
  channels:
    - type: github-releases
      platform: windows
      label: Installer and portable ZIP
      url: https://github.com/Piwqust/moonbow/releases/latest
    - type: website
      platform: windows
      label: Website
      url: https://moonbow.angleford.co/download/
bestFor:
  - Windows users who want films, series and music in one player, with or without a library.
  - Watching a torrent or magnet link without saving it to the drive first.
  - Studying a C++ and Direct2D interface built around libmpv.
whyListed:
  - It wraps libmpv, the engine of mpv, in its own C++ and Direct2D interface, so it plays the formats mpv plays, with hardware decoding and HDR.
  - The first start asks how much of the app you want, from only the player to everything, and the parts you leave out are gone from the menus.
  - Series are kept by season with the spot where you stopped, music has synced lyrics and loudness normalisation, and video scopes and false colour are built in.
caveats:
  - Young project (first release November 2026), listed as an exception to the 50-star guideline because it ships an installer, a portable build and a Scoop package, with signed updates.
  - Windows 10 and 11 on x64 only.
  - The builds are not signed with a paid certificate, so SmartScreen asks on the first start.
seo:
  index: false
  title: "Moonbow: Windows Media Player on libmpv"
  description: Moonbow is a media player for Windows 10 and 11 on libmpv, for films, series, music and torrents, open source under the GPL-3.0. Installer, ZIP or Scoop.
addedAt: 2026-12-20
submittedBy: Piwqust
---

## What it does

Moonbow plays video and music through libmpv and wraps it in its own interface, written in C++ with Direct2D. The library keeps series by season with Continue Watching and music by album and artist. A .torrent file or a magnet link plays without being written to the drive. Subtitles can be searched on OpenSubtitles, and music shows synced lyrics from .lrc files or LRCLIB. For checking a picture or a mix there are waveform and vectorscope scopes, false colour, LUTs and EBU R128 loudness meters. It casts to DLNA TVs and Chromecast, and a Ctrl+K search finds any command by name. Nothing online is on until you turn it on, except a daily update check.

## Install

Download the installer from GitHub Releases; it installs for the current user without administrator rights. The portable ZIP keeps settings beside the program, and Scoop users can add the bucket from the repository. Building from source needs Visual Studio 2022 with the C++ desktop workload.

## Compared with

[Kodi](/apps/xbmc/) is a media center for TVs and many systems. Moonbow is a desktop player for Windows only. The project presents it as a replacement for VLC; its own comparison table notes that VLC also runs on macOS and Linux and uses less memory with no file open.
