/**
 * Feature Configuration Types
 *
 * Types for optional site features: analytics, SEO, seasonal decorations,
 * local editor integration, background music, media tracking and i18n.
 */

// =============================================================================
// Analytics Configuration
// =============================================================================

export interface UmamiConfig {
  enabled: boolean;
  id: string;
  endpoint: string;
}

export interface AnalyticsConfig {
  umami?: UmamiConfig;
}

// =============================================================================
// SEO Configuration
// =============================================================================

export interface RobotsPolicyItem {
  userAgent: string;
  allow?: string | string[];
  disallow?: string | string[];
  crawlDelay?: number;
}

export interface RobotsConfig {
  policy?: RobotsPolicyItem[];
  host?: boolean;
}

export interface SeoConfig {
  robots?: RobotsConfig;
  /** IndexNow API key for instant URL submission to Bing/Yandex */
  indexNowKey?: string;
}

// =============================================================================
// Christmas/Seasonal Features
// =============================================================================

export interface ChristmasFeatures {
  snowfall: boolean;
  christmasColorScheme: boolean;
  christmasCoverDecoration: boolean;
  christmasHat: boolean;
  readingTimeSnow: boolean;
}

export interface SnowfallConfig {
  speed: number;
  intensity: number;
  mobileIntensity: number;
  maxLayers: number;
  maxIterations: number;
  mobileMaxLayers: number;
  mobileMaxIterations: number;
}

export interface ChristmasConfig {
  enabled: boolean;
  features: ChristmasFeatures;
  snowfall: SnowfallConfig;
}

// =============================================================================
// Dev Tools Configuration (Dev Only - Local Editor Integration)
// =============================================================================

/**
 * Configuration for a single editor
 */
export interface EditorConfig {
  /** Unique identifier for the editor */
  id: string;
  /** Display name */
  name: string;
  /** Iconify icon identifier (e.g., 'devicon-plain:vscode') */
  icon: string;
  /** URL template with placeholder: {path} for file absolute path */
  urlTemplate: string;
}

/**
 * Development tools configuration from site.yaml
 */
export interface DevConfig {
  /** Absolute path to the local project directory */
  localProjectPath: string;
  /** Relative path from project root to content directory (default: 'src/content/blog') */
  contentRelativePath: string;
  /** List of configured editors */
  editors: EditorConfig[];
}

// =============================================================================
// BGM (Background Music) Configuration
// =============================================================================

export interface BgmAudioGroup {
  title?: string;
  list: string[];
}

export interface BgmConfig {
  enabled?: boolean;
  audio?: BgmAudioGroup[];
}

// =============================================================================
// Bangumi (Media Tracking) Configuration
// =============================================================================

export interface BangumiConfig {
  /** Bangumi username or numeric ID */
  userId: string;
  /** Navigation display name, defaults to i18n key 'nav.bangumi' */
  label?: string;
  /** Navigation icon (Iconify format), defaults to 'ri:bilibili-fill' */
  icon?: string;
}

// =============================================================================
// i18n Configuration
// =============================================================================

export interface LocaleConfig {
  /** Locale code (BCP 47 short format, e.g., 'zh', 'en', 'ja') */
  code: string;
  /** Display label for the locale (e.g., '中文', 'English') */
  label?: string;
  /** Whether this locale is active. Defaults to true. Set false to keep content but hide locale from routing/UI. */
  enabled?: boolean;
}

export interface I18nConfig {
  /** Default locale code */
  defaultLocale: string;
  /** List of supported locales */
  locales: LocaleConfig[];
}
