---
name: SVOI
repoUrl: https://github.com/1atex/svoi
projectType: real-app
category: tools
stack: flutter
description: A VPN client that keeps Xray, sing-box and Mihomo profiles for the same subscription on Windows.
platforms:
  - windows
  - android
  - linux
  - macos
  - ios
licenses:
  - mit
links:
  github: https://github.com/1atex/svoi
  website: https://svoi.space/en/
  docs: https://github.com/1atex/svoi/blob/main/README.en.md
  download: https://github.com/1atex/svoi/releases
tags:
  - vpn
  - proxy
  - xray
  - sing-box
  - mihomo
whyListed:
  - The Flutter desktop interface and Go backend show how one subscription maps to different server lists for each core.
  - The test suite covers partial refresh failures and missing provider formats.
caveats:
  - Young project with a first release in October 2026, proposed as an exception to the 50-star guideline for its tested handling of per-core subscriptions.
  - Builds are preliminary and the interface is in Russian. Bring your own connection profile.
  - The core selector described here is for Windows. The iOS package requires signing.
seo:
  title: "SVOI: VPN Client With Three Cores"
  description: SVOI switches VPN cores on Windows using one subscription. This open source client requires your own server and comes as an installer or ZIP.
  index: false
addedAt: 2026-12-26
submittedBy: 1atex
---

## What it does

A VPN provider can return different configurations for the same subscription link. SVOI on Windows requests the variants for Xray, sing-box and Mihomo during refresh. When you select a core, the client can show its server list without asking you to paste the link again.

For developers, the [subscription tests](https://github.com/1atex/svoi/blob/main/backend/subscription_variants_test.go) cover what happens if one request fails while the others succeed. You can compare the returned profiles with the server list in the Flutter interface.

## Install

Choose the Windows installer or extract the entire portable ZIP from [the release page](https://svoi.space/en/#download). Add a subscription, select a server and choose a connection mode. TUN needs administrator privileges. The [English guide](https://github.com/1atex/svoi/blob/main/README.en.md) translates the Russian control labels.

## Compared with

With a separate client for each core, you manage the same subscription in several places. SVOI keeps the profiles together, but which servers appear still depends on the provider. A family member on a shared plan can import a private copy of a profile. Treat that transfer code as a credential.
