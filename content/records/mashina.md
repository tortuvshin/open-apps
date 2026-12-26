---
name: MASHINA
repoUrl: https://github.com/kosavan/mashina
projectType: real-app
category: finance
stack: react
description: Track fuel, repairs and running costs for each car in a logbook hosted on your own server.
platforms:
  - web
  - android
  - ios
licenses:
  - mit
links:
  website: https://kosavan.github.io/mashina/
  docs: https://github.com/kosavan/mashina/blob/main/docs/self-hosting.md
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/kosavan/mashina/releases/latest
    - type: self-host
      label: Docker Compose
      url: https://github.com/kosavan/mashina/blob/main/docs/container-image.md
tags:
  - self-hosted
  - personal-finance
  - vehicle-maintenance
  - pwa
bestFor:
  - Households that share cars and want one service history for each vehicle.
whyListed:
  - Each repair can include parts, labour, mileage and the original receipt.
  - The React client queues offline entries and uses the same operation ID when retrying a sync with the Python server.
caveats:
  - Young project with its first release in October 2026.
  - You need your own server. The Android and iOS clients open its web interface, and the iOS package requires signing.
  - Adding attachments requires a connection to the server.
seo:
  title: "MASHINA: Car Expenses and Service Log"
  description: MASHINA tracks fuel, repairs and service dates on your own server. The open source logbook runs in a browser and queues offline entries.
addedAt: 2026-12-24
submittedBy: kosavan
---

## What it does

At the pump, enter the litres and total from a receipt. MASHINA works out the price per litre and uses full tanks to calculate fuel consumption. A partial fill still counts towards spending. At the workshop, record the parts and labour and set the next oil change by date or mileage. Drivers who share a car can add entries to the same history.

## Install

Run the server with [Docker Compose](https://github.com/kosavan/mashina/blob/main/docs/container-image.md) or unpack the standalone release. Create the first owner account, then open the server over HTTPS on your phone. Install the web app from the browser and sign in before going offline. Reopen it with a connection to sync pending entries. A full backup includes the SQLite database and attached files.

## Compared with

[Pumperly](/apps/pumperly/) helps you choose where to refuel on a trip. MASHINA records what you paid at each stop. You can look back over a year of fuel and repair bills for one car or export its maintenance history as a PDF for a buyer.
