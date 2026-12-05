import { useStore } from '@nanostores/react';
import { useCallback } from 'react';
import type { TranslationKey, TranslationParams } from '@/i18n/types';
import { t } from '@/i18n/utils';
import { $locale } from '@/store/locale';

/**
 * React hook for accessing translations in client components.
 *
 * Reads the current locale from the `$locale` nanostore and returns
 * a stable `t()` function (via useCallback) plus the current locale string.
 *
 * Server-side rendering note: the `$locale` store always starts as the default
 * locale, so a component rendered during SSR would emit the wrong language.
 * Pass the page locale explicitly (`useTranslation(locale)`) for any island that
 * is server-rendered (`client:load` / `client:idle` / `client:visible`).
 *
 * @example
 * ```tsx
 * const { t, locale } = useTranslation();
 * return <button>{t('common.copy')}</button>;
 * ```
 */
export function useTranslation(localeOverride?: string) {
  const storeLocale = useStore($locale);

  const locale = localeOverride ?? storeLocale;

  const translate = useCallback(
    (key: TranslationKey, params?: TranslationParams): string => {
      return t(locale, key, params);
    },
    [locale],
  );

  return { t: translate, locale };
}
