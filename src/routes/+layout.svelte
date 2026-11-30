<script lang="ts">
	import '../app.css';
	import { trackOutbound } from '$lib/analytics';
	import { OPENPLAN_APP_STORE, localizedFamily } from '$lib/apps';
	import AppsBar from '$lib/laanlabs/AppsBar.svelte';
	import LanguageSuggestion from '$lib/LanguageSuggestion.svelte';
	import LanguageSwitcher from '$lib/LanguageSwitcher.svelte';
	import { LOCALES } from '$lib/i18n/config';
	import { afterNavigate } from '$app/navigation';

	let { data, children } = $props();
	let mobileMenuOpen = $state(false);

	const m = $derived(data.m);
	const family = $derived(localizedFamily(data.m));

	// Send a GA4 page_view on initial load and every client-side navigation.
	// gtag.js is loaded in app.html with send_page_view disabled so these are
	// the single source of page views (no double-counting).
	afterNavigate(() => {
		const w = window as any;
		if (typeof w.gtag !== 'function') return;
		w.gtag('event', 'page_view', {
			page_title: document.title,
			page_location: w.location.href,
			page_path: w.location.pathname + w.location.search
		});
	});

	// <html lang> is set by the server (hooks.server.ts). Language links reload the page, so this
	// only matters if a client-side navigation ever crosses languages.
	$effect(() => {
		document.documentElement.lang = LOCALES[data.lang].htmlLang;
	});

	const GITHUB = 'https://github.com/theLodgeBots/open3dFloorplan';
	const EDITOR = 'https://app.openplan3d.com';
</script>

