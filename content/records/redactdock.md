---
name: RedactDock
repoUrl: https://github.com/OwenSutka/redactdock
category: productivity
stack: react
description: 'Privacy-first browser PDF redaction for bank statements, IDs, and contracts, with optional one-time Pro auto-detection and unlimited pages.'
platforms:
  - web
licenses:
  - mit
tags:
  - pdf
  - redaction
  - privacy
  - document-management
  - browser-only
  - offline
  - pwa
bestFor:
  - Redacting bank statements, IDs, or contracts without uploading the PDF to a server.
  - Manual black-box redaction on PDFs up to 2 pages for free, with a flattened export that leaves original text and metadata behind.
  - Longer documents or repeated sensitive-data detection with a one-time Pro license rather than a subscription.
whyListed:
  - The full redaction path is client-side: PDF.js renders and extracts text, rectangles are stored locally, and pdf-lib rebuilds the export from rasterized pages with the boxes burned in.
  - A service worker precaches the app shell and PDF engine after one online visit, so the complete open-redact-export flow works offline.
  - The code is MIT licensed and the server has no PDF upload endpoint; only checkout and license metadata touch the backend.
caveats:
  - The free tier is limited to documents up to two pages and manual boxes; automatic detection and unlimited pages require the $19 one-time Pro license.
  - Exported PDFs are rasterized, so text in the output is not selectable or searchable; this is the trade-off for flattened redaction.
  - Auto-detection needs a PDF text layer; scanned pages can only be redacted manually.
  - Very new project (first public release December 2026), so the community and long-term maintenance record are still small.
addedAt: 2026-12-21
submittedBy: OwenSutka
---

## What it does

RedactDock is a browser-based PDF redactor for documents that contain sensitive details: bank statements, IDs, contracts, and tax records. Users draw black boxes over anything sensitive, review every page, and export a new PDF in which each page is an image with the boxes burned in. The original text layer, comments, attachments, and metadata are not copied into the export.

## How it works

The frontend is React and TypeScript built with Vite. PDF.js renders pages and reads text layers locally; pdf-lib builds the flattened PDF from JPEG page images. An optional Pro tier adds automatic pattern detection (SSNs, account and routing numbers, card numbers, IBANs, emails, phone numbers, dates of birth) and a redact-all-matches search across pages. Checkout supports Stripe and USDC on Base, and the license server is a small dependency-free Node HTTP app.

## Notes

The repo includes a synthetic four-page bank statement, unit tests for detection and payment logic, and Playwright browser tests that verify exported PDFs contain zero extractable text. The hosted app is at https://redactdock.104-248-122-142.sslip.io. Disclosure: I work on RedactDock.
