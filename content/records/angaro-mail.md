---
name: "Angaro Mail"
repoUrl: https://github.com/Angaro-Mail/angaro-mail
category: productivity
stack: flutter
description: "Cross-platform email client that blocks tracking pixels and syncs end-to-end encrypted."
seo:
  title: "Angaro Mail: Open Source Email Client"
  description: "Angaro Mail is an open source email client for iOS, Android, macOS, Windows and Linux with phishing checks, unified inbox, calendar and contacts."
platforms:
  - ios
  - android
  - macos
  - windows
  - linux
  - desktop
tags:
  - email-client
  - phishing-protection
  - unified-inbox
  - calendar
  - contacts
  - privacy
links:
  website: https://angaro.io
whyListed:
  - "A complete, actively maintained email client for iOS, macOS, Windows, Linux and Android from a single Flutter codebase. Worth studying for its own IMAP/SMTP engine, end-to-end encrypted device sync (PBKDF2 and AES-256-GCM) and post-quantum sealing of push credentials with ML-KEM-768. It blocks tracking pixels by default and has a tested phishing-detection engine. The app is free; the Safety Check, OpenPGP and AI features are part of a paid Pro plan."
bestFor:
  - "People who want one email app on all their devices, including Linux"
  - "Privacy-minded users who want tracking pixels blocked by default"
  - "Developers studying a full Flutter app with its own IMAP/SMTP engine"
caveats:
  - "Young project (public repository since December 2026), listed as an exception to the 50-star guideline because it is a complete, maintained email client for five platforms with tests."
  - "The sync and push backend and the webmailer are closed source; the apps work without an account."
  - "The phishing Safety Check, OpenPGP and AI features require a paid Pro plan."
  - "Push notifications in self-built versions need your own Firebase and APNs setup."
addedAt: 2026-12-12
submittedBy: Dunraven1982
---

## What it does

Angaro Mail is an email client for iOS, macOS, Windows, Linux and Android. It works with any IMAP/SMTP account, including Gmail and Outlook via OAuth, and talks to the mail server directly. Remote images and tracking pixels are blocked by default. It combines a unified inbox, calendar, contacts with groups, snooze and one-tap unsubscribe in one app.

An optional account syncs settings, contacts and calendars between devices. The data is encrypted on the device with AES-256-GCM, using a key derived from the password, so the server only stores ciphertext. Credentials for push notifications are sealed with ML-KEM-768, a post-quantum algorithm.

## Install

Ready-made builds are linked on angaro.io (App Store, Google Play and desktop downloads). To build it yourself, install Flutter, generate the platform folders, run the included configuration script and start the app; the README lists the exact commands.

## Compared with

Like Thunderbird and FairEmail, it is open source and connects to any IMAP provider. Angaro runs the same codebase on all five platforms and adds a phishing check that explains its warnings in plain words. That check is part of the paid plan, while both alternatives are fully free.
