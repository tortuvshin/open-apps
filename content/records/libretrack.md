---
name: LibreTrack
repoUrl: https://github.com/proninyaroslav/libretrack
projectType: real-app
category: productivity
stack: flutter
summary: A package tracker for Android and Linux that follows your parcels straight from the
  carriers' own accounts, without a third-party tracking service in between. It refreshes in the
  background, sends local notifications, and scans barcodes and QR codes for tracking numbers.
description: Track parcels on Android and Linux straight from carrier accounts, with no third-party
  service.
sourceDescription: Private, cross-platform package tracking app
platforms:
  - android
  - linux
licenses:
  - gpl-3.0
links:
  github: https://github.com/proninyaroslav/libretrack
distribution:
  channels: []
tags:
  - parcel-tracking
  - package-tracking
  - privacy
bestFor:
  - "Privacy-minded people who regularly receive UPS, USPS, Russian Post or PostNord shipments."
whyListed:
  - "Queries carriers directly with your own account details, so no tracking service sees your parcels."
  - "Background refresh with local notifications and barcode and QR scanning, on both Android and Linux."
caveats:
  - "Only four carriers are supported: UPS, USPS, Russian Post and PostNord."
  - "Each carrier needs your own account credentials; UPS asks for an API access license number."
  - "No new release since December 2024; recent commits are maintenance only."
seo:
  title: "LibreTrack: Private Package Tracker for Android"
  description: LibreTrack tracks your parcels on Android and Linux straight from carrier accounts, with background refresh, notifications and a barcode scanner. GPL-3.0.
addedAt: 2026-06-07
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: proninyaroslav
  repo: libretrack
  url: https://github.com/proninyaroslav/libretrack
curation:
  reviewed: false
  reviewedAt: 2026-06-07T01:47:40+08:00
  labels:
    - hot
  lenses:
    - good-to-learn
visibility: keep
---

LibreTrack tracks your parcels by talking to the carriers directly from your device, so your tracking numbers are not handed to a third-party aggregator. You add a carrier account, type or scan a tracking number (it reads barcodes and QR codes), and the app checks for updates in the background and sends a local notification when a status changes. It supports UPS, USPS, Russian Post and PostNord.

For people with many shipments, it takes lists of tracking numbers, filters and sorts them by activity date, status or carrier, and archives finished parcels. It can also generate a barcode for a number, and on Linux it sits in the system tray.

Android builds are on F-Droid, Google Play and GitHub; the Linux version is on Flathub, the Snap Store and GitHub. The privacy gain over the usual tracking apps comes with a cost: you need your own carrier account details, which for UPS means API credentials including an access license number, and only four carriers are covered.