<!-- Nav -->
<nav class="nav">
	<a class="brand" href={data.href('/')} onclick={() => (mobileMenuOpen = false)}>
		<span class="brand-mark" aria-hidden="true">❐</span>
		<span class="brand-name">OpenPlan3D</span>
	</a>

	<div class="nav-right">
		<div class="nav-links">
			<a href={data.href('/features')}>{m.common.features}</a>
			<a href={OPENPLAN_APP_STORE} onclick={() => trackOutbound('nav_app_store', OPENPLAN_APP_STORE)}>{m.nav.getApp}</a>
			<div class="nav-apps">
				<a class="nav-apps-trigger" href={data.href('/apps')} aria-haspopup="true">
					{m.nav.moreApps}
					<svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
						<path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				</a>
				<div class="nav-apps-menu">
					{#each family.siblings as app}
						<a
							href={app.url}
							target="_blank"
							rel="noopener"
							onclick={() => trackOutbound(`nav_${app.slug}`, app.url)}
						>
							<span class="nav-apps-name">{app.name}</span>
							<span class="nav-apps-tag">{app.tagline}</span>
						</a>
					{/each}
					<a href={data.href('/apps')}>
						<span class="nav-apps-name">{m.nav.allApps} →</span>
						<span class="nav-apps-tag">{m.nav.allAppsTag}</span>
					</a>
				</div>
			</div>
			<a href={data.href('/help')}>{m.common.help}</a>
			<a href={GITHUB} target="_blank" rel="noopener">GitHub</a>
			<a class="btn-navy" href={EDITOR}>{m.common.openEditor}</a>
		</div>

		<LanguageSwitcher />

		<button class="hamburger" aria-label={m.nav.toggleMenu} onclick={() => (mobileMenuOpen = !mobileMenuOpen)}>
			<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				{#if mobileMenuOpen}
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
				{:else}
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
				{/if}
			</svg>
		</button>
	</div>
</nav>

{#if mobileMenuOpen}
	<div class="mobile-menu">
		<a href={data.href('/features')} onclick={() => (mobileMenuOpen = false)}>{m.common.features}</a>
		<a href={data.href('/capture')} onclick={() => (mobileMenuOpen = false)}>{m.common.iphoneApp}</a>
		<a href={OPENPLAN_APP_STORE} onclick={() => { trackOutbound('mobile_app_store', OPENPLAN_APP_STORE); mobileMenuOpen = false; }}>{m.common.appStore}</a>
		<a href={data.href('/help')} onclick={() => (mobileMenuOpen = false)}>{m.common.help}</a>
		<a href={data.href('/#faq')} onclick={() => (mobileMenuOpen = false)}>{m.common.faq}</a>
		<a href={GITHUB} target="_blank" rel="noopener" onclick={() => (mobileMenuOpen = false)}>GitHub</a>
		<div class="mobile-apps-h">{m.nav.moreOpenApps}</div>
		<a href={data.href('/apps')} onclick={() => (mobileMenuOpen = false)}>{m.nav.allApps} →</a>
		{#each family.siblings as app}
			<a
				href={app.url}
				target="_blank"
				rel="noopener"
				onclick={() => {
					trackOutbound(`nav_${app.slug}`, app.url);
					mobileMenuOpen = false;
				}}
			>
				{app.name} <span class="mobile-apps-tag">— {app.tagline}</span>
			</a>
		{/each}
		<a class="btn-navy" href={EDITOR}>{m.common.openEditor}</a>
	</div>
{/if}

<!-- Page content -->
{@render children()}

<!-- Footer -->
<footer class="footer">
	<div class="footer-inner">
		<div class="footer-brand">
			<a class="brand" href={data.href('/')}>
				<span class="brand-mark brand-mark-sm" aria-hidden="true">❐</span>
				<span class="brand-name">OpenPlan3D</span>
			</a>
			<p>{m.footer.blurb}</p>
		</div>
		<div class="footer-cols">
			<div class="footer-col">
				<div class="footer-h">{m.footer.product}</div>
				<a href={EDITOR}>{m.common.openEditor}</a>
				<a href={data.href('/capture')}>{m.common.iphoneApp}</a>
				<a href={OPENPLAN_APP_STORE} onclick={() => trackOutbound('footer_app_store', OPENPLAN_APP_STORE)}>{m.common.appStore}</a>
				<a href={data.href('/features')}>{m.common.features}</a>
				<a href={data.href('/alternatives')}>{m.footer.alternatives}</a>
				<a href={data.href('/#faq')}>{m.common.faq}</a>
				<a href={data.href('/help')}>{m.common.help}</a>
			</div>
			<div class="footer-col">
				<div class="footer-h">{m.footer.openSource}</div>
				<a href={GITHUB} target="_blank" rel="noopener">GitHub</a>
				<a href={`${GITHUB}#contributing`} target="_blank" rel="noopener">{m.footer.contributing}</a>
				<a href={`${GITHUB}/blob/main/LICENSE`} target="_blank" rel="noopener">{m.footer.license}</a>
			</div>
		</div>
	</div>
	<div class="footer-apps">
		<AppsBar current="openplan3d" apps={family.apps} studio={family.studio} labels={m.family.bar} />
	</div>
	<div class="footer-legal">
		<div>© {new Date().getFullYear()} <a href={family.studio.url} target="_blank" rel="noopener">Laan Labs</a> · <a href={data.href('/privacy')}>{m.common.privacyPolicy}</a></div>
		<LanguageSwitcher variant="list" />
	</div>
</footer>

<LanguageSuggestion />

<style>
	/* ---- Nav ---- */
	.nav {
		position: sticky;
		top: 0;
		z-index: 50;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		padding: 18px var(--edge);
		background: rgba(255, 255, 255, 0.92);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-bottom: 0.5px solid var(--border-soft);
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.brand-mark {
		width: 30px;
		height: 30px;
		border-radius: 8px;
		background: var(--navy);
		color: #fff;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 15px;
	}
	.brand-mark-sm {
		width: 26px;
		height: 26px;
		border-radius: 7px;
		font-size: 13px;
	}
	.brand-name {
		font-size: 17px;
		font-weight: 700;
		color: var(--navy);
		letter-spacing: -0.2px;
	}
	.nav-right {
		display: flex;
		align-items: center;
		gap: 22px;
	}
	.nav-links {
		display: flex;
		align-items: center;
		gap: 28px;
		font-size: 15px;
		color: var(--text-body-dark);
	}
	.nav-links a {
		color: var(--text-body-dark);
	}
	.nav-links a:hover {
		color: var(--navy);
	}
	/* ---- "More Apps" nav dropdown ---- */
	.nav-apps {
		position: relative;
		display: flex;
		align-items: center;
	}
	.nav-apps-trigger {
		display: flex;
		align-items: center;
		gap: 6px;
		background: none;
		border: none;
		padding: 0;
		font: inherit;
		color: var(--text-body-dark);
		cursor: pointer;
	}
	.nav-apps:hover .nav-apps-trigger,
	.nav-apps:focus-within .nav-apps-trigger {
		color: var(--navy);
	}
	.nav-apps-menu {
		position: absolute;
		top: 100%;
		left: 50%;
		transform: translateX(-50%);
		margin-top: 14px;
		display: flex;
		flex-direction: column;
		min-width: 268px;
		padding: 8px;
		border-radius: 14px;
		background: #fff;
		border: 0.5px solid var(--border);
		box-shadow: 0 12px 32px rgba(22, 41, 94, 0.12);
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.15s ease,
			visibility 0.15s ease;
	}
	.nav-apps:hover .nav-apps-menu,
	.nav-apps:focus-within .nav-apps-menu {
		opacity: 1;
		visibility: visible;
	}
	.nav-apps-menu a {
		display: flex;
		flex-direction: column;
		gap: 2px;
		padding: 9px 12px;
		border-radius: 9px;
	}
	.nav-apps-menu a:hover {
		background: var(--surface-alt);
	}
	.nav-apps-name {
		font-size: 14.5px;
		font-weight: 600;
		color: var(--navy);
	}
	.nav-apps-tag {
		font-size: 12.5px;
		color: var(--text-muted);
	}

	.btn-navy {
		height: 40px;
		padding: 0 20px;
		border-radius: 10px;
		background: var(--navy);
		color: #fff !important;
		display: flex;
		align-items: center;
		font-size: 15px;
		font-weight: 600;
		transition: background-color 0.15s ease;
	}
	.btn-navy:hover {
		background: var(--navy-hover);
	}
	.hamburger {
		display: none;
		background: none;
		border: none;
		color: var(--navy);
		cursor: pointer;
		padding: 4px;
	}
	.mobile-menu {
		display: none;
	}

	/* ---- Footer ---- */
	.footer {
		border-top: 0.5px solid var(--border-soft);
		background: #fff;
	}
	.footer-inner {
		display: flex;
		justify-content: space-between;
		gap: 48px;
		padding: 56px var(--edge) 40px;
	}
	.footer-brand {
		display: flex;
		flex-direction: column;
		gap: 12px;
		max-width: 320px;
	}
	.footer-brand p {
		margin: 0;
		font-size: 14px;
		line-height: 1.6;
		color: var(--text-muted);
	}
	.footer-cols {
		display: flex;
		gap: 72px;
	}
	.footer-col {
		display: flex;
		flex-direction: column;
		gap: 10px;
		font-size: 14.5px;
	}
	.footer-h {
		font-size: 13px;
		font-weight: 700;
		color: var(--navy);
		text-transform: uppercase;
		letter-spacing: 1px;
	}
	.footer-col a {
		color: var(--text-body);
	}
	.footer-col a:hover {
		color: var(--indigo);
	}
	.footer-apps {
		padding: 0 var(--edge);
		margin-bottom: 28px;
	}
	.footer-legal {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 12px 32px;
		padding: 0 var(--edge) 32px;
		font-size: 13px;
		color: #a9acb6;
	}
	.footer-legal a {
		color: #a9acb6;
	}
	.footer-legal a:hover {
		color: var(--indigo);
	}

	/* ---- Mobile menu (rendered only while open; shown wherever the hamburger is) ---- */
	.mobile-menu {
		flex-direction: column;
		gap: 4px;
		padding: 8px 22px 18px;
		background: #fff;
		border-bottom: 0.5px solid var(--border-soft);
	}
	.mobile-menu a {
		padding: 10px 0;
		font-size: 16px;
		color: var(--text-body-dark);
	}
	.mobile-menu .btn-navy {
		width: fit-content;
		margin-top: 6px;
		padding: 0 22px;
	}
	.mobile-apps-h {
		margin-top: 12px;
		padding-top: 12px;
		border-top: 0.5px solid var(--border-soft);
		font-size: 12px;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 1px;
		color: var(--navy);
	}
	.mobile-apps-tag {
		color: var(--text-muted);
		font-size: 14px;
	}

	/* ---- Responsive ---- */
	/* Narrow desktop: tighten the row so the links and the language switcher (which shows only
	   its globe at these widths, see LanguageSwitcher.svelte) still fit on one line. */
	@media (max-width: 1000px) {
		.nav {
			padding-left: 40px;
			padding-right: 40px;
		}
		.nav-links {
			gap: 20px;
		}
		.nav-right {
			gap: 16px;
		}
	}
	/* Translated labels run longer than English, so the other languages switch to the menu
	   button earlier (English does at 860px, below). */
	@media (max-width: 1120px) {
		.nav:not(:lang(en)) .nav-links {
			display: none;
		}
		.nav:not(:lang(en)) .hamburger,
		.mobile-menu:not(:lang(en)) {
			display: flex;
		}
	}
	@media (max-width: 860px) {
		.nav {
			padding: 14px 22px;
		}
		.nav-right {
			gap: 12px;
		}
		.nav-links {
			display: none;
		}
		.hamburger,
		.mobile-menu {
			display: flex;
		}
		.footer-inner {
			flex-direction: column;
			gap: 32px;
			padding: 44px 22px 28px;
		}
		.footer-apps {
			padding: 0 22px;
		}
		.footer-cols {
			gap: 40px;
			flex-wrap: wrap;
		}
		.footer-legal {
			padding: 0 22px 28px;
		}
	}
</style>
