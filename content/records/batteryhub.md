---
name: BatteryHub
repoUrl: https://github.com/BigTiger12688/BatteryHub
category: tools
stack: tauri
description: Windows tray monitor for Bluetooth and supported 2.4 GHz peripheral batteries, with per-device alerts and a JSON command line interface.
platforms:
  - windows
licenses:
  - gpl-3.0
tags:
  - battery-monitor
  - bluetooth
  - usb-hid
  - wireless-peripherals
  - system-tray
links:
  website: https://bigtiger12688.github.io/BatteryHub/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/BigTiger12688/BatteryHub/releases/latest
bestFor:
  - Windows users with a mix of Bluetooth and receiver-based peripherals.
whyListed:
  - The tray shows the lowest current reading and skips low-battery alerts based on stale data.
  - A command line interface returns sample readings as JSON even without a paired device.
caveats:
  - Young project (first release December 2026), proposed as an exception to the 50-star guideline because it can show separate batteries behind a single supported USB receiver.
  - Readings depend on the device model, connection and firmware.
  - The desktop interface requires WebView2 and administrator access on Windows x64.
seo:
  title: "BatteryHub: Wireless Battery Monitor"
  description: BatteryHub tracks wireless peripheral batteries in the Windows tray. The open source app comes as an x64 installer or a portable ZIP.
  index: false
addedAt: 2026-12-21
submittedBy: BigTiger12688
---

## What it does

A Bluetooth keyboard and a wireless mouse with a USB receiver can appear together in the Windows tray. BatteryHub shows the lowest current reading on its icon. Open the panel to see which device needs charging. On a supported wireless microphone kit, two transmitters sharing one receiver can have separate readings.

Battery monitoring runs locally without an account. The optional AI setup assistant sends selected device information to a provider you configure, which may charge for requests.

## Install

Choose the Windows x64 installer or extract the portable ZIP from GitHub Releases. The desktop interface requests administrator access at startup. To try the command line before pairing a device, open PowerShell in the extracted folder and run `.\BatteryHub.exe --demo --json`.

## Compared with

Windows Bluetooth settings show battery levels for devices that report them. BatteryHub adds compatible USB receivers and per-device alerts. Check the supported models and connection types first. A device working over Bluetooth does not guarantee its receiver exposes the same information.
