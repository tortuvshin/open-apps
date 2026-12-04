---
name: Open Food Facts
repoUrl: https://github.com/openfoodfacts/smooth-app
projectType: real-app
category: health-and-fitness
stack: flutter
summary: The official Open Food Facts app for Android and iOS that scans a food barcode and shows the
  ingredients, nutrition and additives, and lets you add missing products to the open database. It
  is built with Flutter.
description: Scan food barcodes on Android and iOS to see ingredients and nutrition, and add products to the open database.
sourceDescription: 🤳🥫 The new Open Food Facts mobile application for Android and iOS, crafted with Flutter and Dart
platforms:
  - android
  - ios
licenses:
  - apache-2.0
links:
  github: https://github.com/openfoodfacts/smooth-app
distribution:
  channels:
    - type: play-store
      platform: android
      label: Google Play
      url: https://play.google.com/store/apps/details?id=org.openfoodfacts.scanner
      verified: true
    - type: fdroid
      platform: android
      label: F-Droid
      url: https://f-droid.org/packages/openfoodfacts.github.scrachx.openfood/
      verified: true
    - type: app-store
      platform: ios
      label: App Store
      url: https://apps.apple.com/app/id588797948
      verified: true
tags:
  - barcode-scanner
  - nutrition
  - food-database
bestFor:
  - Shoppers who want to check ingredients, allergens and nutrition before they buy.
  - People who want to add missing products to an open food database while they shop.
whyListed:
  - The official app of the Open Food Facts project, free on Google Play, F-Droid, the Amazon Appstore and the App Store.
  - A scan shows whether a product matches the criteria you set, and a missing product can be photographed straight into the open database.
caveats:
  - Results depend on community data, so some products are missing or incomplete until someone adds them.
  - Desktop builds exist only for development; the app itself is for Android and iOS.
seo:
  title: "Open Food Facts: Food Barcode Scanner App"
  description: Open Food Facts is an Apache-2.0 app for Android and iOS that scans food barcodes, decodes ingredient lists and adds new products to the open database.
addedAt: 2026-06-07
updatedAt: 2026-12-02
source:
  type: import
  provider: github
  owner: openfoodfacts
  repo: smooth-app
  url: https://github.com/openfoodfacts/smooth-app
curation:
  reviewed: false
  reviewedAt: 2026-06-07T01:47:40+08:00
  labels:
    - mature
    - hot
  lenses: []
visibility: keep
---

Open Food Facts is the official app for the Open Food Facts database, a collaborative collection of food product data. Point the camera at a barcode and you get the ingredients, nutrition facts, additives, allergens and Nutri-Score. You can also set the criteria you care about, such as allergens, salt or ultra-processed food, and each scan then shows green when the product fits, red when there is a problem, or grey when the database does not know enough yet.

That grey state is where the app differs from a plain lookup tool. It asks you to photograph the product, and those photos feed the same open database the app reads from, so every shopper can fill a gap for the next one. You can also compare products within a food category on your own terms.

The app is free on Google Play, F-Droid, the Amazon Appstore and the App Store, and Google Play offers a beta channel that gets new versions a few days early. It is built in Flutter by the Open Food Facts community, alongside a Dart package that other developers can use to reach the same API.
