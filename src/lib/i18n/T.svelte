<!--
	Renders one message with its inline markup as real elements (see format.ts).

	<T msg={m.help.more} tags={{ github: { href: GITHUB, target: '_blank' }, faq: { href: '/#faq' } }} />

	`tags` maps each named tag in the message to an element. The {ui.*} and {ios.*} label
	glossaries are always available as placeholders; `params` adds page-specific ones.
	Keep this template on one line: any whitespace here would end up inside the sentence.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { parse, type Params, type RichNode, type TagSpec } from './format';

	let { msg, params = {}, tags = {} }: { msg: string; params?: Params; tags?: Record<string, TagSpec> } = $props();

	const nodes = $derived(parse(msg, { ...page.data.glossary, ...params }));
</script>

{#snippet render(list: RichNode[])}{#each list as node}{#if typeof node === 'string'}{node}{:else if node.tag === 'br'}<br />{:else if node.tag === 'b'}<strong>{@render render(node.children)}</strong>{:else if tags[node.tag]}{@const { el = 'a', ...attrs } = tags[node.tag]}<svelte:element this={el} {...attrs}>{@render render(node.children)}</svelte:element>{:else}&lt;{node.tag}&gt;{@render render(node.children)}&lt;/{node.tag}&gt;{/if}{/each}{/snippet}{@render render(nodes)}
