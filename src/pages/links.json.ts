/**
 * /links.json — machine-readable friend-link data
 *
 * Consumed by link-exchange bots and by anyone who wants to add this site
 * to their own friend list. Format follows the de-facto "links.json"
 * convention: an array of site entries, this site first.
 */

import { friendsData, friendsSelf } from '@constants/friends-config';
import type { APIContext } from 'astro';

export function GET(_context: APIContext) {
  const payload = [
    {
      name: friendsSelf.site,
      url: friendsSelf.url,
      avatar: friendsSelf.image,
      icon: friendsSelf.icon,
      description: friendsSelf.desc,
      links: friendsData.map((friend) => ({
        name: friend.site,
        url: friend.url,
        avatar: friend.image.startsWith('http') ? friend.image : new URL(friend.image, friendsSelf.url).href,
        description: friend.desc,
      })),
    },
  ];

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
