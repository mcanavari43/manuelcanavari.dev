import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLocale, locales, ui, type Locale, type Localized, type UiKey } from './ui';

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** Returns a translator bound to one locale. */
export function useTranslations(locale: Locale) {
  return (key: UiKey): string => ui[locale][key];
}

/** Picks the value for the given locale from a localized field. */
export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

/** Path of the current page without the locale prefix, e.g. `/es/foo/` -> `foo/`. */
export function pathWithoutLocale(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) segments.shift();
  const rest = segments.join('/');
  return rest ? `${rest}/` : '';
}

/** Relative URL of the same page in another locale (used by the language switcher). */
export function localizedPath(locale: Locale, pathname: string): string {
  return getRelativeLocaleUrl(locale, pathWithoutLocale(pathname));
}

/** Absolute alternate URLs for `hreflang`, including `x-default`. */
export function alternateLinks(pathname: string): { hreflang: string; href: string }[] {
  const rest = pathWithoutLocale(pathname);
  const links: { hreflang: string; href: string }[] = locales.map((locale) => ({
    hreflang: locale,
    href: getAbsoluteLocaleUrl(locale, rest),
  }));
  links.push({ hreflang: 'x-default', href: getAbsoluteLocaleUrl(defaultLocale, rest) });
  return links;
}

/** Formats a `YYYY-MM` string as a short localized month and year. */
export function formatMonth(value: string, locale: Locale): string {
  const [year, month] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, 1));
  return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}

/** Formats a date range; `end: null` means "present". */
export function formatRange(start: string, end: string | null, locale: Locale): string {
  const t = useTranslations(locale);
  return `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : t('date.present')}`;
}
