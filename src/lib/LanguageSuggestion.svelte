<!--
	A small dismissible hint, shown after load when the visitor's browser prefers another
	language the site has. It never redirects: the visitor follows the link or closes it, and
	either choice is remembered in this browser. The text is in the suggested language.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { track } from '$lib/analytics';
	import { plain } from '$lib/i18n/format';
	import { loadMessages } from '$lib/i18n';
	import { ENABLED_LOCALES, LOCALES, delocalizePath, localizePath, type Locale } from '$lib/i18n/config';

	const KEY = 'lang-suggestion';

	let suggestion: { code: Locale; text: string; action: string; dismiss: string } | undefined = $state();

	/** The site language for a browser language tag, if any. Chinese only when Simplified. */
	function siteLanguage(tag: string): Locale | undefined {
		const [primary, ...rest] = tag.toLowerCase().split('-');
		if (primary === 'zh' && rest.some((part) => ['hant', 'tw', 'hk', 'mo'].includes(part))) return undefined;
		return ENABLED_LOCALES.find((code) => code === primary);
	}

	onMount(async () => {
		try {
			if (localStorage.getItem(KEY)) return;
		} catch {
			return;
		}
		// The first browser language the site has; if that is this page's language, say nothing.
		const preferred = navigator.languages.map(siteLanguage).find((code) => code !== undefined);
		if (!preferred || preferred === page.data.lang) return;

		const m = await loadMessages(preferred);
		const language = LOCALES[preferred].name;
		suggestion = {
			code: preferred,
			text: plain(m.language.suggest, { language }),
			action: plain(m.language.suggestAction, { language }),
			dismiss: m.language.dismiss
		};
	});

	function remember(choice: 'accepted' | 'dismissed') {
		try {
			localStorage.setItem(KEY, choice);
		} catch {
			// storage unavailable: the hint simply shows again next time
		}
		if (suggestion) track('language_suggestion', { choice, from: page.data.lang, to: suggestion.code });
	}
</script>

{#if suggestion}
	<aside class="lang-suggestion" data-lang-switcher lang={LOCALES[suggestion.code].htmlLang}>
		<span>{suggestion.text}</span>
		<a
			href={localizePath(delocalizePath(page.url.pathname), suggestion.code)}
			hreflang={LOCALES[suggestion.code].htmlLang}
			data-sveltekit-reload
			onclick={() => remember('accepted')}>{suggestion.action}</a
		>
		<button
			type="button"
			aria-label={suggestion.dismiss}
			onclick={() => {
				remember('dismissed');
				suggestion = undefined;
			}}>✕</button
		>
	</aside>
{/if}

<style>
	/* Fixed to the bottom so it never shifts the page when it appears. */
	.lang-suggestion {
		position: fixed;
		left: 50%;
		bottom: 18px;
		transform: translateX(-50%);
		z-index: 70;
		display: flex;
		align-items: center;
		gap: 14px;
		width: max-content;
		max-width: calc(100vw - 28px);
		padding: 10px 10px 10px 18px;
		border-radius: 14px;
		background: #fff;
		border: 0.5px solid var(--border);
		box-shadow: 0 12px 32px rgba(22, 41, 94, 0.18);
		font-size: 14.5px;
		line-height: 1.4;
		color: var(--text-body-dark);
	}
	a {
		flex-shrink: 0;
		font-weight: 600;
		color: var(--indigo);
	}
	a:hover {
		color: var(--indigo-hover);
	}
	button {
		flex-shrink: 0;
		width: 30px;
		height: 30px;
		border: none;
		border-radius: 9px;
		background: none;
		color: var(--text-muted);
		font-size: 13px;
		cursor: pointer;
	}
	button:hover {
		background: var(--surface-alt);
		color: var(--navy);
	}
</style>
