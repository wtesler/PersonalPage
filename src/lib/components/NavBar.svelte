<script>
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { NAV_LINKS, PROFILE } from '$lib/data/site.js';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	let headerEl;
	let innerEl;
	let menuEl;
	let isWide = $state(false);
	let isMeasuring = $state(false);
	let lastHeaderWidth = 0;

	function closePopoverIfOpen() {
		if (menuEl && !isWide && menuEl.matches(':popover-open')) {
			menuEl.hidePopover();
		}
	}

	onMount(() => {
		// Feature-detect Popover API and conditionally load polyfill only when missing
		if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
			import('@oddbird/popover-polyfill');
		}

		const updateLayout = (force = false) => {
			if (!headerEl || !innerEl || !menuEl) return;
			const currentWidth = headerEl.clientWidth;

			// While collapsed, only remeasure if the header grew (or on forced initial check)
			if (!force && !isWide && currentWidth <= lastHeaderWidth) {
				lastHeaderWidth = currentWidth;
				return;
			}
			lastHeaderWidth = currentWidth;

			const wasOpen = !isWide && menuEl.matches(':popover-open');

			isMeasuring = true;
			headerEl.classList.add('is-measuring');
			headerEl.classList.add('is-wide');
			menuEl.removeAttribute('popover');

			const fits = innerEl.scrollWidth <= innerEl.clientWidth + 1;

			isWide = fits;
			if (fits) {
				headerEl.classList.add('is-wide');
				menuEl.removeAttribute('popover');
			} else {
				headerEl.classList.remove('is-wide');
				menuEl.setAttribute('popover', 'auto');
				if (wasOpen) {
					menuEl.showPopover();
				}
			}

			requestAnimationFrame(() => {
				isMeasuring = false;
				headerEl?.classList.remove('is-measuring');
			});
		};

		const ro = new ResizeObserver(() => updateLayout(false));
		ro.observe(headerEl);
		ro.observe(menuEl);

		updateLayout(true);
		document.fonts?.ready?.then(() => updateLayout(true));

		return () => ro.disconnect();
	});
</script>

