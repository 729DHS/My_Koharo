// Import YAML config directly - processed by @rollup/plugin-yaml

import type { FriendLink, FriendsIntro } from '@lib/config/types';
import { getSelfFriendLink } from '@lib/friends';
import yamlConfig from '../../config/site.yaml';

// Re-export type for backwards compatibility
export type { FriendLink };

export const friendsData: FriendLink[] = yamlConfig.friends?.data ?? [];

export const friendsIntro: FriendsIntro = yamlConfig.friends?.intro ?? {
  title: 'Friends',
  subtitle: '',
  applyTitle: 'Apply for friend link',
  applyDesc: 'Leave a comment with the following format',
};

/** This site's own card info — published so other blogs can copy it. */
export const friendsSelf = getSelfFriendLink(yamlConfig.friends?.self);
