/**
 * Type definitions for i18n content translations (config/i18n-content.yaml)
 */

export interface SeriesContentTranslation {
  label?: string;
  fullName?: string;
  description?: string;
}

export interface FeaturedCategoryContentTranslation {
  label?: string;
  description?: string;
}

/** Site-level strings (name, description) that differ per locale. */
export interface SiteContentTranslation {
  title?: string;
  description?: string;
}

/** Friends-page intro block, localized per locale. */
export interface FriendsContentTranslation {
  intro?: {
    title?: string;
    subtitle?: string;
    applyTitle?: string;
    applyDesc?: string;
    exampleYaml?: string;
  };
}

export interface LocaleContentTranslations {
  site?: SiteContentTranslation;
  friends?: FriendsContentTranslation;
  categories?: Record<string, string>;
  series?: Record<string, SeriesContentTranslation>;
  featuredCategories?: Record<string, FeaturedCategoryContentTranslation>;
}

export type I18nContentConfig = Record<string, LocaleContentTranslations>;
