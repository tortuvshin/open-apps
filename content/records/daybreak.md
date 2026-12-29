---
name: Daybreak
repoUrl: https://github.com/madmax755/clock
projectType: real-app
category: lifestyle
stack: flutter
description: Free alarm clock for iPhone and Android with quick naps and wake-up challenges such as QR codes, barcodes, NFC tags, math, memory and taps.
platforms:
  - android
  - ios
licenses:
  - mit
links:
  github: https://github.com/madmax755/clock
  website: https://daybreak.maxkendall.com/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/madmax755/clock/releases
      verified: true
tags:
  - offline-first
  - local-first
  - privacy
whyListed:
  - Wake-up challenges can use a QR code, barcode or NFC tag, or math, memory and tap tasks.
  - Uses native alarms, AlarmKit on iPhone and AlarmManager on Android, and keeps ringing on the lock screen.
  - Includes quick naps, snooze controls and an offline emergency escape.
  - Free and local-first, with no account.
bestFor:
  - People who sleep through ordinary alarms and want a challenge that gets them out of bed.
caveats:
  - Young project, first public release in December 2026, listed as an exception to the 50-star guideline because it is a working alarm app with public source under MIT and signed Android builds.
  - Beta software; the README says not to rely on the beta as your only alarm.
  - Not yet on the App Store or Google Play; the Android beta APK is on GitHub Releases.
seo:
  title: "Daybreak: Alarm Clock with Challenges"
  description: Daybreak is a free alarm clock for iPhone and Android with QR, barcode, NFC, math and memory wake-up challenges and quick naps. Open source under MIT.
  index: false
addedAt: 2026-12-29
submittedBy: madmax755
---

## What it does

Daybreak is a local-first alarm clock. An alarm can require a wake-up challenge before it stops: scanning a paired QR code, barcode or NFC tag, or solving math, memory or tap tasks. Challenges can have more than one step, and harder levels add more rounds.

It uses AlarmKit on iPhone and AlarmManager on Android so alarms ring on the lock screen. It also has quick naps, snooze length and limits, volume controls, and an offline emergency escape.

## Install

Download the Android beta APK from [GitHub Releases](https://github.com/madmax755/clock/releases). There is no public iPhone download yet; the repository has an iOS build guide for testing with Xcode.
