import type { Locale, Messages, Params } from '$lib/i18n';

declare global {
	namespace App {
		interface PageData {
			/** Language of the current page. */
			lang: Locale;
			/** All messages in that language. */
			m: Messages;
			/** UI-label placeholders ({ui.*}, {ios.*}) for message formatting. */
			glossary: Params;
			/** Format a message as plain text (placeholders filled, markup stripped). */
			fmt: (message: string, params?: Params) => string;
			/** The same-language URL of an English site path ('/help' → '/de/help'). */
			href: (path: string) => string;
		}
	}
}

export {};
