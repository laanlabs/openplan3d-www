import type { Handle } from '@sveltejs/kit';
import { DEFAULT_LOCALE, LOCALES, isLocale } from '$lib/i18n/config';

/**
 * Cache headers so Firebase App Hosting's CDN serves static assets and marketing pages
 * instead of every request hitting Cloud Run and paying uncached egress.
 *
 *  - Hashed build assets (/_app/immutable/*) are already immutable via SvelteKit.
 *  - Other static files (screenshots, icons, thumbnails) change rarely: cache a day in browsers
 *    and a week at the CDN, revalidating in the background.
 *  - HTML pages are static marketing content: cache at the CDN for 10 minutes.
 */
const STATIC_ASSET = /\.(webp|png|jpe?g|gif|svg|ico|mp4|webm|woff2?|txt|xml|json)$/i;

export const handle: Handle = async ({ event, resolve }) => {
	// <html lang> comes from the URL's language prefix (/de/… → de, no prefix → en), so it is
	// right in the server-rendered HTML. Pages without a language (404s) are English.
	const lang = isLocale(event.params.lang) ? event.params.lang : DEFAULT_LOCALE;
	const response = await resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', LOCALES[lang].htmlLang)
	});
	if (event.request.method !== 'GET' || response.headers.has('cache-control')) return response;

	const { pathname } = event.url;
	if (pathname.startsWith('/_app/immutable/')) return response;

	if (STATIC_ASSET.test(pathname)) {
		response.headers.set(
			'cache-control',
			'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400'
		);
	} else if (response.status === 200 && (response.headers.get('content-type') ?? '').includes('text/html')) {
		response.headers.set('cache-control', 'public, max-age=0, s-maxage=600, stale-while-revalidate=600');
	}
	return response;
};
