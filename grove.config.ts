import { defineConfig } from "@grove-dev/core";

/** Open App Scout is a Grove-powered directory of production open-source apps. */
export default defineConfig({
  blueprint: "project-directory",

  site: {
    name: "Open App Scout",
    tagline: "Real open-source apps to run, study and contribute to, reviewed and compared.",
    // Home meta description. It names hubs the site has; the home page
    // itself shows no side-by-side comparison, so it promises none.
    description:
      "Find open-source alternatives to ChatGPT, Notion and Figma, and apps built with Flutter, React Native, Swift and Tauri, with notes on license and install.",
    url: "https://openappscout.com",
    repoUrl: "https://github.com/tortuvshin/open-apps",
    // Both files carry their own `prefers-color-scheme` swap: an SVG
    // served through `<img src>` is a separate document, so page CSS
    // cannot repaint it. That is correct for the favicon (browser
    // chrome follows the OS) and a known tradeoff for the header mark.
    logo: "/logo.svg",
    favicon: "/favicon.svg",
    // Shown in the home hero and on /about. Link the exact post only.
    press: [
      {
        outlet: "Astro",
        title: "What's new in Astro — August 2026",
        url: "https://astro.build/blog/whats-new-august-2026/",
        date: "2026-08",
        label: "Featured in Astro's August 2026 roundup",
        logo: "/icons/brands/astro.svg",
      },
    ],
  },

  analytics: {
    googleAnalyticsId: "G-MB9GWW1LVX",
  },

  // Index only pages with written editorial content. Most records are
  // imported GitHub metadata; indexing a page per record is the
  // scaled-content pattern search engines discount. Excluded pages
  // still render (noindex,follow), stay in quick-find and leave the
  // sitemap. A record needs a Markdown body; a collection an
  // `editorial.introduction`; a category, stack or license a
  // `description` in data/taxonomy.
  seo: {
    recordIndexPolicy: "editorial",
    collectionIndexPolicy: "editorial",
    taxonomyIndexPolicy: "editorial",
    // The community page lives at /community/ (/contributors/ redirects).
    staticPaths: ["about/", "community/"],
    // `grove seo` fails if the old name is back in a title or page text.
    retiredBrands: ["Open Apps"],
  },

  nav: [
    {
      label: "Browse",
      href: "/apps/",
      children: [
        { label: "All apps", href: "/apps/", description: "Search and filter the whole directory" },
        { label: "Recently added", href: "/apps/?sort=recently-added", description: "The newest apps first" },
        { label: "Most starred", href: "/apps/?sort=most-starred", description: "Ranked by GitHub stars" },
        { label: "Categories", href: "/categories/", description: "Productivity, finance, tools and more" },
        { label: "Stacks", href: "/stacks/", description: "Flutter, Swift, React Native, Tauri…" },
      ],
    },
    {
      label: "Collections",
      href: "/collections/",
      menu: "collections",
      featured: [
        "open-source-chatgpt-alternatives",
        "open-source-notion-alternatives",
        "open-source-cursor-alternatives",
        "open-source-claude-cowork-alternatives",
        "open-source-figma-alternatives",
        "open-source-linear-alternatives",
        "open-source-airtable-alternatives",
        "open-source-google-analytics-alternatives",
        "open-source-wispr-flow-alternatives",
        "top-flutter-apps",
        "top-ios-apps",
      ],
    },
    { label: "Community", href: "/community/" },
    { label: "About", href: "/about/" },
  ],

  footer: {
    // Grove caps the footer at three columns. The stack, category and
    // license pages had no inbound links from anywhere but a record's
    // sidebar; these columns put them one click from every page.
    columns: [
      {
        heading: "Discover",
        items: [
          { label: "Browse apps", href: "/apps/" },
          { label: "Collections", href: "/collections/" },
          { label: "Stacks", href: "/stacks/" },
          { label: "Categories", href: "/categories/" },
          { label: "Community", href: "/community/" },
        ],
      },
      {
        heading: "By license",
        items: [
          { label: "MIT", href: "/licenses/mit/" },
          { label: "AGPL-3.0", href: "/licenses/agpl-3.0/" },
          { label: "GPL-3.0", href: "/licenses/gpl-3.0/" },
          { label: "Apache-2.0", href: "/licenses/apache-2.0/" },
        ],
      },
      {
        heading: "Project",
        items: [
          { label: "Submit an app", href: "/submit/" },
          { label: "About", href: "/about/" },
          {
            label: "Source on GitHub",
            href: "https://github.com/tortuvshin/open-apps",
            external: true,
          },
          {
            label: "Report an issue",
            href: "https://github.com/tortuvshin/open-apps/issues",
            external: true,
          },
        ],
      },
    ],
    copyright: "Open App Scout contributors",
    license: "Code is MIT licensed; the original app list is CC0.",
  },

  submission: {
    eyebrow: "Open app submission",
    title: "Add an open-source app",
    description:
      "Paste the app's GitHub link and answer a few questions. The form fills in the rest and opens a pull request, a change request on GitHub, for you. A maintainer reviews every submission.",
    good: [
      "A usable application that people can install or run",
      "A public repository under an OSI-approved open-source license",
      "Usually 50 or more GitHub stars; a smaller or younger app needs a short reason",
      "Enough documentation for someone else to install or evaluate it",
    ],
    avoid: [
      "Closed-source products or marketing-only landing pages",
      "Source-available licenses such as BUSL, SSPL or FSL",
      "Libraries, tutorials, snippets, or duplicate entries",
      "Abandoned experiments without documentation",
    ],
  },

  // The contributors grid is a community wall, not a leaderboard —
  // per-user counts are a GitHub commit tally, not curation or review
  // credit, so only the avatar and handle are shown.
  // The page lives at /community/; Grove links there instead of
  // /contributors/ (which redirects).
  contributors: { showContributionCount: false, path: "community/" },

  browse: {
    title: "Open Source Apps by Category & Stack",
    description:
      "Real open-source apps you can run, study or contribute to, in one list. Filter by category, stack, platform and license, then open any app for details.",
    facets: ["category", "stack", "platform", "license", "tags"],
    // Reviewed apps first, then activity and stars, so the first page
    // is not just the most-starred repositories.
    defaultSort: "best-overall",
  },

  // What a card shows under its summary: the license, where it runs,
  // whether it was reviewed and what it replaces. The update date only
  // when it is old enough to matter.
  card: {
    signals: ["license", "platforms", "reviewed", "replaces"],
    updated: "stale",
    // A record without its own logo shows the GitHub owner's image
    // (github.com/<owner>.png), usually the organization logo, on cards,
    // collection entries and the app header.
    ownerAvatar: true,
  },

  recordPage: {
    // GitHub-activity labels in words readers use.
    curationLabels: { hot: "Trending", mature: "Established" },
    // An imported app is listed, not endorsed: say so, and link to how
    // review works.
    unreviewed: {
      label: "Listed, not yet reviewed",
      href: "/about/#how-apps-are-reviewed",
      notesTitle: "Listing notes",
    },
    // SoftwareApplication JSON-LD (license, platforms, install links).
    softwareApplication: true,
    // A hosted web app ranks with the stores, so "Try it" can lead when
    // the curator listed it first.
    install: { preferLocal: false },
  },
  routes: { directory: "apps", item: "app" },
  labels: { singular: "app", plural: "apps" },

  // `candidates` makes the weekly sync collect install-channel, logo and
  // screenshot candidates into data/cache/github/. Nothing is shown on the
  // site until a reviewer approves it in data/decisions.yml.
  integrations: {
    github: { metadata: true, contributors: true, health: true, candidates: true },
  },

  // No `primaryColor`: buttons and accents fall through to
  // `--grove-foreground`, the neutral treatment the design system
  // ships. Set one only to deliberately brand away from that.
  theme: {
    radius: "soft",
    density: "comfortable",
    containerWidth: "72rem",
  },

  audit: {
    baseUrl: "http://127.0.0.1:4321",
    pages: [
      { path: "/", type: "home", label: "Homepage" },
      { path: "/apps/", type: "directory", label: "Directory index" },
      {
        path: "/collections/top-flutter-apps/",
        type: "collection",
        label: "Top Flutter Apps collection",
      },
      {
        path: "/collections/trending-open-source-apps/",
        type: "collection",
        label: "Trending collection",
      },
      { path: "/apps/immich/", type: "record", label: "Record detail" },
      { path: "/about/", type: "content", label: "About page" },
      { path: "/empty/", type: "empty", label: "Empty state" },
      { path: "/this-page-does-not-exist/", type: "404", label: "404 page" },
    ],
  },

  readme: {
    title: "Open App Scout",
    tagline:
      "A hand-picked directory of real open-source applications — apps worth running, studying, and extending.",
    url: "https://openappscout.com",
    browseLabel: "Browse the directory →",
    // Entries link to the app's page here; the repository follows as
    // a "Source" link.
    entryLinkTarget: "detail",
    intro: [
      "## Why this list",
      "",
      "GitHub search works when you already know what you are looking for.",
      "This list is for the other case: discovering **real, production-grade",
      "apps** — not tutorials, boilerplates, or package-only libraries — and",
      "understanding what each one is worth your time for.",
      "",
      "Every entry is one human-curated Markdown file in `content/records/`,",
      "kept fresh by weekly GitHub metadata syncs. To add an app, use the",
      "[submission form](https://openappscout.com/submit/) or open a pull",
      "request — see [CONTRIBUTING.md](CONTRIBUTING.md).",
    ].join("\n"),
  },
});
