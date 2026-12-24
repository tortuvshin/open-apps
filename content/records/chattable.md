---
name: ChatTable
repoUrl: https://github.com/Garyxie-ing/chattable
category: communication
stack: react
description: "ChatTable puts several AI models at one roundtable group chat so they can discuss a question together and leave a usable result."
sourceDescription: "Multi-AI group chat roundtable: put GPT, DeepSeek & Claude at one table and leave with a result."
seo:
  title: "ChatTable: Multi AI Group Chat"
  description: "Small community project: ChatTable puts several AI models in one browser group chat, open source under the MIT License, with a live demo."
  index: false
platforms:
  - web
licenses:
  - mit
tags:
  - ai-chat
  - chat
  - llm
  - self-hosted
links:
  website: https://garyxie-ing.github.io/chattable/
whyListed:
  - "It is a working multi-model group chat rather than a single-model chat window, with customizable seats, personas and speaking styles."
  - "The bilingual Chinese and English interface, role library and user guides make it a compact React and TypeScript codebase to study or extend."
  - "A live demo and deployment options for common static hosts lower the cost of trying or forking it."
caveats:
  - "Young project (started November 2026), listed as an exception to the 50-star guideline because it is a working bilingual multi-model group chat with a live demo and a documented role system."
  - "You bring your own model API keys for real conversations, and model costs depend on the providers you choose."
addedAt: 2026-12-24
submittedBy: Garyxie-ing
---

## What it does

ChatTable seats several AI models around one table in a single group chat. Each seat can use a different model, persona and speaking style, so a question can be argued from several angles instead of answered once. It ships with a bilingual role library, meeting-style prompts, cost display and conversation export, and the whole interface works in Chinese or English.

## Install

Open the live demo to try the interface first, including a demo mode that needs no keys. To run your own copy, clone the repository, install dependencies and start the Vite development server, or deploy the static build to a host such as GitHub Pages, Vercel or Netlify. Add your own OpenAI-compatible API keys in the app when you want real model replies.

## Compared with

Most open-source chat frontends talk to one model at a time. ChatTable is built around the group conversation itself: who sits at the table, how each seat speaks, and what result the discussion should produce.
