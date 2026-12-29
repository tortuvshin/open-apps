---
name: Momoding
repoUrl: https://github.com/1zhangyy1/momoding
projectType: real-app
category: productivity
stack: android
description: Build mini apps in chat and use interactive widgets on your Android home screen.
platforms:
  - android
licenses:
  - gpl-3.0
links:
  github: https://github.com/1zhangyy1/momoding
  website: https://momoding.pages.dev/en/
  demo: https://momoding.pages.dev/en/#demo
distribution:
  channels:
    - type: github-releases
      platform: android
      label: Android APK
      url: https://github.com/1zhangyy1/momoding/releases/latest
      verified: false
tags:
  - ai-assistant
  - widgets
  - task-management
whyListed:
  - A tap on a home screen checklist updates the same list inside the mini app.
  - Each mini app has its own chat where you can ask for changes.
bestFor:
  - Android users who want to tailor a daily counter or checklist to their routine.
caveats:
  - Small community project based on OpenMinis.
  - Building a mini app sends prompts and relevant context to a model provider that may charge for usage.
  - Community skill sharing is on by default and can be turned off in Skills.
  - Interactive widgets need Android 12 or later and a compatible launcher.
seo:
  title: "Momoding: Android AI Mini App Builder"
  description: Momoding builds mini apps and home screen widgets from chat on Android. It is open source under GPLv3. Model providers may charge for use.
addedAt: 2026-12-29
submittedBy: 1zhangyy1
---

## What it does

Ask Momoding for a water tracker that counts glasses. Later, ask the same bot to remember how much each glass held. You can test the change in the [browser example](https://momoding.pages.dev/en/android-mini-app/#demo). Log a 350 ml mug, switch to a 250 ml glass and log it. The total should be 600 ml. Undo the last drink and the original 350 ml remains. The example resets on reload.

For a packing list, you can check off items on your Android home screen. The [Android recording](https://momoding.pages.dev/en/android-ai-widget/) shows the widget and the mini app updating the same list.

## Install

On a 64-bit ARM phone running Android 8 or later, download the APK from GitHub Releases and compare its SHA-256 checksum with the [installation guide](https://momoding.pages.dev/en/download/). Configure a model provider before asking for your first tool. Mini apps run inside Momoding.

## Compared with

[Habo](/apps/habo/) lets you track a numeric habit offline without configuring a model. Momoding takes more setup but lets you describe the controls you want and change them later in chat.