<header bind:this={headerEl} class={['site-header', { 'is-wide': isWide, 'is-measuring': isMeasuring }]}>
	<div bind:this={innerEl} class="header-inner container">
		<a class="site-logo" href="/" id="nav-brand">
			<span class="logo-dot" aria-hidden="true"></span>
			<span>{PROFILE.monogram}</span>
		</a>

		<nav class="site-nav" aria-label="Primary">
			<button
				id="nav-menu-button"
				class="menu-button"
				type="button"
				popovertarget="site-menu"
				popovertargetaction="toggle"
				aria-controls="site-menu"
			>
				<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
					<path d="M4 7h16M4 12h16M4 17h16" />
				</svg>
				<span>Menu</span>
			</button>

			<ul bind:this={menuEl} id="site-menu" class="site-menu" popover="auto">
				{#each NAV_LINKS as item}
					<li>
						<a
							class="nav-link"
							href={item.path}
							aria-current={$page.url.pathname === item.path ? 'page' : undefined}
							onclick={closePopoverIfOpen}
						>
							{item.name}
						</a>
					</li>
				{/each}
				<li class="menu-contact-item">
					<a
						class="btn btn-primary menu-contact-cta"
						href={`mailto:${PROFILE.email}`}
						onclick={closePopoverIfOpen}
					>
						Contact
					</a>
				</li>
			</ul>
		</nav>

		<div class="header-actions">
			<ThemeToggle />
			<a id="nav-contact-cta" class="btn btn-primary nav-cta" href={`mailto:${PROFILE.email}`}>
				Contact
			</a>
		</div>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		inset-block-start: 0;
		z-index: 40;
		background-color: color-mix(in srgb, var(--bg) 86%, transparent);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-block-end: 1px solid var(--border);
	}

	.site-header.is-measuring * {
		transition: none !important;
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		min-block-size: 4.5rem;
		padding-block: 0.75rem;
	}

	.site-header.is-wide .header-inner {
		gap: 1.5rem;
	}

	.header-inner > * {
		flex-shrink: 0;
		white-space: nowrap;
	}

	.site-logo {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		font-weight: 800;
		font-size: 1.05rem;
		letter-spacing: -0.03em;
		text-decoration: none;
		color: var(--text);
	}

	.logo-dot {
		inline-size: 0.55rem;
		block-size: 0.55rem;
		border-radius: 50%;
		background-color: var(--accent);
	}

	.site-nav {
		display: flex;
		align-items: center;
	}

	.menu-button {
		anchor-name: --menu-button;
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.5rem 0.9rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--border-strong);
		background-color: var(--surface);
		color: var(--text);
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		font-weight: 600;
		cursor: pointer;
		transition:
			background-color var(--dur-fast) var(--ease-out),
			border-color var(--dur-fast) var(--ease-out);
	}

	.menu-button:hover {
		background-color: var(--surface-subtle);
	}

	/* Narrow layout: popover menu */
	.site-menu {
		position: fixed;
		inset: auto;
		inset-block-start: 4.75rem;
		inset-block-start: anchor(--menu-button bottom);
		inset-inline-end: var(--gutter);
		inline-size: min(82dvw, 18rem);
		max-inline-size: calc(100dvw - 2rem);
		block-size: fit-content;
		max-block-size: calc(100dvh - 6rem);
		margin: 0;
		margin-block-start: 0.5rem;
		padding: 0.5rem;
		list-style: none;
		border-radius: var(--radius-md);
		border: 1px solid var(--border);
		background-color: var(--surface);
		color: var(--text);
		box-shadow: var(--shadow-md);
		overflow: auto;
		opacity: 0;
		translate: 0 -6px;
		transition:
			opacity var(--dur-fast) var(--ease-out),
			translate var(--dur-fast) var(--ease-out),
			display var(--dur-fast) var(--ease-out),
			overlay var(--dur-fast) var(--ease-out);
		transition-behavior: allow-discrete;
	}

	.site-menu:is(:popover-open, :global(.\:popover-open)) {
		display: grid;
		gap: 0.25rem;
		opacity: 1;
		translate: 0 0;
	}

	@starting-style {
		.site-menu:is(:popover-open, :global(.\:popover-open)) {
			opacity: 0;
			translate: 0 -6px;
		}
	}

	.site-menu::backdrop {
		background-color: rgba(0, 0, 0, 0.18);
	}

	.nav-link {
		position: relative;
		display: inline-flex;
		align-items: center;
		inline-size: 100%;
		padding: 0.65rem 0.9rem;
		border-radius: var(--radius-sm);
		font-size: var(--text-sm);
		font-weight: 500;
		color: var(--text-muted);
		text-decoration: none;
		transition:
			color var(--dur-fast) var(--ease-out),
			background-color var(--dur-fast) var(--ease-out);
	}

	.nav-link:hover {
		color: var(--text);
		background-color: var(--surface-subtle);
	}

	.nav-link[aria-current='page'] {
		color: var(--text);
		font-weight: 700;
		background-color: var(--surface-subtle);
	}

	.menu-contact-item {
		margin-block-start: 0.35rem;
		padding-block-start: 0.5rem;
		border-block-start: 1px solid var(--border);
	}

	.menu-contact-cta {
		inline-size: 100%;
		padding: 0.65rem 1rem;
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.nav-cta {
		display: none;
		padding: 0.58rem 1.1rem;
	}

	/* Wide layout: inline navigation */
	.site-header.is-wide .menu-button,
	.site-header.is-wide .menu-contact-item {
		display: none;
	}

	.site-header.is-wide .nav-cta {
		display: inline-flex;
	}

	.site-header.is-wide .site-menu {
		position: static;
		display: flex;
		align-items: center;
		gap: 0.35rem;
		inline-size: auto;
		max-inline-size: none;
		block-size: auto;
		max-block-size: none;
		overflow: visible;
		margin: 0;
		padding: 0;
		border: 0;
		background: transparent;
		box-shadow: none;
		opacity: 1;
		translate: none;
	}

	.site-header.is-wide .site-menu::backdrop {
		display: none;
	}

	.site-header.is-wide .nav-link {
		inline-size: auto;
		padding: 0.45rem 0.85rem;
		border-radius: var(--radius-pill);
	}

	.site-header.is-wide .nav-link[aria-current='page'] {
		background-color: transparent;
		color: var(--text);
	}

	.site-header.is-wide .nav-link[aria-current='page']::after {
		content: '';
		position: absolute;
		inset-inline: 0.85rem;
		inset-block-end: 0.12rem;
		block-size: 2px;
		border-radius: 2px;
		background-color: var(--accent);
	}

	@media (forced-colors: active) {
		.site-header.is-wide .nav-link[aria-current='page']::after {
			background-color: LinkText;
		}
	}
</style>
