<!--
	Language switcher: links to the current page in every enabled language, each language named
	in itself. `variant="menu"` is the header dropdown, `variant="list"` the footer row.
	The links force a full page load (data-sveltekit-reload) so <html lang> and the language
	chunk always come from the server for the new language.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { track } from '$lib/analytics';
	import { ENABLED_LOCALES, LOCALES, delocalizePath, localizePath, type Locale } from '$lib/i18n/config';

	let { variant = 'menu' }: { variant?: 'menu' | 'list' } = $props();

	const lang = $derived(page.data.lang);
	const path = $derived(delocalizePath(page.url.pathname));
	let details: HTMLDetailsElement | undefined = $state();

	function choose(code: Locale) {
		// An explicit choice also silences the "available in your language" suggestion.
		try {
			localStorage.setItem('lang-suggestion', 'dismissed');
		} catch {
			// storage unavailable: nothing to remember
		}
		track('language_switch', { from: lang, to: code, placement: variant === 'menu' ? 'header' : 'footer' });
	}

	function closeOnOutside(event: Event) {
		if (details?.open && event.target instanceof Node && !details.contains(event.target)) details.open = false;
	}
	function closeOnEscape(event: KeyboardEvent) {
		if (event.key === 'Escape' && details?.open) details.open = false;
	}
</script>

<svelte:window onclick={closeOnOutside} onkeydown={closeOnEscape} />

{#snippet links()}
	{#each ENABLED_LOCALES as code (code)}
		<li>
			<a
				href={localizePath(path, code)}
				hreflang={LOCALES[code].htmlLang}
				lang={LOCALES[code].htmlLang}
				aria-current={code === lang ? 'true' : undefined}
				data-sveltekit-reload
				onclick={() => choose(code)}>{LOCALES[code].name}</a
			>
		</li>
	{/each}
{/snippet}

{#if variant === 'menu'}
	<details class="lang-menu" data-lang-switcher bind:this={details}>
		<summary aria-label={`${page.data.m.language.label}: ${LOCALES[lang].name}`}>
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
				<circle cx="12" cy="12" r="9" />
				<path d="M3 12h18M12 3c2.6 2.5 3.9 5.5 3.9 9s-1.3 6.5-3.9 9c-2.6-2.5-3.9-5.5-3.9-9S9.4 5.5 12 3z" />
			</svg>
			<span class="lang-current">{LOCALES[lang].name}</span>
			<svg class="lang-chevron" width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
				<path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
			</svg>
		</summary>
		<ul>
			{@render links()}
		</ul>
	</details>
{:else}
	<nav class="lang-list" data-lang-switcher aria-label={page.data.m.language.label}>
		<ul>
			{@render links()}
		</ul>
	</nav>
{/if}

<style>
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	/* ---- header dropdown ---- */
	.lang-menu {
		position: relative;
		font-size: 15px;
	}
	summary {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 6px 2px;
		list-style: none;
		cursor: pointer;
		color: var(--text-body-dark);
		white-space: nowrap;
		user-select: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary:hover,
	.lang-menu[open] summary {
		color: var(--navy);
	}
	.lang-menu[open] .lang-chevron {
		transform: rotate(180deg);
	}
	.lang-menu ul {
		position: absolute;
		top: 100%;
		right: 0;
		z-index: 60;
		margin-top: 10px;
		min-width: 168px;
		padding: 8px;
		border-radius: 14px;
		background: #fff;
		border: 0.5px solid var(--border);
		box-shadow: 0 12px 32px rgba(22, 41, 94, 0.12);
	}
	.lang-menu a {
		display: block;
		padding: 9px 12px;
		border-radius: 9px;
		font-size: 14.5px;
		color: var(--text-body-dark);
		white-space: nowrap;
	}
	.lang-menu a:hover {
		background: var(--surface-alt);
		color: var(--navy);
	}
	.lang-menu a[aria-current] {
		font-weight: 600;
		color: var(--navy);
	}
	/* Globe only where the header row is tight: just above the menu-button breakpoint of
	   +layout.svelte, and on the narrowest phones. */
	@media (min-width: 861px) and (max-width: 1000px), (max-width: 400px) {
		.lang-current {
			display: none;
		}
	}

	/* ---- footer row ---- */
	.lang-list ul {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 18px;
	}
	.lang-list a {
		color: inherit;
	}
	.lang-list a:hover {
		color: var(--indigo);
	}
	.lang-list a[aria-current] {
		font-weight: 600;
		color: var(--text-body);
	}
</style>
