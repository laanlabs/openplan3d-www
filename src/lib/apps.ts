// The app family, derived from the shared Laan Labs list in src/lib/laanlabs/apps.ts so the
// nav, homepage, about page, /apps and footer bar agree, with its texts in the page's language.
import { LAAN_APPS, STUDIO, type LaanApp } from '$lib/laanlabs/apps';
import type { Messages } from '$lib/i18n';

export const OPENPLAN_APP_STORE = 'https://apps.apple.com/us/app/openplan3d/id6759076170';

type FamilyText = { tagline: string; blurb: string; platform: string };

/** The app family with tagline, blurb and platform in the page's language (names are brands). */
export function localizedFamily(m: Messages) {
	const texts: Record<string, FamilyText | undefined> = m.family.apps;
	const apps: LaanApp[] = LAAN_APPS.map((app) => ({ ...app, ...texts[app.slug] }));
	return {
		apps,
		siblings: apps.filter((app) => app.slug !== 'openplan3d'),
		studio: { ...STUDIO, ...texts[STUDIO.slug] }
	};
}
