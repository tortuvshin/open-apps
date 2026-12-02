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
  description: LibreTrack is an open source parcel tracker for Android and Linux that queries UPS, USPS, Russian Post and PostNord with your own carrier credentials.
addedAt: 2026-06-07
updatedAt: 2026-12-03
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

## What it does

LibreTrack is a parcel tracker that asks the carriers themselves for tracking data, from your own device, instead of sending your tracking numbers to an aggregator website. You add your account details for a carrier once, then type, paste or scan a tracking number (the camera reads barcodes and QR codes). The app shows the shipment's status, the carrier and the full tracking history, refreshes in the background, and sends a local notification when something changes.

It supports four carriers: UPS, USPS, Russian Post and PostNord.

Other features listed in the README:

- adding a whole list of tracking numbers at once
- filtering and sorting parcels by activity date, status or carrier
- archiving finished parcels
- generating a barcode for a tracking number
- manual refresh alongside the automatic one
- a dark theme and a layout that adapts to phones, tablets and desktop windows
- a system tray icon on Linux

The 1.7.0 release split the parcel list into "I'm receiver" and "I'm shipper" groups and made the app remember the open tab between sessions. An earlier release added an "unlimited" option for how often a parcel may be refreshed. The interface is available in English, Russian, Italian, Spanish and French.

## How it works

LibreTrack is a Flutter app. Each carrier has its own module in the source that builds requests and parses replies: JSON for UPS, XML for USPS, a SOAP call for Russian Post and an HTTPS API for PostNord. Requests go straight from the device to the carrier's servers.

Because these are the carriers' developer interfaces, each one needs credentials of its own. In the code, UPS asks for a user name, password and access license number, USPS for a user name and company name, Russian Post for a login and password, and PostNord for an API key. The app keeps these in the system's secure storage where the platform offers it, and otherwise in its local SQLite database. Parcels, tracking history and settings are also stored in that local database. Background checks run through a scheduler, and a limiter controls how often one number can be refreshed.

The privacy policy says the developer collects no personal or usage data. The only thing that leaves the device apart from carrier requests is a crash log, and only if you choose to send one by email.

## Install

On Android, LibreTrack is on F-Droid and Google Play, and APKs are attached to GitHub releases. On Linux it is published on Flathub and the Snap Store, with builds also on GitHub. On GNOME, the tray icon needs the AppIndicator extension or a similar one.

To build from source you need Flutter. Android builds use the "base" flavour. Linux builds need GTK 3, libsecret, jsoncpp, libappindicator, SQLite and gettext, together with their development packages. The repository also includes the Snap and Flatpak manifests.

## Caveats

- Only four carriers are covered, and all of them need your own developer or business credentials. Getting an API key or access license number takes more effort than pasting a tracking number into a carrier's website.
- There are no builds for iOS, macOS, Windows or the web. The README lists them as planned.
- The latest release, 1.7.0, came out in December 2024, and the changes made since then fix dependencies and deprecation warnings rather than add features.
- If a carrier changes its API or retires an endpoint, that carrier stops working until the app is updated, and the README names a single developer.
