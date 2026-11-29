import { DEFAULT_LOCALE, formatter, glossary, isLocale, loadMessages, localizePath } from '$lib/i18n';
import type { LayoutLoad } from './$types';

// The language comes from the optional URL prefix ([[lang=lang]]); no prefix means English.
// There is deliberately no redirect by browser language: every URL has exactly one language.
export const load: LayoutLoad = async ({ params }) => {
	const lang = isLocale(params.lang) ? params.lang : DEFAULT_LOCALE;
	const m = await loadMessages(lang);
	const labels = glossary(m);
	return {
		lang,
		m,
		glossary: labels,
		fmt: formatter(labels),
		href: (path: string) => localizePath(path, lang)
	};
};
