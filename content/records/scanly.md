---
name: "Scanly"
repoUrl: https://github.com/Azyrn/Scanly
category: productivity
stack: android
description: "Document scanner and PDF toolbox for Android. It scans pages to PDF, recognizes text on the phone, reads barcodes and QR codes, and edits and converts PDF files offline."
sourceDescription: "Scanly — scanner & PDF editor for Android: document scanning, offline OCR, PDF tools, AI Scan, audio to text, barcodes and QR."
platforms:
  - android
tags:
  - barcode-scanner
  - document-ocr
  - document-scanner
  - jetpack-compose
  - kotlin
  - material3
  - ocr
links:
  website: https://scanlyocr.com
distribution:
  channels:
    - type: play-store
      platform: android
      label: Play Store
      url: https://play.google.com/store/apps/details?id=com.skeler.scanely
      verified: false
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/Azyrn/Scanly/releases
      verified: false
whyListed:
  - "The scanner, text recognition and 25 PDF tools work offline and need no account."
  - "On-device text recognition covers 9 script packs, including Arabic, using PaddleOCR models on ONNX Runtime."
  - "The PDF code is useful to study: PDFium for rendering, and qpdf built with the NDK for page changes and encryption."
  - "Native Kotlin app built with Jetpack Compose and Material 3 Expressive."
bestFor:
  - "People who scan paper documents and want searchable PDFs without uploading them"
  - "Android developers studying on-device OCR or PDF editing"
caveats:
  - "The optional AI features need a sign-in, send the page or recording to a hosted service, and have paid plans beyond the free credits."
  - "The server code for those AI features is not public."
  - "The app uses some Google libraries (ML Kit, Firebase, AdMob)."
seo:
  title: "Scanly: Open Source Document Scanner"
  description: "Scanly scans documents to PDF, recognizes text and edits PDF files offline on Android. Open source under the Apache License, with optional paid AI."
licenses:
  - apache-2.0
addedAt: 2026-12-25
submittedBy: Azyrn
---
