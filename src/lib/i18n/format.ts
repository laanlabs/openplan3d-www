// Message formatting. A message is one whole sentence (or paragraph) with:
//
//   {name}        a placeholder, replaced with a value (never parsed as markup)
//   <b>…</b>      bold
//   <br>          a line break
//   <name>…</name> a named span the page maps to a real element, usually a link
//
// Messages are parsed into a small tree and rendered as real elements by T.svelte; nothing is
// ever passed to {@html}. Unknown tags and unknown placeholders are shown as literal text, so a
// typo is visible instead of silently dropped (and `npm run i18n:check` reports it).

export type Params = Record<string, string | number>;
export type RichNode = string | { tag: string; children: RichNode[] };

/** How a named tag is rendered: `el` defaults to 'a'; everything else becomes an attribute. */
export type TagSpec = { el?: 'a' | 'span' | 'strong' | 'em' } & Record<string, unknown>;

const TOKEN = /<(\/?)([a-z][a-z0-9-]*)>|\{([A-Za-z][A-Za-z0-9_.]*)\}/g;
const VOID_TAGS = new Set(['br']);

export function parse(message: string, params: Params = {}): RichNode[] {
	const root: RichNode[] = [];
	const open: { tag: string; children: RichNode[] }[] = [];
	let out = root;
	let last = 0;

	const text = (s: string) => {
		if (!s) return;
		const prev = out[out.length - 1];
		if (typeof prev === 'string') out[out.length - 1] = prev + s;
		else out.push(s);
	};

	for (const match of message.matchAll(TOKEN)) {
		const [raw, closing, tag, placeholder] = match;
		text(message.slice(last, match.index));
		last = match.index + raw.length;

		if (placeholder !== undefined) {
			text(placeholder in params ? String(params[placeholder]) : raw);
		} else if (VOID_TAGS.has(tag)) {
			if (!closing) out.push({ tag, children: [] });
		} else if (!closing) {
			const node = { tag, children: [] };
			out.push(node);
			open.push(node);
			out = node.children;
		} else if (open.length > 0 && open[open.length - 1].tag === tag) {
			open.pop();
			out = open.length > 0 ? open[open.length - 1].children : root;
		} else {
			text(raw);
		}
	}
	text(message.slice(last));
	return root;
}

const flatten = (nodes: RichNode[]): string =>
	nodes.map((n) => (typeof n === 'string' ? n : n.tag === 'br' ? ' ' : flatten(n.children))).join('');

/** The message as plain text: placeholders filled, markup removed. For titles, meta and alt text. */
export const plain = (message: string, params: Params = {}): string => flatten(parse(message, params));
