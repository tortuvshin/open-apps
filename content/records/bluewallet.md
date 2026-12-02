---
name: BlueWallet
repoUrl: https://github.com/BlueWallet/BlueWallet
projectType: real-app
category: finance
stack: react-native
summary: A Bitcoin wallet focused on privacy with on-chain transactions, Lightning Network payments,
  and hardware-wallet integration.
description: A privacy-focused Bitcoin and Lightning wallet for iOS and Android, with hardware-wallet support.
sourceDescription: Bitcoin wallet for iOS & Android. Built with React Native.
platforms:
  - android
  - ios
licenses:
  - mit
links:
  github: https://github.com/BlueWallet/BlueWallet
distribution:
  channels:
    - type: github-releases
      platform: android
      label: GitHub Releases
      url: https://github.com/BlueWallet/BlueWallet/releases
      verified: false
    - type: github-releases
      platform: ios
      label: GitHub Releases
      url: https://github.com/BlueWallet/BlueWallet/releases
      verified: false
tags:
  - bitcoin
  - lightning-network
  - cryptocurrency
  - wallet
  - privacy
bestFor:
  - Bitcoin holders who want a self-custody mobile wallet with keys kept on the phone.
  - People who pair a hardware wallet with a phone for watching balances and signing.
whyListed:
  - Private keys stay on your device, with encrypted storage and a plausible-deniability mode.
  - Holds several separate wallets side by side, including watch-only and multisig vaults.
  - Works with hardware wallets so the seed never has to touch the phone.
caveats:
  - Bitcoin only, with no support for other cryptocurrencies.
  - Lightning setup takes more steps than on-chain payments and is not one-tap yet.
  - Some features differ between the iOS and Android builds.
seo:
  title: "BlueWallet Review: Bitcoin and Lightning Wallet"
  description: BlueWallet is a privacy-focused Bitcoin wallet for iOS and Android with on-chain
    payments, Lightning Network and hardware-wallet support. MIT-licensed.
addedAt: 2026-06-13
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: BlueWallet
  repo: BlueWallet
  url: https://github.com/BlueWallet/BlueWallet
curation:
  reviewed: true
  reviewedAt: 2026-08-11
  labels:
    - mature
    - hot
  lenses:
    - production-like
  reviewedBy: Open App Scout curators
visibility: keep
---
BlueWallet is a Bitcoin wallet focused on privacy, with first-class
support for on-chain transactions, Lightning Network payments, and
hardware-wallet integration.

## Why it matters

- **Multi-wallet model.** BlueWallet organises funds into separate
  wallets (Savings, Spending, Trading) so balances are not
  accidentally commingled.
- **Two kinds of Lightning wallet.** The classic Lightning wallet is
  an LndHub account: custodial, run by BlueWallet's hub by default or
  by an LndHub you host yourself. A newer Ark-based Lightning wallet
  (built on the Arkade SDK, with Boltz swaps to pay and receive
  Lightning invoices) keeps the keys on the phone instead.
- **Hardware wallet integration.** Coldcard and other PSBT-capable
  hardware wallets can sign transactions air-gapped; BlueWallet never
  holds the seed.

## How it works

BlueWallet is a React Native application; the same JavaScript code
ships to iOS and Android. Storage can be encrypted with a
user-supplied password (AES, in a CryptoJS-compatible format); the
seed is BIP-39 encoded and never leaves the device.

Lightning comes in two wallet classes: `lightning-custodian-wallet`
talks to an LndHub server over HTTP, and `lightning-ark-wallet` uses
the Arkade SDK with Boltz submarine and reverse swaps. There is no
Lightning node running on the phone. On-chain wallets talk to
Electrum servers over TLS, defaulting to BlueWallet's own server
with a few public fallbacks; you can point it at your own Electrum
server, including a `.onion` address. Tor is not the default.

## Caveats

- **Lightning trade-offs.** The LndHub wallet is custodial unless
  you run your own LndHub; the Ark wallet avoids that but depends on
  an Ark operator and swap provider. Neither is a full Lightning node.
- **Platform differences.** Some features differ between the iOS and
  Android builds.
- **License is MIT for the wallet code, with portions under various
  permissive upstream licenses** — read each bundled component's
  license before forking.

## Deployment notes

```bash
# Mobile app — install from the App Store or Play Store
# https://bluewallet.io

# For local development:
git clone https://github.com/BlueWallet/BlueWallet.git
cd BlueWallet
npm install
npm run start
```

**Minimum:** a current iPhone or Android phone. Lightning means
either a custodial LndHub account (BlueWallet's or your own) or the
Ark-based wallet.

**Integration tip:** BlueWallet pairs on-chain self-custody with
Lightning on one phone; if you are cataloguing wallets for a
Bitcoin-aware directory, prioritise it over the "Lite wallet"
alternatives.
