---
name: Oinkoin
repoUrl: https://github.com/emavgl/oinkoin
projectType: real-app
category: finance
stack: flutter
summary: An ad-free expense tracker for Android, Windows and Linux that keeps your spending, income
  and budgets on your device, with charts, CSV import and a biometric lock, and needs no internet.
  It is written in Flutter and stores everything in a local SQLite database. The former PRO features
  (backups, recurring records, tags, custom date ranges and more) are currently free for everyone,
  and the whole thing ships in 24 locales.
description: Offline, ad-free expense tracker for Android, Windows and Linux with budgets, charts and biometric lock.
sourceDescription: Oinkoin is a flutter app for helping you managing your expenses. No internet required.
platforms:
  - android
  - windows
  - linux
licenses:
  - gpl-3.0
links:
  github: https://github.com/emavgl/oinkoin
tags:
  - expense-tracker
  - budget-tracker
  - personal-finance
  - offline-first
  - privacy
bestFor:
  - Android users who want an offline expense tracker with no account.
  - People who log spending by hand and want budgets and category charts.
whyListed:
  - Keeps every record in a local database and works without an internet connection.
  - No ads, and the free build covers daily expense and income tracking with charts.
  - Desktop builds for Windows and Linux alongside the Android app.
caveats:
  - The PRO features are free for now, but the README says paid features may come back.
  - No sync between devices; data moves only through backup files.
  - No iOS or macOS release.
seo:
  title: "Oinkoin: Offline Expense Tracker"
  description: Oinkoin is an offline, ad-free expense tracker that keeps spending, income and budgets on your device, with charts, CSV import and biometric lock. GPL-3.0.
addedAt: 2026-08-11
updatedAt: 2026-12-03
source:
  type: github-topic
  owner: emavgl
  repo: oinkoin
  url: https://github.com/emavgl/oinkoin
curation:
  reviewed: false
  labels: []
  lenses: []
visibility: keep
---
Oinkoin is a privacy-first personal-finance tracker written in Flutter.
Every expense, income, transfer, and recurring pattern lives in a local
SQLite database (`sqflite` on mobile, `sqflite_common_ffi` on desktop) —
the app never makes a network call, never asks for runtime permissions
beyond biometric app-lock, and builds for Android, iOS, Linux, Windows,
and macOS from a single Dart codebase. Android, Windows and Linux are
published; iOS and macOS targets live in the tree but are not
distributed.

## Why it matters

- **Offline by structure.** `ServiceConfig` wires up only the local
  SQLite singleton (`SqliteDatabase.instance`, schema version 28),
  `SharedPreferences`, and the file system for backups. There is no
  telemetry endpoint in the runtime, so the privacy claim is
  architectural, not just policy.
- **Real domain model.** `lib/models` carries first-class types for
  `Record`, `Category`, `Wallet`, `Profile`, `RecurrentRecordPattern`,
  and tag associations. Wallet-to-wallet transfers store a separate
  `transferValue` so the same movement updates two wallets without
  double-counting in statistics; categories support emoji icons,
  custom colours, and a soft-archived state.
- **Charts over the same model.** `community_charts_flutter` powers
  the balance and per-category views; the `statistics/` module exposes
  aggregated lists, balance charts, and CSV export built on top of the
  same `Record` type the UI uses.
- **PRO features, currently free.** Oinkoin PRO was a separate paid
  app with encrypted backup/restore (`encrypt` + `crypto`,
  AES-encrypted JSON written to `/storage/emulated/0/Documents/oinkoin`),
  recurring patterns, tags, custom date ranges and more. Those features
  are now free for everyone in Oinkoin; PRO is no longer listed on
  Google Play but stays on F-Droid. Donations also go via Bitcoin,
  Monero, and Buy Me a Coffee.
- **24 locales.** Translation files in `assets/locales/` cover English,
  Italian, German, French, Spanish, both Portuguese variants, Russian,
  Arabic, Chinese, Turkish, Polish, and more, managed through
  `i18n_extension`.

## How it works

`lib/main.dart` bootstraps timezone data, `local_auth`, package info,
home-screen quick actions (`add_expense` / `add_income`), and a
`talker_flutter` logger before handing off to `lib/shell.dart`. The
shell is a bottom-nav scaffold with four per-tab navigators (Records,
Categories, Wallets, Settings); each tab keeps a `GlobalKey` so quick
actions and deep links can refresh the right state without rebuilding
the tree.

`SqliteDatabase` is a singleton that opens `movements.db` at
`getDatabasesPath()` on mobile and under the application documents
directory on desktop, routing through `SqliteMigrationService` to
bring older installs up to the current schema version. `BackupService`
wraps that database in an AES-encrypted JSON envelope, and
`RecurrentRecordService` materialises patterns into `Record` rows
anchored to the pattern's original IANA timezone so DST shifts do not
drift the recurrence.

Other dependencies that earn their place: `intl` for locale-aware
currency rendering, `share_plus` for backup share sheets,
`emoji_picker_flutter` for category icons, `file_picker` for imports,
`flutter_speed_dial` for the add-record FAB, `month_picker_dialog`
for stat drill-downs, `flutter_colorpicker` for categories,
`auto_size_text` for dense tiles, and `app_review_dialog` for the
gentle rating nudge.

## Caveats

- **Android and desktop, no Apple builds.** Google Play ships
  Oinkoin; F-Droid carries PRO but can lag behind GitHub. Each GitHub
  release also ships a Windows installer and portable zip and Linux
  AppImage, deb and rpm packages. iOS and macOS targets are in the
  repo but not published.
- **Free PRO may not last.** The README says paid features may be
  introduced again, so the current all-free setup could change.
- **Single-device by design.** There is no cloud sync — backups are
  local JSON files, optionally encrypted.
- **GPL-3.0 license.** Forks must publish source modifications; fine
  for personal use, restrictive for closed-source redistribution.

## Deployment notes

Download the latest APK, Windows installer or Linux package from the
GitHub releases page (built by the in-repo GitHub Actions workflows),
install from Google Play, or grab PRO from F-Droid. Pairing the GitHub release URL with
[Obtainium](https://github.com/ImranR98/Obtainium) gives self-updating
installs.

```bash
git clone https://github.com/emavgl/oinkoin.git
cd oinkoin
flutter pub get
flutter run -d android      # or ios / linux / macos / windows
```

Schema changes go through `SqliteMigrationService`; if you fork,
bump the static `SqliteDatabase.version` and add a migration step.
The backup envelope is JSON containing categories, wallets, records,
tags, and profile rows, optionally AES-encrypted with a user-supplied
passphrase.
