---
name: Mail Labs
repoUrl: https://github.com/limburatorul/mail-labs
category: communication
stack: dotnet
description: Email client for Windows and Linux that keeps your mail on your own computer, with contacts, a calendar and OpenPGP.
platforms:
  - windows
  - linux
  - android
licenses:
  - mit
links:
  github: https://github.com/limburatorul/mail-labs
  website: https://protagonistlabs.app/maillabs/
tags:
  - email
  - pgp
  - privacy
  - offline-first
bestFor:
  - People with several IMAP or POP3 accounts who want one inbox kept on their own computer
  - Thunderbird users who want to bring their accounts, filters and spam training along
whyListed:
  - Your mail is cached on the computer, and actions show in the list at once while the server is updated in the background.
  - One C# core is shared by a WPF app on Windows and an Avalonia app on Linux.
caveats:
  - Young project (first release November 2026), listed as an exception to the 50-star guideline because it is a complete mail client with regular releases for Windows and Linux.
  - There is no OAuth sign-in yet, so Outlook.com, Hotmail and Microsoft 365 accounts do not work; Gmail needs an app password.
  - Scheduled messages go out only while the app is running; anything missed goes at the next start.
seo:
  index: false
  title: "Mail Labs: Open Source Email Client"
  description: Mail Labs is a free email client for Windows and Linux that keeps your mail on your computer. Open source under the MIT License, with no account.
addedAt: 2026-12-27
submittedBy: limburatorul
---

## What it does

Mail Labs reads and sends mail over IMAP, POP3 and SMTP. Several accounts share
one inbox, and every message is downloaded to the computer, so reading and
searching work offline. A message can be taken back for a few seconds after
Send, sent later or snoozed. An optional Screener holds mail from people who
have never written to you until you allow them.

Phishing checks run on the computer: look-alike domains, failed SPF, DKIM or
DMARC, and links whose text names another site. Remote images stay off until
you allow them. OpenPGP is built in, with Autocrypt. Contacts and calendars
sync over CardDAV and CalDAV.

## Install

The GitHub releases have an installer for Windows 10 and 11, packages for
Debian, Fedora and Arch, a tar.gz archive for other Linux systems, and an APK
for the Android app.

## Compared with

[Aster Mail](/apps/aster-mail/) comes with its own encrypted mail service. Mail
Labs has no service or account of its own: it works with the mailbox you
already have, if the provider allows signing in with a password. Coming from Thunderbird, it imports accounts, filters and the
training of the spam filter.
