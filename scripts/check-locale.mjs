#!/usr/bin/env node
// Verify a language file against English (src/lib/i18n/en.ts).
//
//   node scripts/check-locale.mjs <code> [file] [--strict] [--ui] [--dir <i18n folder>]
//   npm run i18n:check -- de --strict
//
// <code>     de, es, fr, ja, ko or zh
// [file]     the language file to check, if it is not <i18n folder>/<code>.ts
// --strict   also fail while any value is still identical to English (i.e. untranslated)
// --ui       print the UI-label glossary (English → translation) for comparison with the apps
// --dir      folder holding en.ts (default: src/lib/i18n of this repo)
//
// Errors (exit 1): a missing or extra key, a list of a different length, an empty value, a
// placeholder or markup tag that differs from English, unbalanced tags, stray < > { } `.
// Warnings (exit 0; identical values fail with --strict): values identical to English, brand
// names that went missing, and texts in tight spaces that grew a lot.
// A value that should stay identical to English (e.g. "FAQ") can be listed, one key per line,
// in <code>.same.txt next to the language file.

import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
// The repository this checker belongs to; also used when the script is run from a copy elsewhere.
const HOME_REPO = '/Users/thelodgem1/projects/open-source-projects/openplan/openplan3d-www';

const args = process.argv.slice(2);
const flag = (name) => {
	const i = args.indexOf(name);
	if (i === -1) return false;
	args.splice(i, 1);
	return true;
};
const option = (name) => {
	const i = args.indexOf(name);
	if (i === -1) return undefined;
	return args.splice(i, 2)[1];
};
const strict = flag('--strict');
const showUi = flag('--ui');
const dirArg = option('--dir');
const [code, fileArg] = args;

const NAMES = { de: 'Deutsch', es: 'Español', fr: 'Français', ja: '日本語', ko: '한국어', zh: '简体中文' };
if (!code || !(code in NAMES)) {
	console.error(`usage: check-locale.mjs <${Object.keys(NAMES).join('|')}> [file] [--strict] [--ui] [--dir <i18n folder>]`);
	process.exit(2);
}

const dir = dirArg
	? resolve(dirArg)
	: [join(here, '../src/lib/i18n'), join(HOME_REPO, 'src/lib/i18n')].find((d) => existsSync(join(d, 'en.ts')));
if (!dir || !existsSync(join(dir, 'en.ts'))) {
	console.error('Cannot find en.ts; pass --dir <path to src/lib/i18n>.');
	process.exit(2);
}
const file = fileArg ? resolve(fileArg) : join(dir, `${code}.ts`);

