---
name: Blink Comparison
repoUrl: https://github.com/proninyaroslav/blink-comparison
projectType: real-app
category: tools
stack: flutter
summary: An Android app that helps you check a tamper-evident seal by flicking between a reference
  photo and a new one, so changes stand out to the eye. It is available on F-Droid and Google Play.
description: Check tamper-evident seals on Android by flicking between a reference photo and a new one.
sourceDescription: Simplifies comparing photos of tamper-evident seals and patterns using your eyes
platforms:
  - android
licenses:
  - gpl-3.0
links:
  github: https://github.com/proninyaroslav/blink-comparison
distribution:
  channels: []
tags:
  - tamper-detection
  - photo-comparison
  - security
bestFor:
  - "Journalists, activists and travellers who leave laptops or bags unattended and seal them with glitter nail polish."
  - "Anyone who needs to check whether a sealed case, envelope or container has been opened."
whyListed:
  - "Turns the glitter-polish seal technique into a repeatable check: take a reference, retake on the spot, flick between the two."
  - "Reference photos can be encrypted behind a password, so the comparison set itself is hard to swap out."
caveats:
  - "Android only; a Linux version is planned but not available."
  - "Updates are infrequent, with the last version bump in 2025 and occasional maintenance commits since."
  - "It helps your eyes do the comparison; it does not detect changes automatically."
seo:
  title: "Blink Comparison: Tamper-Evident Seal Checker"
  description: Blink Comparison helps you spot tampering by comparing photos of tamper-evident seals
    by eye. A GPL-3.0 Android app on F-Droid and Google Play.
addedAt: 2026-06-07
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: proninyaroslav
  repo: blink-comparison
  url: https://github.com/proninyaroslav/blink-comparison
curation:
  reviewed: false
  reviewedAt: 2026-06-07T01:47:40+08:00
  labels:
    - hot
  lenses:
    - good-to-learn
visibility: keep
---

Blink Comparison is for anyone who seals a laptop, bag or device with glitter nail polish or another tamper-evident pattern and wants to check it later. You photograph the seal once as a reference. When you come back, you take a new photo and the app lets you flick between the two without delay. Your eyes are very good at spotting what changed when two near-identical images swap in place, the same trick astronomers used with the blink comparator.

The app helps you take the new shot at the same angle, distance and lighting as the reference, which is what makes the comparison meaningful. Reference photos can be stored encrypted behind a password (XChaCha20-Poly1305 with an Argon2-derived key), so someone who gets hold of the phone cannot easily replace them.

It is an Android app, available on F-Droid, Google Play and as APKs on GitHub. A gallery app can show two pictures, but it will not guide the retake or protect the reference set, and that is the whole point here.
