---
name: UTM
repoUrl: https://github.com/utmapp/UTM
projectType: production
category: tools
stack: ios
summary: An app for running virtual machines on Mac, iPhone and iPad, so you can boot Windows, Linux
  and retro operating systems on Apple devices. It is a frontend for the QEMU emulator.
description: Run Windows, Linux and retro operating systems as virtual machines on Mac, iPhone and
  iPad.
sourceDescription: Virtual machines for iOS and macOS
platforms:
  - ios
  - macos
licenses:
  - apache-2.0
links:
  github: https://github.com/utmapp/UTM
distribution:
  channels: []
tags:
  - virtual-machines
  - emulation
  - qemu
  - jailbreak
bestFor:
  - Mac users who need a Linux or Windows virtual machine without a paid hypervisor.
  - Running old or non-ARM operating systems for testing or retro computing.
whyListed:
  - Runs Windows, Linux and older operating systems as virtual machines on Mac, iPhone and iPad.
  - On a Mac it can use Apple's built-in virtualization for fast ARM guests, or QEMU to emulate other architectures.
  - A graphical VM manager, so you do not have to write QEMU command lines.
caveats:
  - The Mac App Store version is paid; the same app is a free download from GitHub.
  - On iPhone and iPad, the App Store edition (UTM SE) has no JIT and is slow; the full version needs sideloading and a JIT workaround.
  - Emulating x86 on Apple Silicon is much slower than running ARM guests.
seo:
  title: "UTM: Virtual Machines for Mac, iPhone and iPad"
  description: UTM runs Windows, Linux and retro operating systems as virtual machines on a Mac, iPhone
    or iPad. Free from GitHub; the Mac App Store copy is paid.
addedAt: 2026-06-13
updatedAt: 2026-12-03
source:
  type: import
  provider: github
  owner: utmapp
  repo: UTM
  url: https://github.com/utmapp/UTM
curation:
  reviewed: false
  reviewedAt: 2026-06-13T03:11:22+08:00
  labels:
    - mature
    - hot
  lenses:
    - production-like
visibility: keep
---
UTM is an iOS and macOS frontend for **QEMU**, the open-source machine
emulator that became the de-facto standard for cross-architecture
virtualization. On the Mac it ships as a free GitHub download and a
paid Mac App Store build; on iPhone and iPad the full app is
sideloaded (AltStore, SideStore, TrollStore or a jailbreak), while the
slower UTM SE edition is on the App Store.

## Why it matters

- **QEMU on Apple Silicon, with the iOS sandbox respected.** QEMU is
  ported to macOS already, but doing it from a sandboxed iOS app is a
  different problem. On iOS, UTM runs QEMU's TCG emulation, which
  needs JIT for good speed; the hypervisor is only available in the
  jailbreak and TrollStore builds on M1-or-newer iPads.
- **Real ARM and x86/x86_64 guests.** ARM Linux, ARM Windows,
  RISC-V, and x86 guests all run. On a Mac, ARM guests can use
  hardware virtualization; emulating another architecture, or running
  without JIT on iOS, is much slower.
- **UTM SE on the App Store.** UTM SE ("slow edition") uses a
  threaded interpreter instead of JIT, so it needs no jailbreak or
  JIT workaround and is the version Apple accepted for the iOS App
  Store in 2024, after first rejecting it. It includes only the ARM,
  PPC, RISC-V and x86 targets.

## How it works

The repo is `utmapp/UTM` and is mostly Swift + Objective-C. The macOS
target uses `Hypervisor.framework` with QEMU for hardware-accelerated
guests and `Virtualization.framework` for macOS guests; the iOS
target uses QEMU's TCG, with the hypervisor only in the jailbreak and
TrollStore builds on M1-or-newer iPads. QEMU is bundled
into the app, and the UI is a fairly traditional VM manager — list
of VMs, configuration panels for CPU, RAM, drives, networking, and a
SPICE-based viewer for the display.

## Caveats

- **Performance is software-bound on iPhone and iPad.** Without the
  hypervisor builds, guests run through emulation, and x86 guests are
  slow enough to be a curiosity rather than a tool.
- **JIT and iOS are still in tension.** The App Store build (UTM SE)
  has no JIT. The full sideloaded UTM uses JIT, which needs a
  workaround such as a paired Mac/PC or StikDebug each time.
- **Apple's App Store policy on emulators is not stable.** UTM SE
  was rejected before it was approved in 2024; future policy changes
  are a real risk.

## Deployment notes

On a Mac, download `UTM.dmg` from GitHub Releases or buy the Mac App
Store build. On iPhone and iPad, UTM SE from the App Store is the
easiest path; for the full JIT-capable UTM, AltStore (or SideStore)
with the `alt.getutm.app` source is the recommended sideload path.
The repository's `Documentation/` folder has the macOS and iOS
development guides for local builds.

**Integration tip:** for a directory entry, this is the strongest
emulator reference on iOS in 2026. Pair it with `ish` (Linux shell)
when the user's question is "what can I actually run on my iPad?"
