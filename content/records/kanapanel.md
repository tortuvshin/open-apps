---
name: KanaPanel
repoUrl: https://github.com/elgansayer/KanaPanel
projectType: real-app
category: education
stack: react
description: Manga reader with large text for people with low vision and people learning Japanese.
platforms:
  - web
licenses:
  - agpl-3.0
links:
  github: https://github.com/elgansayer/KanaPanel
  website: https://kanapanel.com/
distribution:
  channels:
    - type: web-app
      label: Web app
      url: https://kanapanel.com/app
      verified: true
tags:
  - ai
  - accessibility
  - low-vision
  - language-learning
  - japanese
  - manga
whyListed:
  - It shows one panel at a time and writes the words under it in large kana with spaces between words.
  - Tap a word to hear it and see what it means, with romaji and English that can be switched on or off.
  - The code shows how one React app becomes a website and an Android app with Capacitor.
bestFor:
  - Reading Japanese comics when the printed text is too small to see.
  - Beginners in Japanese who can read kana but not many kanji.
caveats:
  - Young project (first public code December 2026), listed as an exception to the 50-star guideline because few comic readers are made for low vision.
  - It needs a Google sign-in and is for people aged 18 and over.
  - Uploads are shared with other signed-in readers unless you untick "Share with other readers".
  - Each account gets one free AI conversion. After that you use your own Gemini key or buy a pack.
  - AI reads the text and translates it, so it makes mistakes.
  - It does not describe the artwork and has not been properly tested with screen readers.
  - The Android app is in closed testing and is not public yet.
seo:
  title: "KanaPanel: Large Text Manga Reader"
  description: "KanaPanel shows Japanese comics one panel at a time with large, spaced kana. It runs in the browser, is open source and needs a Google sign-in."
  index: false
addedAt: 2026-12-27
submittedBy: elgansayer
---

## What it does

KanaPanel is a comic reader for people who find the text in manga too small. You add a PDF, page images or a link to a free episode on a supported publisher site. Google Gemini finds the panels and reads the Japanese. The reader then shows one panel at a time, with the words under it in large kana and spaces between words. Tap a word to hear it and see its meaning. Kanji, romaji and English can be switched on or off, and there are high-contrast colours and text size settings.

It comes with no comics. You bring your own.

## Install

There is nothing to install. Open [the reader](https://kanapanel.com/app) and sign in with Google. The first AI conversion is free. For more, add your own Gemini API key or buy a pack. To run it yourself, follow the README: it is a Node.js server with a React front end, and it needs Firebase and a Gemini key.

## Compared with

Most comic readers show the whole page and let you zoom in. KanaPanel writes the words again as real text, so they can be made larger without making the picture larger. Other readers are a better choice for big libraries, reading offline, or comics that are not in Japanese. Submitted by the maker of KanaPanel.
