---
name: Onion Browser
repoUrl: https://github.com/OnionBrowser/OnionBrowser
projectType: production
category: tools
stack: ios
summary: A private web browser for iPhone and iPad that sends your browsing through the Tor network,
  so sites and your network provider can't easily see who you are or what you visit. It is a native
  iOS app distributed on the App Store, under its own Onion Browser licence based on the Endless
  browser.
description: Private web browser for iPhone and iPad that routes your browsing through the Tor network.
sourceDescription: An open-source, privacy-enhancing web browser for iOS, utilizing the Tor anonymity network
platforms:
  - ios
licenses:
  - bsd
links:
  github: https://github.com/OnionBrowser/OnionBrowser
distribution:
  channels:
    - type: app-store
      platform: ios
      label: App Store
      url: https://apps.apple.com/us/app/onion-browser/id519296448
      verified: false
tags:
  - browser
  - tor
  - anonymity
  - privacy
bestFor:
  - iPhone and iPad users who need to reach .onion sites or hide their browsing from their network.
  - People on networks that block Tor and need bridges to connect.
whyListed:
  - Routes browsing through Tor on a stock iPhone or iPad, with no jailbreak.
  - Has been on the App Store since 2012 and is still updated.
  - Supports Tor bridges for networks that block the public Tor relays.
caveats:
  - Apple requires its WebKit engine, so it cannot match the fingerprinting protection of Tor Browser on desktop.
  - Tor hides the network path only; logging into accounts or keeping cookies can still identify you.
  - Distribution depends on the App Store, so a policy change could affect it.
seo:
  title: "Onion Browser: Tor Browser for iPhone and iPad"
  description: Onion Browser is a privacy-focused web browser for iPhone and iPad that routes your browsing through the Tor anonymity network. Available on the App Store.
addedAt: 2026-06-13
updatedAt: 2026-12-03
source:
  type: import
  provider: github
  owner: OnionBrowser
  repo: OnionBrowser
  url: https://github.com/OnionBrowser/OnionBrowser
curation:
  reviewed: false
  reviewedAt: 2026-06-13T02:50:40+08:00
  labels:
    - mature
    - hot
  lenses:
    - production-like
visibility: keep
---
OnionBrowser is the long-standing open-source browser for iOS that
**routes all traffic through the Tor network**. Mike Tigas created it
in 2012 and his company, Tigas Ventures, still holds the copyright;
day-to-day development in the 3.X branch is done by Benjamin Erhart.
It ships under its own BSD-style Onion Browser licence, with the
Endless browser licence (also BSD-style) covering the code it is
based on.

## Why it matters

- **Tor on a stock iPhone without jailbreaking.** The web view is
  iOS's stock WKWebView; the network path is Tor, either through the
  Orbot iOS app or through Onion Browser's own built-in Tor.
  - Bridges (obfs4, Snowflake, meek) are options in settings for
    users on networks that block the public Tor relays.
- **Privacy discipline that has lasted a decade.** OnionBrowser has
  been on the App Store since 2012. The code is open, and it does not
  pretend to be a private browser for *everything* — it is honest
  about what Tor provides and what it does not.
- **Different from a VPN.** A VPN trusts the VPN provider with
  traffic. Tor routes traffic through three independent relays.
  OnionBrowser is the iOS option for users who want the latter.

## How it works

The 3.X app is a `WKWebView` browser with two ways to reach Tor.
It can rely on [Orbot iOS](https://orbot.app/), which runs Tor as a
VPN for the whole device, in which case Onion Browser cancels
requests whenever Orbot stops. On iOS 17 and later it can instead
run Tor in-process (`Tor.framework`, with pluggable transports
from `IPtProxy`) and point the web view's proxy settings at it, for
cases where Orbot is unreliable under memory limits. The bridge
configuration is exposed in the settings UI.

## Caveats

- **Not a magic cloak.** Tor protects against traffic analysis
  between the client and the destination at the network layer. It
  does not protect against browser fingerprinting, cookies, or
  account-level deanonymization.
- **iOS WebKit is the only rendering engine available without
  shipping a separate browser engine.** This is an Apple platform
  constraint, not a project choice.
- **App Store policy risk.** Apple has been clearer about Tor
  than some adjacent categories, but the App Store rule on
  "private APIs" or background networking could still shift.
  An AltStore source exists, but the App Store distribution is the
  load-bearing one for most users.

## Deployment notes

Install from the App Store, plus Orbot if you use it rather than the
built-in Tor. The licence is BSD-style (Onion Browser licence
plus the Endless licence), so a fork is permissible, but shipping it
on the App Store still means going through review. Source:
<https://github.com/OnionBrowser/OnionBrowser>.

**Integration tip:** in a privacy-focused directory, OnionBrowser
is the iOS counterpart to Brave / Tor Browser on desktop. Pair it
with **Berty** when the conversation is about transport privacy
and with **Notesnook** when the conversation is about content
privacy.
