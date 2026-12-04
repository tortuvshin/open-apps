---
name: Airdash
repoUrl: https://github.com/simonbengtsson/airdash
logoUrl: https://raw.githubusercontent.com/simonbengtsson/airdash/main/assets/app_icon_round.png
projectType: real-app
category: tools
stack: flutter
summary: Sends photos and files of any size straight to your other devices, encrypted and without
  needing to be on the same network. Apps cover iOS, macOS, Android, Windows and Linux, with the
  share sheet on mobile and drag and drop on desktop.
description: Send photos and files of any size between your phone and computer, encrypted, from anywhere.
sourceDescription: File sharing flutter webrtc app enabling sending files to any device from anywhere
platforms:
  - android
  - ios
  - macos
  - windows
  - linux
licenses:
  - mit
links:
  github: https://github.com/simonbengtsson/airdash
  website: https://airdash-project.web.app
distribution:
  channels:
    - type: app-store
      platform: ios
      label: App Store for iPhone, iPad and Mac
      url: https://apps.apple.com/app/airdash-file-sharing/id1596599922
      verified: true
    - type: play-store
      platform: android
      label: Google Play
      url: https://play.google.com/store/apps/details?id=io.flown.airdash
      verified: true
    - type: microsoft-store
      platform: windows
      label: Microsoft Store
      url: https://apps.microsoft.com/detail/9NL9K7CSG30T
      verified: true
    - type: snapcraft
      platform: linux
      label: Snap Store
      url: https://snapcraft.io/airdash
      verified: true
    - type: other
      platform: macos
      label: Homebrew (brew install --cask airdash)
      url: https://formulae.brew.sh/cask/airdash
      verified: true
tags:
  - file-sharing
  - file-transfer
  - peer-to-peer
bestFor:
  - "Moving photos and files between an iPhone and a Windows or Linux PC, or an Android phone and a Mac, where AirDrop and Quick Share do not reach."
  - "Sending a file to your own computer at home while you are somewhere else."
whyListed:
  - "Free transfers of any size between phones and computers on different networks, with apps in the official store for each platform."
  - "Files are encrypted and sent between your devices over WebRTC, directly where the network allows, instead of being uploaded to a cloud drive first."
caveats:
  - "Development has slowed: the last tagged release dates from September 2024, with only occasional commits since."
  - "Pairing and connection setup go through the developer's Firebase backend, and the app includes Mixpanel analytics and Sentry error reporting."
  - "Building it yourself requires your own Firebase project and the pairing function from the repo."
seo:
  title: "Airdash: Send Files Between Any Devices"
  description: Airdash sends photos and files of any size between iOS, Android, Mac, Windows and
    Linux devices, encrypted and from anywhere. MIT-licensed, Flutter.
addedAt: 2026-06-07
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: simonbengtsson
  repo: airdash
  url: https://github.com/simonbengtsson/airdash
curation:
  reviewed: false
  reviewedAt: 2026-06-07T01:47:40+08:00
  labels:
    - mature
    - hot
  lenses:
    - good-to-learn
visibility: keep
---

Airdash sends photos and files from one of your devices to another, even when they are not on the same Wi-Fi or anywhere near each other. On a phone you start a transfer from the system share sheet; on a computer you drag the file onto the window. There is no size limit and no charge for sending, and files are encrypted and streamed from one device to the other rather than stored on a server. The app connects the two devices directly where the network allows; when it cannot, the transfer goes through a relay server.

It fills the gap AirDrop and Quick Share leave between ecosystems: an iPhone can send to a Windows laptop, an Android phone to a Mac. Apps are in the App Store for iOS and macOS, Google Play, the Microsoft Store and the Snap Store, and Mac users can also install it with Homebrew. The app picks the best connection available, whether Wi-Fi, mobile data or Ethernet.

Under the hood it is a Flutter app that uses WebRTC for the transfer and Firebase for pairing and signalling. That matters if you want to run your own build, because you need your own Firebase project and the small pairing function from the repo.
