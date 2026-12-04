---
name: "AppDuo"
repoUrl: https://github.com/tamia6/AppDuo
category: tools
stack: macos
description: "Native macOS app cloner with separate data directories and custom names and icons for work and personal accounts."
sourceDescription: "Free, open-source macOS app cloner with custom icons, names and separate data. Hard-clone process names support routing with compatible proxy clients."
platforms:
  - macos
tags:
  - app-cloner
  - mihomo
  - multi-account
  - swiftui
links:
  website: https://tamia6.github.io/AppDuo/
bestFor:
  - Mac users who keep work and personal accounts in separate copies of the same app.
  - People who want clones with their own names and icons so they are easy to tell apart.
whyListed:
  - "Creates and manages separate copies of a Mac app from a native SwiftUI window, each with its own data, name and icon."
  - "Flags a clone when the original app updates and refreshes it in one click while keeping the clone's data and settings."
caveats:
  - "Young project (first release September 2026), so expect rough edges and frequent changes."
  - "Requires macOS 14 or later."
  - "Compatibility depends on the target app and its version; clone creation does not guarantee every login or notification works."
addedAt: 2026-10-24
updatedAt: 2026-12-02
submittedBy: tamia6
licenses:
  - gpl-3.0
seo:
  title: "AppDuo: Open Source macOS App Cloner"
  description: AppDuo clones Mac apps so work and personal accounts run side by side, each with its
    own data, name and icon. GPL-3.0 licensed, for macOS 14 and later.
---

## Why it is worth using or studying

AppDuo addresses the practical problem of keeping work and personal accounts in separate macOS app instances. Custom names and icons make the instances easier to distinguish, and clone updates can preserve the associated data and configuration.

For developers, the repository provides a Swift/SwiftUI interface, a Swift cloning engine and CLI, and application-specific recipes. These offer concrete examples of managing app bundles, launch environments and version-dependent compatibility.

It requires macOS 14 or later. Support should be evaluated against the exact target application version; creating a clone is not evidence that every login, notification or isolation behavior works. This is a maintainer submission based on the documented implementation, not an independent compatibility certification.
