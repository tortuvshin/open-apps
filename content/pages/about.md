# About Open App Scout

Open App Scout is a directory of real open-source applications you can run,
study, compare, and contribute to. It started from the public-domain
Open Source Flutter Apps collection and has grown into a multi-stack
directory of mobile, web, and desktop apps.

## Why Open App Scout

GitHub search and README lists optimise for repository names and short
descriptions. They rarely tell you whether a project is a real app or
a demo, what stack and platforms it uses, how active it is, or whether
the license is clear. Open App Scout turns that flat list into a structured
index — every record carries the context a developer needs before
opening the repository.

## Why real apps

Tutorials and generated prototypes can look complete at first glance.
Real applications survive releases, contributors, edge cases,
migrations, and years of product decisions. That history makes a real
codebase useful both to developers and to AI tools that need grounded
implementation examples instead of another blank-slate prompt.

## How apps are reviewed

Open App Scout is run by Turtuvshin Byambaa
([turuu.dev](https://turuu.dev), [GitHub](https://github.com/tortuvshin)).
Every app is one file in the public repository, so every listing and
every change to it has a history anyone can read.

**Listed.** Anyone can suggest an app, including its own author. A bot
checks each pull request: taxonomy, duplicates, repository status,
licence, install links, tags and the page's search title and
description. The maintainer then reads the notes and decides. An app has
to be a usable application, not a library, template or demo, with a
public repository and an OSI-approved licence. Young apps and apps with
a small community say so in their first caveat.

**Reviewed.** A page marked as reviewed has been checked by hand
against the repository, its LICENSE file, README and official site, and
its notes were written or corrected by the maintainer. The page shows
the date of that review. A page without the mark was checked when it
was submitted but has not had that deeper review yet.

**Automated data.** Stars, releases and activity are synced from GitHub
every day and shown live on each page. They are never written into the
notes, so the notes do not go stale when the numbers change.

**Corrections.** Open an issue or a pull request on
[GitHub](https://github.com/tortuvshin/open-apps).

## Open data

Each app is one Markdown file under `content/records/`: a short YAML
frontmatter for the facts, then the review. Taxonomy, product pages,
analytics, and deployment configuration also live in this repository.
Anyone can suggest an app, fix
incorrect metadata, or improve curation through a pull request. There
is no proprietary backend and no opaque database.

## How to contribute

- **Suggest a new app** — open the [submission page](/submit/) or send
  a pull request that adds one `content/records/<slug>.md` file.
- **Fix incorrect metadata** — each record file holds the human-curated
  fields; GitHub data lives in `data/cache/github/`, and the daily
  sync opens a reviewable PR when it changes.
- **Improve the directory** — page copy, taxonomy, and styling all
  live in this repository.

See [CONTRIBUTING.md](https://github.com/tortuvshin/open-apps/blob/main/CONTRIBUTING.md)
for the full curation rules and PR workflow.
