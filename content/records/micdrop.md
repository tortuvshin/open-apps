---
name: MicDrop
repoUrl: https://github.com/maskarauder/MicDrop
category: media
stack: go
description: Listen to Windows audio on up to four phones over Wi-Fi or use a phone as a PC microphone.
platforms:
  - windows
  - android
  - ios
  - macos
  - linux
licenses:
  - mpl-2.0
tags:
  - audio
  - streaming
  - microphone
  - webrtc
distribution:
  channels:
    - type: github-releases
      label: Desktop apps and mobile development builds
      url: https://github.com/maskarauder/MicDrop/releases/latest
    - type: play-store
      label: Google Play (paid)
      url: https://play.google.com/store/apps/details?id=com.maskarauder.micdrop
    - type: app-store
      label: App Store (paid)
      url: https://apps.apple.com/us/app/micdrop-audio/id6834570593
bestFor:
  - Following a desktop tutorial from another room with the phone locked.
  - Sharing one PC with listeners who each use their own headphones and volume.
whyListed:
  - Up to four Android phones and iPhones can listen to the same PC without a cloud account.
  - Developers can study how the Go host and native Kotlin and Swift apps handle audio interruptions.
caveats:
  - Young project with a small community, listed as an exception to the 50-star guideline because
    it ships a signed Windows installer and mobile builds with documented steps for listening on several phones.
  - The mobile store apps are one-time purchases. The iPhone development build requires signing.
  - The Linux and Apple Silicon Mac hosts are experimental.
seo:
  index: false
  title: "MicDrop: PC Audio on Your Phone"
  description: MicDrop streams Windows audio to iPhone and Android over Wi-Fi. This open source app offers an Android APK on GitHub and paid mobile store builds.
addedAt: 2026-12-29
submittedBy: wblakeseymour
---

## What it does

Start a long tutorial on a Windows PC and keep listening while you make coffee. MicDrop sends the sound from the selected PC output to your phone. You can lock the screen and use headphones already connected to the phone. The computer needs to stay awake. Other sounds on that output, including notifications, can reach everyone listening.

## Install

Download the free Windows 11 x64 host from GitHub. For Android 12 or later on arm64, choose the free development APK or the paid Google Play app. On an iPhone running iOS 17 or later, the App Store build saves you the work of signing the downloadable build yourself.

Start the host and put both devices on the same local network. Leave Send microphone off. Choose Pair a phone, scan the code in MicDrop and tap Connect. Approve on the computer only when the request IDs match.

## Compared with

Pairing headphones directly with the PC is simpler for one listener. MicDrop lets several people keep their headphones paired to their own phones and set different volumes. Each phone buffers audio separately, so expect some delay. For microphone input in a Windows app, you also need a virtual audio cable.
