---
name: "Termphin"
repoUrl: https://github.com/Termphin/Termphin
category: developer-tools
stack: flutter
description: SSH client for Android and iOS whose sessions survive a locked phone, lost signal or a network change.
platforms:
  - ios
  - android
tags:
  - ssh-client
  - sftp
  - terminal
  - port-forwarding
  - homelab
  - devops
licenses:
  - gpl-3.0
links:
  website: https://termphin.dev
distribution:
  channels:
    - type: play-store
      platform: android
      label: Google Play
      url: https://play.google.com/store/apps/details?id=dev.termphin.termphin
      verified: true
    - type: app-store
      platform: ios
      label: App Store
      url: https://apps.apple.com/app/id6813191168
      verified: true
whyListed:
  - "Sessions keep running on the server when the phone locks, loses signal or switches networks, and you reattach mid-line with scrollback intact. The terminal is drawn natively in Flutter, not a web view, so htop, vim and other TUIs render properly."
bestFor:
  - "People who manage servers or a homelab over SSH from their phone, or check on long-running jobs and coding agents while away from the desk."
caveats:
  - Young project (first release October 2026), listed as an exception to the 50-star guideline because it is a polished app on Google Play and the App Store with an active release history.
  - "Session persistence needs a small open-source helper on the server. Push notifications and end-to-end encrypted sync are part of the paid Pro plan."
seo:
  index: false
  title: "Termphin: Open Source Persistent SSH Client"
  description: Termphin is an open-source SSH client for Android and iOS whose sessions survive a
    locked phone, lost signal or a network change. A young project.
addedAt: 2026-11-17
updatedAt: 2026-12-03
submittedBy: mikolajbadyl
---

Termphin is an SSH client for Android and iOS. A tiny helper on the server holds the shell open, so a dropped connection does not end the session. It includes SFTP file browsing, port forwarding, snippets, autocomplete from your command history and split screen. Keys are encrypted with AES-256-GCM under a key held by the phone's secure hardware, and the phone connects directly to your server.
