---
name: NotchMuse
repoUrl: https://github.com/Xiye88/NotchMuse
projectType: real-app
category: media
stack: macos
summary: "NotchMuse puts the lyrics of the song you are playing where you can see them without switching windows: a line in the Mac menu bar, a panel beside the MacBook notch, a floating island, or a single line on the Windows taskbar. It reads the track from 39+ players, including Spotify, Apple Music, NetEase and QQ Music, and it is free and open source."
description: Real-time synced lyrics on your Mac menu bar, MacBook notch, or Windows taskbar, for 39+ music players.
sourceDescription: Synced desktop lyrics for macOS & Windows — menu bar, notch, Win11 taskbar & click-through overlay across 39+ music players.
platforms:
  - macos
  - windows
licenses:
  - mit
links:
  github: https://github.com/Xiye88/NotchMuse
  website: https://notchmuse.com
distribution:
  channels:
    - type: github-releases
      label: macOS .dmg and Windows .exe
      url: https://github.com/Xiye88/NotchMuse/releases/latest
tags:
  - lyrics
  - music
  - menu-bar
bestFor:
  - Seeing synced lyrics while working, without switching to the music app
  - MacBook notch owners who want the notch to do something useful
  - Windows users who want lyrics on the taskbar
whyListed:
  - A small, focused native app that solves one everyday problem well.
  - Free and open source under the MIT license, with the full source on GitHub.
  - Works with 39+ players instead of tying lyrics to one service.
caveats:
  - Young project (first release July 2026) with a small community, listed as an exception to the 50-star guideline because it is a working, free desktop app that covers 39+ players where most lyrics tools cover one.
  - The Mac download is unsigned and not notarised, so the first launch needs an extra step in System Settings.
  - The Mac app needs macOS 14+ on Apple silicon; the Windows app is a portable .exe with no installer.
seo:
  index: false
  title: "NotchMuse: Open Source Desktop Lyrics App"
  description: NotchMuse shows synced lyrics in your Mac menu bar, beside the notch, or on the Windows taskbar. Free, open source, and works with 39+ music players.
addedAt: 2026-12-03
submittedBy: ztongxue3-wq
source:
  type: import
  provider: github
  owner: Xiye88
  repo: NotchMuse
  url: https://github.com/Xiye88/NotchMuse
visibility: keep
---

## What it does

NotchMuse shows your song's lyrics, in sync with the music, without switching to the music app. On a Mac it lives in the menu bar, beside the MacBook notch, or as a click-through floating island; on Windows it shows one line on the taskbar or a floating island. It detects the active player automatically and works with 39+ players, including Spotify, Apple Music, YouTube Music, NetEase Cloud Music and QQ Music. A Vinyl Studio mode adds a spinning record view with one-tap jumping and shareable lyric cards, and the site ships free in-browser LRC tools that convert LRC lyrics to SRT subtitles, all processed locally.

## Install

Download the Mac .dmg or the portable Windows .exe from the project's GitHub Releases page and run it; there is no account and no installer on Windows. The Mac app needs macOS 14 or later on Apple silicon. The download is not signed or notarised, so the first launch on a Mac needs the usual "Open Anyway" step in System Settings.

## Compared with

Most lyrics tools belong to one player: they show lyrics inside Spotify, or inside Apple Music, and nowhere else. NotchMuse sits outside the players, in the menu bar or on the taskbar, and follows whichever player is active. The closest well-known Mac tool is LyricsX, which covers the menu bar for a few players; NotchMuse adds the notch, the floating island, Windows support, and a much wider player list.
