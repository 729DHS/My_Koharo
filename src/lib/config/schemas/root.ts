/**
 * Root Configuration Type
 *
 * Aggregates every section of config/site.yaml into the top-level shape.
 */

import type { CommentConfig } from './comment';
import type { AnalyticsConfig, BangumiConfig, BgmConfig, ChristmasConfig, DevConfig, I18nConfig, SeoConfig } from './feature';
import type {
  AnnouncementConfig,
  ContentConfig,
  FeaturedCategory,
  FeaturedSeriesItem,
  FriendsConfig,
  RouterItem,
  SiteBasicConfig,
  SocialConfig,
} from './site';

export interface SiteYamlConfig {
  site: SiteBasicConfig;
  featuredCategories?: FeaturedCategory[];
  /** Featured series configuration - supports array (multiple series) or single object (legacy) */
  featuredSeries?: FeaturedSeriesItem[] | FeaturedSeriesItem;
  social?: SocialConfig;
  friends?: FriendsConfig;
  announcements?: AnnouncementConfig[];
  defaultCoverList?: string[];
  content?: ContentConfig;
  navigation?: RouterItem[];
  comment?: CommentConfig;
  analytics?: AnalyticsConfig;
  /** SEO configuration for robots.txt and meta tags */
  seo?: SeoConfig;
  categoryMap?: Record<string, string>; // TODO: i18n, now use eg: { '随笔': 'life' }
  /** Background music player configuration */
  bgm?: BgmConfig;
  /** Bangumi media tracking page — comment out to disable */
  bangumi?: BangumiConfig;
  christmas?: ChristmasConfig;
  /** Development tools configuration (dev only) */
  dev?: DevConfig;
  /** Internationalization configuration */
  i18n?: I18nConfig;
}
