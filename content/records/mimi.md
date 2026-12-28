---
name: Mimi
repoUrl: https://github.com/yuxino/Mimi
category: media
stack: tauri
description: Mimi displays live captions and a translation together over a video or stream.
sourceDescription: Live bilingual captions for videos, meetings and in-person conversations. 看视频、开会或当面交谈时，实时显示双语字幕。
platforms:
  - windows
  - macos
  - linux
  - android
tags:
  - live-captions
  - speech-to-text
  - translation
  - subtitles
licenses:
  - mit
links: {}
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/yuxino/Mimi/releases/latest
      verified: false
whyListed:
  - The caption window works with the player you already use.
  - On Windows 11 and macOS you can select one app as the audio source.
bestFor:
  - Watching a stream without a subtitle track.
  - Reading the original words alongside a translation.
caveats:
  - Young project. The public repository opened in July 2026.
  - Cloud services require your own credentials, receive audio or text and may charge for usage.
  - Some Android apps block playback capture. Protected audio cannot be captured.
seo:
  title: "Mimi: Live Captions and Translation"
  description: Mimi captions video as it plays on Windows, macOS, Linux and Android. The app is open source under the MIT License. Cloud services may cost extra.
addedAt: 2026-12-28
submittedBy: yuxino
---

## What it does

Mimi listens to playback audio and shows the original words and a translation in a movable window. The video can be a live stream with no subtitle track. You can also hide either line.

On Windows 11 or macOS, select the player as the audio source to leave other apps out of the captions. If you select a browser, mute other tabs playing audio. On Linux you can select a playback stream.

## Install

[GitHub Releases](https://github.com/yuxino/Mimi/releases/latest) has packages for Windows x64, macOS 13 or later, Linux x86_64 and Android 10 or later. Choose a [speech service](https://github.com/yuxino/Mimi/blob/main/docs/provider-setup.md) and a translation option. Cloud recognition sends audio to the provider. A cloud text translator receives the transcript. On Apple silicon Macs running macOS 26 or later, both steps can run on the device with supported language packs.

Android has its own service settings. It asks for permission each time you start capturing playback.

## Compared with

[Buzz](/apps/buzz/) can transcribe recordings and live microphone input offline and export subtitle files. Mimi puts the captions and translation over the video as it plays.
