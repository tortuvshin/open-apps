---
name: Agent Storefront
repoUrl: https://github.com/roamloop/agent-storefront
projectType: real-app
category: developer-tools
stack: javascript
description: Import a catalog in the browser, price individual variants and download a test receipt with delivery and tax.
platforms:
  - web
licenses:
  - apache-2.0
links:
  github: https://github.com/roamloop/agent-storefront
  website: https://roamloop.github.io/storefront/
distribution:
  channels:
    - type: web-app
      platform: web
      label: Catalog studio
      url: https://roamloop.github.io/storefront/
      verified: false
tags:
  - ecommerce
  - product-catalog
  - checkout
  - mcp
bestFor:
  - Developers checking which variant a shopping assistant picked and how it calculated the total.
whyListed:
  - A merchant can import a small price list and share the resulting catalog with a developer running a local shopping agent.
  - The receipt breaks out discount, delivery and tax so the two people can compare their figures line by line.
caveats:
  - Young project (first release December 2026), listed as an exception to the 50-star guideline because it pairs a working browser checkout with a local agent interface for the same catalog.
  - The checkout simulates purchases and cannot take payment or reserve stock.
  - Exported files include the loaded products and prices.
seo:
  index: false
  title: "Agent Storefront: Test Checkout"
  description: Agent Storefront prices product variants in your browser. Try the open source checkout with a CSV and export a test receipt without taking payment.
addedAt: 2026-12-30
---

## What it does

In [the browser studio](https://roamloop.github.io/storefront/), try two units of the same item. Change the delivery speed and compare the two receipts. Then load a CSV with one row per variant. A missing currency leaves that variant unpriced until you supply the value. Download the receipt as JSON to show a colleague which options went into the total.

## Install

The web app runs in JavaScript. For an offline copy, install the [Python package](https://github.com/roamloop/agent-storefront/tree/v0.2.0) with Python 3.11 or newer and run `agent-storefront export-ui --out Studio.html`. To try a shopping agent, save the edited catalog and start the local MCP server with that file. Edits in a browser tab stay there until you export them.

## Compared with

A spreadsheet can give you the expected price. This app also lets you try the same selection through an agent and compare the receipt with your calculation. Replace the sample tax and delivery assumptions before comparing figures with a shop. For a live order, the merchant still needs a checkout and a payment provider.
