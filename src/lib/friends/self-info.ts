/**
 * Self-site friend-link info
 *
 * Builds the "this site" card that other blogs copy when swapping links.
 * Relative asset paths are resolved against the configured site URL so the
 * published URLs can be hotlinked by remote sites.
 */

import { siteConfig } from '@constants/site-config';
import type { FriendSelfInfo } from '@lib/config/types';

/** A fully-resolved friend-link entry with absolute URLs. */
export interface ResolvedFriendLink {
  site: string;
  url: string;
  owner: string;
  desc: string;
  image: string;
  icon?: string;
  color?: string;
}

/** Resolve a possibly-relative path against the site base URL. */
export function toAbsoluteUrl(path: string, base: string = siteConfig.site): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const trimmedBase = base.endsWith('/') ? base : `${base}/`;
  try {
    return new URL(path.replace(/^\//, ''), trimmedBase).href;
  } catch {
    return path;
  }
}

/**
 * Build the self-site card from `config/site.yaml`.
 * Falls back to site identity when `friends.self` is not configured.
 */
export function getSelfFriendLink(self?: FriendSelfInfo): ResolvedFriendLink {
  const owner = self?.owner || siteConfig.author || siteConfig.name || siteConfig.title;
  const desc = self?.desc || siteConfig.description || '';
  const image = self?.image || siteConfig.avatar || '/img/avatar.webp';

  return {
    site: siteConfig.title,
    url: siteConfig.site,
    owner,
    desc,
    image: toAbsoluteUrl(image),
    icon: self?.icon ? toAbsoluteUrl(self.icon) : undefined,
    color: self?.color,
  };
}

/** Render the self-site card as the YAML block used in `friends.data`. */
export function selfFriendLinkToYaml(link: ResolvedFriendLink): string {
  const lines = [
    `- site: ${link.site}`,
    `  url: ${link.url}`,
    `  owner: ${link.owner}`,
    `  desc: ${link.desc}`,
    `  image: ${link.image}`,
  ];
  if (link.color) lines.push(`  color: "${link.color}"`);
  return lines.join('\n');
}
