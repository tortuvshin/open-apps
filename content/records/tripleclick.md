---
name: TripleClick
repoUrl: https://github.com/wilu222/tripleclick
category: tools
stack: macos
projectType: real-app
summary: A Mac menu bar app that turns a click with three fingers on the trackpad into a middle click,
  for opening links in new tabs and closing tabs. An optional middle-drag starts with a click, so the
  standard three-finger swipes for Mission Control and switching desktops keep working.
description: Mac menu bar app that turns a three-finger trackpad click into a middle click.
platforms:
  - macos
licenses:
  - mit
links:
  github: https://github.com/wilu222/tripleclick
  download: https://github.com/wilu222/tripleclick/releases/latest
distribution:
  channels:
    - type: github-releases
      platform: macos
      label: GitHub Releases
      url: https://github.com/wilu222/tripleclick/releases/latest
      notes: Not notarized, so macOS blocks the first launch until it is allowed in Privacy & Security.
tags:
  - menu-bar
  - trackpad
  - middle-click
  - mouse
bestFor:
  - Middle-clicking on a MacBook or Magic Trackpad, to open links in new tabs or close tabs.
  - Reading a small, dependency-free example of the private MultitouchSupport framework used with a Core Graphics event tap.
whyListed:
  - About 220 lines of Swift with no dependencies, built with Swift Package Manager and a Makefile, so the whole app can be read in one sitting.
  - Shows how to count fingers with MultitouchSupport, rewrite mouse events in an event tap, and keep listening after sleep by restarting the trackpad devices on wake.
caveats:
  - Young project (first release November 2026), maintained by one developer and listed as an exception to the 50-star guideline because it is a complete, working app and a compact reference for reading trackpad touches and rewriting clicks on macOS.
  - Releases are signed with a self-signed certificate and not notarized, so the first launch has to be allowed in System Settings.
  - Relies on Apple's private MultitouchSupport framework, which a future macOS update could change; needs macOS 13 or later and the Accessibility permission.
  - Middle click works on a three-finger click only, not a tap, and the finger count is not configurable.
seo:
  index: false
  title: "TripleClick: Trackpad Middle Click for Mac"
  description: "Small community project: TripleClick turns a three-finger trackpad click into a macOS middle click, open source under the MIT License. Not yet notarized."
addedAt: 2026-12-21
updatedAt: 2026-12-21
submittedBy: wilu222
---

## What it does

Mac trackpads have no middle click. TripleClick adds one: click with three
fingers and apps receive a middle click, so a link opens in a new tab and a
tab closes the way it does with a mouse wheel click. To middle-drag, click
with three fingers, lift two and drag with one; three-finger swipes stay with
macOS. The menu bar icon turns the middle click, the middle-drag and launch at
login on and off. The app has no network code, telemetry or auto-updater.

## Install

Download the zip from GitHub Releases and move the app to Applications, run
the install script from the README, or build from source with the Xcode
command line tools. Because the app is not notarized, allow the first launch
in System Settings, then grant the Accessibility permission it asks for.

## Compared with

MiddleClick and MiddleDrag also add a three-finger middle click. MiddleClick
can use a tap as well as a click and lets you change the finger count.
TripleClick is smaller and its middle-drag begins with a click, which leaves
three-finger swipes alone.
