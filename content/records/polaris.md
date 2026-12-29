---
name: Polaris
repoUrl: https://github.com/capbeard/polaris
category: tools
stack: capacitor
description: Open-source iOS app discovery and sideload release radar with zero backend, local-only data, AltSource support, and one-tap signer handoff.
platforms:
  - ios
  - web
licenses:
  - agpl-3.0
tags:
  - sideloading
  - altstore
  - ipa
  - app-discovery
  - release-tracking
bestFor:
  - "People who sideload open-source iOS apps and want one place to discover them and notice new releases."
  - "Users of AltStore-format sources who want to browse several sources together before handing an IPA to their signer."
whyListed:
  - "Aggregates a curated open-source catalog, live GitHub search, and user-added AltSource feeds in one local-first app."
  - "Tracks favorited apps for new releases and hands downloads to common signers such as SideStore, AltStore, Feather, and TrollStore."
  - "Runs with zero backend and no account; favorites, sources, and settings stay on the device."
caveats:
  - "Young project (first release December 2026), listed as an exception to the 50-star guideline because it fills a discovery and release-tracking gap next to existing signers."
  - "Not on the App Store; the iOS build is an unsigned IPA from GitHub releases that you sign with your own tool, or you use the web version."
seo:
  title: "Polaris: Open Source iOS App Radar"
  description: "Polaris tracks open-source iOS apps and sideload releases on iPhone and the web, with local-only data and no account, under the AGPL-3.0 license."
  index: false
addedAt: 2026-12-29
submittedBy: capbeard
---

## What it does

Polaris is a discovery and release-tracking front end for sideloaded iOS apps. It browses a curated catalog of open-source projects, searches GitHub repositories live, and reads AltStore-format sources you add yourself, then shows version, size, and release notes in one card. Favoriting an app turns it into a tracked item: Polaris checks for newer releases and surfaces updates in a compact list. It does not sign or install anything itself; the download button hands the IPA to the signer you already use, such as SideStore, AltStore, [Feather](/apps/feather/), or TrollStore.

## Install

Use the web version at polaris.finn199502.workers.dev with no install, or download the unsigned IPA from GitHub releases and sign it with your usual tool. There is no account and no backend; your favorites, sources, and settings are stored only on the device. An optional GitHub token raises API rate limits for live search.

## Compared with

Signers such as [Feather](/apps/feather/) focus on signing and installing. Polaris sits before that step: finding worthwhile open-source apps across sources and knowing when a favorited one ships a new build.
