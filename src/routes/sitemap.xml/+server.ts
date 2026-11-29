import { DEFAULT_LOCALE, ENABLED_LOCALES, LOCALES, SITEMAP_PAGES, absoluteUrl } from '$lib/i18n/config';
import type { RequestHandler } from './$types';

// Generated at build time from the language list, so it cannot drift from the routes:
// one <url> per page per language, each listing all its language versions.
export const prerender = true;

export const GET: RequestHandler = () => {
	const urls = SITEMAP_PAGES.flatMap((p) =>
		ENABLED_LOCALES.map((lang) => {
			const alternates = [
				...ENABLED_LOCALES.map(
					(alt) =>
						`    <xhtml:link rel="alternate" hreflang="${LOCALES[alt].htmlLang}" href="${absoluteUrl(p.path, alt)}" />`
				),
				`    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(p.path, DEFAULT_LOCALE)}" />`
			];
			return [
				'  <url>',
				`    <loc>${absoluteUrl(p.path, lang)}</loc>`,
				...alternates,
				`    <changefreq>${p.changefreq}</changefreq>`,
				`    <priority>${p.priority}</priority>`,
				'  </url>'
			].join('\n');
		})
	);

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		...urls,
		'</urlset>',
		''
	].join('\n');

	return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
