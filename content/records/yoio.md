---
name: yoio
repoUrl: https://github.com/bitchballout/yoio-bot
category: communication
stack: android
description: Brazilian rule-based Android chatbot that converses, remembers context and researches public sources without AI or an LLM.
platforms:
  - android
licenses:
  - mit
links:
  website: https://yoio.is-a.bot
distribution:
  channels:
    - type: github-releases
      platform: android
      label: GitHub Releases
      url: https://github.com/bitchballout/yoio-bot/releases/tag/v11.5
      verified: true
tags:
  - chat
  - chatbot
  - rule-based
  - markov
  - portuguese
  - dictionary
bestFor:
  - People who want a Portuguese-first chatbot whose behavior comes from inspectable rules rather than a hosted AI model.
  - Developers studying native Android, classical text algorithms and conversational interfaces in one small codebase.
whyListed:
  - It combines a native Android app with a documented rule engine, a large Portuguese dictionary, context memory and public-source research.
  - The implementation is useful to study because classification, ranking, correction and text assembly use classical algorithms instead of an LLM.
caveats:
  - Young project (public repository created in December 2026), listed as an exception to the 50-star guideline because it is a complete native Android app with public releases, documentation and a substantial rule engine.
  - Research features need internet access and public sources, and rule-assembled answers can be imperfect.
  - Portuguese is the primary language of the bot brain, even though the app and site include language options.
seo:
  index: false
  title: "yoio: Rule-Based Android Chatbot"
  description: "Small community project: yoio is a Brazilian Android chatbot that uses rules and Markov text generation, with no AI. Open source under the MIT License."
addedAt: 2026-12-15
submittedBy: bitchballout
---

## What it does

yoio is a Brazilian Android chatbot with its own conversational style. Rules decide whether a message should be answered from memory, treated as conversation, checked against a dictionary or researched in public sources. Classical algorithms help classify phrases, rank relevant text, correct spelling and assemble replies, including Markov-style generation. It deliberately does not use AI or an LLM.

## Install

The official site links to the Android download, and signed APK releases are published on GitHub. The app is free and open source under the MIT License. Research and translation features use public online sources, while the dictionary and much of the conversation logic live in the app.

## Compared with

Compared with hosted AI chatbots, yoio is smaller, more Portuguese-first and much more inspectable: its behavior comes from explicit rules and local data rather than model weights or a remote chat API. The trade-off is fluency. It can misunderstand unusual phrasing and produce imperfect assembled text, but that limitation is visible in the design instead of hidden behind a model.
