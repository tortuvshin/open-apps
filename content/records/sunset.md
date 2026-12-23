---
name: Sunset
repoUrl: https://github.com/yeonjaee/sunset
projectType: real-app
category: developer-tools
stack: macos
description: Track AI model shutdown dates and find suggested replacements for the API models your project uses.
platforms:
  - macos
  - web
licenses:
  - agpl-3.0
links:
  github: https://github.com/yeonjaee/sunset
  website: https://sunset.yeonjaee.chatgpt.site/
  download: https://github.com/yeonjaee/sunset/releases/latest
distribution:
  channels:
    - type: github-releases
      platform: macos
      label: Mac download
      url: https://github.com/yeonjaee/sunset/releases/latest
      verified: false
    - type: web-app
      platform: web
      label: Web calendar
      url: https://sunset.yeonjaee.chatgpt.site/
      verified: false
tags:
  - model-deprecation
  - calendar
  - rss
  - mcp
bestFor:
  - Developers planning API migrations across several AI providers
whyListed:
  - Each entry links to the provider notice so developers can check the date for a specific model ID.
  - The Swift app, web calendar and RSS feeds show how to reuse one schedule across several clients.
caveats:
  - This young project merits an exception to the 50-star guideline because it separates confirmed shutdowns from minimum support dates and lets teams follow individual model IDs.
  - Apple has not notarized the Mac app.
seo:
  title: "Sunset: AI Model Shutdown Calendar"
  description: Sunset tracks AI model shutdown dates on macOS and the web. This open source calendar lets you follow individual models without an account.
  index: false
addedAt: 2026-12-23
submittedBy: yeonjaee
---

## What it does

A team might have one model ID in a production service and another in a
batch job. Search for each ID in Sunset to see the provider's notice,
the date it applies to that model and any suggested replacement. Only a
confirmed shutdown starts a countdown. A provider can keep serving a model
after its minimum support period ends.

Select both models to get a calendar subscription or an RSS feed for just
those IDs. On a Mac, star a model and choose how many days before shutdown
to receive a reminder.

## Install

Open the [web calendar](https://sunset.yeonjaee.chatgpt.site/) without an
account. For reminders on macOS 13 or later, download Sunset.dmg from
[GitHub Releases](https://github.com/yeonjaee/sunset/releases/latest).
The app runs on Apple silicon and Intel Macs. Read the
[installation guide](https://github.com/yeonjaee/sunset/blob/main/apps/macos/README.md#install-sunset)
and check the published checksum before opening the disk image.

## Compared with

A calendar event you create by hand keeps the date you typed. A subscription
can pick up a revised shutdown date when the calendar client refreshes.
For migration details and regional exceptions, follow the link back to the
provider's original notice.
