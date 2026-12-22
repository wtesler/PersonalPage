<script>
	import { CAPABILITIES, EXPERIENCE, PROFILE } from '$lib/data/site.js';
</script>

<svelte:head>
	<title>About &mdash; {PROFILE.name}</title>
	<meta name="description" content={`Background, experience, and engineering focus of ${PROFILE.name}.`} />
</svelte:head>

<article class="about-page container">
	<header class="page-header">
		<p class="eyebrow">About</p>
		<h1 class="page-title">
			Engineering thoughtful web experiences
			<span class="title-serif">with clarity and care.</span>
		</h1>
	</header>

	<section class="bio-section" aria-label="Biography">
		<div class="bio-copy">
			<p class="bio-lead">
				I&rsquo;m {PROFILE.name}, a software engineer and web developer dedicated to building fast,
				accessible, and maintainable software on the modern web.
			</p>
			<p>
				Over the past several years, I&rsquo;ve worked across frontend architecture, design systems,
				and full-stack web applications. I enjoy bridging the gap between engineering rigor and
				visual craft&mdash;making sure products are as pleasant to maintain under the hood as they
				are to use on screen.
			</p>
			<p>
				<em>
					(Placeholder bio &mdash; customize this section and your career timeline in
					<code>src/lib/data/site.js</code>.)
				</em>
			</p>
		</div>

		<aside class="bio-card" aria-label="Quick facts">
			<img
				class="bio-avatar"
				src={PROFILE.headshot}
				alt={PROFILE.name}
				width="120"
				height="120"
			/>
			<dl class="facts-list">
				<div>
					<dt>Role</dt>
					<dd>{PROFILE.role}</dd>
				</div>
				<div>
					<dt>Location</dt>
					<dd>{PROFILE.location}</dd>
				</div>
				<div>
					<dt>Contact</dt>
					<dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></dd>
				</div>
			</dl>
		</aside>
	</section>

	<section class="content-section" aria-labelledby="experience-heading">
		<div class="section-label">
			<p class="eyebrow">Experience</p>
			<h2 id="experience-heading" class="section-heading">Career timeline</h2>
		</div>

		<ol class="timeline">
			{#each EXPERIENCE as job}
				<li class="timeline-item">
					<span class="timeline-period">{job.period}</span>
					<div class="timeline-body">
						<h3 class="timeline-role">{job.role}</h3>
						<p class="timeline-company">{job.company}</p>
						<p class="timeline-summary">{job.summary}</p>
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<section class="content-section" aria-labelledby="capabilities-heading">
		<div class="section-label">
			<p class="eyebrow">Toolkit</p>
			<h2 id="capabilities-heading" class="section-heading">Capabilities &amp; stack</h2>
		</div>

		<div class="capabilities-grid">
			{#each CAPABILITIES as group}
				<div class="capability-card">
					<h3>{group.group}</h3>
					<ul>
						{#each group.items as skill}
							<li>{skill}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<section class="content-section about-cta" aria-labelledby="about-contact-heading">
		<h2 id="about-contact-heading" class="section-heading">Let&rsquo;s connect</h2>
		<p class="cta-text">
			Always happy to chat about web architecture, new opportunities, or open-source collaborations.
		</p>
		<div class="cta-row">
			<a class="btn btn-primary" href={`mailto:${PROFILE.email}`}>Send an email</a>
			<a class="btn btn-secondary" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
				GitHub Profile
			</a>
			<a class="btn btn-secondary" href="/portfolio">Explore Portfolio</a>
		</div>
	</section>
</article>

<style>
	.about-page {
		padding-block: clamp(3rem, 7vw, 5rem) clamp(4rem, 8vw, 6rem);
		display: grid;
		gap: clamp(3rem, 6vw, 4.5rem);
	}

	.page-header {
		display: grid;
		gap: 0.75rem;
		max-inline-size: 46rem;
	}

	.page-title {
		font-size: var(--text-display);
		font-weight: 800;
		letter-spacing: -0.035em;
		line-height: 1.08;
	}

	.title-serif {
		display: block;
		font-family: var(--font-serif);
		font-weight: 400;
		font-style: italic;
		color: var(--text-muted);
	}

	.bio-section {
		display: grid;
		grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.85fr);
		gap: clamp(2rem, 5vw, 4rem);
		align-items: start;
	}

	.bio-copy {
		display: grid;
		gap: 1.15rem;
		font-size: var(--text-base);
		color: var(--text-muted);
		line-height: 1.75;
	}

	.bio-lead {
		font-size: var(--text-lg);
		color: var(--text);
		font-weight: 500;
	}

	.bio-copy code {
		font-family: var(--font-mono);
		font-size: 0.88em;
		padding: 0.15rem 0.4rem;
		border-radius: 4px;
		background-color: var(--surface-subtle);
		color: var(--text);
	}

	.bio-card {
		padding: 1.5rem;
		border-radius: var(--radius-lg);
		border: 1px solid var(--border);
		background-color: var(--surface);
		box-shadow: var(--shadow-sm);
		display: grid;
		gap: 1.25rem;
	}

	.bio-avatar {
		inline-size: 5.5rem;
		block-size: 5.5rem;
		border-radius: var(--radius-md);
		object-fit: cover;
		object-position: top center;
		background: linear-gradient(160deg, var(--portrait-bg-start), var(--portrait-bg-end));
		border: 1px solid var(--border);
	}

	.facts-list {
		margin: 0;
		display: grid;
		gap: 0.9rem;
	}

	.facts-list dt {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--text-muted);
	}

	.facts-list dd {
		margin: 0.2rem 0 0;
		font-size: var(--text-sm);
		font-weight: 600;
		color: var(--text);
	}

	.facts-list a {
		color: var(--accent);
		text-decoration: none;
	}

	.facts-list a:hover {
		text-decoration: underline;
	}

	.content-section {
		padding-block-start: clamp(2.5rem, 5vw, 3.5rem);
		border-block-start: 1px solid var(--border);
		display: grid;
		gap: 1.75rem;
	}

	.section-label {
		display: grid;
		gap: 0.35rem;
	}

	.section-heading {
		font-size: var(--text-2xl);
		font-weight: 700;
	}

	.timeline {
		list-style: none;
		padding: 0;
		display: grid;
		gap: 1.25rem;
	}

	.timeline-item {
		display: grid;
		grid-template-columns: 11rem minmax(0, 1fr);
		gap: 1.5rem;
		padding: 1.5rem;
		border-radius: var(--radius-lg);
		border: 1px solid var(--border);
		background-color: var(--surface);
	}

	.timeline-period {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--accent);
		font-weight: 500;
		padding-block-start: 0.2rem;
	}

	.timeline-body {
		display: grid;
		gap: 0.35rem;
	}

	.timeline-role {
		font-size: var(--text-lg);
		font-weight: 700;
	}

	.timeline-company {
		font-size: var(--text-sm);
		font-weight: 600;
		color: var(--text-muted);
	}

	.timeline-summary {
		margin-block-start: 0.35rem;
		font-size: var(--text-sm);
		color: var(--text-muted);
		line-height: 1.65;
	}

	.capabilities-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.capability-card {
		padding: 1.5rem;
		border-radius: var(--radius-lg);
		border: 1px solid var(--border);
		background-color: var(--surface);
		display: grid;
		gap: 1rem;
		align-content: start;
	}

	.capability-card h3 {
		font-size: var(--text-base);
		font-weight: 700;
	}

	.capability-card ul {
		list-style: none;
		padding: 0;
		display: grid;
		gap: 0.5rem;
		font-size: var(--text-sm);
		color: var(--text-muted);
	}

	.capability-card li {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.capability-card li::before {
		content: '';
		inline-size: 0.35rem;
		block-size: 0.35rem;
		border-radius: 50%;
		background-color: var(--accent);
		flex-shrink: 0;
	}

	.about-cta {
		gap: 1rem;
	}

	.cta-text {
		color: var(--text-muted);
		max-inline-size: 36rem;
	}

	.cta-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-block-start: 0.25rem;
	}

	@media (max-width: 52rem) {
		.bio-section,
		.timeline-item,
		.capabilities-grid {
			grid-template-columns: 1fr;
		}

		.timeline-item {
			gap: 0.5rem;
		}
	}
</style>
