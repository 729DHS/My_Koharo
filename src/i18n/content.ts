/**
 * i18n Content Translation Loader
 *
 * Loads content-level translations (category names, series fields, featured category fields)
 * from config/i18n-content.yaml. These are user-configurable strings separate from UI strings.
 *
 * Lookup: YAML content config → caller provides fallback
 */

import i18nContent from '../../config/i18n-content.yaml';
import type { I18nContentConfig } from './content-types';

const config = i18nContent as I18nContentConfig;

/**
 * Look up a translated category name from the YAML content config.
 * Returns undefined if no translation is defined for the given locale/slug.
 */
export function getContentCategoryName(locale: string, slug: string): string | undefined {
  return config[locale]?.categories?.[slug];
}

/**
 * Look up a translated series field (label, fullName, description) from the YAML content config.
 * Returns undefined if no translation is defined.
 */
export function getContentSeriesField(locale: string, slug: string, field: string): string | undefined {
  const series = config[locale]?.series?.[slug];
  if (!series) return undefined;
  return series[field as keyof typeof series];
}

/**
 * Look up a translated featured category field (label, description) from the YAML content config.
 * The `link` parameter matches the `link` field in featuredCategories config (e.g. 'life', 'note/front-end').
 */
export function getContentFeaturedCategoryField(locale: string, link: string, field: string): string | undefined {
  const cat = config[locale]?.featuredCategories?.[link];
  if (!cat) return undefined;
  return cat[field as keyof typeof cat];
}

/**
 * Look up a localized site-level string (e.g. site title / description).
 * Returns undefined if the locale does not override the value.
 */
export function getContentSiteField(locale: string, field: string): string | undefined {
  const site = config[locale]?.site;
  if (!site) return undefined;
  return site[field as keyof typeof site];
}

/**
 * Look up a localized friends-page intro field.
 * Returns undefined if the locale does not override the value.
 */
export function getContentFriendsIntroField(locale: string, field: string): string | undefined {
  const intro = config[locale]?.friends?.intro;
  if (!intro) return undefined;
  return intro[field as keyof typeof intro];
}
