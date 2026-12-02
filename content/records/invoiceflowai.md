---
name: InvoiceFlowAI
repoUrl: https://github.com/EthanYoQ/Invoice-Downloader
category: business
summary: A Windows and Mac app that collects Chinese e-invoices from a QQ Mail or 163 Mail inbox,
  reads them with OCR and Zhipu GLM models, files them into folders by type and builds an Excel
  summary for expense reimbursement. It handles PDF, OFD and XML invoices and some download links,
  skips duplicates and sets aside uncertain results for you to check.
description: Collects Chinese e-invoices from QQ or 163 Mail, reads them with OCR and a GLM model, and
  exports an Excel reimbursement summary on Windows and Mac.
platforms:
  - windows
  - macos
  - desktop
licenses:
  - apache-2.0
tags:
  - invoice-management
  - document-processing
  - expense-management
bestFor:
  - People in China who prepare expense reimbursements from e-invoices that arrive in QQ Mail or 163 Mail.
  - Developers studying a desktop workflow that combines mail filtering, OCR, model-based extraction, manual review and spreadsheet output.
whyListed:
  - It is an Apache-2.0 desktop app with Windows and Apple Silicon Mac release packages.
  - One run covers mailbox collection, PDF/OFD/XML handling, link recovery, deduplication, filing and an Excel summary.
  - Results it cannot confirm go to a review folder instead of the report.
caveats:
  - Built for Chinese e-invoices (fapiao), and the desktop app connects only to QQ Mail and 163 Mail.
  - Desktop scans need a Zhipu GLM API key, billed per use; invoice images and text are sent to Zhipu for extraction.
  - Extracted fields need human review; the author gives no guarantee of accuracy or tax compliance.
  - Installers are unsigned, the macOS build is not notarized, and there is no Intel Mac build.
seo:
  title: "InvoiceFlowAI: Email Invoice Organizer"
  description: InvoiceFlowAI is an open source Windows and Mac app that pulls Chinese e-invoices from QQ
    or 163 Mail into an Excel summary. Needs a Zhipu GLM API key.
addedAt: 2026-09-30
updatedAt: 2026-12-03
submittedBy: EthanYoQ
---

## What it does

InvoiceFlowAI takes the electronic invoices that pile up in a mailbox and
turns them into a folder of renamed files plus an Excel sheet you can hand
in for reimbursement. It is written for Chinese e-invoices (fapiao): VAT
ordinary and special invoices and fully digital invoices, delivered as
PDF, OFD or XML.

You connect a QQ Mail or 163 Mail account, pick a date range and start a
scan. The app reads the mailbox, keeps the messages that look like
invoices, extracts the fields, and files each invoice into a category
folder such as train tickets, flights, hotels, taxi rides or meals. A
`summary_report.xlsx` lists every invoice with amounts. Hotel invoices
are paired with their folios and ride-hailing invoices with their trip
receipts, and the pairs are named next to each other. Invoices made
out to a company other than yours go to their own folder, and anything the app cannot read
with confidence lands in a manual-check folder instead of the report.

You can add sorting rules in plain language, for example sending Didi
rides over 100 yuan to a large-amount folder. Invoices are deduplicated by
invoice code and number in a local database, so the same invoice sent in
several emails is counted once, across runs as well.

## How it works

The app is Python. Mail access is read-only IMAP. Before any model is called, each message goes
through four filters: sender domain allowlist, subject keywords, body
text and QR codes. Attachments are unpacked, including nested ZIP files;
tiny images such as logos and tracking pixels are skipped, and files over
5 MB are kept aside without processing.

Many invoice emails carry only a download link. For Baiwang Cloud links
the app drives a browser with Playwright to fetch the PDF; for the
national tax platform, Nuonuo and Aisino it downloads directly over HTTP;
unknown pages are rendered to an A4 PDF.

Extraction has three paths. The first runs OCR and passes the text to a
language model, the second sends the page image to the GLM-4.5V vision
model, and the last is a set of local regular-expression rules that
works offline. The desktop app uses Zhipu's GLM-4.5V and GLM-OCR, so a
normal scan needs your own Zhipu API key. The project page says that,
depending on the path, invoice images, invoice text or both are sent to
Zhipu; the email bodies are not. Mailbox credentials are stored with
DPAPI on Windows and in the Keychain on macOS.

A second front end exists as a plugin for DeepSeek Harness. There OCR
runs locally with RapidOCR, and only the OCR text goes to the DeepSeek
model selected in the harness.

## Install

Releases on GitHub use date-based versions. Each recent release carries
a Windows x64 installer, a Windows portable ZIP, an Apple Silicon DMG and
a SHA-256 checksum file. The portable build needs no Python install; keep
the `_internal` folder next to `InvoiceFlowAI.exe`. On first launch a
settings screen asks for the mail address, the IMAP authorization code
(a separate code generated in the QQ or 163 mail settings, not the login
password) and the GLM API key. Output goes to an invoice folder on the
desktop.

The packages are unsigned, and the Mac build is not notarized, so macOS
asks you to confirm in Privacy & Security before it opens. Running from
source needs Python 3.10 or later.

## Compared with

[Oinkoin](/apps/oinkoin/) and [Sossoldi](/apps/sossoldi/) are expense
trackers: you enter or import transactions and they show budgets and
charts, all on your device. InvoiceFlowAI does not track spending. It
gathers and checks the documents behind an expense claim, and it relies
on a cloud model to do so.

## Limits

- Only QQ Mail and 163 Mail are supported in the desktop app, and the
  invoice formats and download platforms are Chinese ones.
- A normal desktop scan depends on a paid third-party model service.
- The README and the license disclaim any guarantee of accuracy or tax
  and accounting compliance; you must check every field yourself.
- The latest release notes say the builds passed regression tests but
  were not tested end to end against real mailboxes or the full GUI.
