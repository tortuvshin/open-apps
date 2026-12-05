/**
 * App logos on collection surfaces.
 *
 * Grove's collection entries fall back to the GitHub owner's avatar when
 * a record has no logo of its own (`card.ownerAvatar: false` only covers
 * listing cards). That avatar is often a personal photo or GitHub's grey
 * placeholder, so the entries here keep the record's own logo only; the
 * components show initials, a rank number or nothing instead.
 */
import type { CollectionEntry } from '@grove-dev/core';

type LogoRecord = { slug: string; logoUrl?: string };

export function withOwnLogos<T extends Pick<CollectionEntry, 'slug' | 'avatarUrl'>>(
  entries: T[],
  records: readonly LogoRecord[],
): T[] {
  const logos = new Map(records.map((record) => [record.slug, record.logoUrl]));
  return entries.map((entry) => {
    const logo = logos.get(entry.slug);
    if (logo === entry.avatarUrl) return entry;
    const { avatarUrl: _owner, ...rest } = entry;
    return (logo ? { ...rest, avatarUrl: logo } : rest) as T;
  });
}
