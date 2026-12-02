---
name: Notesnook
repoUrl: https://github.com/streetwriters/notesnook
projectType: real-app
category: productivity
stack: react-native
summary: An end-to-end encrypted note-taking app and Evernote alternative for phone, desktop and web,
  where even the sync server can't read your notes. Every note is encrypted on the device with
  XChaCha20-Poly1305 (via libsodium), the master key is derived from your password with Argon2id, and
  the web, Electron desktop and React Native mobile clients all sync ciphertext only.
description: End-to-end encrypted notes app and Evernote alternative for mobile, desktop and web.
sourceDescription: A fully open source & end-to-end encrypted note taking alternative to Evernote.
platforms:
  - android
  - ios
  - web
  - desktop
licenses:
  - gpl-3.0
links:
  github: https://github.com/streetwriters/notesnook
distribution:
  channels:
    - type: github-releases
      platform: android
      label: GitHub Releases
      url: https://github.com/streetwriters/notesnook/releases
      verified: false
    - type: github-releases
      platform: ios
      label: GitHub Releases
      url: https://github.com/streetwriters/notesnook/releases
      verified: false
tags:
  - notes
  - end-to-end-encryption
  - privacy
  - foss-alternative
bestFor:
  - People leaving Evernote or Notion who want notes the provider cannot read.
  - Anyone who writes on both phone and computer and wants private sync between them.
whyListed:
  - Notes and attachments are encrypted on your device before they sync, so the server only stores ciphertext.
  - One account syncs the same notes across Android, iOS, web and desktop.
  - The sync server can be self-hosted.
caveats:
  - There is no password recovery; lose the password without a backup and the notes cannot be decrypted.
  - Sync always goes through a server, hosted or self-hosted; there is no peer-to-peer mode.
  - Some features and storage limits depend on a paid plan.
relations:
  - type: alternative-to
    to: evernote
    evidence:
      type: self-described
      url: https://github.com/streetwriters/notesnook
      quote: A fully open source & end-to-end encrypted note taking alternative to Evernote.
      checkedAt: 2026-09-22
seo:
  title: "Notesnook: Encrypted Evernote Alternative"
  description: Notesnook is an end-to-end encrypted note-taking app for web, desktop, iOS and Android that syncs through a zero-knowledge server. GPL-3.0 licensed.
addedAt: 2026-06-13
updatedAt: 2026-12-03
source:
  type: import
  provider: github
  owner: streetwriters
  repo: notesnook
  url: https://github.com/streetwriters/notesnook
curation:
  reviewed: false
  reviewedAt: 2026-06-13T00:29:01+08:00
  labels:
    - mature
    - hot
  lenses:
    - production-like
visibility: keep
---
Notesnook is a cross-platform note-taking application that encrypts
every note, attachment, and notebook on the user's device before it
leaves the device. The server only ever sees opaque ciphertext, so a
Notesnook operator (self-hosted or SaaS) cannot read your notes even
if they wanted to.

## Why it matters

- **Real end-to-end encryption, not marketing.** Notes are encrypted
  locally with **XChaCha20-Poly1305** (libsodium's IETF AEAD), and the
  master key is derived from your password with **Argon2id** at the
  interactive cost profile (`crypto_pwhash_ALG_ARGON2ID13`). The
  `packages/crypto` wrapper exposes a single `NNCrypto` interface to
  every client so the same primitives run on web, desktop, and
  mobile.
- **Different from the SaaS notes market.** Evernote and Notion hold
  your plaintext and read it for search, AI features, and ads.
  Obsidian is local-only with no real sync story. Joplin encrypts at
  rest, but the key handling is per-note; Notesnook's key chain is
  designed around a single Argon2id-derived vault key that protects
  every attachment and notebook.
- **Verifiable claims.** The Notesnook team ships **Vericrypt**, a
  separate binary that ingests an encrypted vault and proves the
  ciphertext can only be decrypted with the user's password — anyone
  can run it without trusting the app.

## How it works

The repository is an NPM workspaces monorepo. `apps/web` is a Vite +
React client, `apps/desktop` is an Electron shell that reuses the web
build, and `apps/mobile` is a React Native app (iOS + Android). Shared
code lives under `packages/core` (database, API client, sync
protocol) and `packages/crypto` (the `NNCrypto` wrapper around
`@notesnook/sodium`).

On first launch the client generates a vault key, derives a key-wrapping
key from the user's password via Argon2id, and encrypts the vault key
under that wrapper. Notes are encrypted with `crypto_aead_xchacha20
poly1305_ietf_encrypt` using fresh 24-byte nonces; large attachments
stream through `crypto_secretstream_xchacha20poly1305` with explicit
message/final tags. The server only stores per-user metadata
(timestamps, vault version) plus the ciphertext blobs and forwards
deltas between clients. Identity keypairs are X25519 (`crypto_box_key
pair`), used for vault-to-vault sharing.

## Caveats

- **No password recovery.** Argon2id is the entire protection; lose
  the password and the vault is unreadable. Notesnook ships a
  multi-factor attestation ("Monograph") you can save as a paper
  backup, but if you do not, you are trusting your password.
- **Server is still required for sync.** You can self-host it, but
  there is no offline peer-to-peer mode — between the first write on
  device A and the first read on device B, the encrypted blob has to
  land on a server.
- **GPL-3.0.** Permissive enough for personal and internal use, but
  any networked derivative must publish its source.

## Deployment notes

```bash
git clone https://github.com/streetwriters/notesnook.git
cd notesnook
npm install
npm run bootstrap
npm run build:web      # build the web client
npm run start:web      # vite dev server (apps/web)
npm run start:desktop  # electron dev shell
```

Mobile:

```bash
cd apps/mobile
npm install
npm run install-pods   # iOS only
npm run run-android    # or: npm run run-ios
```

**Minimum:** any modern laptop for the web/desktop client. The mobile
build needs the Android SDK (API 34) or Xcode 15+.

**Integration tip:** in a Grove-style directory, Notesnook is the
canonical `productivity` + `e2ee` example — surface it whenever you
have an app that needs a "private notes" anchor or when you want to
contrast server-side-searchable SaaS notes with zero-knowledge sync.
