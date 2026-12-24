---
name: "pdf-redaction-audit"
repoUrl: https://github.com/pdffields/pdf-redaction-audit
category: developer-tools
stack: javascript
summary: "A zero-dependency MIT-licensed Node.js CLI for auditing PDF files locally before publication or discovery handoff. It inspects raw PDF streams for unapplied /Redact annotations, hidden text sitting behind black rectangles, incremental %%EOF save history, orphaned /Info and XMP metadata fields, and embedded AcroForm layers without uploading files anywhere."
description: "Zero-dependency Node.js CLI that audits PDFs locally for hidden text under black boxes, orphaned metadata, and save revisions."
sourceDescription: "Zero-dependency static forensic PDF redaction leak auditor for /Redact marks, %%EOF revisions, and /Info & XMP PII metadata"
platforms:
  - macos
  - windows
  - linux
licenses:
  - mit
links:
  github: https://github.com/pdffields/pdf-redaction-audit
  website: https://www.pdffields.com/pdf-redaction-checker
tags:
  - pdf
  - security
  - redaction
  - cli
  - privacy
  - forensics
bestFor:
  - "Auditing legal filings, FOIA releases, and financial statements locally before sharing externally."
  - "Running deterministic PDF leak checks in air-gapped CI pipelines with zero third-party npm packages."
  - "Detecting black-box annotation overlays and unflattened %%EOF revision tails that leave sensitive text selectable."
whyListed:
  - "Runs 100% locally with zero runtime dependencies on Node.js."
  - "Catches hidden unredacted text under black-box overlays, orphaned XMP and Info metadata, incremental save history, and embedded form layers."
  - "MIT-licensed open-source CLI built for legal, compliance, journalism, and security workflows where files cannot leave local disk."
caveats:
  - "Young project (first release December 2026), listed as an exception to the 50-star guideline because it solves a concrete, recurring document-security failure with zero runtime dependencies and deterministic static PDF inspection."
  - "Performs static PDF structure and stream inspection rather than visual OCR, so text baked into scanned raster images is not transcribed."
seo:
  title: "pdf-redaction-audit: Open Source PDF Audit"
  description: "pdf-redaction-audit is a zero-dependency Node.js CLI that audits PDF files locally for hidden unredacted text, XMP metadata leaks, and revisions."
addedAt: 2026-12-24
submittedBy: pdffields
---

Drawing a black rectangle over sensitive text in a PDF viewer is one of the most frequent document leak failures in legal, compliance, and journalism workflows. Because the underlying PDF text operators, incremental `%%EOF` save revisions, and XMP metadata streams remain intact inside the file, anyone who highlights and copies the region or opens the PDF in a text editor can recover the hidden contents.

## Static local forensics with zero dependencies

`pdf-redaction-audit` is a standalone MIT-licensed Node.js CLI that parses PDF object structures locally on disk without installing external npm dependencies or transmitting bytes over the network. Clone the repository and invoke `node cli.mjs <file.pdf>` on macOS, Linux, or Windows to generate a structured leak report covering unapplied `/Redact` annotations, overlapping opaque drawing operators, multiple `%%EOF` incremental updates, `/Info` and XMP metadata keys, and interactive AcroForm fields.

## When to use it and its boundaries

Choose `pdf-redaction-audit` as a fast pre-release gate in local shells or CI pipelines when you need an auditable, zero-dependency pass/fail signal before publishing PDFs. Because it focuses on deterministic static PDF byte-stream analysis rather than optical character recognition, pair it with visual raster verification when reviewing scanned documents where sensitive text only exists inside embedded bitmap images.
