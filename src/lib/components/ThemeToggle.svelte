<script>
	import { onMount } from 'svelte';

	const STORAGE_KEY = 'color-scheme';

	function getMeta() {
		return document.querySelector('meta[name="color-scheme"]');
	}

	function getSystemScheme() {
		return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
	}

	function getStoredScheme() {
		try {
			const val = localStorage.getItem(STORAGE_KEY);
			return val === 'light' || val === 'dark' ? val : null;
		} catch {
			return null;
		}
	}

	function toggleTheme() {
		const meta = getMeta();
		if (!meta) return;

		const system = getSystemScheme();
		const stored = getStoredScheme();
		const currentRendered = stored ?? system;
		const target = currentRendered === 'dark' ? 'light' : 'dark';

		if (target === system) {
			try {
				localStorage.removeItem(STORAGE_KEY);
			} catch {
				// Ignore storage errors
			}
			meta.content = 'light dark';
		} else {
			try {
				localStorage.setItem(STORAGE_KEY, target);
			} catch {
				// Ignore storage errors
			}
			meta.content = target;
		}
	}

	onMount(() => {
		const onStorage = (event) => {
			if (event.key !== STORAGE_KEY) return;
			const meta = getMeta();
			if (!meta) return;
			meta.content = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'light dark';
		};

		window.addEventListener('storage', onStorage);
		return () => window.removeEventListener('storage', onStorage);
	});
</script>

<button
	id="theme-toggle"
	class="theme-toggle"
	type="button"
	onclick={toggleTheme}
>
	<span class="theme-option theme-option--to-dark">
		<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
			<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
		</svg>
		<span class="sr-only">Switch to dark theme</span>
	</span>
	<span class="theme-option theme-option--to-light">
		<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
		</svg>
		<span class="sr-only">Switch to light theme</span>
	</span>
</button>

<style>
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: 2.35rem;
		block-size: 2.35rem;
		padding: 0;
		border-radius: var(--radius-pill);
		border: 1px solid var(--border);
		background-color: var(--surface);
		color: var(--text-muted);
		cursor: pointer;
		transition:
			background-color var(--dur-fast) var(--ease-out),
			border-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out);
	}

	.theme-toggle:hover {
		color: var(--text);
		border-color: var(--border-strong);
		background-color: var(--surface-subtle);
	}

	.theme-option {
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	/* Default light mode: show moon ("Switch to dark") */
	.theme-option--to-light {
		display: none;
	}

	/* System dark mode (when not forced light) */
	@media (prefers-color-scheme: dark) {
		:global(:root:not(:has(> head > meta[name='color-scheme'][content='light']))) .theme-option--to-dark {
			display: none;
		}
		:global(:root:not(:has(> head > meta[name='color-scheme'][content='light']))) .theme-option--to-light {
			display: inline-flex;
		}
	}

	/* Explicit dark override */
	:global(:root:has(> head > meta[name='color-scheme'][content='dark'])) .theme-option--to-dark {
		display: none;
	}
	:global(:root:has(> head > meta[name='color-scheme'][content='dark'])) .theme-option--to-light {
		display: inline-flex;
	}
</style>
