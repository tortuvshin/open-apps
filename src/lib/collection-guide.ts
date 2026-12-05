/**
 * Collection guide — the site's reading of `data/collections/*.yml` for
 * the collection pages, on top of Grove's collection model.
 *
 * Everything here is derived from fields the collections and records
 * already carry; nothing adds editorial claims. Two kinds of collection
 * come out of it:
 *
 *   editor's picks  entries carry curator notes (`entries[].note`), so a
 *                   person chose each app and wrote why.
 *   live view       a saved query over the directory, re-sorted from the
 *                   GitHub sync on every build. Dated by the newest
 *                   `github.sync.syncedAt` among its entries.
 */
import type { Collection, CollectionEntry } from '@grove-dev/core';
import { taxonomyLabel } from '@grove-dev/astro/server';

/** Minimal slice of a synced record this module reads. */
export interface GuideRecord {
  slug: string;
  github?: { sync?: { syncedAt?: string } };
}

export function isEditorial(entries: CollectionEntry[]): boolean {
  return entries.some((entry) => Boolean(entry.note));
}

function stackList(stacks: string[]): string {
  const labels = stacks.map((id) => taxonomyLabel('stacks', id));
  if (labels.length <= 1) return labels[0] ?? '';
  return `${labels.slice(0, -1).join(', ')} or ${labels.at(-1)}`;
}

/** Newest GitHub sync among a collection's entries — when a live view last changed. */
export function refreshedAt(
  entries: CollectionEntry[],
  records: Map<string, GuideRecord>,
): string | undefined {
  let newest = 0;
  for (const entry of entries) {
    const t = Date.parse(records.get(entry.slug)?.github?.sync?.syncedAt ?? '');
    if (Number.isFinite(t) && t > newest) newest = t;
  }
  return newest ? new Date(newest).toISOString() : undefined;
}

/**
 * A link into the directory browse page with the collection's stack
 * filter and a matching sort applied. The browse page has no star
 * threshold or status filter, so it shows a superset — the label says so.
 */
export function browseLinkFor(
  collection: Collection,
  routeSlug: string,
): { href: string; label: string } {
  const stacks = collection.query?.stacks ?? [];
  const params = new URLSearchParams();
  for (const stack of stacks) params.append('stack', stack);
  const preset = collection.ranking?.preset;
  const sort = preset === 'active' || preset === 'recency' ? 'recently-updated' : 'most-starred';
  params.set('sort', sort);
  const what = stacks.length ? `${stackList(stacks)} apps` : 'apps';
  const how = sort === 'recently-updated' ? 'recently updated first' : 'most starred first';
  return {
    href: `/${routeSlug}/?${params.toString()}`,
    label: `Browse all ${what} in the directory, ${how}`,
  };
}

/**
 * Split a collection's rendered Markdown body so the section holding a
 * comparison table (and any context before it) can render above the
 * entries, and the rest below. Splits on `<h2` boundaries only.
 */
export function splitBody(html: string | null): {
  lead: string | null;
  rest: string | null;
} {
  if (!html) return { lead: null, rest: null };
  const starts: number[] = [];
  const re = /<h2[\s>]/g;
  for (let m = re.exec(html); m; m = re.exec(html)) starts.push(m.index);
  if (!html.includes('<table')) return { lead: null, rest: html };
  const tableAt = html.lastIndexOf('<table');
  const nextSection = starts.find((s) => s > tableAt);
  if (nextSection === undefined) return { lead: html, rest: null };
  const rest = html.slice(nextSection).trim();
  return { lead: html.slice(0, nextSection).trim(), rest: rest || null };
}
