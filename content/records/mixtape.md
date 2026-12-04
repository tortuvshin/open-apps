---
name: Mixtape
repoUrl: https://github.com/emllegrand/mixtape
projectType: real-app
category: media
stack: flutter
summary: An Android app that downloads videos shared from Instagram, TikTok, YouTube or another site
  yt-dlp supports into playlists on the phone, then plays them back to back offline with the screen
  off, as video or audio only. Downloads run on the phone itself; there is no server, no account and
  no ads.
description: Android app that saves videos shared from Instagram, TikTok, YouTube and other yt-dlp sites into playlists and plays them offline, screen off.
seo:
  index: false
  title: "Mixtape: Offline Video Playlists for Android"
  description: Mixtape saves videos from Instagram, TikTok and YouTube into playlists that play offline with the screen off. Open-source APK for Android 14+.
platforms:
  - android
licenses:
  - gpl-3.0
links:
  github: https://github.com/emllegrand/mixtape
  website: https://mymixtape.app/
distribution:
  channels:
    - type: github-releases
      label: Android APK
      url: https://github.com/emllegrand/mixtape/releases/latest
tags:
  - privacy
  - offline-first
  - video-player
  - audio
  - yt-dlp
bestFor:
  - People who save videos to listen to more than watch, such as music and talks
  - Keeping videos from several apps in one set of offline playlists
  - Studying a Flutter app that runs yt-dlp on the phone through Kotlin background jobs
whyListed:
  - Complete GPL-3.0 app with signed releases, design notes, tests and a phone checklist in the repo
  - No server, no account and no tracking; files are ordinary media in the phone's folders
caveats:
  - Young project (first release December 2026), listed as an exception to the 50-star guideline because it is a finished app in daily use, with its design and test notes public.
  - Most of the code was written with Claude Code, which the README states.
  - The APK is 68 MB and needs Android 14 or later on a 64-bit phone; it is not on Google Play or F-Droid.
addedAt: 2026-12-04
submittedBy: emllegrand
---

## What it does

In any app, you tap Share and pick a playlist: Mixtape's playlists show up in
Android's share menu. The video is downloaded on the phone with yt-dlp, in the
background, and filed in that playlist; you can keep only the sound. Press
play, lock the phone, and the playlist goes on from one video to the next.

The hidden side: a private space for the playlists you'd rather keep to
yourself. Move a playlist there and it disappears from the home screen, the
share menu, the phone's gallery and the notifications. To get in, long-press
the logo, then use your fingerprint.

You can also add videos and sounds already on the phone, and send a playlist
to a friend as a plain list of links that their Mixtape turns back into a
playlist. The app is in English and French.

## Install

Download the APK from GitHub Releases. Obtainium can follow the releases for
updates. yt-dlp updates itself inside the app.

## Compared with

yt-dlp front-ends for Android stop at the file. Mixtape files each download in
a playlist and plays it, which is what it was built for.
