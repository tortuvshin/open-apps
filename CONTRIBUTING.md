# Contributing to Open App Scout

Thanks for helping maintain a useful directory of real open-source apps.

## Inclusion criteria

A submission should be a usable application, not a library, tutorial,
boilerplate, one-screen demo, or marketing-only page. It needs a public source
repository, a verifiable open-source license, and enough documentation or
project history for another developer to evaluate it.

Popularity is useful context, not an automatic pass. Reviewers consider
product scope, source quality, maintenance, documentation, and learning value.

## One file per app

Every app is one Markdown file, `content/records/<slug>.md`. The file name
is the slug. The record's fields go in the YAML frontmatter between the two
`---` lines, and the review notes go underneath:

```markdown
---
name: Habo
repoUrl: https://github.com/xpavle00/Habo
category: productivity
stack: flutter
description: Privacy-first habit tracker for iOS and Android.
platforms:
  - android
  - ios
tags:
  - habit-tracker
addedAt: 2026-09-26
submittedBy: your-github-login
---

## What it does

The notes shown on the app page.
```

Leave out `slug`, `kind` and `content`: Grove takes them from the file name,
the site and the file itself. A record with no notes stops after the
closing `---`.

## Add an app

1. Open `/submit` on the site and paste the canonical GitHub repository URL.
2. Answer the questions: description, category, primary stack, platforms,
   why it is worth listing, and your GitHub username for the credit.
   Categories and stacks come from `data/taxonomy/`; tags do not replace them.
3. Check the preview, then "Open pull request". GitHub opens with
   `content/records/<slug>.md` filled in — frontmatter on top, your review
   underneath. A bot posts one review comment on the pull request.
4. Explain in the pull request why the app is useful to run or study.

## After your app is listed

- `submittedBy` credits you on the app page ("Submitted by @login") and
  in *Apps added by the community* on `/community/`.
- Links from the app page to the app's own site carry
  `ref=openappscout.com`, and no outbound link strips the referrer, so
  visits show up as coming from Open App Scout in your analytics and in
  GitHub's Traffic → Referring sites.
- The app page's sidebar has a "Featured on Open App Scout" badge with
  Markdown and HTML snippets (light and dark) for your README.

## Update an app

Edit the app's `content/records/<slug>.md`: the frontmatter for
description, taxonomy, `bestFor`, `whyListed`, `caveats` and curation labels,
the body for the notes. GitHub metadata and health signals live in
`data/cache/github/` and are refreshed by Grove workflows; avoid
hand-editing them unless the change specifically fixes bad automation
output.

If a repository moved, verify the canonical replacement before changing its
URL. For removal, open an issue or pull request with the reason. Security,
malware, copyright, and takedown concerns should follow `SECURITY.md`.

When a page goes away, its old address must still answer correctly:

- Renamed or merged into another app: add
  `/apps/<old>/ /apps/<new>/ 301` (and the same line without the trailing
  slash) to `public/_redirects`.
- Removed with no successor: add nothing. The old address shows the
  not-found page with a 404, which is what it should do. Never redirect a
  removed app to the home page or a category.

## Style

- Keep one app per file and use two-space indentation in the frontmatter.
- Write plain-language descriptions ending with a full stop.
- Do not repeat category or primary stack values as a substitute for useful
  tags.
- Keep generated files and one-off scripts out of the repository.
- Do not add a new taxonomy value for a single synonym; reuse an existing
  controlled value when it describes the project accurately.

## Search titles and descriptions

Every record carries a `seo.title` and a `seo.description`: the two lines
people see in search results. Most people who find an app page already
know the app's name, so the two lines have to say what the page adds.

Title:

- Write `{Name as people search for it}: {what it is in plain words}`,
  43 characters at most. The site adds " | Open App Scout", which makes
  about 60, as much as search results show:
  `Habo: Open Source Habit Tracker`.
- Use the name people know (`Kodi`, not `xbmc`). When the name is a common
  word, add what makes it findable: `Twenty CRM`, `Rainbow Wallet`,
  `Linwood Butterfly`.
- Say "Review" only when the record has `curation.reviewed: true`.
- Say "{X} Alternative" only when the record has an `alternative-to`
  relation with evidence: the project describes itself that way in its own
  README or repository description.
- No "best", "top", year, `|` or dashes.

Description, 120–155 characters:

- Start with the name and what it does for the person using it, then where
  it runs. A small or young app may lead with that note instead:
  `Small community project: Habo tracks …`.
- Add one thing the repository page does not say up front: how to install
  it, what is free and what is paid, or the main limitation.
- Mention that it is open source, or the license, once and inside the
  sentence: "open source under the MIT License". Never end on a bare
  license id such as "MIT." or "AGPL-3.0.".
- Say "free" only when the record says the app is free.

`whyListed` and `caveats`:

- Each line is a plain sentence that ends with a period.
- No code formatting (backticks) and no repository paths such as
  `packages/backend/` or `content/records/<slug>.md`. Say what it means
  for the person using the app: "The server code is under a separate,
  non-OSI license."

Records that are not reviewed yet use the same page, marked "Listed, not
yet reviewed", and their header notes are titled "Listing notes".

For every app:

- Under 100 stars, or a repository younger than six months: the first
  caveat says so (`Young project (first release May 2026) …` or `Small
  community …`). Under 50 stars it also says why the app is listed anyway:
  `Young project (first release May 2026), listed as an exception to the
  50-star guideline because …`.
- Under 50 stars and not yet reviewed: the record sets `seo.index: false`.
  The page is listed on the site but not offered to search engines until it
  is reviewed or passes 50 stars.
- No counts that change: stars, downloads, forks, commits, contributors and
  open issues are shown live on the page, so leave them out of the copy.
- No code formatting (backticks) in the summary or description; they are
  shown as plain text in search results and share cards.
- Link another listed app the first time the notes mention it
  (`[AppFlowy](/apps/appflowy/)`), and its comparison page once when the
  app has one. About five links per page is plenty.

Notes for a young or small app, kept short: `## What it does`,
`## Install` and `## Compared with`, 150–250 words in all. Do not start
the notes with "Why it's listed": the page header already says that.

## Local checks

```sh
corepack enable
pnpm install
pnpm exec grove check
pnpm build
pnpm seo:check
```

`seo:check` reads the built site and fails on duplicate or missing titles
and descriptions, wrong canonicals, and pages whose `noindex` disagrees
with the sitemap.

By participating, you agree to the [Code of Conduct](./CODE_OF_CONDUCT.md).
