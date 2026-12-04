---
name: Harbour
repoUrl: https://github.com/rrroyal/Harbour
projectType: production
category: developer-tools
stack: ios
summary: Manage your Docker containers and stacks from an iPhone, iPad or Mac through a Portainer
  server — check health, read logs, start and stop containers and deploy stacks. It adds widgets,
  Shortcuts, Spotlight and background notifications, with no telemetry; Portainer is required.
description: Manage Docker containers and stacks from iPhone, iPad and Mac through your Portainer
  server.
sourceDescription: Docker/Portainer management app for iOS, iPadOS and macOS.
platforms:
  - ios
  - macos
licenses:
  - agpl-3.0
links:
  github: https://github.com/rrroyal/Harbour
distribution:
  channels:
    - type: app-store
      platform: ios
      label: App Store
      url: https://apps.apple.com/us/app/harbour-docker-manager/id1582439659
      verified: true
tags:
  - docker-client
  - portainer
  - ipados
bestFor:
  - "Homelab and small-server owners who already run Portainer and want to check on containers from a phone or Mac."
whyListed:
  - "A native iPhone, iPad and Mac app for Portainer, with widgets, Shortcuts, Spotlight and background notifications."
  - "Manages Compose stacks end to end, from deploying to editing and removing, alongside container logs and state."
caveats:
  - "Requires a Portainer server; it does not talk to Docker directly."
  - "Paid on the App Store; free installs mean sideloading the IPA or building from source."
  - "Containers cannot be created or edited from the app yet, only stacks."
  - "Updates arrive a few times a year, with ongoing work on a development branch."
seo:
  title: "Harbour: Portainer App for iPhone and Mac"
  description: Harbour is a Docker and Portainer app for iPhone, iPad and Mac, so you can look after your containers away from the terminal, under the AGPL-3.0 license.
addedAt: 2026-06-13
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: rrroyal
  repo: Harbour
  url: https://github.com/rrroyal/Harbour
curation:
  reviewed: false
  reviewedAt: 2026-06-13T03:03:28+08:00
  labels:
    - mature
    - hot
  lenses:
    - production-like
visibility: keep
---

Harbour is an iPhone, iPad and Mac front end for the Portainer server you already run. Add one or more servers and endpoints, and you can see each container's health, environment, labels, mounts and networks, read its logs, start, stop or remove it, and manage Compose stacks, including deploying new ones and editing existing ones.

It behaves like an Apple app rather than a web dashboard squeezed onto a small screen. Home screen widgets, App Intents and Shortcuts, Handoff, Spotlight and background notifications are all supported, and it links back to Portainer when you need the full interface. The app has no telemetry.

Harbour is a paid app on the App Store for iPhone, iPad and Mac. GitHub releases also offer an IPA to sideload and a macOS package, and you can build it yourself from the AGPL source. The trade-off is that it is a Portainer client, not a Docker client: without Portainer there is nothing for it to connect to.
