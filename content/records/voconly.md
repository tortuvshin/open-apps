---
name: Voconly
repoUrl: https://github.com/xinkyle/Voconly
projectType: real-app
category: productivity
stack: tauri
description: Desktop dictation for Windows and Mac with local speech recognition and optional AI text cleanup.
platforms:
  - windows
  - macos
  - desktop
licenses:
  - mit
links:
  github: https://github.com/xinkyle/Voconly
  website: https://www.voconly.com/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/xinkyle/Voconly/releases/latest
      verified: true
tags:
  - offline-first
  - dictation
  - speech-to-text
whyListed:
  - A global shortcut inserts the transcript at the cursor after local speech recognition.
  - Optional text cleanup can use a local Ollama model or a configured online provider.
bestFor:
  - Dictating notes or prompts into an editor on Windows or an Apple silicon Mac.
caveats:
  - Young project with public releases dating to August 2026.
  - Download a speech model before trying offline dictation.
  - If you enable a hosted cleanup provider, it may receive the transcript for processing.
  - GitHub Releases provides a Windows x64 installer and an Apple silicon Mac build.
relations:
  - type: alternative-to
    to: wispr-flow
    evidence:
      type: self-described
      url: https://www.voconly.com/en/blog/comparisons/voconly-vs-wispr-flow/
      quote: "Voconly vs. Wispr Flow: Free, Open-Source Voice Typing vs. Cloud AI Dictation"
      checkedAt: 2026-12-26
seo:
  title: "Voconly: Offline Desktop Dictation"
  description: Voconly adds local dictation to Windows x64 and Apple silicon Macs. The app is open source under the MIT License, with optional text cleanup.
addedAt: 2026-12-26
submittedBy: xinkyle
---

## What it does

Voconly is a desktop dictation app built with Tauri, Rust and React. Press a global shortcut to speak, then send the recognized text to the focused field. Speech recognition runs on the device. You can use the raw transcript, run a cleanup pass through a local Ollama model, or send the text to an online model you configure. The repository documents multiple speech models and shortcuts for different cleanup prompts.

## Install

Get the Windows x64 installer or the Apple silicon disk image from [GitHub Releases](https://github.com/xinkyle/Voconly/releases/latest). Download and load a local speech model first. To try the offline path on Windows, skip AI cleanup, disconnect and dictate into Notepad. The [Windows self-check](https://www.voconly.com/en/blog/voice-typing/windows-dictation-accuracy-test/) includes sample phrases for checking file names, commands and numbers.

## Compared with

The [project's Wispr Flow comparison](https://www.voconly.com/en/blog/comparisons/voconly-vs-wispr-flow/) documents the same hotkey-to-cursor workflow and explains where recognition and optional cleanup run. The platform and model notes here come from the project's documentation and release files. Submitted by the Voconly maintainer.
