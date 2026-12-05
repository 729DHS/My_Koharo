/**
 * Category name translation (lightweight)
 *
 * Kept in its own module so client components can translate a category name
 * without pulling in the whole content-collection layer.
 */

import { categoryMap } from '@constants/category';
import { defaultLocale } from '@/i18n/config';
import { getContentCategoryName } from '@/i18n/content';
import type { Locale } from '@/i18n/types';

/**
 * Translate a category name based on locale.
 * Looks up the YAML content config (config/i18n-content.yaml), falls back to original name.
 */
export function translateCategoryName(name: string, locale: Locale = defaultLocale): string {
  const slug = categoryMap[name];
  if (!slug) return name;
  return getContentCategoryName(locale, slug) ?? name;
}
