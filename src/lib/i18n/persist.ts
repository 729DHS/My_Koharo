/**
 * Persisting an explicit locale choice.
 *
 * The auto-switch script in `Layout.astro` reads `localStorage.locale` on every
 * page load and always honours it. Any control that switches the language
 * must therefore write the choice, otherwise the next visit snaps back to the
 * previously stored locale.
 *
 * The key and the storage failures are handled here so every switcher — the
 * desktop popover and the mobile drawer — behaves the same way.
 */

/** localStorage key holding the user's explicit locale choice. */
export const LOCALE_STORAGE_KEY = 'locale';

/**
 * Store the user's explicit locale choice.
 *
 * Silently degrades when localStorage is unavailable (private browsing mode,
 * storage quota exceeded) — the switch still navigates, only the preference
 * is not remembered.
 */
export function persistLocaleChoice(locale: string): void {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // localStorage unavailable — the navigation still works, the choice is just not remembered
  }
}
