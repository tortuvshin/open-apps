---
name: Outlayr
repoUrl: https://github.com/tryoutlayr/outlayr
category: finance
stack: react-native
description: Open source expense tracker, budget app and subscription tracker for iPhone, Android and the web.
platforms:
  - ios
  - android
  - web
licenses:
  - gpl-3.0
links:
  website: https://tryoutlayr.com
  github: https://github.com/tryoutlayr/outlayr
distribution:
  channels:
    - type: app-store
      platform: ios
      label: App Store
      url: https://apps.apple.com/app/id6801652978
    - type: play-store
      platform: android
      label: Google Play
      url: https://play.google.com/store/apps/details?id=com.tryoutlayr.app
    - type: web-app
      platform: web
      label: Web app
      url: https://app.tryoutlayr.com
tags:
  - expense-tracker
  - budget-tracker
  - subscription-tracker
  - personal-finance
  - local-first
  - expo
bestFor:
  - People who want to log spending quickly by typing a sentence, by voice or from a receipt photo.
  - Anyone who tracks money in more than one currency and wants to choose whether to link a bank.
whyListed:
  - Logs expenses from one typed sentence, voice or a receipt scan, and keeps the ledger on the device with optional sync.
  - Handles 165 currencies, converted at the rate from the day of each purchase, plus budgets, subscriptions, debts and installments.
  - Runs on iPhone, Android and the web from one React Native and Expo codebase, and the backend and web app can be self-hosted with Docker.
caveats:
  - Young project (repository public since October 2026).
  - Some features need the paid Pro plan; bank sync is part of the separate Pro + Banking plan.
  - The backend package is AGPL-3.0, while the rest of the repository is GPL-3.0.
seo:
  title: "Outlayr: Open Source Expense Tracker"
  description: Outlayr is an open source expense tracker and budget app for iPhone, Android and the web. Log spending by sentence, voice or receipt, in 165 currencies.
addedAt: 2026-12-20
submittedBy: danestves
---

## What it does

Outlayr records spending, budgets, savings goals, subscriptions, debts and installments. You add an expense by typing one sentence, saying it, or scanning a receipt. The ledger lives on the device, and signing in, syncing and server features are optional. Linking a bank is optional too. It supports 165 currencies and converts each purchase at the rate from the day it was made. The interface is available in English, German, Spanish, Portuguese and French.

## Install

Install it from the App Store on iPhone or from Google Play on Android, or use the web app with a free account. To run it yourself, the backend and web app ship as Docker images with a Docker Compose setup.

## Compared with

[Monekin](/apps/monekin/) and [Oinkoin](/apps/oinkoin/) are Flutter money managers for Android that keep data on the device and do not sync between devices. Outlayr is built with React Native and Expo, adds iPhone and web versions, and syncs across devices when you sign in. Like [Sossoldi](/apps/sossoldi/), it works without bank connections.



























































