---
name: Feather
repoUrl: https://github.com/claration/Feather
projectType: production
category: productivity
stack: ios
summary: A free app manager for iPhone and iPad that installs and manages apps right on the device,
  signed with your own Apple Developer Program certificate.
description: Install and manage apps on iPhone and iPad on the device, signed with your Apple Developer certificate.
sourceDescription: Free on-device iOS/iPadOS application manager/installer, using certificates part
  of the Apple Developer Program.
platforms:
  - ios
licenses:
  - gpl-3.0
links:
  github: https://github.com/claration/Feather
distribution:
  channels: []
tags:
  - esign
  - ipa
  - ipados
  - kravasign
  - sideload
  - sideloading
  - sign
bestFor:
  - "Developers and testers with a paid Apple Developer Program membership who install their own builds or open-source apps outside the App Store."
  - "Advanced users who want to patch or modify apps before installing them."
whyListed:
  - "Signs and installs IPA files on the iPhone or iPad itself, using your own Apple developer certificate."
  - "Reads AltStore-format repositories and offers signing options such as Files app support, compatibility patches and tweak injection."
caveats:
  - "Requires a certificate from Apple's paid Developer Program; without one it cannot install anything."
  - "Not available on the App Store; you install it as an IPA from GitHub releases or through its AltStore source."
  - "Tweak injection and app modification are aimed at advanced users."
seo:
  title: "Feather: App Installer for iPhone and iPad"
  description: Feather is a free on-device app manager and installer for iPhone and iPad that signs
    apps with Apple Developer Program certificates. GPL-3.0 licensed.
addedAt: 2026-06-13
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: claration
  repo: Feather
  url: https://github.com/claration/Feather
curation:
  reviewed: false
  reviewedAt: 2026-06-13T03:02:03+08:00
  labels:
    - mature
    - hot
  lenses:
    - production-like
visibility: keep
---

Feather installs and manages apps on an iPhone or iPad using a certificate from Apple's paid Developer Program. You import an IPA or pick one from an AltStore-format repository, Feather signs it on the device with your certificate and installs it, and it then shows details about your installed apps and your certificates.

Signing options go beyond a straight install. You can change how an app appears, turn on Files app support and apply compatibility patches, including for Liquid Glass. Advanced users can inject tweaks as .deb or .dylib files through ElleKit. The app has no tracking or analytics.

You get Feather itself as an IPA from GitHub releases or by adding its AltStore source, since it is not in the App Store. It suits people who already hold a developer certificate and want signing and installing to happen on the device, in an app whose source they can read. The project is actively maintained, with recent releases keeping up with changes in iOS.
