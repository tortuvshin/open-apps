---
name: Hacki
repoUrl: https://github.com/Livinglist/Hacki
projectType: real-app
category: news
stack: flutter
summary: A Hacker News reader for iPhone, iPad and Android with account login, reply notifications,
  search and an offline mode. It adds in-thread search, ancestor lookup, true dark mode, font and
  accent customization, and iOS home and lock screen widgets.
description: A Hacker News reader for iOS and Android with login, reply alerts, search and offline
  mode.
sourceDescription: An open-source Hacker News client built with Flutter.
platforms:
  - android
  - ios
licenses:
  - gpl-3.0
links:
  github: https://github.com/Livinglist/Hacki
distribution:
  channels: []
tags:
  - hacker-news
  - news-reader
  - offline-reading
bestFor:
  - "Regular Hacker News readers who follow long discussions on a phone or tablet."
  - "Commenters who want to know when someone answers them without checking their threads page."
whyListed:
  - "Thread tools the website lacks: markers for comments new since your last visit, in-thread search and ancestor lookup."
  - "Logged-in features work in the app, including replies, votes, favourites sync and reply notifications."
caveats:
  - "Home and lock screen widgets and settings sync across devices are iOS only."
  - "Some features depend on Hacker News web pages, so the site's rate limits can get in the way; the fallback API that works around this has to be self-hosted."
seo:
  title: "Hacki: Hacker News App for iOS & Android"
  description: Hacki is a clean Hacker News reader for iOS and Android with login, reply alerts, offline reading and custom themes, open source under the GPL-3.0 license.
addedAt: 2026-06-07
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: Livinglist
  repo: Hacki
  url: https://github.com/Livinglist/Hacki
curation:
  reviewed: false
  reviewedAt: 2026-06-07T01:47:40+08:00
  labels:
    - mature
    - hot
  lenses: []
visibility: keep
---

Hacki is a Hacker News reader for iPhone, iPad and Android. Sign in with your HN account to reply, vote and sync favourites, and the app tells you when someone replies to your comments or stories. Inside a long thread it marks comments that are new since your last visit, lets you search within the thread, and offers ancestor lookup so you can see what a deep reply is answering without scrolling back up.

Reading is flexible: an offline mode, true dark mode, accent colour and font choices, tablet layouts, and filters and blocks to quiet the front page. You can share a story or comment as an image, open Hacker News links from other apps through the share sheet, and on iOS add home and lock screen widgets.

It is free on the App Store, Google Play and F-Droid, with APKs on GitHub, and recent releases keep it current. If Hacker News rate-limits the app, an optional Go fallback API with caching can be self-hosted. Compared with the website, the gain is thread tools that help in busy discussions.
