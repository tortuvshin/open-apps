---
submittedBy: steffen-roemer
name: Velorki
repoUrl: https://github.com/orkitec/velorki
logoUrl: https://velorki.com/icon.svg
projectType: real-app
category: travel
stack: flutter
summary: Velorki is a bike route planner and ride recorder built on OpenStreetMap data. Routing,
  turn-by-turn navigation, the map and place search all run on the device once a region is
  downloaded, so it works without a network. One Flutter codebase covers Android, iOS and a web
  planner.
description: Bike route planner and ride recorder for Android, iOS and the web, with routing, maps and place search that work offline.
sourceDescription: "Free, open-source bike route planner and navigator for iOS and Android: offline
  turn-by-turn routing, maps and place search run on the phone from OpenStreetMap data. Ride
  recording with sensors, GPX/FIT/TCX, no account. Flutter, with BRouter ported to Dart."
platforms:
  - android
  - ios
  - web
licenses:
  - agpl-3.0
links:
  github: https://github.com/orkitec/velorki
  website: https://velorki.com
distribution:
  channels:
    - type: app-store
      platform: ios
      label: Velorki for iPhone and iPad
      url: https://apps.apple.com/app/id6816790504
      verified: true
    - type: play-store
      platform: android
      label: Velorki for Android
      url: https://play.google.com/store/apps/details?id=com.orkitec.velorki
      verified: true
    - type: web-app
      platform: web
      label: Web planner, no account needed
      url: https://app.velorki.com
      verified: true
tags:
  - cycling
  - route-planner
  - navigation
  - offline
  - openstreetmap
  - maps
  - gpx
  - privacy
bestFor:
  - Planning a bike route and following it turn by turn where there is no signal.
  - Recording rides with Bluetooth heart rate, power, cadence and speed sensors.
  - Studying a large Flutter app that shares one codebase between Android, iOS and the web.
whyListed:
  - The routing engine is a Dart port of BRouter that runs on the device, held to the original by a recorded test corpus, so routes need no server.
  - A full product from one Flutter codebase, with an Apple Watch app, six languages, and release and store automation in the repository.
caveats:
  - Young project (first release October 2026), listed as an exception to the 50-star guideline because it is a complete app that is live on the App Store and Google Play, and is released regularly.
  - The assistant, link sharing and finer weather along the route need a server and are part of a paid subscription, or of your own server; planning, navigation, recording and offline use are free.
  - A region has to be downloaded before routing and search work offline.
seo:
  index: false
  title: "Velorki: Open Source Bike Route Planner"
  description: Velorki plans bike routes and records rides on Android, iOS and the web, with routing on the device. Open source under AGPL-3.0, with a paid extra tier.
addedAt: 2026-12-21
updatedAt: 2026-12-21
source:
  type: submit
  provider: github
  owner: orkitec
  repo: velorki
  url: https://github.com/orkitec/velorki
curation:
  reviewed: false
---
Velorki is a bike route planner and ride recorder that keeps working where the signal ends.

## What it does

Pick a start and a destination, or ask for a round trip of a given length, and it draws up to three routes with an elevation profile and surface statistics, for touring, road, gravel or mountain bike. While you ride it shows and speaks the turns and records the ride, with heart rate, power, cadence and speed from Bluetooth sensors or an Apple Watch. Download a region once and the map, the routing, the place search and the spoken turns need no network. Place search finds streets and house numbers as well as cafés, drinking water, repair stations and bike shops. Routes and rides go in and out as GPX and FIT files. It needs no account and shows no ads.

## Install

Velorki is on the App Store for iPhone and iPad and on Google Play for Android. The web planner at app.velorki.com runs in the browser with nothing to install. To build it yourself, the repository documents the Flutter toolchain and the configuration files.

## Compared with

Most route planners compute routes on a server and need a connection to plan or change a route. Velorki routes on the device, with a Dart port of the BRouter engine, so a route can be planned or recalculated offline.
