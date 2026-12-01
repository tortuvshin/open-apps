---
name: ReNotify
repoUrl: https://github.com/Bahoz420/ReNotify-App-OpenSource
projectType: real-app
category: tools
stack: android
summary: A notification history for Android. It saves every incoming notification, including the ones you swiped away, groups them by app and makes them searchable, and can put any of them back into the notification bar with its original time and app icon. It also turns notifications into reminders, hides or silences them by app, keyword and time of day, and adds home screen widgets, trends and CSV export.
description: Notification history for Android that saves every notification, including dismissed ones, and can resend any of them with its original time.
platforms:
  - android
licenses:
  - gpl-3.0
links:
  github: https://github.com/Bahoz420/ReNotify-App-OpenSource
  website: https://re-notify.com
  docs: https://github.com/Bahoz420/ReNotify-App-OpenSource#readme
distribution:
  channels:
    - type: github-releases
      label: Signed APK, open source edition (com.renotify.oss)
      url: https://github.com/Bahoz420/ReNotify-App-OpenSource/releases/latest
    - type: play-store
      label: Google Play edition (adds a one-time Pro purchase)
      url: https://play.google.com/store/apps/details?id=com.renotify.android
tags:
  - notification-history
  - notifications
  - jetpack-compose
  - privacy
  - offline-first
  - mobile-app
bestFor:
  - Android users who want to read notifications they dismissed or that were deleted later.
  - Hiding or silencing notifications by app, keyword and time of day.
  - Studying a NotificationListenerService app built with Kotlin, Jetpack Compose, Room and WorkManager.
whyListed:
  - Puts saved notifications back into the notification bar with their original time and app icon, not only a log.
  - Notification content stays in a local database; the open source build opens no network connection unless a statistics server is configured and the user agrees.
  - Six languages, dark mode, widgets and auto-delete after 1 to 90 days.
caveats:
  - Young repository (opened October 2026) with a small community; the app has been on Google Play longer.
  - Only text is stored, no images, and notifications from before the app got notification access cannot be recovered.
  - A resent notification opens its original target only for about six hours and until the phone restarts.
  - Developed with the help of AI coding tools, as the README states.
seo:
  title: "ReNotify – Open Source Android Notification History App"
  description: "ReNotify is a free open-source notification history for Android. It keeps every notification, resends it with its original time and adds reminders and rules. GPL-3.0."
addedAt: 2026-11-30
submittedBy: Bahoz420
---

ReNotify keeps a history of every notification an Android phone receives, including the ones that were swiped away, and can push any saved notification back into the notification bar with its original timestamp and the original app's icon, one at a time or all at once. Notifications can become reminders (in an hour, this evening, tomorrow morning or at a chosen time), and rules hide or silence notifications by app, keyword and time of day while still keeping them in the history. Calls, alarms, calendar reminders, navigation, media players and running services are never hidden or silenced.

The open source edition has every feature free, no purchases and no ads; notification content stays in a local Room database and is deleted with the app. The code is GPL-3.0, written in Kotlin with Jetpack Compose (Material 3), Room and WorkManager, minSdk 26. Reviewed against the repository and release v1.9.1.
