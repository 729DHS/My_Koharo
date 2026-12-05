/**
 * Locale-aware site strings
 *
 * The site name and description live in `config/site.yaml` (default locale) and
 * may be overridden per locale in `config/i18n-content.yaml`. Pages and layouts
 * should use these helpers instead of reading `siteConfig.title` directly, so
 * the English site never leaks the Chinese site name.
 */

import { siteConfig } from '@constants/site-config';
import { getContentFriendsIntroField, getContentSiteField } from './content';
import type { Locale } from './types';

/** Localized site name (falls back to the default-locale value from site.yaml). */
export function getSiteTitle(locale: Locale): string {
  return getContentSiteField(locale, 'title') ?? siteConfig.title;
}

/** Localized site description (falls back to the default-locale value from site.yaml). */
export function getSiteDescription(locale: Locale): string {
  return getContentSiteField(locale, 'description') ?? siteConfig.description ?? '';
}

/**
 * Localized SEO title, keeping the `alternate = title = subtitle` shape of
 * `seoConfig.title` from site.yaml.
 */
export function getSiteSeoTitle(locale: Locale): string {
  const { alternate, subtitle } = siteConfig;
  const title = getSiteTitle(locale);
  return `${alternate ? `${alternate} = ` : ''}${title}${subtitle ? ` = ${subtitle}` : ''}`;
}

/**
 * Localized friends-page intro field.
 * Falls back to the raw value from site.yaml when the locale does not override it.
 */
export function getFriendsIntroField(locale: Locale, field: string, fallback: string | undefined): string {
  return getContentFriendsIntroField(locale, field) ?? fallback ?? '';
}
