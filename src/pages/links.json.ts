/**
 * /links.json — machine-readable friend-link data
 *
 * Exported in the Firefly / FuwuLinks schema (`title` / `imgurl` / `desc` /
 * `siteurl` / `tags` / `weight` / `enabled`), which is the format Firefly-based
 * blogs use in `friendsConfig.ts` and which the shared friend-link registry
 * (`links.furina.blog/api/v1/links`) serves.
 *
 * This site's own entry comes first, so a peer site can pull the list and
 * reuse the entry as-is — no manual transcription of the icon or description.
 */

import { friendsData, friendsSelf } from '@constants/friends-config';
import { toFireflyEntry } from '@lib/friends';
import type { APIContext } from 'astro';

export function GET(_context: APIContext) {
  const payload = [toFireflyEntry(friendsSelf), ...friendsData.map((friend, index) => toFireflyEntry(friend, index + 1))];

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
