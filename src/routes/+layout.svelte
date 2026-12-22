<script>
	import '../app.css';
	import NavBar from '$lib/components/NavBar.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();
</script>

<a class="skip-link" href="#main-content">Skip to content</a>

<NavBar />

<main id="main-content" class="site-main">
	{@render children()}
</main>

<Footer />

<style>
	.site-main {
		flex: 1;
	}
</style>
