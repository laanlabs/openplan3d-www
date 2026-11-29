import type { Locale } from './config';
import type { Messages } from './en';
import { plain, type Params } from './format';

export type { Messages } from './en';
export * from './config';
export * from './format';

// One chunk per language, loaded on demand: a page only ever downloads its own language.
const loaders: Record<Locale, () => Promise<{ default: Messages }>> = {
	en: () => import('./en'),
	de: () => import('./de'),
	es: () => import('./es'),
	fr: () => import('./fr'),
	ja: () => import('./ja'),
	ko: () => import('./ko'),
	zh: () => import('./zh')
};

export const loadMessages = async (lang: Locale): Promise<Messages> => (await loaders[lang]()).default;

/**
 * The editor's and the iPhone app's button and menu names, as placeholders:
 * { 'ui.addStairs': 'Add Stairs', 'ios.finish': 'Finish', … }. Sentences quote them as
 * {ui.addStairs} so each label is translated once and can be matched to the apps' own wording.
 */
export function glossary(m: Messages): Params {
	const out: Params = {};
	for (const [key, value] of Object.entries(m.ui)) out[`ui.${key}`] = value;
	for (const [key, value] of Object.entries(m.ios)) out[`ios.${key}`] = value;
	return out;
}

/** Plain-text formatter bound to a language's glossary. */
export const formatter =
	(labels: Params) =>
	(message: string, params: Params = {}): string =>
		plain(message, { ...labels, ...params });
