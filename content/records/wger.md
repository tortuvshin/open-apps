---
name: wger
repoUrl: https://github.com/wger-project/flutter
projectType: real-app
category: health-and-fitness
stack: flutter
summary: A workout and fitness tracker for planning routines, browsing exercises and logging progress
  and nutrition. It syncs with the public wger.de server by default or with a wger server you host
  yourself, and runs on Android, iOS and Linux.
description: Workout and nutrition tracker that syncs with wger.de or your own wger server.
sourceDescription: Flutter fitness/workout app for wger
platforms:
  - android
  - ios
  - linux
licenses:
  - agpl-3.0
links:
  github: https://github.com/wger-project/flutter
distribution:
  channels:
    - type: play-store
      platform: android
      label: Google Play
      url: https://play.google.com/store/apps/details?id=de.wger.flutter
      verified: true
    - type: fdroid
      platform: android
      label: F-Droid
      url: https://f-droid.org/packages/de.wger.flutter/
      verified: true
    - type: app-store
      platform: ios
      label: App Store
      url: https://apps.apple.com/app/id6502226792
      verified: true
    - type: flathub
      platform: linux
      label: Flathub
      url: https://flathub.org/apps/de.wger.flutter
      verified: true
tags:
  - workout-tracker
  - fitness
  - self-hosted
bestFor:
  - People who log strength training and want their history on a server they control.
  - Self-hosters already running the wger web app who want a phone client for it.
whyListed:
  - Free on Google Play, F-Droid, the App Store and Flathub, with regular releases.
  - Covers workouts, body measurements and nutrition in one app, and can sync with your own server.
caveats:
  - Needs an account on a wger server; the default is the public wger.de instance, and self-hosting means running the wger backend.
  - Exercise and ingredient coverage depends on community contributions.
seo:
  title: "wger: Open Source Workout & Nutrition Tracker"
  description: wger tracks workouts, body measurements and nutrition on Android, iOS and Linux, synced
    with wger.de or your own server. On Google Play, F-Droid and Flathub.
addedAt: 2026-06-07
updatedAt: 2026-12-03
source:
  type: import
  provider: github
  owner: wger-project
  repo: flutter
  url: https://github.com/wger-project/flutter
curation:
  reviewed: false
  reviewedAt: 2026-06-07T01:47:40+08:00
  labels:
    - mature
    - hot
  lenses: []
visibility: keep
---

wger is a fitness app for planning workout routines, logging the sets you do, and following your weight, body measurements and nutrition. You build routines from a large exercise library, record each session, and watch progress in charts. On the nutrition side you log meals with ingredients from the Open Food Facts database and track calories and macros against the goals you set.

The app is free on Google Play, F-Droid, the App Store and Flathub. It syncs with a wger server: by default the public wger.de instance, or your own if you run the wger backend, which keeps your training history under your control. GitHub releases also carry Android, Linux, Windows and web builds.

Most workout trackers keep both your logs and their exercise catalogue on the vendor's servers. With wger the server is open source too, and the exercise and ingredient data is shared under Creative Commons licences and grown by contributors, with translations handled on Weblate. The Flutter app talks to the server over its REST API.
