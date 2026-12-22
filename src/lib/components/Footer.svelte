<script>
	import { NAV_LINKS, PROFILE } from '$lib/data/site.js';

	const year = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="container footer-inner">
		<div class="footer-brand">
			<a href="/" class="footer-logo">{PROFILE.monogram}</a>
			<p class="footer-tagline">
				{PROFILE.role} &mdash; crafting fast, accessible software for the web.
			</p>
		</div>

		<div class="footer-links">
			<div class="footer-col">
				<h2 class="footer-heading">Navigation</h2>
				<ul>
					{#each NAV_LINKS as item}
						<li><a href={item.path}>{item.name}</a></li>
					{/each}
				</ul>
			</div>

			<div class="footer-col">
				<h2 class="footer-heading">Connect</h2>
				<ul>
					<li><a href={`mailto:${PROFILE.email}`}>Email</a></li>
					<li><a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
					<li><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
				</ul>
			</div>
		</div>
	</div>

	<div class="container footer-bottom">
		<p>&copy; {year} {PROFILE.name}. Built with SvelteKit &amp; modern web standards.</p>
	</div>
</footer>

<style>
	.site-footer {
		margin-block-start: auto;
		border-block-start: 1px solid var(--border);
		background-color: var(--surface);
		padding-block: clamp(2.5rem, 5vw, 4rem) 2rem;
	}

	.footer-inner {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 2.5rem;
		padding-block-end: 2.5rem;
	}

	.footer-brand {
		max-inline-size: 24rem;
		display: grid;
		gap: 0.65rem;
		align-content: start;
	}

	.footer-logo {
		font-weight: 800;
		font-size: 1.05rem;
		letter-spacing: -0.03em;
		text-decoration: none;
	}

	.footer-tagline {
		color: var(--text-muted);
		font-size: var(--text-sm);
	}

	.footer-links {
		display: flex;
		flex-wrap: wrap;
		gap: clamp(2rem, 6vw, 4.5rem);
	}

	.footer-col {
		display: grid;
		gap: 0.75rem;
		align-content: start;
	}

	.footer-heading {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
	}

	.footer-col ul {
		list-style: none;
		padding: 0;
		display: grid;
		gap: 0.45rem;
	}

	.footer-col a {
		font-size: var(--text-sm);
		color: var(--text);
		text-decoration: none;
		transition: color var(--dur-fast) var(--ease-out);
	}

	.footer-col a:hover {
		color: var(--accent);
	}

	.footer-bottom {
		border-block-start: 1px solid var(--border);
		padding-block-start: 1.5rem;
		font-size: var(--text-xs);
		color: var(--text-muted);
	}
</style>
