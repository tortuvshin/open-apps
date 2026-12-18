---
name: Dawarich
repoUrl: https://github.com/Freika/dawarich
projectType: real-app
category: travel
stack: javascript
summary: Dawarich is a personal location history web app with a Ruby on Rails server and a JavaScript map interface.
description: Import GPS history and browse your trips on a map hosted on your own server.
platforms:
  - web
licenses:
  - agpl-3.0
links:
  github: https://github.com/Freika/dawarich
  website: https://dawarich.app/
tags:
  - location-history
  - gps-tracking
  - self-hosted
bestFor:
  - People moving their personal location history off Google Maps Timeline.
whyListed:
  - Imports Google Maps Timeline exports and GPX files and displays recorded movement on a map.
  - Shows how a Ruby on Rails app processes location imports and serves a JavaScript map.
caveats:
  - Requires a server running Docker Compose.
  - This listing covers the AGPL server and web app, not the separately licensed mobile clients or optional paid cloud service.
seo:
  title: "Dawarich: Self-Hosted GPS History"
  description: Dawarich maps your GPS history on a self-hosted web server. Import Google Maps Timeline or GPX data and run the open-source server with Docker Compose.
addedAt: 2026-12-07
submittedBy: Freika
---
## What it does

Dawarich organizes personal location history into a browsable map. It imports Google Maps Timeline exports and GPX files and can receive new GPS points from compatible trackers.

## Install

Follow the [Docker Compose installation guide](https://dawarich.app/docs/self-hosting/installation/docker/). The server and web app are open source and do not require a Dawarich Cloud account.
