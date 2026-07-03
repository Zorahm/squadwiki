import { defineI18n } from 'fumadocs-core/i18n';

export const i18n = defineI18n({
  defaultLanguage: 'ru',
  languages: ['ru', 'en'],
  hideLocale: 'default-locale',
});

/** Prepends the locale prefix to a path, unless it's the default language. */
export function localizeHref(href: string, lang: string): string {
  if (lang === i18n.defaultLanguage) return href;
  return `/${lang}${href}`;
}
