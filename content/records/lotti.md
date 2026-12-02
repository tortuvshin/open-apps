---
name: Lotti
repoUrl: https://github.com/matthiasn/lotti
category: productivity
stack: flutter
summary: A private logbook for tasks, time tracking, journaling, habits and health data that keeps
  everything on your own devices, with end-to-end encrypted sync between them. Optional AI agents
  summarise what you record and propose changes that you approve, and the sync protocol and agent
  runtime are model-checked in TLA+.
description: A private logbook for tasks, time, journaling, habits and health, synced with end-to-end
  encryption.
platforms:
  - ios
  - android
  - macos
  - linux
licenses:
  - gpl-3.0
links:
  github: https://github.com/matthiasn/lotti
distribution:
  channels:
    - type: app-store
      platform: ios
      label: App Store
      url: https://apps.apple.com/app/lotti-app/id6752654664
      verified: true
    - type: app-store
      platform: macos
      label: Mac App Store
      url: https://apps.apple.com/app/lotti-app/id6752654664
      verified: true
    - type: play-store
      platform: android
      label: Google Play
      url: https://play.google.com/store/apps/details?id=com.matthiasn.lotti
      verified: true
    - type: flathub
      platform: linux
      label: Flathub
      url: https://flathub.org/en/apps/com.matthiasn.lotti
      verified: true
    - type: github-releases
      label: GitHub Releases (APK, DMG, AppImage)
      url: https://github.com/matthiasn/lotti/releases/latest
      verified: true
tags:
  - time-tracker
  - journaling
  - local-first
  - end-to-end-encryption
whyListed:
  - Keeps tasks, time tracking, journal entries, habits and health data in one private logbook on
    your own devices.
  - Syncs between devices with end-to-end encryption, so the relay only ever holds ciphertext.
  - Optional AI agents summarise your records and propose changes that wait for your approval.
bestFor:
  - People who want to compare what they planned with how they actually spent their time.
  - Privacy-minded users who want journaling and health tracking without a cloud account.
caveats:
  - Sync runs through a Matrix homeserver that you need to set up or have access to.
  - AI features need your own provider key or a local model server, and data sent to a provider
    follows that provider's terms.
  - There is no ready-made Windows build; Windows users have to build from source.
seo:
  title: "Lotti: Private Logbook and Habit Tracker"
  description: Lotti is a private logbook for tasks, time tracking, journaling, habits and health data, with end-to-end encrypted sync and optional AI agents. GPL-3.0.
addedAt: 2026-09-29
updatedAt: 2026-12-02
submittedBy: cyberk1ng
---

## Why it's listed

Lotti keeps what you planned (tasks, time blocks) and what actually happened
(tracked time, notes, voice recordings, photos, health measurements) as
separate records in a local database on your own devices. Sync between
devices is end-to-end encrypted, so the relay only ever holds ciphertext.

Optional AI agents read what you record, summarise it and propose changes to
tasks and checklists; every proposed change waits for the user to confirm or
dismiss it. The code is worth studying as a large Flutter desktop and mobile
app: the sync protocol and agent runtime are specified in TLA+ and
model-checked, and the repository carries its architecture notes alongside
the code. It is GPL-3.0 and has been in development since 2016.
