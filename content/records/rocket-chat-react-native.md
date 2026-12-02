---
name: Rocket.Chat
repoUrl: https://github.com/RocketChat/Rocket.Chat.ReactNative
projectType: real-app
category: communication
stack: react-native
summary: The official Rocket.Chat app for iOS and Android, for teams that chat in channels and
  threads, share files and make voice and video calls with end-to-end encryption. It is the mobile
  client for Rocket.Chat workspaces and is built with React Native.
description: Rocket.Chat's official team chat app for iOS and Android, with channels, threads, calls
  and file sharing.
sourceDescription: The Secure CommsOS™ for mission-critical operations
platforms:
  - android
  - ios
licenses:
  - mit
links:
  github: https://github.com/RocketChat/Rocket.Chat.ReactNative
distribution:
  channels:
    - type: play-store
      platform: android
      label: Google Play
      url: https://play.google.com/store/apps/details?id=chat.rocket.android
      verified: true
    - type: app-store
      platform: ios
      label: App Store
      url: https://apps.apple.com/app/id1148741252
      verified: true
tags:
  - team-chat
  - chat
  - self-hosted
bestFor:
  - Teams that run their own Rocket.Chat server and want a native mobile client for it.
  - Organisations that need a team chat app they can white-label for their own server.
whyListed:
  - The official Rocket.Chat client, free on Google Play and the App Store, with releases every few weeks.
  - Covers channels, threads, discussions, file sharing, calls and end-to-end encrypted rooms against any server you choose.
caveats:
  - "Only useful with a Rocket.Chat workspace: you need a server, your own or one you have an account on."
  - Needs Android 7.0 or iOS 16.4 or later.
seo:
  title: "Rocket.Chat: Team Chat App for iOS & Android"
  description: Rocket.Chat is the official iOS and Android app for Rocket.Chat team chat, with channels,
    threads, file sharing, calls and end-to-end encryption. MIT.
addedAt: 2026-06-07
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: RocketChat
  repo: Rocket.Chat.ReactNative
  url: https://github.com/RocketChat/Rocket.Chat.ReactNative
curation:
  reviewed: false
  reviewedAt: 2026-06-07T23:19:27+08:00
  labels:
    - mature
    - hot
  lenses: []
visibility: keep
---

This is the official mobile app for Rocket.Chat, the team chat platform you can host yourself. Once you sign in to a workspace you get channels, direct messages, threads and discussions, file sharing, voice and video calls, and end-to-end encrypted rooms, with push notifications and per-room notification settings. You can add several servers and switch between them, and an optional passcode screen lock keeps the app closed when someone else picks up your phone.

The app is free on Google Play and the App Store and works with Rocket.Chat servers from version 0.70.0 onwards. Android APKs are also attached to each GitHub release, and beta builds are described in Rocket.Chat's developer docs.

The difference from the Slack or Microsoft Teams apps is who holds the data: the client is MIT-licensed, and the server it talks to can run on your own infrastructure. Organisations that want a branded app tied to their own server can follow Rocket.Chat's white-labelling guide. The app is written in React Native and ships new versions every few weeks.
