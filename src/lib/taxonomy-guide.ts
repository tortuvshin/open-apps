/**
 * The editor's guide on a category or stack page: `introduction`,
 * `picks` and `hubs` from `data/taxonomy/*.yml`, resolved against the
 * built records and collections.
 *
 * A pick that is not listed under the term, or whose page is hidden, is
 * dropped rather than shown as a broken promise; so is a hub that no
 * longer exists. `scripts/check-content-rules.mjs` reports both.
 */
import records from '@grove/generated/records.json';
import { loadCollections } from '@grove-dev/astro/server';

interface GuideTerm {
  introduction?: unknown;
  picks?: unknown;
  hubs?: unknown;
}

interface RecordRow {
  slug: string;
  name?: string;
  title?: string;
  category?: string;
  stack?: string;
  health?: { visibility?: string };
}

export interface TaxonomyGuide {
  introduction?: string;
  picks: Array<{ href: string; name: string; note: string }>;
  hubs: Array<{ href: string; title: string }>;
}

export async function taxonomyGuide(
  facet: 'categories' | 'stacks',
  termId: string,
  taxonomyTerm: object,
): Promise<TaxonomyGuide> {
  const term = taxonomyTerm as GuideTerm;
  const rows = (records as { records: RecordRow[] }).records;
  const inTerm = (row: RecordRow) =>
    facet === 'categories' ? row.category === termId : row.stack === termId;

  const picks = (Array.isArray(term.picks) ? term.picks : []).flatMap((pick) => {
    const { slug, note } = (pick ?? {}) as { slug?: unknown; note?: unknown };
    if (typeof slug !== 'string' || typeof note !== 'string') return [];
    const row = rows.find((candidate) => candidate.slug === slug);
    if (!row || !inTerm(row) || row.health?.visibility === 'hide') return [];
    return [{ href: `/apps/${slug}/`, name: row.name ?? row.title ?? slug, note }];
  });

  const wanted = Array.isArray(term.hubs) ? term.hubs.filter((hub) => typeof hub === 'string') : [];
  const collections = wanted.length > 0 ? await loadCollections(process.cwd()) : [];
  const hubs = wanted.flatMap((slug) => {
    const collection = collections.find((candidate) => candidate.slug === slug);
    return collection ? [{ href: `/collections/${slug}/`, title: collection.title }] : [];
  });

  return {
    ...(typeof term.introduction === 'string' ? { introduction: term.introduction } : {}),
    picks,
    hubs,
  };
}
