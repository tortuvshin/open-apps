/**
 * Search-intent copy this site adds on top of Grove's page models.
 *
 * Titles and descriptions now come from the models (with overrides
 * where a page needs its own); this file keeps the two strings the
 * forked pages compose themselves. Editorial copy wins: a taxonomy
 * term's `heading` in `data/taxonomy/*.yml`.
 */

export const HOME_TITLE = 'Open Source Apps, Reviewed and Compared';

export interface TaxonomyTerm {
  id: string;
  name: string;
  /** H1 override. */
  heading?: string;
}

/** "React (web)" reads badly inside a sentence; "React" does not. */
function plainName(term: TaxonomyTerm): string {
  return term.name.replace(/\s*\(.*\)\s*$/, '');
}

/** H1 of a category or stack page: "Open Source {name} {Plural}". */
export function taxonomyHeading(term: TaxonomyTerm, plural: string): string {
  return (
    term.heading?.trim() ||
    `Open Source ${plainName(term)} ${plural.charAt(0).toUpperCase()}${plural.slice(1)}`
  );
}