// The language files are plain TypeScript objects with type-only imports: transpile and import.
async function load(path) {
	const require = createRequire(join(dir, 'x.js'));
	let ts;
	try {
		ts = require('typescript');
	} catch {
		ts = createRequire(join(HOME_REPO, 'x.js'))('typescript');
	}
	const source = readFileSync(path, 'utf8');
	const js = ts.transpileModule(source, {
		compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, verbatimModuleSyntax: true }
	}).outputText;
	return { messages: (await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`)).default, source };
}

const { messages: en } = await load(join(dir, 'en.ts'));
let target;
try {
	target = await load(file);
} catch (error) {
	console.error(`${file} does not load: ${error.message}`);
	process.exit(1);
}
const tr = target.messages;

// ---- flatten to key path → string -------------------------------------------------------
function flatten(value, path, out, shape) {
	if (typeof value === 'string') out.set(path, value);
	else if (Array.isArray(value)) {
		shape.set(path, `list of ${value.length}`);
		value.forEach((v, i) => flatten(v, `${path}[${i}]`, out, shape));
	} else if (value && typeof value === 'object') {
		for (const [k, v] of Object.entries(value)) flatten(v, path ? `${path}.${k}` : k, out, shape);
	} else out.set(path, value);
	return out;
}
const enShape = new Map();
const trShape = new Map();
const E = flatten(en, '', new Map(), enShape);
const T = flatten(tr, '', new Map(), trShape);

const errors = [];
const warnings = [];
const same = [];

// ---- keys --------------------------------------------------------------------------------
for (const key of E.keys()) if (!T.has(key)) errors.push(`${key}: missing`);
for (const key of T.keys()) if (!E.has(key)) errors.push(`${key}: not in English (extra key)`);
for (const [key, shape] of enShape) if (trShape.has(key) && trShape.get(key) !== shape) errors.push(`${key}: ${trShape.get(key)}, English has a ${shape}`);

// ---- values ------------------------------------------------------------------------------
const TOKEN = /<(\/?)([a-z][a-z0-9-]*)>|\{([A-Za-z][A-Za-z0-9_.]*)\}/g;
const VOID = new Set(['br']);
const count = (list) => {
	const m = new Map();
	for (const x of list) m.set(x, (m.get(x) ?? 0) + 1);
	return m;
};
const describe = (m) => [...m].map(([k, n]) => (n > 1 ? `${k} ×${n}` : k)).join(', ') || 'none';
function analyse(text) {
	const placeholders = [];
	const tags = [];
	const open = [];
	let balanced = true;
	for (const m of text.matchAll(TOKEN)) {
		if (m[3] !== undefined) placeholders.push(`{${m[3]}}`);
		else if (VOID.has(m[2])) tags.push(`<${m[2]}>`);
		else if (!m[1]) {
			tags.push(`<${m[2]}>`);
			open.push(m[2]);
		} else if (open.pop() !== m[2]) balanced = false;
	}
	if (open.length) balanced = false;
	const rest = text.replace(TOKEN, '');
	return { placeholders: count(placeholders), tags: count(tags), balanced, stray: /[<>{}`]/.test(rest) ? rest.match(/[<>{}`]/g).join(' ') : '' };
}
const equal = (a, b) => a.size === b.size && [...a].every(([k, n]) => b.get(k) === n);

// Names that must survive translation unchanged.
const BRANDS = [
	'OpenPlan3D Capture', 'OpenPlan3D', 'OpenKitchen3D', 'OpenLandscape3D', 'OpenCatio3D', 'OpenShape3D', 'OpenSurvey3D',
	'OpenWater', '3D Splat App', 'Stockpile Scan', 'Laan Labs', 'RoomPlan', 'LiDAR', 'iPhone', 'iPad', 'Apple Watch',
	'App Store', 'GitHub', 'magicplan', 'RoomSketcher', 'Floorplanner', 'Planner 5D', 'SketchUp', 'AutoCAD',
	'Gaussian Splatting', 'OpenCASCADE', 'COLMAP', 'Nerfstudio', 'SvelteKit', 'Three.js', 'AirDrop', 'Quick Look',
	'Google Firebase', 'Google Cloud', 'labs@laan.com', 'openplan3d.com', 'macOS', 'Mac',
	'PNG', 'SVG', 'DXF', 'DWG', 'PDF', 'JSON', 'USDZ', 'GLB', 'glTF', 'STEP', 'PLY', 'SPZ', 'SOG', 'GPS', 'GNSS', 'RTK',
	'GDPR', 'CCPA', 'CPRA', 'CAD', 'AR', 'Web', '2D', '3D'
];
// Generic terms that a translation may legitimately rephrase; their absence is not reported.
const LOOSE = new Set(['Mac', 'CAD', 'AR', 'Web', '2D', '3D', 'GPS']);
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const brandRe = new RegExp(`(?<![A-Za-z0-9])(?:${BRANDS.map(escape).join('|')})(?![A-Za-z0-9])`, 'g');
// Is there anything to translate once names, placeholders, tags, numbers and symbols are removed?
const translatable = (text) => /\p{L}{2,}/u.test(text.replace(TOKEN, ' ').replace(brandRe, ' ').replace(/\b(?:cm|ft|in|m)\b/g, ' '));

const sameOkFile = file.replace(/\.ts$/, '.same.txt');
const sameOk = new Set(existsSync(sameOkFile) ? readFileSync(sameOkFile, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')) : []);

// Keys whose text sits in a tight space: flag translations much longer than English.
const SHORT = /^(common\.|nav\.|language\.(label|suggestAction|dismiss)|footer\.(?!blurb)|compare\.|family\.bar\.|family\.apps\..*\.(tagline|platform)|family\.page\.(visit|here)|home\.hero\.checks|home\.splat\.(watch|cta)|.*\.cta\.(editor|source|github|features)|capture\.hero\.github)/;
const width = (s) => [...s].reduce((n, ch) => n + (/[ᄀ-ᇿ⺀-鿿가-힯＀-￯]/.test(ch) ? 2 : 1), 0);

let words = 0;
let translated = 0;
let needed = 0;
for (const [key, source] of E) {
	words += source.replace(TOKEN, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
	if (!T.has(key)) continue;
	const text = T.get(key);
	if (typeof text !== 'string') {
		errors.push(`${key}: not a string`);
		continue;
	}
	if (text.trim() === '') {
		errors.push(`${key}: empty`);
		continue;
	}
	const a = analyse(source);
	const b = analyse(text);
	if (!equal(a.placeholders, b.placeholders)) errors.push(`${key}: placeholders differ: ${describe(b.placeholders)}; English has ${describe(a.placeholders)}`);
	if (!equal(a.tags, b.tags)) errors.push(`${key}: markup tags differ: ${describe(b.tags)}; English has ${describe(a.tags)}`);
	if (!b.balanced) errors.push(`${key}: tags are not properly opened and closed`);
	if (b.stray) errors.push(`${key}: stray character(s) ${b.stray} (only tags and placeholders may use them)`);
	// A list separator is all punctuation and spacing: Japanese and Chinese use 、 with no space.
	if (key !== 'common.listSeparator' && /^\s|\s$/.test(text) !== /^\s|\s$/.test(source)) errors.push(`${key}: leading or trailing space differs from English`);

	const mustTranslate = translatable(source) && !key.startsWith('ui.') && !key.startsWith('ios.');
	if (mustTranslate) needed++;
	if (text === source) {
		if (mustTranslate && !sameOk.has(key)) same.push(key);
		else if (mustTranslate) translated++;
	} else {
		if (mustTranslate) translated++;
		for (const brand of new Set(source.match(brandRe) ?? [])) {
			const got = (text.match(brandRe) ?? []).filter((x) => x === brand).length;
			if (got === 0 && !LOOSE.has(brand)) warnings.push(`${key}: "${brand}" is in the English text but not in the translation (names are not translated)`);
		}
		if (SHORT.test(key) && width(text) > Math.max(width(source) * 1.5, width(source) + 8)) warnings.push(`${key}: ${width(text)} wide, English is ${width(source)} — this text is in a tight space ("${text}")`);
	}
}

// UI-label glossaries: reported separately, because they are copied from the apps, not translated here.
const uiKeys = [...E.keys()].filter((k) => k.startsWith('ui.') || k.startsWith('ios.'));
const uiSame = uiKeys.filter((k) => T.get(k) === E.get(k) && translatable(E.get(k)));

// ---- report ------------------------------------------------------------------------------
console.log(`${code} (${NAMES[code]})  ${file}`);
console.log(`English: ${E.size} strings, ${words} words. To translate: ${needed} strings (the rest are names, numbers or the ${uiKeys.length} UI labels).`);
console.log(`Translated: ${translated}/${needed}${same.length ? `, still identical to English: ${same.length}` : ''}`);
if (errors.length) console.log(`\nERRORS (${errors.length})\n  ` + errors.join('\n  '));
if (warnings.length) console.log(`\nWARNINGS (${warnings.length})\n  ` + warnings.join('\n  '));
if (same.length) {
	const shown = same.slice(0, strict ? same.length : 40);
	console.log(`\nSTILL ENGLISH (${same.length})\n  ` + shown.join('\n  ') + (shown.length < same.length ? `\n  … and ${same.length - shown.length} more (use --strict to list all)` : ''));
}
if (uiSame.length) console.log(`\nUI labels identical to English: ${uiSame.length}/${uiKeys.length} — correct only where the app itself shows English (see --ui).`);
if (showUi) {
	console.log('\nUI LABELS (must match the editor / the iPhone app)');
	for (const k of uiKeys) console.log(`  ${k.padEnd(26)} ${E.get(k).padEnd(30)} → ${T.get(k) ?? '(missing)'}`);
}
const failed = errors.length > 0 || (strict && same.length > 0);
console.log(`\n${failed ? 'FAILED' : same.length ? 'OK so far: format is valid, translation incomplete' : 'OK: complete and valid'}`);
process.exit(failed ? 1 : 0);
