import type { ParamMatcher } from '@sveltejs/kit';
import { DEFAULT_LOCALE, isLocale } from '$lib/i18n/config';

// Matches the language prefix of a localized URL (/de/…). English has no prefix, so /en/… is a 404.
export const match: ParamMatcher = (param) => param !== DEFAULT_LOCALE && isLocale(param);
