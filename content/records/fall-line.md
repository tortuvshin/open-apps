---
name: "Fall Line: Ski Tracker"
repoUrl: https://github.com/madmax755/fall-line
projectType: real-app
category: health-and-fitness
stack: flutter
description: Free ski and snowboard tracker for Android and iPhone with automatic run and lift detection, offline piste maps and live friend locations.
platforms:
  - android
  - ios
licenses:
  - gpl-3.0
links:
  github: https://github.com/madmax755/fall-line
  website: https://falllineapp.co.uk/
distribution:
  channels:
    - type: app-store
      label: App Store
      url: https://apps.apple.com/app/id6847429282
      verified: true
tags:
  - offline-first
  - local-first
  - privacy
whyListed:
  - Records a ski day by GPS with the screen off and splits it into runs and lifts automatically.
  - Saves OpenStreetMap piste and lift maps for offline use and gives directions by piste and lift on the phone.
  - Friend groups share live positions with a short code and no account.
  - Free, with no ads, subscription or account.
bestFor:
  - Skiers and snowboarders who want day stats, piste maps and friend locations without a paid subscription.
caveats:
  - Young project, first public release in December 2026, listed as an exception to the 50-star guideline because it is a complete, published app with public source under GPL-3.0.
  - On Android, Google Play is still in closed testing; iPhone users can install it from the App Store.
  - Friend locations need a network connection; recording and saved maps work offline.
seo:
  title: "Fall Line: Free Ski Tracker"
  description: Fall Line is a free ski tracker for Android and iPhone that splits each day into runs and lifts, with offline piste maps and live friend locations.
  index: false
addedAt: 2026-12-29
submittedBy: madmax755
---

## What it does

Fall Line records a ski or snowboard day by GPS, using the barometer where the phone has one. It works out which parts of the day were runs and which were lifts, and keeps queues and lunch out of skiing time. Each run and the whole day get speed, vertical, distance and time.

Ski areas mapped in OpenStreetMap can be saved for offline use, and directions by piste and lift are calculated on the phone. A group of friends can join with a short code and see each other on the map, with meet-up points and short status messages. Days can be exported as GPX.

## Install

On iPhone, install Fall Line from the [App Store](https://apps.apple.com/app/id6847429282). On Android, Google Play is in closed testing; the [website](https://falllineapp.co.uk/) has the current status. To build from source, follow the README in the repository.
