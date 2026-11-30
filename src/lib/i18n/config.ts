// Languages of the marketing site. English lives at the root (/, /help, …); every other
// language lives under its code (/de, /de/help, …). Everything language-related derives from
// this file: the route matcher, hreflang links, the sitemap and the language switcher.

export const ORIGIN = 'https://openplan3d.com';

export const DEFAULT_LOCALE = 'en';

export const LOCALES = {
	en: { name: 'English', htmlLang: 'en', ogLocale: 'en_US' },
	de: { name: 'Deutsch', htmlLang: 'de', ogLocale: 'de_DE' },
	es: { name: 'Español', htmlLang: 'es', ogLocale: 'es_ES' },
	fr: { name: 'Français', htmlLang: 'fr', ogLocale: 'fr_FR' },
	ja: { name: '日本語', htmlLang: 'ja', ogLocale: 'ja_JP' },
	ko: { name: '한국어', htmlLang: 'ko', ogLocale: 'ko_KR' },
	zh: { name: '简体中文', htmlLang: 'zh-Hans', ogLocale: 'zh_CN' }
} as const;

export type Locale = keyof typeof LOCALES;

/**
 * Languages that are live. Remove a code here to take that language offline: its URLs return
 * 404 and it disappears from hreflang, the sitemap and the switcher. English must stay.
 * Only list a language once its file in this folder is actually translated.
 */
export const ENABLED_LOCALES: readonly Locale[] = ['en', 'de', 'es', 'fr', 'ja', 'ko', 'zh'];

/** Pages listed in the sitemap, as English paths. Each exists in every enabled language. */
export const SITEMAP_PAGES = [
	{ path: '/', changefreq: 'weekly', priority: '1.0' },
	{ path: '/features', changefreq: 'monthly', priority: '0.8' },
	{ path: '/capture', changefreq: 'monthly', priority: '0.8' },
	{ path: '/alternatives', changefreq: 'monthly', priority: '0.8' },
	{ path: '/help', changefreq: 'monthly', priority: '0.7' },
	{ path: '/about', changefreq: 'monthly', priority: '0.6' },
	{ path: '/privacy', changefreq: 'yearly', priority: '0.3' }
] as const;

export const isLocale = (value: string | undefined): value is Locale =>
	value !== undefined && (ENABLED_LOCALES as readonly string[]).includes(value);

/**
 * Turn an English site path ('/', '/help', '/#faq', '/help#stairs') into the same page in
 * `lang`. Only for internal paths: external URLs and the editor link are never localized.
 */
export function localizePath(path: string, lang: Locale): string {
	if (lang === DEFAULT_LOCALE) return path;
	if (path === '/') return `/${lang}`;
	if (path.startsWith('/#') || path.startsWith('/?')) return `/${lang}${path.slice(1)}`;
	return `/${lang}${path}`;
}

/** The English path of a localized pathname: '/de/help' → '/help', '/de' → '/'. */
export function delocalizePath(pathname: string): string {
	const [, first, ...rest] = pathname.split('/');
	if (first !== DEFAULT_LOCALE && isLocale(first)) return '/' + rest.join('/');
	return pathname;
}

/** Absolute URL of an English site path in `lang`. */
export const absoluteUrl = (path: string, lang: Locale): string => ORIGIN + localizePath(path, lang);

/** 'July 2026' / 'Juli 2026' / '2026年7月' from an ISO date. */
export const formatMonth = (iso: string, lang: Locale): string =>
	new Intl.DateTimeFormat(LOCALES[lang].htmlLang, { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(
		new Date(iso)
	);

/** 'July 16, 2026' / '16. Juli 2026' / '2026年7月16日' from an ISO date. */
export const formatDate = (iso: string, lang: Locale): string =>
	new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : LOCALES[lang].htmlLang, {
		dateStyle: 'long',
		timeZone: 'UTC'
	}).format(new Date(iso));
