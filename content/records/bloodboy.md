---
name: Bloodboy
repoUrl: https://github.com/ashugaev/bloodboy-biomarkers-tracker
projectType: real-app
category: health-and-fitness
stack: react
description: Browser app that keeps a history of blood test results and charts biomarker trends.
platforms:
  - web
tags:
  - biomarker-tracking
  - indexeddb
  - pdf
addedAt: 2026-12-16
submittedBy: AlekShu
seo:
  title: "Bloodboy: Blood Test Tracker"
  description: Bloodboy charts blood test results in the browser and keeps records in IndexedDB. PDF extraction uses your OpenAI key. Uses the AGPL license.
  index: false
whyListed:
  - Tracks measurements and original reports together across repeat blood tests.
caveats:
  - Small community project with limited adoption.
  - Automatic PDF extraction sends report content to OpenAI and requires a personal API key.
---

## What it does

Bloodboy stores blood test records and PDF reports in IndexedDB. Its tables let you
review extracted values and units, and its charts show changes in the same marker
across different reports. You can export a backup of your records. Google Drive
backup is optional.

## Install

Open [bloodboy.report](https://bloodboy.report) in a browser. To build from source,
install the dependencies with npm and run the production build. Serve the output
directory from a static web server. A hosted account for Bloodboy is unnecessary.
If you use automatic PDF extraction, supply your own OpenAI API key.

## Compared with

[wger](/apps/wger/) focuses on workouts and nutrition logging. Bloodboy is useful
when the records you want to review are lab results you receive as PDFs. IndexedDB
storage and unit conversion also make the source useful for studying how a browser
app handles personal records with inconsistent measurement units.
