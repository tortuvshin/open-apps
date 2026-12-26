---
name: Natrium
repoUrl: https://github.com/appditto/natrium_wallet_flutter
category: finance
stack: flutter
description: Self-custodial wallet for the Nano (XNO) cryptocurrency on Android and iOS, with contacts, QR payments and biometric unlock.
sourceDescription: Natrium is a cross-platform mobile wallet for the NANO cryptocurrency. It is written in Dart using Flutter.
platforms:
  - android
  - ios
licenses:
  - mit
links:
  github: https://github.com/appditto/natrium_wallet_flutter
  website: https://natrium.io
tags:
  - nano
  - cryptocurrency
  - wallet
  - payments
  - self-custody
bestFor:
  - People who hold or spend Nano (XNO) and want a phone wallet that keeps the keys on the device.
  - Flutter developers who want to study a shipped wallet with secure key storage, QR scanning and biometrics.
whyListed:
  - The seed stays on the phone in the platform's secure storage, unlocked by PIN, fingerprint or face.
  - Sends and receives Nano with QR codes, a contact book and a choice of representative, in dozens of languages.
  - On the App Store and Google Play, with the full app source under the MIT License.
caveats:
  - The code is MIT, but the Natrium logo, animations and other assets are proprietary to Appditto.
  - Balances and history come from Appditto's own server by default; its code is public in a separate repository.
  - Nano only, with no support for other cryptocurrencies.
seo:
  title: "Natrium: Nano (XNO) Mobile Wallet"
  description: Natrium is a self-custodial Nano (XNO) wallet for Android and iOS with QR payments, contacts and biometric unlock, open source under the MIT License.
addedAt: 2026-12-23
submittedBy: dhyabi2
---

Natrium is a mobile wallet for Nano (XNO), a cryptocurrency with no transaction fees. It is written in Flutter and ships the same code to Android and iOS.

## What it does

The wallet creates or imports a seed, keeps it in the platform's secure storage and signs blocks on the phone. Sending takes a QR scan or a saved contact; receiving shows a QR code for the account. Settings let you change the account's representative, switch themes and lock the app with a PIN or biometrics.

## How it works

Signing uses Appditto's flutter_nano_ffi library. Account balances, history and push alerts come from Natrium's own server over a WebSocket; that server's code is published as natrium-wallet-server.

## Install

Install from the App Store or Google Play, or build from source with the Flutter SDK (flutter build apk, flutter build ios).
