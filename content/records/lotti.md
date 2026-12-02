---
name: Lotti
repoUrl: https://github.com/matthiasn/lotti
category: productivity
stack: flutter
summary: A private logbook for tasks, time tracking, journaling, habits and health data that keeps
  everything on your own devices, with end-to-end encrypted sync between them. Optional AI agents
  summarise what you record and propose changes that you approve, and the sync protocol and agent
  runtime are model-checked in TLA+.
description: A private logbook for tasks, time tracking, journaling and habits on phone and desktop,
  synced between your devices with end-to-end encryption.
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
  - The local databases are not encrypted by Lotti itself, so the README tells you to rely on your
    operating system's disk encryption.
  - Linux stays free; on the other platforms some advanced agent features may later become in-app
    purchases.
seo:
  title: "Lotti: Private Logbook and Habit Tracker"
  description: Lotti is an open-source logbook for tasks, time tracking, journaling and habits, with end-to-end encrypted sync and optional AI agents you approve.
addedAt: 2026-09-29
updatedAt: 2026-12-03
submittedBy: cyberk1ng
---

## What it does

Lotti is a personal task manager, time tracker and journal in one app. You
create tasks with checklists, estimates, priorities, due dates, labels and
cover art, and can link GitHub pull requests to them. You track time against
those tasks, rate your focus, and see where the hours went by category. The
journal holds notes, photos, voice recordings, measurements and surveys, each
linked to the task, person, event or day it belongs to.

Voice capture works anywhere in the app: you record a note and it is
transcribed, and the README describes a rambling voice note coming back as a
task with a checklist. Extra sections can be switched on in settings:
Projects, Goals, Habits, Dashboards, People and Events. Turning a section off
only hides it; nothing is deleted.

The AI part is optional. Agents for tasks, projects, goals, events and people
read what you recorded and propose changes, such as a new checklist item, an
estimate or a status change. Each proposal waits for you to confirm or
dismiss it, apart from a short list of pre-approved actions such as
transcribing a recording. With AI switched off, Lotti still works as a full
task manager, time tracker and journal.

## How it works

Lotti is written in Flutter and Dart. Each device keeps the whole record in a
local SQLite database (via Drift), with audio and images stored beside it on
disk. There is no Lotti account and no Lotti server, and the README states
there is no telemetry or analytics.

Sync goes through a Matrix homeserver. Every change is an event in a private,
encrypted Matrix room, and attachments are encrypted per file, so the
homeserver relays only ciphertext. Keys go only to devices you have verified
by comparing emoji. Entries carry vector clocks, so a device that was offline
for a while can rejoin without losing writes; real concurrent edits to the
same entry are shown as conflicts for you to resolve. The sync protocol and
the agent runtime are written up as TLA+ models and model-checked nightly.

For AI you bring your own provider: Mistral (preselected in onboarding),
OpenAI, Anthropic, Google Gemini, OpenRouter and others, or any
OpenAI-compatible endpoint, which covers local servers such as Ollama or
LM Studio. Speech recognition can run on the device. You can send each category of your life to a
different provider, or to none.

## Install

Lotti is on the App Store (one listing for iPhone, iPad and Mac), Google
Play and Flathub. GitHub Releases carries a signed DMG for macOS, Android
APKs, and a Linux AppImage and tarball; the AppImage needs glibc 2.35 or
newer and, unlike the Flathub build, does not update itself. Windows has
no build yet; you build it from source with Flutter through FVM.

On first launch, onboarding asks for one AI provider key and walks you
through a first task; you can close it and use the app without AI. For sync
you set up the first device against a Matrix homeserver you run or already
have access to, using the provisioning tool in the repository, then pair each
further device by QR code and an emoji check.

## Compared with

[Joplin](/apps/joplin/) also offers end-to-end encrypted notes and to-dos on
desktop and phone, with sync through Nextcloud, Dropbox, WebDAV or Joplin
Cloud, and it has a Windows build; it has no time tracking or AI agents.
[Vikunja](/apps/vikunja/) is a self-hosted to-do server with Kanban and Gantt
views and sharing, while Lotti is a single-person app with no server of its
own. [Habo](/apps/habo/) and [Daily You](/apps/daily_you/) each cover one
part of what Lotti does, habits or a daily journal, in a smaller phone app.

## Limits

- Sync needs a Matrix homeserver; the homeserver operator cannot read your
  data but can see which device synced when, from which IP, and how much.
- There is no server-side backup or account recovery. The README suggests a
  second paired device plus an ordinary backup of the database and the
  attachments folder.
- The agents currently need a cloud-class model; the project's own testing
  says local models are not yet fast enough for daily agent use.
- Code pull requests are not accepted; bug reports and translations are.
- Daily OS planning, a voice companion and signed entries are still in
  development and off by default.
