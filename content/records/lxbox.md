---
submittedBy: Leadaxe
name: L×Box
repoUrl: https://github.com/Leadaxe/LxBox
category: tools
stack: flutter
description: VPN and proxy client for Android built on a sing-box fork.
platforms:
  - android
licenses:
  - gpl-3.0
tags:
  - vpn
  - proxy
  - sing-box
  - split-tunneling
  - wireguard
distribution:
  channels:
    - type: github-releases
      platform: android
      label: GitHub Releases
      url: https://github.com/Leadaxe/LxBox/releases/latest
    - type: google-play
      platform: android
      label: Google Play
      url: https://play.google.com/store/apps/details?id=com.leadaxe.lxbox
    - type: f-droid
      platform: android
      label: F-Droid
      url: https://f-droid.org/en/packages/com.leadaxe.lxbox/
bestFor:
  - Running WireGuard, Tailscale and proxy servers at the same time in the single VPN slot that Android offers.
  - Studying a Flutter app that drives a native networking core.
whyListed:
  - A Flutter interface over a sing-box fork, with routing by app, domain or IP, DNS control and traffic analysis.
  - It can register a free Cloudflare WARP account on the device, so a first connection needs no server.
caveats:
  - The project runs no VPN servers, so apart from Cloudflare WARP you bring your own server or subscription.
  - The APK is large because it bundles the native core.
seo:
  title: "L×Box: sing-box VPN Client for Android"
  description: L×Box is an Android VPN and proxy client for your servers, subscriptions or WARP. Open source under GPL-3.0, on Google Play and F-Droid.
addedAt: 2026-12-22
---

## What it does

L×Box connects through your own servers, subscriptions or Cloudflare WARP. It supports WireGuard, AmneziaWG, Tailscale, VLESS, Shadowsocks, Trojan, VMess, Hysteria2 and TUIC, routing by app, domain or IP, DNS control and traffic analysis. It has no ads.

## Install

Get it from Google Play, F-Droid or the GitHub releases page. Releases carry separate APK files for each processor type and a universal one.
